let age = 18;
let text = "You can Not drive!";

if (age >= 18) {
  text = "You can drive!";
}

document.getElementById("demo").innerHTML = text;

if (new Date().getHours() < 18) {
  document.getElementById("demo1").innerHTML = "Good day!";
}

let yourAge = 16;
let yourText = "You can NOT drive!";
let yourCountry = "USA";

if (yourCountry == "USA") {
  if (yourAge >= 16) {
    yourText = "You can get behind the wheel!";
  }
}
document.getElementById("demo3").innerHTML = yourText

let myAge = 15;
let myCountry = "USA";
let myText = " You can NOT drive today fucktard";

if (myCountry = "USA" && myAge >= 16) {
  myText = "You may drive, but can you?";
}
document.getElementById("demo4").innerHTML = myText;

const hour = new Date().getHours();
let greeting;
if (hour < 18) {
  greeting = "Good day";
  }
else {
  greeting = "Good evening";
  }
document.getElementById("demo5").innerHTML = greeting;

const time = new Date().getHours();
let greetings;
if (time < 10) {
  greetings = "Good morning";
} else if (time < 20) {
  greetings = "Good day";
} else {
  greetings = "Good evening";
}
document.getElementById("demo6").innerHTML = greeting;

let texts;
if (Math.random() < 0.5) {
  texts = "<a target='_blank' href='https://w3schools.com'>Visit W3Schools</a>";
} else {
  texts = "<a target='_blank' href='https://wwf.org'>Visit WWF</a>";
}
document.getElementById("demo7").innerHTML = texts;

// Ternary Operator ? if  : else
let theAge = 16;
let theText = (theAge < 18) ? "Minor" : "Adult";
document.getElementById("demo8").innerHTML = theText;

let price = 10;
let isMember = true;
let discount = isMember ? 0.2 : 0;
let totalAmt = 10 - (price * discount);
document.getElementById("demo9").innerHTML= "The price is " + totalAmt;

let day;
let date = new Date().getDay();
switch (date) {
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
document.getElementById("demo10").innerHTML = "Today is " + day;

let defaultText;
switch (new Date().getDay()) {
  case 6:
    defaultText = "Today is Saturday";
    break;
  case 0:
    defaultText = "Today is Sunday";
    break;
  default:
    defaultText = "Looking forward to the weekend";
}
document.getElementById("demo11").innerHTML = defaultText;

let ccbText;
switch (new Date().getDate()) {
  case 4:
  case 5:
    ccbText = "Soon it is the Weekend";
    break;
  case 0:
  case 6:
    ccbText = "It's finally the Weekend!!!!";
    break;
  default:
    ccbText = "Looking forward to the Weekend";
}
document.getElementById("demo12").innerHTML = ccbText;

let x = "0";
switch (x) {
  case 0:
    tet = "Off";
    break;
  case 1:
    tet = "On";
    break;
  default:
    tet = "No value found";
}
document.getElementById("demo13").innerHTML = tet;

function booleanFunction() {
  const hours1 = new Date().getHours();
  let greeting1;
  if (hours1 < 18) {
    greeting1 = "Good day";}
  else {
    greeting1 = "Good evening";}
  document.getElementById("demo14").innerHTML = greeting1;
}

let loopText = "";
let i = 1;
while (i < 10) {
  loopText += i;
  i++;
}
document.getElementById("demo15").innerHTML = loopText;

document.getElementById("demo16").innerHTML = Boolean(10 > 9); // these two are the same
document.getElementById("demo17").innerHTML = (10 > 9);

document.getElementById("demo18").innerHTML =
"100 is " + Boolean(100) + "<br>" +
"3.14 is " + Boolean(3.14) + "<br>" +
"-15 is " + Boolean(-15) + "<br>" +
"'Hello' is " + Boolean("Hello") + "<br>" +
"'false' is " + Boolean(100) + "<br>" +
"(1 + 7 + 3.14) " + Boolean(1 + 7 + 3.14) + "<br>" +
"[] is " + Boolean([]) + "<br>" +
"{} is " + Boolean({});

let zero = 0;
let empStr = "";
let nullVal = null;
let falseVal = false;
let undefinedVal = undefined;
let nan = 10 / "Hello";

document.getElementById("demo19").innerHTML =
Boolean(zero) + "<br>" +
Boolean(empStr) + "<br>" +
Boolean(nullVal) + "<br>" +
Boolean(falseVal) + "<br>" +
Boolean(undefinedVal) + "<br>" +
Boolean(nan);

let xxx = false;
let yyy = new Boolean(false);
document.getElementById("demo20").innerHTML = typeof xxx + "<br>" + typeof yyy;
document.getElementById("demo21").innerHTML = (xxx===yyy);

let x22 = 6;
let y22 = 3;

document.getElementById("demo22").innerHTML =
(x22 < 10 && y22 > 1) + "<br>" +
(x22 < 10 && y22 < 1);

let x23 = 6;
let y23 = -3;
let z = (x23 > 0 || y23 > 0);
document.getElementById("demo23").innerHTML = z;

document.getElementById("demo24").innerHTML = (5 == 8);
document.getElementById("demo25").innerHTML = !(5 == 8);

let name26 = null;
let text26 = "missing";
let result26 = name26 ?? text26;
document.getElementById("demo26").innerHTML = "The name is " + result26;