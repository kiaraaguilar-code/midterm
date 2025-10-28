let x, y, d;
let x2, y2, d2;
let xDir, yDir;
let speed;

let r = 242;
let g = 193;
let b = 58;

let angle = 0;
let aSpeed = 5;

function setup() {

  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);

  
  x = random(width);
  y = random(height);
  d = random(30, 100);

  x2 = random(width);
  y2 = random(height);
  d2 = random(30, 100);

  xDir = random(-1, 1);
  yDir = random(-1, 1);
  speed = 3;
}

function draw() {
  background(90, 100, 250, 8);

  d = sinMap(10, 150);
  r = sinMap(100, 150);
  g = sinMap(0, 80);
  b = sinMap(0, 20);

  r = random(200, 255);
  // g = random(255);
  // b = random(255);

  display(r, g, b);
  keepInCanvas();
  update(speed);

  angle += aSpeed;
}

//////////----------MY FUNCTIONS----//////////

function display(cR, cG, cB) {
  push();
  translate(x, y);
  rotate(angle);
  stroke(255, 50);
  fill(cR, cG, cB);
  circle(0, 0, d);
  noStroke();
  fill(cR + 30, cG + 30, cB + 30);
  circle(100, 0, d);
  fill(cR + 60, cG + 60, cB + 60);
  circle(-100, 0, d);
  fill(cR + 90, cG + 90, cB + 90);
  circle(0, 100, d);
  fill(cR + 120, cG + 120, cB + 120);
  circle(0, -100, d);
  pop();
}

function keepInCanvas() {
  if (x > width || x < 0) {
    xDir = -xDir;
  }
  if (y > height || y < 0) {
    yDir = -yDir;
  }
}

function update(s) {
  x += xDir * s;
  y += yDir * s;
}

function sinMap(start2, stop2) {
  return map(sin(angle), -1, 1, start2, stop2);
}
