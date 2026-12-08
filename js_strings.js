let answer1 = "It's alright";
let answer2 = "He is called Mr. Miyagi the cat";
let answer3 = 'She is called Ebby Girl Leigh, she is so pretty'
document.getElementById("str1").innerHTML =
answer1 + "<br>" + answer2 + "<br>" + answer3;

let text1 = `He's often called "Jack" Ah Black Ah Bean`;
document.getElementById("str2").innerHTML = text1;

let text2 = "QWERTYUIOPASDFGHJKLZXCVBNM";
document.getElementById("str-len").innerHTML = text2.length;

let text3 = "We are the so-called \"Vikings\" from the North.";
document.getElementById("escape-chr").innerHTML = text3;

document.getElementById("add-strs").innerHTML = "Hello " +
"Jack Ah Black Ah Bean";

let text4 =
`The quick
silver fox
jumps over
the fat cat`;
document.getElementById("multi").innerHTML = text4;

let firstName = "Bastian";
let lastName = "Leigh";
let greeting = `Welcome ${firstName} ${lastName}!`;
document.getElementById("temple").innerHTML = greeting;

let price = 10;
let VAT = 0.25;
let total = `Total: \$ ${(price * (1 + VAT)).toFixed(2)}`;
document.getElementById("express").innerHTML = total;

let header = "Template Strings";
let tags = ["template strings", "javascript", "es6"];
let html = `<h2>${header}</h2><ul>`;
for (const x of tags) {
    html += `<li>${x}</li>`;
}
document.getElementById("html-temp-str").innerHTML = html;

var text5 = "FUCK RIGHT ON OFF WORLD";
document.getElementById("meth1").innerHTML = text5.charAt(0);

let text6 = "Keep Fucking Right On Off World";
document.getElementById("meth2").innerHTML = text1.charCodeAt(0);

let text7 = "Learning the 5th programming language";
let code1 = text7.codePointAt(0);
document.getElementById("meth3").innerHTML = code1;

const atName = "W3Schools";
let letter1 = atName.at(2);
document.getElementById("meth4").innerHTML = letter1;

const nName = "JavaScript";
let letter2 = nName.at(-5);
document.getElementById("meth5").innerHTML = "This is the letter at the -5 index: " + letter2;
/*
const name = "W3Schools";
let letter = name.charAt(name.length-5);

document.getElementById("demo").innerHTML = letter;

Note: This would yield the same result as at()  but you have to use .length as well.
*/



let text11 = "Apple, Banana, Kiwi, Cherries, Dates";
let part = text11.slice(7, 13);
document.getElementById("meth7").innerHTML = part;

let text12 = "Apple, Banana, Kiwi, Cherries, Dates";
let part2 = text12.slice(7);
document.getElementById("meth8").innerHTML = part2;

let text13 = "Cat, Dog, Hamster, Ferret, Horse, Iguana, Parrot";
let part3 = text13.slice(-12);
document.getElementById("meth9").innerHTML = part3;

function funFunction() {
    let text8 = "Goodbye";
    let text9 = "Cruel World";
    let text10 = text8.concat(" ",text9);
    document.getElementById("meth6").innerHTML = text10;
}

let str10 = "Apple, Banana, Dates, Cherries";
document.getElementById("meth10").innerHTML= str10.substring(7,13);

let str14 = "Apple, Banana, Dates, Cherries";
document.getElementById("meth11").innerHTML = str14.substring(7);

let str15 = "Apple, Banana, Dates, Cherries";
document.getElementById("meth12").innerHTML = str15.substr(7,6);

function upperFunction() {
  let strUpper = document.getElementById("meth13").innerHTML;
  document.getElementById("meth13").innerHTML =
  strUpper.toUpperCase();
}

function lowerFunction() {
    let strLower = document.getElementById("meth14").innerHTML;
    document.getElementById("meth14").innerHTML =
    strLower.toLowerCase();
}

function trueFunction() {
   let text25 = "Goodbye Cruel Worlk!";
   let result25 = text25.isWellFormed();
   document.getElementById("meth15").innerHTML = result25; 
}

function falseFunction() {
    let text26 = "Hello world \uD800";
    let result26 = text26.isWellFormed();
    document.getElementById("meth16").innerHTML = result26;
}

function toWellFunction() {
    let text27 = "Hey Earth \uD800";
    let result27 = text1.toWellFormed();
    document.getElementById("meth17").innerHTML = result27;
}

function trimFunction() {
    let text28 = " '    Hello World!    ' ";
    let result28 = text28.trim();
    document.getElementById("meth18").innerHTML = result28;
}

function trimStartFunction() {
    let text29 = " '     Hello World!     '";
    let result29 = text29.trimStart();
    document.getElementById("meth19").innerHTML = result29;
}

function trimEndFunction() {
    let text30 = " '    Hello World!     '";
    let result30 = text30.trimEnd();
    document.getElementById("meth20").innerHTML = result30;
}

function padStartFunction() {
    let text31 = "5";
    let padded1 = text31.padStart(4,"0");
    document.getElementById("meth21").innerHTML = padded1;
}

function padEndFunction() {
    let text32 = "5";
    document.getElementById("meth22").innerHTML = text32.padEnd(4,"x");
}

function repeatFunction() {
    let text33 = "GOODBYE CRUEL World";
    let result33 = text33.repeat(3);
    document.getElementById("meth23").innerHTML = result33;
}

let text34 = "Please visit Microsoft....";
let newText34 = text34.replace("Microsoft.", "Cat Corner");
document.getElementById("meth24").innerHTML = newText34;

function exFunction() {
    let text35 = "Please visit Microsoft and Microsoft!";
    let newText35 = text35.replace(/Microsoft/g, "CatCountryCorner");
    document.getElementById("meth25").innerHTML = newText35;
}


const meth26 = document.getElementById("meth26");
const originalMeth26 = meth26.textContent;

function insensitiveFuncion() {
    let text36 = "Please visit Microsoft!";
    let newText36 = text36.replace(/MICROSOFT/i, "Cat Corner Crazy Lady Country");
    meth26.textContent = newText36;
    
}

function resetInsensitiveFunction() {
    meth26.textContent = originalMeth26;
}

const meth27 = document.getElementById("meth27");
const originalMeth27 = meth27.textContent;

function replaceAllFunction() {
    let text100 = "I adore cats. CATS are really easy to love. Cats are very popular";
    text100 = text100.replaceAll("CATS", "DOGS");
    text100 = text100.replaceAll("cats", "dogs");
    meth27.textContent = text100;

}

function resetReplaceAllFunction() {
    meth27.textContent = originalMeth27;
}

const meth28 = document.getElementById("meth28");
const originalMeth28 = meth28.textContent;
function regExReplacAll() {
    let text44 = "I love dogs. Dogs are very easy to love. Dogs are very popular";
    text44 = text44.replaceAll(/Dogs/g, "Cats");
    text44 = text44.replaceAll(/dogs/g, "cats");
    meth28.textContent = text44;

}

function resetregExReplacAll() {
    meth28.textContent = originalMeth28;
}

const meth29 = document.getElementById("meth29");
const originalMeth29 = meth29.textContent;
function strArrFunction() {
    let textFox = "Hi little 🥨 fox!";
    const myArr = textFox.split("");
    document.getElementById("meth29").innerHTML = JSON.stringify(myArr);

}

function resetStrArrFunction() {
    meth29.textContent = originalMeth29;
}

const meth30 = document.getElementById("meth30");
const originalMeth30 = meth30.textContent;
function split2Function() {
    let foxText = "The quick 🫒 brown fox.";
    const myArr2 = foxText.split(" ");
    document.getElementById("meth30").innerHTML = JSON.stringify(myArr2);
}

function resetSplit2Function() {
    meth30.textContent = originalMeth30;
}

const meth31 = document.getElementById("meth31");
const originalMeth31 = meth31.textContent;
function spreadFunction() {
    const text55 = "👨‍👩‍👧‍👦👨👨‍‍";
    const myArr3 = [...text55];
    document.getElementById("meth31").innerHTML = JSON.stringify(myArr3);
}

function resetSpreadFunction() {
    meth31.textContent = originalMeth31;
}

const meth32 = document.getElementById("meth32");
const originalMeth32 = meth32.textContent;
function segmenterFunction() {
    const text99 = "👨‍👩‍👧‍👦";
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    const myArr4 = Array.from(segmenter.segment(text99)).map(s => s.segment);
    document.getElementById("meth32").innerHTML = JSON.stringify(myArr4);
}

function resetSegmenterFunction() {
    meth32.textContent = originalMeth32;
}