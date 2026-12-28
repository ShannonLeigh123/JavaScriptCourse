// Call a Timeout
setTimeout(myFunction, 3000);

// The callback function
function myFunction() {
  myDisplayer("Who in the hell knows");
}

// Function to display any text
function myDisplayer(text) {
  let demo = document.getElementById("demo");
  demo.innerHTML += text + "<br>";
}

function myDisplayer1(text) {
  let demo1 = document.getElementById("demo1"); 
  demo1.innerHTML += text + "<br>";
}


function myDisplayer2(text) {
  let demo2 = document.getElementById("demo2"); 
  demo2.innerHTML += text + "<br>";
}

myDisplayer1("Start");

setTimeout(function() {
  myDisplayer1("Timer");
}, 0);

myDisplayer1("End");



myDisplayer2("Begin");

setTimeout(function() {
    myDisplayer2("Timer");}, 3000);

myDisplayer2("Finish");




let timer;

function startTimer() {
  timer = setTimeout(function() {
  document.getElementById("demo1").innerHTML = "Finished";
  }, 5000);
}

function stopTimer() {
  clearTimeout(timer);
  document.getElementById("demo1").innerHTML = "Timer stopped";
}

setTimeout(function() {
  theDisplayer("Timer Finished");
}, 10000);

let i = 3e9;
while (--i > 0);

function theDisplayer(text) {
  let demo5 = document.getElementById("demo5");
  demo5.innerHTML += text + "<br>";
}

let ctimer;

function startCTimer() {
  ctimer = setTimeout(function() {
    document.getElementById("clear").innerHTML = "It's Over";
  }, 5000);
}

function stopCTimer() {
  clearTimeout(ctimer);
  document.getElementById("clear").innerHTML= "Timer Cleared Out";
}

function displayClear(text) {
  let clear = document.getElementById("clear");
  clear.innerHTML += text + "<br>";
}

setInterval(showTime, 1000);

function showTime() {
  const date = new Date();
  intervalDisplay(date.toLocaleTimeString());
}
 function intervalDisplay(text) {
  let setINT = document.getElementById("setINT");
  setINT.innerHTML = text;
}

let citimer;

function startClockFunction() {
  if (!citimer) {
    citimer = setInterval(showTime2, 1000);
  }
}

function showTime2() {
  const date = new Date();
  showTime2Displayer(date.toLocaleTimeString());
}

function stopClockFunction() {
  clearInterval(citimer);
  citimer = undefined;
}

function showTime2Displayer(text) {
  let clearINT = document.getElementById("clearINT");
  clearINT.innerHTML = text;
  
}


const button = document.getElementById("imgBtn");
const image = document.getElementById("image");
button.addEventListener("click", function() {
    if (image.style.display === "none") {
        image.style.display = "block";
        button.textContent = "Hide Image"; // Optional: updates button text
    }else {
        image.style.display = "none";
        button.textContent = "Show Image";
    }    
});

// Call for a timeout
setTimeout(showMessage, 2000, "Hello", "John");

function showMessage(greeting, name) {
  myDisplayerBlah(greeting + " " + name);
}

// Function to display any text
function myDisplayerBlah(text) {
  let demo66 = document.getElementById("demo66"); 
  demo66.innerHTML += text + "<br>";
}

let countdown;
function startCountDown() {
  clearInterval(countdown);
  let count = 25;
  countDisplay(count);
  countdown = setInterval(function () {
    count--;
    countDisplay(count);
    if (count === 0) {
      clearInterval(countdown);
      countDisplay("Finally Finished");
    }

  }, 1000);
}

function countDisplay(text) {
  let countdowns = document.getElementById("countdowns");
  countdowns.innerHTML = text;
}

const images = [
  "images/nebula (1).jpg",
  "images/nebula (2).jpg",
  "images/nebula (3).jpg",
  "images/nebula (4).jpg",
  "images/nebula (5).jpg",
  "images/nebula (6).jpg",
  "images/nebula (17).jpg",
  "images/nebula (8).jpg",
  "images/nebula (9).jpg",
  "images/nebula (10).jpg",
  "images/nebula (11).jpg",
  "images/nebula (12).jpg",

];
let index = 0;
let imgTimer;
function showNextSlide() {
  index = (index + 1) % images.length;
  document.getElementById("slide").src = images[index];
}

function startSlideShow() {
  if (!imgTimer) {
    imgTimer = setInterval(showNextSlide, 3000);
  }
}

function stopSlideShow() {
  clearInterval(imgTimer);
  imgTimer = undefined;
}