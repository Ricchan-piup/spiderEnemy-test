class Creature {
  constructor(
    x,
    y,
    size,
    legSpeed,
    firstPartLength,
    secondPartLength,
    targetVerticalOffset,
    targetHorizontalOffset,
  ) {
    this.position = createVector(x, y);
    this.velocity = createVector(5, 0);
    this.acceleration = createVector(0, 0);
    this.maxSpeed = 30;
    this.maxForce = 0.1;
    this.wanderingAngle = 0;

    this.size = size;

    this.legs = [];

    // this.legs.push(new PairOfLegs(x, y, size, 30, (2 * PI) / 6, true));
    // this.legs.push(new PairOfLegs(x, y, size, 30, PI / 6, false));

    this.masterLegs = new PairOfLegs(
      x,
      y,
      size,
      -PI / 3,
      legSpeed,
      firstPartLength,
      secondPartLength,
      targetVerticalOffset,
      targetHorizontalOffset,
      false,
      true,
    );

    this.masterLegs.slaveLegs.push(
      new PairOfLegs(
        x,
        y,
        size,
        -PI / 6,
        legSpeed,
        firstPartLength,
        secondPartLength,
        targetVerticalOffset,
        targetHorizontalOffset,
        true,
        false,
      ),
    );
    this.masterLegs.slaveLegs.push(
      new PairOfLegs(
        x,
        y,
        size,
        0,
        legSpeed,
        firstPartLength,
        secondPartLength,
        targetVerticalOffset,
        targetHorizontalOffset,
        false,
        false,
      ),
    );
    this.masterLegs.slaveLegs.push(
      new PairOfLegs(
        x,
        y,
        size,
        PI / 6,
        legSpeed,
        firstPartLength,
        secondPartLength,
        targetVerticalOffset,
        targetHorizontalOffset,
        true,
        false,
      ),
    );

    this.limbLength = firstPartLength;
  }

  update() {
    this.acceleration.mult(0);
    let randomMovement = this.wandering();
    randomMovement.mult(100);
    this.acceleration.add(randomMovement);

    // Helps debugging:

    // this.velocity.mult(0);
    // if (keyIsDown(UP_ARROW)) {
    //   this.velocity.y -= this.maxSpeed;
    // }
    // if (keyIsDown(DOWN_ARROW)) {
    //   this.velocity.y += this.maxSpeed;
    // }

    // if (keyIsDown(LEFT_ARROW)) {
    //   this.velocity.x -= this.maxSpeed;
    // }
    // if (keyIsDown(RIGHT_ARROW)) {
    //   this.velocity.x += this.maxSpeed;
    // }

    this.velocity.add(this.acceleration.mult(1 / deltaTime));
    this.velocity.setMag(this.maxSpeed);
    let movement = p5.Vector.mult(this.velocity, 1 / deltaTime);

    let dx = movement.x;
    let dy = movement.y;
    this.masterLegs.moveLegs(dx, dy);
    this.position.add(movement);
  }

  draw() {
    this.update();
    circle(this.position.x, this.position.y, this.size);
    this.masterLegs.draw();
    // for (let legs of this.legs) {
    //   legs.draw();
    // }
    // push();
    // fill("red");
    // circle(this.leftNextTarget.x, this.leftNextTarget.y, 20);
    // circle(this.rightNextTarget.x, this.rightNextTarget.y, 20);
    // pop();
  }

  /**
   * Compute and return a noise vector to be added to acceleration
   *
   * @returns a vector that adds smooth noise to the boid movement
   */
  wandering() {
    let angularAcceleration = random(-0.5, 0.5);
    this.wanderingAngle += angularAcceleration;
    let direction = p5.Vector.setMag(this.velocity, 50);
    // do something
    let nextPosition = p5.Vector.add(this.position, direction);
    let noise = createVector(
      10 * cos(this.wanderingAngle),
      10 * sin(this.wanderingAngle),
    );
    let recalculatedNextPosition = p5.Vector.add(nextPosition, noise);
    // use the following to debug
    let desiredVelocity = p5.Vector.sub(
      recalculatedNextPosition,
      this.position,
    ).setMag(this.velocity.mag());
    let steering = p5.Vector.sub(desiredVelocity, this.velocity);
    steering.limit(this.maxForce);

    push();
    noFill();
    circle(nextPosition.x, nextPosition.y, 50);
    line(
      nextPosition.x,
      nextPosition.y,
      recalculatedNextPosition.x,
      recalculatedNextPosition.y,
    );
    line(
      this.position.x,
      this.position.y,
      this.position.x + desiredVelocity.x,
      this.position.y + desiredVelocity.y,
    );
    circle(nextPosition.x, nextPosition.y, 10);
    pop();

    return steering;
  }
}
