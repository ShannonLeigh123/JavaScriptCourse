
// These variables will allow the reset 
const ss1 = document.getElementById("ss1");
const originalSS1 = ss1.textContent;

function indexOfFunction() {
    let text1 = "Please locate where 'locate' occurs!";
    let index1  = text1.indexOf("locate");
    document.getElementById("ss1").innerHTML = index1;
}
// reset function using the declared variables
function resetIndexOfFunction() {
    ss1.textContent = originalSS1;
}

const ss2 = document.getElementById("ss2");
const originalSS2 = ss2.textContent;
function lastIndexOfFunction() {
    let text2 = "Please tell me the point of all this";
    let index2 = text2.lastIndexOf("point");
    document.getElementById("ss2").innerHTML = index2;
}

function resetLastInderOfFunction() {
    ss2.textContent = originalSS2;
}


const lin = document.getElementById("lin");
const originallin = lin.textContent;

function lastFunction() {
    let text3 = "Did you take the cat out of the mailbox?"
    let index3 = text3.lastIndexOf("cat");
    document.getElementById("lin").innerHTML = index3;
}

function resetLastFunction() {
    lin.textContent = originallin;
}


const ss3 = document.getElementById("ss3");
const originalSS3 = ss3.textContent;

function searchFunction() {
    let text = "Please locate where 'locate' occurs!";
    let index = text.search("locate");
    document.getElementById("ss3").innerHTML = index; 

}

function resetSearchFunction() {
    ss3.textContent = originalSS3;
}


const regEx = document.getElementById("regEx");
const originalRegEx = regEx.textContent;

function regExFunction() {
    let textReg = "Please find where 'locate o'ccurs";
    let indexReg = textReg.search(/locate o/);
    document.getElementById("regEx").innerHTML = indexReg;
}
function resetRexExFunction() {
    regEx.textContent = originalRegEx;
}

const ss4 = document.getElementById("ss4");
const originalSS4 = ss4.textContent;

function matchFunction() {
    let text4 = "The rain in SPAIN mainly falls in the plain";
    const arr4 = text4.match("ain");
    document.getElementById("ss4").innerHTML = arr4.length + " " + arr4;
}
// reg expression, text.match(/ain/); global, text.match(/ain/g); global case-insensitive, text.match(/ain/gi);
function resetMatchFunction() {
    ss4.textContent = originalSS4;
}

const ss44 = document.getElementById("ss44");
const originalSS44 = ss44.textContent;

function matchGRegFunction() {
    let text44 = "The rain in SPAIN mainly falls in the plain";
    const arr44 = text44.match(/ain/g);
    document.getElementById("ss44").innerHTML = arr44.length + " " + arr44;
}
// reg expression, text.match(/ain/); global, text.match(/ain/g); global case-insensitive, text.match(/ain/gi);
function resetMatchGRegFunction() {
    ss44.textContent = originalSS44;
}

const ss5 = document.getElementById("ss5");
const originalSS5 = ss5.textContent;
function matchAllFunction() {
    let text55 = "I adore my Cats. They can be real Cats,  little shitheads Cats sometimes";
    const iterator = text55.matchAll("Cats");
    document.getElementById("ss5").innerHTML = Array.from(iterator);
}

function resetMatchAllFunction() {
    ss5.textContent = originalSS5;
}

const ss6 = document.getElementById("ss6");
const originalSS6 = ss6.textContent;
function regExMatchFunction() {
    let text66 = "I love Cats. Cats Cats Cats and some more damn Cats.";
    const iterator1 = text66.matchAll(/Cats/g);
    document.getElementById("ss6").innerHTML = Array.from(iterator1);
}

function resetRegExMatchFunction() {
    ss6.textContent = originalSS6;
}

const ss7 = document.getElementById("ss7" );
const originalSS7 = ss7.textContent;
function includesFunction() {
    let text77 = "Hello whoever, welcome to the universe.";
    document.getElementById("ss7" ).innerHTML = text77.includes("whoever");
}

function resetIcludesFunction() {
    ss7.textContent = originalSS7;
}

const ss8 = document.getElementById("ss8");
const originalSS8 = ss8.textContent;
function startIncludeFunction() {
    let text88 = "Hello world, welcome to the unverse.";
    document.getElementById("ss8").innerHTML = text88.includes("world", 12);
}

function resetStartIncludeFunction() {
    ss8.textContent = originalSS8;
}

const ss9 = document.getElementById("ss9");
const originalSS9 = ss9.textContent;
function startsWithFunction() {
    let text99 = "Hello world, welcome the fucking universe weirdo";
    document.getElementById("ss9").innerHTML = text99.startsWith("Hello");
}

function resetStarsWithFunction() {
    ss9.textContent = originalSS9;
}

const ss10 = document.getElementById("ss10");
const originalSS10 = ss10.textContent;
function endsWithFunction() {
    let text100 = "Hello world, welcome the fucking universe weirdo";
    document.getElementById("ss10").innerHTML = text100.endsWith("weirdo");
}

function resetEndsWithFunction() {
    ss10.textContent = originalSS10;
}

const ss11 = document.getElementById("ss11");
const origianlSS11 = ss11.textContent;
function listStringReference() {
    let text111 = "at()	Returns an indexed character from a string"; 
    document.getElementById("ss11").innerHTML = text111;
}

function resetListStringReference() {
    ss11.textContent = origianlSS11;
}