let img, img2, img3, img4, img5, imgCopy;
let currentState = "default"; // keeps track of what to display
let typedWord = "";


function preload(){
  img = loadImage("IMG_8856.JPG");   // izzie in a box uploaded
  img2 = loadImage("IMG_8855.JPG");  // retreat in box
  img3 = loadImage("IMG_8859 2.JPG"); // jumping out
  img4 = loadImage("IMG_8860 2.JPG"); // izzie's gone
  img5 = loadImage("IMG_0876.png"); // transparent izzie
  imgCopy = loadImage("IMG_8860 2.JPG");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageCopy = img.get(); //copy image
  img.loadPixels();

}

function draw() {
  background(0);
  
  
  if (currentState === "default") {
    image(img, 0, 0, width, height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Help Izzie get out!!", width/2, height/2);
  } else if (currentState === "start") {
    image(img2, 0, 0, width, height);
  } else if (currentState === "pause") {
    image(img3, 0, 0, width, height);
  } else if (currentState === "start2") {
    image(img, 0, 0, width, height);
  } else if (currentState === "filtered"){
    image(img3, 0, 0, width, height);
    //filter(INVERT);
    let temp = img3.get();  
  temp.loadPixels();
  
  // invert colors (example filter)
  for (let i = 0; i < temp.pixels.length; i += 4){
    temp.pixels[i]   = 255 - temp.pixels[i];     // red
    //temp.pixels[i+1] = 255 - temp.pixels[i+1];   // green
    temp.pixels[i+2] = 255 - temp.pixels[i+2];   // blue
    // temp.pixels[i+3] is alpha, leave it alone
  }
  
  temp.updatePixels();
  image(temp, 0, 0, width, height);
    
    
  } else if (currentState === "stop") {
    image(img4,0,0,width,height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("Izzie's out!", width/2, height/2);
    image(img5, mouseX, mouseY, 100,120);
  }
    text(typedWord, 20, 40);
  
}

function mousePressed(){
  // simple toggle cycle for testing
  if (currentState === "default") {
    sendControlMessage("start");
  } else if (currentState === "start") {
    sendControlMessage("start2");
  } else if (currentState === "start2") {
    sendControlMessage("pause");
  } else if (currentState === "pause") {
    sendControlMessage("stop");
  } else if (currentState === "filtered"){
    sendControlMessage("pause");
  } else {
    sendControlMessage("default");
  }
}

function keyPressed() { 
  if (key === 's') { 
    sendControlMessage("pause"); // jump to state 2
  } else if (key === 'p') {
    sendControlMessage("pause");
  } else if (key === 'd') {
    sendControlMessage("default");
  } else if (key === 'f'){
    sendControlMessage("filtered");
  } else if (key === 'w'){
    let fs = fullscreen();
    fullscreen(!fs);
  }
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}

function sendControlMessage(msg) {
  // add all states explicitly
  if (msg === "start") {
    currentState = "start";
  } else if (msg === "start2") {
    currentState = "start2";
  } else if (msg === "pause") {
    currentState = "pause";
  } else if (msg === "stop") {
    currentState = "stop";
  } else if (msg === 'filtered'){
    currentState = "filtered";
  }
  else {
    currentState = "default";
  }
}

function keyTyped() {
  typedWord += key;
}

