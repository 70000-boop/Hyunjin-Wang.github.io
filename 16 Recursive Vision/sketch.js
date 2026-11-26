// Recursive Imagery
// Hyunjin Wang
// Nov 24, 2026



async function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
}

function  concentric(x, y, d) {
  circle(x, y, d);
  if (d > 10) {// recurssive case
    concentric(x, y, d / 1.01);
  }
  //implicit base case
  // if d =< 10, end function and unravel
}

function draw() {
  background(220);
  // concentric(width / 2, height / 2, width);
  circleFractal(width/2, height/2, width/2);
}

function circleFractal(x,y,d){
  circle(x,y,d);
  if(d>1){
    circleFractal(x - d/2, y, d/2);
    circleFractal(x + d/2, y, d/2);
    circleFractal(x ,y - d/0.5, d/2);
    circleFractal(x ,y + d/0.5, d/2);
  }
  // implicit base case (d= )
}
