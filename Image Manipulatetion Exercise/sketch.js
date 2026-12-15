// Nov / 16 / 2026 
// Hyunjin Wang
// Date

let chip, race, nuit, hand;

async function loadAssets() {
  chip = await loadImage("chip.jpg");
  race = await loadImage("race.jpg");
  nuit = await loadImage("nuit.jpg");
  hand = await loadImage("hand.jpg");
}

async function setup() {
  await loadAssets();
  // createCanvas(chip.width, chip.height);
  // createCanvas(race.width, race.height);
  createCanvas(nuit.width, nuit.height);
  // createCanvas(hand.width, hand.height);
  pixelDensity(1);
}

function draw() {
  background(220);
  // image(chip, 0, 0);
  // loadPixels();
  // winner();
  // updatePixels();

  // image(race, 0, 0);
  // loadPixels();
  // rightHalf();
  // updatePixels();

  image(nuit, 0, 0);
  loadPixels();
  avgInt();
  updatePixels();

  // image(hand, 0, 0);
  // loadPixels();
  // handM();
  // updatePixels();

}


function winner() {

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let r = getRed(x, y);
      let g = getGreen(x, y);
      let b = getBlue(x, y);

      if (b > g && b > r) {
        r = 0;
        g = 0;
        b = 255;
      }
      else if (r >= b && r >= g) {
        r = 255;
        g = 0;
        b = 0;

      }
      else {
        r = 0;
        g = 255;
        b = 0;
      }
      setPixel(x, y, r, g, b);
    }
  }

}

function rightHalf() {
  for (let x = width / 2; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let r = getRed(x, y);
      let g = getGreen(x, y);
      let b = getBlue(x, y);
      g = 0;
      setPixel(x, y, r, g, b);
    }
  }
}

function avgInt() {
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let avg = getAvg(x,y);
      let r = getRed(x, y);
      let g = getGreen(x, y);
      let b = getBlue(x, y);
      
      if(avg >= 205 && avg <= 255){
        r = 170; g = 230; b = 220;
      }
      else if(avg >= 155 && avg <= 204){
        r = 105;
        g = 150;
        b = 210;
      }
      else if(avg >= 105 && avg <= 154){
        r = 120;
        g = 180;
        b = 60;
      }
      else if(avg >= 55 && avg <= 104){
        r = 130;
        g = 30;
        b = 130;
      }
      else if(avg >= 0 && avg <= 54){
        r = 90;
        g = 10;
        b = 50;
      }
      setPixel(x,y,r,g,b);
    }
  }
}

function handM() {
  for (let x = width / 2; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let r = getRed(x, y);
      let g = getGreen(x, y);
      let b = getBlue(x, y);
      setPixel(width - x, y, r, g, b);
    }
  }
}

function fourB() {
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let r = getRed(x, y);
      let g = getGreen(x, y);
      let b = getBlue(x, y);
      setPixel(x, y, r, g, b);
    } 
  }
}


function getAvg(x, y) {
  let index = (y * width + x) * 4;
  let r = pixels[index];
  let g = pixels[index + 1];
  let b = pixels[index + 255];
  return int(r + g + b) / 3;

}

function getRed(x, y) {
  //return red component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index];
}

function getGreen(x, y) {
  //return Green component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index + 1];
}

function getBlue(x, y) {
  //return Blue component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index + 2];
}

function setPixelOneD(pos, r, g, b) {
  //pos → 1D location of pixel's red component
  //r,g,b → new color values (0-255) for that pixel
  pixels[pos] = r;
  pixels[pos + 1] = g;
  pixels[pos + 2] = b;
}

function setPixel(x, y, r, g, b) {
  //(x,y) > pixel location
  //r,g,b > color values
  let index = (y * width + x) * 4;
  setPixelOneD(index, r, g, b);
}