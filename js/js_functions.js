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

function multi(a,b) {
    let x = a * b;
}

const fun9 = document.getElementById("fun9");
const originalFun9 = fun9.textContent;
function displayNoReturnFunction() {
    let result = multi(4,3);
    document.getElementById("fun9").innerHTML = "The product is " + result;
}
function resetDisplyNoReturnFunction() {
    fun9.textContent = originalFun9;
}

function checkAge(age) {
    if (age < 18) {
        return "Too Young sucka";
    }
    return "Access granted";
}

const fun10 = document.getElementById("fun10");
const originalFun10 = fun10.textContent;
function displayReturnEarlyFunction() {
    answer = checkAge(16);
    document.getElementById("fun10").innerHTML = answer;
}
function resetDisplayReturnEarlyFunction() {
    fun10.textContent = originalFun10;
}

function toFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

const fun11 = document.getElementById("fun11");
const originalFun11 = fun11.textContent;
function dispplayUpdatingHTML() {
    document.getElementById("fun11").innerHTML = toFahrenheit(87);
}
function resetDisplayUpdatingHTML() {
    fun11.textContent = originalFun11;
}

const fun12 = document.getElementById("fun12");
const originalFun12 = fun12.textContent;
function message() {
    let words = "That's because you are, That's because you are........."
    document.getElementById("fun12").innerHTML = words;
}
function resetMessage() {
    fun12.textContent = originalFun12;
}

function exponent(n, expo) {
    return n ** expo;
}

const fun14 = document.getElementById("fun14");
const originalFun14 = fun14.textContent;
function displayArgFunction1() {
    let result = exponent(5,5);
    document.getElementById("fun14").innerHTML = result;

}

function resetDisplayArgFunction1() {
    fun14.textContent = originalFun14;
}




function findMax() {
  let max = -Infinity;
  for(let i = 0; i < arguments.length; i++) {
    if (arguments[i] > max) {
      max = arguments[i];
    }
  }
  return max;
} 

const fun15 = document.getElementById("fun15");
const orginalFun15 = fun15.textContent;
function displayArgFunction2() {
document.getElementById("fun15").innerHTML = findMax(4, 5, 6);
}

function resetDisplayArgFunction2() {
    fun15.textContent = orginalFun15;
}

function subtract(a, b) {
    return a - b;    
}
const fun16 = document.getElementById("fun16");
const originalFun16 = fun16.textContent;
function displayArgFunction3() {
    let x1 = subtract(10, 5);
    let x2 = subtract(5, 10);
    document.getElementById("fun16").innerHTML = "The results are " + x1 +  " and " + x2;
}
function resetDisplayArgFunction3() {
    fun16.textContent = originalFun16;
}

function expressionFunction(s,l,c) {
    return (s**l) / c;
}

const fun17 = document.getElementById("fun17");
const originalFun17 = fun17.textContent;
function displayArgFunction4() {
    let j = 6;
    let e = 2;
    let p = 4;
    document.getElementById("fun17").innerHTML = expressionFunction(j,e,p);
}
function resetDisplayArgFunction4() {
    fun17.textContent = originalFun17;
}

function squareRootFunction(num) {
    return num ** 0.5;
}

const fun18 = document.getElementById("fun18");
const originalFun18 = fun18.textContent;
function displayArgFunction5() {
    document.getElementById("fun18").innerHTML = "The square root of 169 is " + squareRootFunction(169);
}

function resetDisplayArgFunction5() {
    fun18.textContent = originalFun18;
}

function multiplyAgain(f,u) {
    return f * u;
}

const fun19 = document.getElementById("fun19");
const originalFun19 = fun19.textContent;
function displayArgFunction6() {
    document.getElementById("fun19").innerHTML = multiplyAgain(666);
}

function resetDisplayArgFunction6() {
    fun19.textContent = originalFun19;
}


const fun20 = document.getElementById("demo");
const originalFun20 = fun20.textContent;
function displayArgFunction7() {
    document.getElementById("demo").innerHTML = myFunction(4);
}

function resetDisplayArgFunction7() {
    fun20.textContent = originalFun20;
} 

function myFunctionTwo(g, h = 10) {
    return g + h;
}

const fun21 = document.getElementById("fun21");
const originalFun21 = fun21.textContent;
function displayArgFunction8() {
    document.getElementById("fun21").innerHTML = myFunctionTwo(5);
}

function resetDisplayArgFunction8() {
    fun21.textContent = originalFun21;
}

function sumFunc(...args) {
    let sum = 0;
    for (let arg of args) sum += arg;
    return sum;
}

const fun22 = document.getElementById("fun22");
const originalFun22 = fun22.textContent;
function displayArgFunction9() {
    let x = sumFunc(4, 9, 16, 25, 29, 100, 66, 77);
    document.getElementById("fun22").innerHTML = x;
}

function resetDisplayArgFunction9() {
    fun22.textContent = originalFun22;
}

const exp1 = document.getElementById("exp1");
const originalExp1 = exp1.textContent;
function displayExpress1() {
    const multiply = function (a, b) {return a * b};
    let z = multiply(4,3);
    document.getElementById("exp1").innerHTML = z;
}

function resetDisplayExpress1() {
    exp1.textContent = originalExp1;
}





function run(fn) {
  return fn();
}

const exp2 = document.getElementById("exp2");
const originalExp2 = exp2.textContent;

function displayExpress2() {
  const sayHello = function() {
     return "Hello";
};
document.getElementById("exp2").innerHTML = run(sayHello) + "  Whoever is taking the time to click this button";
}

function resetDisplayExpress2() {
    exp2.textContent = originalExp2;
}



const button = document.getElementById("exp3");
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

const exp4 = document.getElementById("exp4");
const originalExp4 = exp4.textContent;
function displayExpress4() {
    let sum = add(2,3);
    function add(a,b) {return a + b;};
    document.getElementById("exp4").innerHTML = sum;
}
function resetDisplayExpress4() {
    exp4.textContent = originalExp4;
}

const arr1 = document.getElementById("arr1");
const originalArr1 = arr1.textContent;
function displayArrowFun1() {
    const add = (a, b) => { return a + b; };
    document.getElementById("arr1").innerHTML = add(1001,1991);
}
function resetDisplayArrowFun1() {
    arr1.textContent = originalArr1;
}

const arr2 = document.getElementById("arr2");
const originalArr2 = arr2.textContent;
function displayArrowFun2() {
    const multiply22 = (a, b) => a * b;
    let result22 = multiply22(45,78);
    document.getElementById("arr2").innerHTML = "The answer is: " + result22;
}

function resetDisplayArrowFun2() {
        arr2.textContent = originalArr2;

}

const arr3 = document.getElementById("arr3");
const originalArr3 = arr3.textContent;
function displayArrowFun3() {
    const square = x => x * x;
    document.getElementById("arr3").innerHTML = "The square of 3 is " + square(3);
}

function resetDisplayArrowFun3() {
    arr3.textContent = originalArr3;
}

const arr4 = document.getElementById("arr4");
const originalArr4 = arr4.textContent;
function displayArrowFun4() {
    const hello = (val) => "Hello" + val;
    document.getElementById("arr4").innerHTML = hello("  Universe!");
}
function resetDisplayArrowFun4() {
    arr4.textContent = originalArr4;
}


