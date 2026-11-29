let limb = null;
let creature = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  limb = new Limb(createVector(width / 2, height), 8, 200);

  // the last two parameters modify where the body is positioned compared to the legs during rest posiiton
  creature = new Creature(width / 2, height / 2, 25, 150, 25, 25, 0, 25);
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
