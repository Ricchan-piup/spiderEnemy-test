let limb = null;
let creatures = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  limb = new Limb(createVector(width / 2, height), 8, 200);

  for (let i = 0; i < 1; i++) {
    for (let j = 0; j < 1; j++) {
      creatures.push(new Creature((i + 1) * 150, (j + 1) * 150, 20, 30));
    }
  }

  // creaturenew Creature(width / 2, height / 2, 20, 30);
  // creature = new Creature(width / 3, height / 3, 20, 30);
  // creature = new Creature(width / 4, height / 4, 20, 30);
  // creature = new Creature(width / 5, height / 5, 20, 30);
  // creature = new Creature(width / 6, height / 6, 20, 30);
}

function draw() {
  background(180);
  // limb.draw();
  for (let creature of creatures) {
    creature.draw();
  }
}

function mouseMoved() {
  limb.target.x = mouseX;
  limb.target.y = mouseY;
}
