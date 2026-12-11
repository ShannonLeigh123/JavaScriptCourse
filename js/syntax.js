// JavaScript for js_syntax2.html

let a, b, c; // Statement 1 Declaring 3 variables
a = 25; // Statement 2 Assigning Value
b = 36; // Statement 3 Assigning Value
c = a + b; // Statement 4 Assing sum of a and b to c
document.getElementById("state").innerHTML = "The value of c is " + c;

document.getElementById("state1").innerHTML = "Hello Everyone.";

let d, e, f;
d = 5; e = 6; f = d + e;
document.getElementById("state2").innerHTML = f + " Is The Answer";

document.getElementById('break').innerHTML = "I'm learning another coding language";

function codeBlocks() {
  document.getElementById("code").innerHTML = "It never ends.....";
  document.getElementById("block").innerHTML = "Infinite";
}

function jsVariables() {
  let x, y, z;
  x = 5;
  y = 6;
  z = x + y;
  document.getElementById("vars").innerHTML = "The value of z is " + z;
}

const h = 78;
const i = 87;
const j = h + i;
document.getElementById("con-vars").innerHTML = "The value of j is " + j;

const pi = 3.14;
let person = "John Wick";
let answer = 'Yes I am!';
document.getElementById("types").innerHTML = pi + "<br>" + person + "<br>" + answer;

// Redeclaring age, the result will be 99
var age = 12;
{
var age = 99;
}
document.getElementById("redeclare").innerHTML = "The Last value assigned, " + age + ", Is the value used.";

let q = 10;
{
let q = 2;
}
document.getElementById("redeclare-let").innerHTML = "The First value assigned, " + q + ", Is the value used.";

let r = 2;   // Allowed
{
let r = 3;   // Allowed
}
{
let r = 4;   // Allowed
}
document.getElementById("scope").innerHTML = "The First value assigned, " + r + ", Is the value used.";

// You can use a variable before it is declared
carName = "Volvo";
document.getElementById("hoisting").innerHTML = carName;
var carName;

// You can't use a let variable before it is declared
try {
  carName = "Saab";
  let carName = "Volvo";
}
catch(err) {
  document.getElementById("lethoisting").innerHTML = err;
}

// const variable cannot be changed or reassigned
try {
  const PI = 3.141592653589793;
  PI = 3.14;
}
catch (err) {
  document.getElementById("pi").innerHTML = err;
}

// Create Constant Array
const stars = ["Pulsar", "White Dwarf", "Red Giant", "Blue Giant", "G-Type"]
// Change the element
stars[0] = "Binary-Pulsar";
// Add an element
stars.push("Yellow-Dwarf(The Sun)");
// Display the array
document.getElementById("const-array").innerHTML = "This is my stars array: " + stars;

// Create const object
const star = {type:"White Dwarf", luminosity:"D (VII)", temperature:"8000K"};
// Change property
star.luminosity = "D";
// Add property
star.example = "Sirius B";
document.getElementById("const-objects").innerHTML = "The star type is " + star.type;

const  w = 10;
// Here x is 10

{
const w = 2;
// Here x is 2
}

// Here x is 10
document.getElementById("demo").innerHTML = "x is " + w;

document.getElementById("oper").innerHTML =
typeof "" + "<br>" +
typeof "Jack" + "<br>" +
typeof "Jack Bean" + "<br>" +
typeof 0 + "<br>" +
typeof 314 + "<br>" +
typeof 3.14 + "<br>" +
typeof (3) + "<br>" +
typeof (3 + 4);

let carName1 = "Volvo Whatever";
let carName2 = "Volvo BlahBlah";
let answer1 = "It's alright";
let answer2 = "He is called 'Johnny'";
let answer3 = 'He is called "Johnny"';
document.getElementById("str").innerHTML =
carName1 + "<br>" +
carName2 + "<br>" +
answer1 + "<br>" +
answer2 + "<br>" +
answer3;

let x = 5;
document.getElementById("bool1").innerHTML = (x == 8);
document.getElementById("bool2").innerHTML = (x != 8);
document.getElementById("bool3").innerHTML = (x >= 8);
document.getElementById("bool4").innerHTML = (x <= 8);

let carss = "";

document.getElementById("demo4").innerHTML =
"The value is: " + carss + "<br>" + "The type is: " + typeof carss;