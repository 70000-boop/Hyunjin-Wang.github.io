//Hyunjin Wang
//Nov 27, 2026 
// Balloon Tree
let maxsize = 50;

let n = 5;
let scale = 15;


function setup() {
  createCanvas(windowWidth, windowHeight);

}
// change size of the ball
function keyPressed() {
  if (key === "x") {
    n++;
  }
  else if (key === "z" && n !== 0) {
    n--;
  }
}

function draw() {
  background(255);
  drawTree(width / 2, height, 90, 7);

}



function drawLine(x1, y1, x2, y2, depth) {
  //draw a line segment connecting (x1,y1) to (x2,y2)
  // stroke thickness of depth
  strokeWeight(depth);
  line(x1, y1, x2, y2);
  

}
function drawTree(x1, y1, angle, depth) {

  if (depth > 0) {
    let x2 = x1 + (cos(radians(angle)) * depth * scale);     //calculate endpoints of current branch
    let y2 = y1 - (sin(radians(angle)) * depth * scale);     //using trig ratios. Get shorter based on depth
    drawLine(x1, y1, x2, y2, depth);
    //for a 2-branch tree:
    drawTree(x2, y2, angle - mouseX * 0.05, depth - 1);
    drawTree(x2, y2, angle + mouseX * 0.05, depth - 1);
    //for 1 branch in the middle
    drawTree(x2, y2, angle, depth - 1);
    // if depth < 5 then fill random color 
    // and size and location of the generation 
    if (depth < 5) {
      fill(random(1, 255), random(1, 255), random(1, 255));
      drawLeaf(x2, y2, maxsize - (n - 10));
    }
  }
}
// for drawing circle
function drawLeaf(x, y, d) {
  circle(x, y, d);
}