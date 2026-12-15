function  additionFunc(a,b) {
    return a + b;
}

const fun1 = document.getElementById("fun1");
const originalFun1 = fun1.textContent;

function displayAddFunction() {
let sum1 = additionFunc(5,5);
let sum2 = additionFunc(10,10);
document.getElementById("fun1").textContent = `The sum of 5 + 5 is ${sum1} and the sum of 10 + 10 is ${sum2}.`;
}

function resetDisplayAddFunction() {
   fun1.textContent = originalFun1;
}

const fun2 = document.getElementById("fun2");
const originalFun2 = fun2.textContent;

function displayLocalVariables() {
    let text2 = "Outside: " + typeof carName;
    document.getElementById("fun20").innerHTML = text2;
    function localVarFunc() {
        let carName = "Jetson";
        let text2 = "Inside: " + typeof carName +
            ", " + carName;
        document.getElementById("fun2").innerHTML = text2;
    }
    localVarFunc();
}

function resetDisplayLocalVariables() {
    fun2.textContent = originalFun2;
}

function toCelsius(fahrenheit) {
    return (5/9) * (fahrenheit-32);
}
const fun3 = document.getElementById("fun3");
const originalFun3 = fun3.textContent;
function functionAsVariable() {
    let text3 = "The temperature is " + toCelsius(77) + " Celsius.";
    document.getElementById("fun3").innerHTML = text3;
}
function resetFunctionAsVariable() {
    fun3.textContent = originalFun3;
}

function greet(alias) {
    return "Howdy " + alias;    
}

const fun4 = document.getElementById("fun4");
const originalFun4 = fun4.textContent;
function functionFunction() {
    let text4 = greet("Jack A Black A Bean");
    document.getElementById("fun4").innerHTML = text4;
}
function resetFunctionFunction() {
    fun4.textContent = originalFun4;
}

function multiply(a,b) {
    return a * b;
}

const fun6 = document.getElementById("fun6");
const originalFun6 = fun6.textContent;
function displayMultiplicationFun() {
    let result = multiply(4,3);
    document.getElementById("fun6").innerHTML = "The result is " + result;
}

function resetDisplayMultiplicationFun() {
    fun6.textContent = originalFun6;
}


function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}

const fun5 = document.getElementById("fun5");
const originalFun5 = fun5.textContent;
function displayMultiplicationFun1() {
    let name = fullName("Bastian", "Leigh");
    document.getElementById("fun5").innerHTML = "My cat's name was " + name;

}
function resetDisplayMultiplicationFun1() {
    fun5.textContent = originalFun5;
}


function defaultParameterFunction(x, y = 10) {
    return x + y;
}

const fun7 = document.getElementById("fun7");
const originalFun7 = fun7.textContent;
function displayDefaultParameterFunction() {
    document.getElementById("fun7").innerHTML = defaultParameterFunction(5);
}
function resetDisplayDefaultParameterFunction() {
    fun7.textContent = originalFun7;
}

function ReturnStatementFunction(a,b) {
    return a / b;}

const fun8 = document.getElementById("fun8");
const originalFun8 = fun8.textContent;
function displayReturnStatementFunction() {
    let total = ReturnStatementFunction(250,15) * 100;
    document.getElementById("fun8").innerHTML = "The total is " + total;
}

function resetDisplayReturnStatementFunction() {
    fun8.textContent = originalFun8;
}