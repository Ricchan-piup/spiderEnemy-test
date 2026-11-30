class PairOfLegs {
  constructor(
    x,
    y,
    size,
    angle,
    legSpeed,
    firstPartLength,
    secondPartLength,
    targetVerticalOffset,
    targetHorizontalOffset,
    invertedLegs,
    master,
  ) {
    this.position = createVector(x, y);
    let positionLeftX = (-size / 2) * cos(angle);
    let positionRightX = -positionLeftX;
    let positionY = (size / 2) * sin(angle);
    this.limbLength = firstPartLength;

    this.firstPartLength = firstPartLength;
    this.secondPartLength = secondPartLength;

    this.legSpeed = legSpeed;

    // keep a reference for the legs movement logic
    this.targetHorizontalOffset = targetHorizontalOffset;
    this.targetVerticalOffset = targetVerticalOffset;

    // set up left leg
    this.leftLeg = new Limb(
      createVector(x + positionLeftX, y + positionY),
      3,
      firstPartLength,
      secondPartLength,
      -angle,
    );
    let leftTargetOffset = createVector(positionLeftX, positionY);
    // leftTargetOffset.setMag(this.leftLeg.totalLength / 2);
    let leftTarget = createVector(
      x + leftTargetOffset.x - targetHorizontalOffset,
      y + leftTargetOffset.y + targetVerticalOffset,
    );
    this.leftLeg.target = leftTarget.copy();
    this.leftNextTarget = leftTarget.copy();

    // set up right leg
    this.rightLeg = new Limb(
      createVector(x + positionRightX, y + positionY),
      3,
      firstPartLength,
      secondPartLength,
      angle,
    );

    let rightTargetOffset = createVector(positionRightX, positionY);
    let rightTarget = createVector(
      x + rightTargetOffset.x + targetHorizontalOffset,
      y + rightTargetOffset.y + targetVerticalOffset,
    );
    this.rightLeg.target = rightTarget.copy();
    this.rightNextTarget = rightTarget.copy();

    this.LEFT = 0;
    this.RIGHT = 1;
    this.nextLeg = invertedLegs ? this.LEFT : this.RIGHT;
    this.defaultLeg = invertedLegs ? this.LEFT : this.RIGHT;
    this.otherLegs = [];
    this.master = master;
  }

  draw() {
    this.leftLeg.draw();
    this.rightLeg.draw();
  }

  moveLegs(dx, dy) {
    let movement = createVector(dx, dy);

    this.leftNextTarget.add(movement);
    this.rightNextTarget.add(movement);
    this.leftLeg.root.add(movement);
    this.rightLeg.root.add(movement);

    if (this.nextLeg === this.LEFT) {
      if (this.leftLegMoveCheck()) {
        let leftTargetJustified = this.leftLegFindNextPosition(dx, dy);
        this.leftLeg.target = leftTargetJustified.copy();
        this.nextLeg = -1;
        setTimeout(() => {
          this.nextLeg = this.RIGHT;
        }, this.legSpeed);
      }
    } else if (this.nextLeg === this.RIGHT) {
      if (this.rightLegMoveCheck()) {
        let rightTargetJustified = this.rightLegFindNextPosition(dx, dy);
        this.rightLeg.target = rightTargetJustified.copy();
        this.nextLeg = -1;
        setTimeout(() => {
          this.nextLeg = this.LEFT;
        }, this.legSpeed);
      }
    }
    // // debugging purposes
    // this.DebugLegMovement(dx, dy);
  }

  DebugLegMovement(dx, dy) {
    push();
    fill("red");
    circle(this.leftNextTarget.x, this.leftNextTarget.y, 20);
    circle(this.rightNextTarget.x, this.rightNextTarget.y, 20);
    fill("green");
    let rightLegNextPositionDebug = this.rightLegFindNextPosition(dx, dy);
    let leftLegNextPositionDebug = this.leftLegFindNextPosition(dx, dy);
    circle(leftLegNextPositionDebug.x, leftLegNextPositionDebug.y, 20);
    circle(rightLegNextPositionDebug.x, rightLegNextPositionDebug.y, 20);
    pop();
  }

  leftLegFindNextPosition(dx, dy) {
    let movementVectorMagnitude = mag(dx, dy);
    if (movementVectorMagnitude === 0) return this.leftNextTarget.copy();

    let horizontalComponent = dx / movementVectorMagnitude;
    let verticalComponent = dy / movementVectorMagnitude;

    let leftTargetCorrected = this.leftNextTarget.copy();
    leftTargetCorrected.x +=
      horizontalComponent *
      (dx < 0
        ? this.leftLeg.totalLength - this.targetHorizontalOffset // put the step as far as possible
        : this.targetHorizontalOffset); // put the step at the should level (beneath the spider)

    leftTargetCorrected.y +=
      verticalComponent *
      (dy > 0
        ? this.leftLeg.totalLength - this.targetVerticalOffset
        : this.firstPartLength -
          this.secondPartLength +
          this.targetVerticalOffset); // this.firstPartLength - this.secondPartLength makes it easy for the spider to reach that position + this.vertical offset to make it at least the position of the body
    // make a drawing to see it
    return leftTargetCorrected;
  }

  rightLegFindNextPosition(dx, dy) {
    let movementVectorMagnitude = mag(dx, dy);

    if (movementVectorMagnitude === 0) return this.rightNextTarget.copy();

    let horizontalComponent = dx / movementVectorMagnitude;
    let verticalComponent = dy / movementVectorMagnitude;

    let rightTargetCorrected = this.rightNextTarget.copy();

    rightTargetCorrected.x +=
      horizontalComponent *
      (dx > 0
        ? this.rightLeg.totalLength - this.targetHorizontalOffset // put the step as far as possible
        : this.targetHorizontalOffset); // put the step at the should level (beneath the spider)

    rightTargetCorrected.y +=
      verticalComponent *
      (dy > 0
        ? this.rightLeg.totalLength - this.targetVerticalOffset
        : this.firstPartLength -
          this.secondPartLength +
          this.targetVerticalOffset); // this.firstPartLength - this.secondPartLength makes it easy for the spider to reach that position + this.vertical offset to make it at least the position of the body
    return rightTargetCorrected;
  }

  leftLegMoveCheck() {
    let leftHand =
      this.leftLeg.segments[this.leftLeg.segments.length - 1].position;
    let rightHand =
      this.rightLeg.segments[this.rightLeg.segments.length - 1].position;
    let leftShoulder = this.leftLeg.segments[0].position;
    let rightShoulder = this.rightLeg.segments[0].position;
    return (
      abs(leftHand.x - leftShoulder.x) > this.limbLength * 1.9 ||
      leftShoulder.x - leftHand.x < this.limbLength / 5 ||
      this.rightLeg.target.dist(rightHand) > this.limbLength / 5 ||
      this.rightLeg.target.y > this.position.y + this.limbLength / 2
    );
  }

  rightLegMoveCheck() {
    let leftHand =
      this.leftLeg.segments[this.leftLeg.segments.length - 1].position;
    let rightHand =
      this.rightLeg.segments[this.rightLeg.segments.length - 1].position;
    let leftShoulder = this.leftLeg.segments[0].position;
    let rightShoulder = this.rightLeg.segments[0].position;
    return (
      rightShoulder.x - rightHand.x > this.limbLength / 10 ||
      rightHand.x - rightShoulder.x > this.limbLength * 1.9 ||
      this.leftLeg.target.y > this.position.y + this.limbLength / 2 ||
      this.leftLeg.target.dist(leftHand) > this.limbLength / 5
    );
  }
}
