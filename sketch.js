let limb = null;
let creature = null;

let creatures = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  limb = new Limb(createVector(width / 2, height), 8, 200);

  // the last two parameters modify where the body is positioned compared to the legs during rest posiiton
  creature = new Creature(width / 2, height / 2, 25, 150, 50, 25, 15, 15);

  for (let i = 1; i <= 5; i++) {
    for (let j = 1; i <= 5; j++) {
      let size = random(10, 60);
      let legSpeed = random(75, 300);
      let;
    }
  }
}

function draw() {
  background(180);
  // limb.draw();
  creature.draw();
}

function mouseMoved() {
  limb.target.x = mouseX;
  limb.target.y = mouseY;
}
