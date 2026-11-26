// Traffic Simulation Assignment
// Hyunjin Wang
// 10/20/2026

let eastbound = [];
let westbound = [];
let type;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  
}

function draw() {
  background(255);
  drawRoad();
  for(n of eastbound){
    n.action();
  }
  for(l of westbound){
    l.action();
  }

}

function drawRoad() {
  let x = 0;
  fill(0);
  rect(0, height / 2 - 250, width, 500);
  fill(255);
  for (let i = 0; i < width; i += 20) {
    rect(x, height / 2 + 2.5, 20, 5);
    x = x + 40;
  }
}

function mousePressed() {

  if (mouseButton.left && keyIsPressed && keyCode === 16) {
    print("lol");
    westbound.push(new Car(100, random(height *0.2, height * 0.4), 0));
  }
  else if(mouseButton.left){
    eastbound.push(new Car(0, random(height /2, height +260), 1));
  }


  if (mouseButton.center) {
    eastbound.pop();
    westbound.pop();
  }
}


class Car {

  constructor(x, y, direction) {
    this.x = x; this.y = y;
    // this.cWidth = 20; this.cHeight = 5;
    // this.tWidth = 30; this.tHeight = 20;
    this.c = color(random(255), random(255), random(255));

    this.xTime = 0; this.xSpeed = 10;
    this.timeShift = 1; this.maxSpeed = 1;

    this.direction = direction;
    this.type = round(random(0,1));
  }

  display() {
    
    if (this.type === 0) {
      fill(255);
      rect(this.x + 10, this.y - 10, 35, 20);
      rect(this.x + 105, this.y - 10, 35, 20);
      rect(this.x + 10, this.y + 50, 35, 20);
      rect(this.x + 105, this.y + 50, 35, 20);
      rect(this.x, this.y, 150, 60);

    }
    if (this.type === 1) {
      rect(this.x + 10, this.y - 10, 35, 20);
      rect(this.x + 105, this.y - 10, 35, 20);
      rect(this.x + 10, this.y + 50, 35, 20);
      rect(this.x + 105, this.y + 50, 35, 20);
      rect(this.x, this.y, 150, 60);
    }

  }

  move() {
    if (this.direction === 0) {
      this.x += this.xSpeed;
      if(this.x > width){
        this.x = 0;
      }
    }

    if (this.direction === 1) {
      this.x -= this.xSpeed;
      if(this.x < 0){
        this.x = width;
      }
    }
  }

  speedUp() {

  }

  speedDown() {

  }

  changeColor() {
    fill(this.c);
  }

  action() {
    this.move();
    this.display();
  }
}