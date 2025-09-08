let x_tower1, x_tower2, x_tower3;
let y_tower1, y_tower2, y_tower3;
let bird_radius = 25;
let score = 0;
let high_score = 0;
let speed_tower = 10;

function setup() {
  createCanvas(1500, 700);
  frameRate(60);

  x_tower1 = 1500;
  x_tower2 = 2000;
  x_tower3 = 2500;

  y_tower1 = random(140, 500);
  y_tower2 = random(140, 500);
  y_tower3 = random(140, 500);
}

function draw_tower(x, y) {
  strokeWeight(2);
  line(x, y, x, 100);
  line(x, y + 150, x, height);
}

function bird(x, y) {
  strokeWeight(1);
  fill(255);
  ellipse(x, y, bird_radius * 2, bird_radius * 2);

  // Wing
  stroke(0);
  line(x - bird_radius * 0.5, y, x, y);
  line(x - bird_radius * 0.5, y, x, y + bird_radius * 0.5);

  // Eye
  fill(0);
  ellipse(x + bird_radius * 0.4, y - bird_radius * 0.4, bird_radius / 3, bird_radius / 3);

  // Beak
  stroke(255, 200, 0);
  strokeWeight(5);
  line(x + bird_radius, y, x + bird_radius * 1.5, y + bird_radius * 0.3);
  line(x + bird_radius * 0.9, y + bird_radius * 0.5, x + bird_radius * 1.5, y + bird_radius * 0.3);
  strokeWeight(1);
}

function collision_detect(hitbox_y, bird_x, bird_y, tower_x) {
  if (abs(bird_x - tower_x) < bird_radius) {
    if (!(hitbox_y + 150 >= bird_y - bird_radius && hitbox_y <= bird_y + bird_radius)) {
      return true; // Collision
    }
  }
  return false;
}

function resetgame() {
  x_tower1 = 1500;
  x_tower2 = 2000;
  x_tower3 = 2500;

  y_tower1 = random(140, 500);
  y_tower2 = random(140, 500);
  y_tower3 = random(140, 500);

  score = 0;
  speed_tower = 10;
}

function update_score(tower_x, bird_x, bird_radius, speed) {
  if (tower_x < bird_x - bird_radius * 2 && tower_x >= bird_x - bird_radius * 2 - speed) {
    score += 1;
    if (speed_tower < 25) {
      speed_tower += 0.25;
    }
  }
}

function show_score() {
  fill(0);
  textSize(32);
  text("Score: " + score, 10, 30);
  text("High Score: " + high_score, 10, 70);
}

function draw() {
  let bird_x = width / 4;
  let bird_y = mouseY;

  if (bird_y < 125) {
    bird_y = 125;
  }
  if (bird_y > height - bird_radius) {
    bird_y = height - bird_radius;
  }

  if (score > high_score) {
    high_score = score;
  }

  background(200);
  stroke(0);
  strokeWeight(5);
  line(0, 100, width, 100);

  // Tower 1
  x_tower1 -= speed_tower;
  if (collision_detect(y_tower1, bird_x, bird_y, x_tower1)) {
    resetgame();
  }
  update_score(x_tower1, bird_x, bird_radius, speed_tower);
  if (x_tower1 < -100) {
    x_tower1 = width + 100;
    y_tower1 = random(140, 500);
  }
  draw_tower(x_tower1, y_tower1);

  // Tower 2
  x_tower2 -= speed_tower;
  if (collision_detect(y_tower2, bird_x, bird_y, x_tower2)) {
    resetgame();
  }
  update_score(x_tower2, bird_x, bird_radius, speed_tower);
  if (x_tower2 < -100) {
    x_tower2 = width + 100;
    y_tower2 = random(140, 500);
  }
  draw_tower(x_tower2, y_tower2);

  // Tower 3
  x_tower3 -= speed_tower;
  if (collision_detect(y_tower3, bird_x, bird_y, x_tower3)) {
    resetgame();
  }
  update_score(x_tower3, bird_x, bird_radius, speed_tower);
  if (x_tower3 < -100) {
    x_tower3 = width + 100;
    y_tower3 = random(140, 500);
  }
  draw_tower(x_tower3, y_tower3);

  bird(bird_x, bird_y);
  show_score();
}
