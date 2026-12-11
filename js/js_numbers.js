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
function resetFloatingPrecisionFunction() {
    num4.textContent = orNum4;
}

const num5 = document.getElementById("num5");
const orNum5 = num5.textContent;
function addingNumbers() {
    let g = 10;
    let h = 20;
    let i = g + h;
    document.getElementById("num5").innerHTML = "10 + 20 = " + i;
}
function resetAddingNumbers() {
    num5.textContent = orNum5;
}

const num6 = document.getElementById("num6");
const orNum6 = num6.textContent;
function addingStrings() {
    let j = "10";
    let k = "20";
    let l = j + k;
    document.getElementById("num6").innerHTML = "10 + 20 = " + l;
}
function resetAddingStrings() {
    num6.textContent = orNum6;
}

const num7 = document.getElementById("num7");
const orNum7 = num7.textContent;
function numberStrings() {
    let m = 10;
    let n = 20;
    let o = "30";
    let result = m + n + o;
    document.getElementById("num7").innerHTML = "10 + 20 + '30'= " + result;
}
function resetNumberStrings() {
    num7.textContent = orNum7;
}

const num8 = document.getElementById("num8");
const orNum8 = num8.textContent;
function stringToNumber() {
    let p = "100";
    let q = "10";
    let r = p / q;
    document.getElementById("num8").innerHTML = "100 / 10 = " + r;
}
function resetStringToNumber() {
    num8.textContent = orNum8;
}

const num9 = document.getElementById("num9");
const orNum9 = num9.textContent;
function nanFunction() {
    let s = 100 / "Apple";
    document.getElementById("num9").innerHTML = s;
}
function resetNanFunction() {
    num9.textContent = orNum9;
}

const num10 = document.getElementById("num10");
const orNum10 = num10.textContent;
function isNaNFunction() {
    let t = isNaN("Hello");
    document.getElementById("num10").innerHTML = t;
}
function resetIsNaNFunction() {
    num10.textContent = orNum10;
}

const num11 = document.getElementById("num11");
const orNum11 = num11.textContent;
function infinityFunction() {
    let u = 2;
    let text11 = "";
    while (u != Infinity) {
        u = u * u;
        text11 += u + "<br>";
    }
    document.getElementById("num11").innerHTML = text11;
}
function resetInfinityFunction() {
    num11.textContent = orNum11;
}

const num12 = document.getElementById("num12");
const orNum12 = num12.textContent;
function hexadecimalFunction() {
    let hex = 0xFF;
    document.getElementById("num12").innerHTML = hex;
}
function resetHexadecimalFunction() {
    num12.textContent = orNum12;
}

const num13 = document.getElementById("num13");
const orNum13 = num13.textContent;
function outputBaseNumbers() {
    let xx = 32;
    document.getElementById("num13").innerHTML = "Decimal 32 = " + "<br><br>" + 
                                   "Hexatrigesimal (base 36): " + xx.toString(36) + "<br>" +
                                   "Duotrigesimal (base 32): " + xx.toString(32) + "<br>" +
                                   "Hexadecimal (base 16): " + xx.toString(16) + "<br>" +
                                    "Duodecimal (base 12): " + xx.toString(12) + "<br>" +
                                    "Decimal (base 10): " + xx.toString(10) + "<br>" +
                                    "Octal (base 8): " + xx.toString(8) + "<br>" +
                                    "Binary (base 2): " + xx.toString(2);
}
function resetOutputBaseNumbers() {
    num13.textContent = orNum13;
}

const num14 = document.getElementById("num14");
const orNum14 = num14.textContent;
function numberObjectFunction() {
    let numx = 456; 
    let numy = new Number(456);  
    document.getElementById("num14").innerHTML = typeof numx + "<br>" + typeof numy;
}
function resetNumberObjectFunction() {
    num14.textContent = orNum14;
}

const num15 = document.getElementById("num15");
const orNum15 = num15.textContent;
function toStringMethod() {
    let nm1 = 123;
    document.getElementById("num15").innerHTML =
                                   nm1.toString() + "<br>" +
                                   (123).toString() + "<br>" +
                                   (100 + 23).toString();
}   
function resetToStringMethod() {
    num15.textContent = orNum15;
}

const num16 = document.getElementById("num16");
const orNum16 = num16.textContent;
function isIntegerMethod() {
    document.getElementById("num16").innerHTML = Number.isInteger(10) + "<br>" + Number.isInteger(10.5);
}
function resetIsIntegerMethod() {
    num16.textContent = orNum16;
}

const num17 = document.getElementById("num17");
const orNum17 = num17.textContent;
function toFixedMethod() {
    let nm2 = 9.656;
    document.getElementById("num17").innerHTML =
                                   nm2.toFixed(0) + "<br>" +
                                   nm2.toFixed(2) + "<br>" +
                                   nm2.toFixed(4) + "<br>" +
                                   nm2.toFixed(6); 
}
function resetToFixedMethod() {
    num17.textContent = orNum17;
}

const num18 = document.getElementById("num18");
const orNum18 = num18.textContent;
function toPrecisionMethod() {
    let nm3 = 9.656;
    document.getElementById("num18").innerHTML =
                                   nm3.toPrecision() + "<br>" +
                                   nm3.toPrecision(2) + "<br>" +
                                   nm3.toPrecision(4) + "<br>" +
                                   nm3.toPrecision(6); 
}
function resetToPrecisionMethod() {
    num18.textContent = orNum18;
}

const num19 = document.getElementById("num19");
const orNum19 = num19.textContent;
function toExponentialMethod() {
    let nm4 = 9.656;
    document.getElementById("num19").innerHTML =
                                   nm4.toExponential() + "<br>" +
                                   nm4.toExponential(2) + "<br>" +
                                   nm4.toExponential(4) + "<br>" +
                                   nm4.toExponential(6); 
}
function resetToExponentialMethod() {
    num19.textContent = orNum19;
}

const num20 = document.getElementById("num20");
const orNum20 = num20.textContent;
function valueOfMethod() {
    let nm5 = new Number(123);
    document.getElementById("num20").innerHTML = nm5.valueOf();
}
function resetValueOfMethod() {
    num20.textContent = orNum20;
}

const num21 = document.getElementById("num21");
const orNum21 = num21.textContent;  
function numberMethodFunction() {
    document.getElementById("num21").innerHTML =
                                      Number(true) + "<br>" +
                                      Number(false) + "<br>" +
                                      Number("10") + "<br>" +
                                      Number("  10") + "<br>" +
                                      Number("10  ") + "<br>" +     
                                      Number(" 10  ") + "<br>" +
                                      Number("10.72") + "<br>" +
                                      Number("10,66") + "<br>" +
                                      Number("10 66") + "<br>" +
                                      Number("Percy");
}
function resetNumberMethodFunction() {
    num21.textContent = orNum21;
}

const num22 = document.getElementById("num22");
const orNum22 = num22.textContent;
function parseIntMethodFunction() {
    document.getElementById("num22").innerHTML =
                                      parseInt("10") + "<br>" +
                                      parseInt("10.33") + "<br>" +
                                      parseInt("10 20 30") + "<br>" +
                                      parseInt("10 years") + "<br>" +
                                      parseInt("years 10");
}
function resetparseIntMethodFunction() {
    num22.textContent = orNum22;
}

const num23 = document.getElementById("num23");
const orNum23 = num23.textContent;
function parseFloatMethodFunction() {
    document.getElementById("num23").innerHTML = 
                                    parseFloat("10") + "<br>" +
                                    parseFloat("10.33") + "<br>" +
                                    parseFloat("10 6") + "<br>" +  
                                    parseFloat("10 years") + "<br>" +
                                    parseFloat("years 10");
}
function resetparseFloatMethodFunction() {
    num23.textContent = orNum23;
}

const num24 = document.getElementById("num24");
const orNum24 = num24.textContent;
function NumberisIntegerMethodFunction() {
    document.getElementById("num24").innerHTML = 
                                        Number.isInteger(10) + "<br>" +
                                        Number.isInteger(10.5) + "<br>" +
                                        Number.isInteger("10") + "<br>" +
                                        Number.isInteger(true) + "<br>" +
                                        Number.isInteger(false) + "<br>" +
                                        Number.isInteger([1]) + "<br>" +
                                        Number.isInteger([1, 2]) + "<br>" +
                                        Number.isInteger({}) + "<br>" +
                                        Number.isInteger(null) + "<br>" +
                                        Number.isInteger(NaN) + "<br>" +
                                        Number.isInteger(Infinity);
}

function resetNumberisIntegerMethodFunction() {
    num24.textContent = orNum24;
}

const num25 = document.getElementById("num25");
const orNum25 = num25.textContent;
function maxValueFunction() {
    let max = Number.MAX_VALUE;
    document.getElementById("num25").innerHTML = max;   

}
function resetMaxValueFunction() {
    num25.textContent = orNum25;
}   

const num26 = document.getElementById("num26");
const orNum26 = num26.textContent;
function minValueFunction() {
    let min = Number.MIN_VALUE;
    document.getElementById("num26").innerHTML = min;   
}   
function resetMinValueFunction() {
    num26.textContent = orNum26;
}

const num27 = document.getElementById("num27");
const orNum27 = num27.textContent;
function minSafeIntegerFunction() {
    let min = Number.MIN_SAFE_INTEGER;
    document.getElementById("num27").innerHTML = min;   
}
function resetMinSafeIntegerFunction() {
    num27.textContent = orNum27;
}   

const num28 = document.getElementById("num28");
const orNum28 = num28.textContent;
function maxSafeIntegerFunction() {
    let max = Number.MAX_SAFE_INTEGER;
    document.getElementById("num28").innerHTML = max;   
}
function resetMaxSafeIntegerFunction() {
    num28.textContent = orNum28;
}

const num29 = document.getElementById("num29");
const orNum29 = num29.textContent;
function positiveInfinityFunction() {
    let x29 = Number.POSITIVE_INFINITY;
    document.getElementById("num29").innerHTML = x29;
}
function resetPositiveInfinityFunction() {
    num29.textContent = orNum29;    
}

const num30 = document.getElementById("num30");
const orNum30 = num30.textContent;
function negativeInfinityFunction() {
    let x30 = Number.NEGATIVE_INFINITY;
    document.getElementById("num30").innerHTML = x30;
}   
function resetNegativeInfinityFunction() {
    num30.textContent = orNum30;
}

const num31 = document.getElementById("num31");
const orNum31 = num31.textContent;
function nanPropertyFunction() {
    let x31 = Number.NaN;
    document.getElementById("num31").innerHTML = x31;
}
function resetNanPropertyFunction() {
    num31.textContent = orNum31;
}

const num32 = document.getElementById("num32");
const orNum32 = num32.textContent;
function nanProperty2Function() {
    let x32 = 100 / "Apple";
    document.getElementById("num32").innerHTML = x32;
}
function resetNanProperty2Function() {
    num32.textContent = orNum32;
}

const num33 = document.getElementById("num33");
const orNum33 = num33.textContent;
function bitwiseOperatorsFunction() {
    let x33 = 5 & 1;
    document.getElementById("num33").innerHTML = x33;
}
function resetBitwiseOperatorsFunction() {
    num33.textContent = orNum33;
}   