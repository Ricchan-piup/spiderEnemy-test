class PairOfLegs {
  constructor(x, y, size, limbLength, angle, invertedLegs, master) {
    this.position = createVector(x, y);
    let positionLeftX = -size * cos(angle);
    let positionRightX = -positionLeftX;
    let positionY = size * sin(angle);
    this.limbLength = limbLength;

    // set up left leg
    this.leftLeg = new Limb(
      createVector(x + positionLeftX, y + positionY),
      3,
      limbLength,
      -angle,
    );
    let leftTargetOffset = createVector(positionLeftX, positionY);
    leftTargetOffset.setMag(50);
    let leftTarget = createVector(
      x + leftTargetOffset.x,
      y + leftTargetOffset.y,
    );
    this.leftLeg.target = leftTarget.copy();
    this.leftNextTarget = leftTarget.copy();

    // set up right leg
    this.rightLeg = new Limb(
      createVector(x + positionRightX, y + positionY),
      3,
      limbLength,
      angle,
    );

    let rightTargetOffset = createVector(positionRightX, positionY);
    rightTargetOffset.setMag(50);
    let rightTarget = createVector(
      x + rightTargetOffset.x,
      y + rightTargetOffset.y,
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
        }, 200);
      }
    } else if (this.nextLeg === this.RIGHT) {
      if (this.rightLegMoveCheck()) {
        let rightTargetJustified = this.rightLegFindNextPosition(dx, dy);
        this.rightLeg.target = rightTargetJustified.copy();
        this.nextLeg = -1;
        setTimeout(() => {
          this.nextLeg = this.LEFT;
        }, 200);
      }
    }
    // debugging purposes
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
    let leftTargetJustified = this.leftNextTarget.copy();
    if (dx !== 0) {
      leftTargetJustified.x +=
        dx > 0 ? this.limbLength / 3 : -this.limbLength / 1.5;
    }
    if (dy !== 0) {
      leftTargetJustified.y += dy > 0 ? this.limbLength : -this.limbLength / 2;
    }
    return leftTargetJustified;
  }

  rightLegFindNextPosition(dx, dy) {
    let rightTargetJustified = this.rightNextTarget.copy();
    if (dx !== 0) {
      rightTargetJustified.x +=
        dx < 0 ? -this.limbLength / 3 : this.limbLength / 1.5;
    }
    if (dy !== 0) {
      rightTargetJustified.y += dy > 0 ? this.limbLength : -this.limbLength / 2;
    }
    return rightTargetJustified;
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
