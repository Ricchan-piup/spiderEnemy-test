let limb = null;
let creature = null;

let creatures = [];

let spiderMaxSpeedSlider;

async function setup() {
  createCanvas(windowWidth, windowHeight);

  limb = new Limb(createVector(width / 2, height), 8, 200);

  // the last two parameters modify where the body is positioned compared to the legs during rest posiiton
  creature = new Creature(width / 2, height / 2, 50, 200, 50, 50, 40, 50);

  spiderMaxSpeedSlider = createSlider(10, 100, 50, 1);
  spiderMaxSpeedSlider.position(20, 20);
  spiderMaxSpeedSlider.size(200);

  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      let size = random(10, 60);
      let firstPartLength = random(10, 100);
      let secondPartLengthLength = random(10, 100);

      let totalLength = firstPartLength + secondPartLengthLength;

      //TODO: refactor this
      // big spider have longer slow steps, small spiders faster small ones
      // this makes some of the targets unreachable but creates more kinds of spiders
      let targetVerticalOffset = random(
        0,
        (secondPartLengthLength + firstPartLength) * 0.9,
      );
      let targetHorizontalOffset;

      let max = sqrt(
        sq(firstPartLength + secondPartLengthLength) - sq(targetVerticalOffset),
      );
      // this constrain is made so that only spider that have their body higher than their legs can be made
      if (firstPartLength > secondPartLengthLength) {
        let min = sqrt(
          sq(firstPartLength) -
            sq(secondPartLengthLength - targetVerticalOffset),
        );
        targetHorizontalOffset = random(min, max);
      } else {
        targetHorizontalOffset = random(0, max);
      }

      // this gives more realistic but a little less interesting spiders
      // let theta = random(0, PI / 2);
      // targetHorizontalOffset =
      //   (secondPartLengthLength + firstPartLength) * cos(theta);
      // targetVerticalOffset =
      //   (secondPartLengthLength + firstPartLength) * sin(theta);

      creatures.push(
        new Creature(
          200 * i,
          200 + 100 * j,
          size,
          0,
          firstPartLength,
          secondPartLengthLength,
          targetVerticalOffset,
          targetHorizontalOffset,
        ),
      );
    }
  }
}

function draw() {
  background(180);

  for (let creature of creatures) {
    creature.draw();
  }
}

/**
 * I used this to debug the attack animation, uncomment it if you wish to see the effect
 */
// function mouseClicked() {
//   let target = createVector(mouseX, mouseY);
//   creature.attack(target, 0.2);
//   for (let creature of creatures) {
//     creature.attack(target, 0.2);
//   }
