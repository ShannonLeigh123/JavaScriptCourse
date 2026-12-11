const cars1 = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];
let text1 = "";
for (let  i=0; i < cars1.length; i++) {
  text1 += cars1[i] + "<br>";
}
document.getElementById("forLoop").innerHTML = "List of Cars: " + "<br>" + text1;

// declarrd outside the loop, the answer is 10.
let i2 = 5;
let text2 = "This is the answer: ";
for (i2 = 0; i2 < 10; i2++) {

}
document.getElementById("forLoop2").innerHTML = text2 + i2;

// declared inside the loop, the answer is 5.
let i3 = 5;
let text3 = "This is the answer: ";
for (let i3 = 0; i3 < 10; i3++) {
}
document.getElementById("forLoop3").innerHTML = text3 + i3;

// while loop
let text4 = "";
let j = 0;
while (j < 10) {
  text4 += "This is the number: " + j + "<br>";
  j++
}
document.getElementById("whileloop").innerHTML = text4;

let text5 = "";
let dw = 0;
do {
  text5 += "<br>The number is " + dw;
  dw++;
}
while (dw < 10);
document.getElementById("whileloop2").innerHTML = text5;

const carsTwo = ['bmw', 'volvo', 'saab', 'ford'];
let len1 = carsTwo.length;
let k = 2;
let text6 = "";
for (; k < len1; k++) {
  text6 += carsTwo[k] + "<br>";
}
document.getElementById("forLoop4").innerHTML = "Car List:" + "<br>" + text6;

// You can skip exp 1, if you do it before the loop, & exp 3 (incrementing) if you
//  do it inside the loop.
/*
const cars = ["BMW", "Volvo", "Saab", "Ford"];
let len = cars.length;
let i = 0;
let text = "";

for (; i < len; ) {
  text += cars[i] + "<br>";
  i++;
} */

// Create a loop that runs as long as i is less than 10, but increase i with 2 each time.
/*

let i = 0;
while (i < 10) {
  console.log(i);
  i = i+2;
}
0 2 4 6 8 10

*/

// Comparing for and while loops
  // the for loop
const trucks = ["Small-dick","Abuser","Megalomaniac","Short-Anxiety"];
let t = 0;
let tName = "";
for (;trucks[t];) {
  tName += trucks[t] + "<br>";
  t++;
}
document.getElementById("f-loop").innerHTML = tName;

  // the while loop
const boats = ["Small-dick","Abuser","Megalomaniac","Short-Anxiety"];
let b = 0;
let bName = "";
while (boats[b]) {
  bName += boats[b] + "<br>";
  b++;
}
document.getElementById("w-loop").innerHTML = bName;

// break keyword
let textBreak = "";
for (let it =0; it < 10; it++) {
  if (it === 3) { break; }
  textBreak += "The number is " + it + "<br>";
}
document.getElementById("loopBreak").innerHTML = textBreak;

let day;
switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
}
document.getElementById("loopSwitch").innerHTML = "Today is " + day;

let labels = "";
loop1: for (let o = 1; o <5; o++) {
  loop2: for (let p = 1; p < 5; p++) {
    if (o === 3) { break loop1;}
    labels += p + "<br>";
  }
}
document.getElementById("label").innerHTML = labels;

let textloop = "";

loop3: for (let j = 1; j < 5; j++) {
  loop4: for (let i = 1; i < 5; i++) {
    if (i === 3) { break loop4; }
    textloop += i + "<br>";
  }
}
document.getElementById("textpool").innerHTML = textloop;

let ctext = "";
for (let c = 1; c < 10; c++) {
  if (c === 3) { continue; }
  ctext += c*10 + "<br>";
}
document.getElementById("continue1").innerHTML = ctext;

let tex = "";

loop25: for (let j = 1; j < 5; j++) {
  loop26: for (let i = 1; i < 5; i++) {
    if (i === 3) { continue loop25; }
    tex += i + "<br>";
  }
}
document.getElementById("continue2").innerHTML = tex;




