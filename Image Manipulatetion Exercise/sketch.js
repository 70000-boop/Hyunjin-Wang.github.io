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
  // createCanvas(nuit.width, nuit.height);
  createCanvas(hand.width, hand.height);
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

  // image(nuit, 0, 0);
  // loadPixels();
  // avgInt();
  // updatePixels();

  image(hand, 0, 0);
  loadPixels();
  handM();
  updatePixels();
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

// function avgInt() {
//   for (let x = 0; x < width; x++) {
//     for (let y = 0; y < height; y++) {
//       let r = getRed(x, y);
//       let g = getGreen(x, y);
//       let b = getBlue(x, y);
//       let avg = getAvg(x,y);
//       setPixel(x,y,avg,avg,avg);
//     }
//   }
// }

function handM() {
  for (let x = 0; x < width/2; x++) {
    for (let y = 0; y < height; y++) {
      let leftX = width-1-x;
      setPixel(leftX, y, r, g, b);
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