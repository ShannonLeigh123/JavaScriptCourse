const num1 = document.getElementById("num1");
const orNum1 = num1.textContent;
function numberFunction() {
    let x = 3.14;
    let y = 3;
    document.getElementById("num1").innerHTML = x + "<br>" + y;
}
function resetNumberFunction() {
    num1.textContent = orNum1;
}

const num2 = document.getElementById("num2");
const orNum2 = num2.textContent;
function expoFunction() {
    let a = 123e5;
    let b = 123e-5;
    document.getElementById("num2").innerHTML = a + "<br>" + b;
}
function resetExpoFunction() {
    num2.textContent = orNum2;
}

const num3 = document.getElementById("num3");
const orNum3 = num3.textContent;
function integerPrecisionFunction() {
    let d = 99999999999999;
    let e = 9999999999999999;
    document.getElementById("num3").innerHTML = "Accurate: " + d + "<br>Inaccurate: " + e;
}
function resetIntegerPrecisionFunction() {
    num3.textContent = orNum3;
}

const num4 = document.getElementById("num4");
const orNum4 = num4.textContent;
function floatingPrecisionFunction() {
    let f = 0.2 + 0.1;
    document.getElementById("num4").innerHTML = "0.2 + 0.1 = " + f;
}
