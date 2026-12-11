// java_operators.html

// Assign the value 5 to x
let x =5;
// Assign the value 3 to y
let y = 3;
// Assign the value x + y to z
let z = x + y;
document.getElementById("assign-oper").innerHTML = "Adding x & y comes to " + z;

let a = 99;
let b = 109;
let c = a * b;
document.getElementById("multi").innerHTML = "Multiplying a + b comes to " + c;

let n = 3;
let ex = (100 + 64 ) * n;
document.getElementById("expression").innerHTML = ex;

let text1 = "Jack";
let text2 = "Bean";
let text3 = text1 + " " + text2;
document.getElementById("str-oper").innerHTML = text3;
// Concatenate strings with the + operator
let text8 = "What a craptastic ";
text8 += "and long day";
document.getElementById("concat").innerHTML = text8;
// Concatenate numbers and text and you get a string
let j = 5 + 5;
let k = 5 + "5";
let l = "Hello" + 5;
document.getElementById("concat2").innerHTML =
j + "<br>" + k + "<br>" + l;

let p = 7;
document.getElementById("comparison").innerHTML = (p > 8);

let text11 = "A";
let text22 = "B";
let result = text11 < text22;
document.getElementById("mix").innerHTML = "Is A less than B? " + result;

let aa = 10;
let bb = 20;
let xx = 100 + 50; // literals
let yy = aa + bb;  // variables
let zz = (9 + 5) * xx; // expression
document.getElementById("aoo").innerHTML = xx;
document.getElementById("aooo").innerHTML = yy;
document.getElementById("aoooo").innerHTML = zz;

// Incrementing
let xxx = 50;
xxx++;
let yyy = xxx;
document.getElementById("increm").innerHTML = "50 + 1 = " + yyy;

let minus = 100;
minus--;
let equals = minus;
document.getElementById("decrem").innerHTML = "100 - 1 = " + equals;

let expo = 8;
let total = expo ** 2;
document.getElementById("exponent").innerHTML = "8 squared = " + total +
  ", using exponent (**).";


let expos = 5;
let amount = Math.pow(expos,2);
document.getElementById("Math.pow").innerHTML = "5 squared = " + amount +
", using Math.pow().";

let word = "Is There anybody out there....";
document.getElementById("assone").innerHTML = word;

let words = "Howdy";
words += " Ladies";
document.getElementById("asstwo").innerHTML = words;

let log1 = true;
let log2 = log1 &&= 10;
document.getElementById("logic").innerHTML = "The value of log2 is " + log2;

let log10 = false;
let log101 = log10 ||= 10;
document.getElementById("logic2").innerHTML =
"The first value was false so the seconde value is displayed: " + log101;

let log20 = true;
let log202 = log20 ||= 10;
document.getElementById("logic3").innerHTML =
"The first value is true so The value of log202  is " + log202;

let null1;
null1 ??= 10;
document.getElementById('null').innerHTML = "null1 is: " + null1;

let tspr = "123456";
let min = Math.min(...tspr);
let max = Math.max(...tspr);
document.getElementById("spread").innerHTML =
"Minimum is: " + min + "<br>Maximum is: " + max;

let tet1 = "20";
let tet2 = "5";
let rst = tet1 < tet2;
document.getElementById("comp1").innerHTML = "Is 20 less than 5? " + rst;

let text120 = "A";
let text220 = "B";
let rsts = text120 < text220;
document.getElementById("comp2").innerHTML = "Is A less than B? " + rsts;

function ageFunction() {
  let voteable;
  let age = Number(document.getElementById("your-age").value);
  if (isNaN(age)) {
    voteable = "Input is not a number";
  }
  else {
      voteable = (age < 18) ? "Too young" : "Old enough";
  }
  document.getElementById("ageFun").innerHTML = voteable + " to vote";
}