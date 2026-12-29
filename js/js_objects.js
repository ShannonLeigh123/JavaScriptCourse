const obj1 = document.getElementById("obj1");
const obj11 = obj1.textContent;
function showObjFun1() {
    const car = {
        type: "Fiat",
        model: "500",
        color: "Gunsmoke"
    };
    document.getElementById("obj1").innerHTML = "These are the car's deets: " + "<br>" + car.type + "<br>" +
                                                car.model + "<br>" + 
                                                car.color;
}

function showOrgText1() {
    obj1.textContent = obj11;
}



// Create an Object:
const person = {
  firstName: "Jack",
  lastName: "A Black",
  age: 2,
  eyeColor: "green"
};

// Display Data from the Object:
document.getElementById("obj2").innerHTML =
person.firstName + " is " + person.age + " years old.";

// empty object

const obj3 = document.getElementById("obj3");
const obj33 = obj3.textContent;

// empty object
function displayEmptyObj() {
    const myCat = {};
    myCat.fName = "Ronald";
    myCat.lName = "Weasley";
    myCat.age = 8;
    myCat.eyeColor = "Golden Amber";
    document.getElementById("obj3").innerHTML = "My cat's bio:" + "<br>" +
                                                 myCat.fName + " " + myCat.lName + "<br>" +
                                                 myCat.age + "<br>" +
                                                 myCat.eyeColor;
                                                 
}
function displayEmptyObjReset() {
    obj3.textContent = obj33;
}

const obj4 = document.getElementById("obj4");
const obj44 = obj4.textContent;
function displayObjProp() {
    const humanoid = {
        firstName: "Ewoope",
        lastName: "Flubinworser",
        solarSytem: "DumbAssopian Galaxy",
    };
    document.getElementById("obj4").innerHTML = humanoid["firstName"] + " is from the " + humanoid["solarSytem"];
}
function displayObjPropReset() {
    obj4.textContent = obj44;
}

const obj5 = document.getElementById("obj5");
const obj55 = obj5.textContent;
function displayObjMethod1() {
    const person = {
        first: "John",
        last: "FuckFace",
        age: 109,
        fullName: function() {
            return this.first + " " + this.last;
        }
    };
    document.getElementById("obj5").innerHTML = person.fullName();
}
function displayObjMethod1Reset() {
    obj5.textContent = obj55;
}

const obj6 = document.getElementById("obj6");
const obj66 = obj6.textContent;
function displayBracketNotation() {
    const blah = {
        blah1: "Fuck",
        blah2: "Face",
        blah3: "McFuck"

    };
    let n1 = "blah1";
    let n2 = "blah2";
    let n4 = "blah3";
    let n3 = blah[n1] + " " + blah[n2] + " " + blah[n4];
    document.getElementById("obj6").innerHTML = n3;
}
function displayBracketNotationReset() {
    obj6.textContent = obj66;
}

const obj7 = document.getElementById("obj7");
const obj77 = obj7.textContent;
function displayPropertyChange() {
    const pet = {
        petName: "Mr.",
        petLastName: "Miyagi",
        petAge: 14
    };
    pet.petAge = 15;
    document.getElementById("obj7").innerHTML = pet.petName + " is " + pet.petAge;
}
function displayPropertyChangeReset() {
    obj7.textContent = obj77;
}


const obj18 = document.getElementById("obj18");
const obj88 = obj18.textContent;

function displayDelete() {
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
};

delete person["age"];
document.getElementById("obj18").innerHTML = person.firstName + " is " + person.age;
}

function displayDeleteReset() {
    obj18.textContent = obj88;
}
let result = ("firstName" in person);
document.getElementById("checkIn").innerHTML = result;

const myObj = {
  name: "John",
  age: 30,
  myCars: {
    car1: "Ford",
    car2: "BMW",
    car3: "Fiat"
  }
}
document.getElementById("nested").innerHTML = myObj.myCars.car2;

const objmeth1 = document.getElementById("obj-meth1");
const objmeth11 = objmeth1.textContent;
function displayObjectMethod1() {
    const peep = {
        firstPeep: "Tweetie",
        lastPeep: "Bird",
        agePeep: 350,
        fullPeep: function() {
            return this.firstPeep + "*" + this.lastPeep;
        }
    };
    document.getElementById("obj-meth1").innerHTML = peep.fullPeep();
}
function resetdisplayObjectMethod1() {
    objmeth1.textContent= objmeth11;
}

const thisKey = document.getElementById("thisKey");
const thisKeyOrig = thisKey.textContent;
function displayThisKeyword() {
    const elephant = {
        eName: "Ellie",
        eLastName: "Phantess",
        color: "Grey",
        age: 225,
        id: 101099,
        getId: function() {
            return this.id;
        }
    };
    let number = elephant.getId();
    document.getElementById("thisKey").innerHTML = "The number is " + number;
}
function resetDisplayThisKeyword() {
    thisKey.textContent = thisKeyOrig;
}

const addMethod = document.getElementById("addMethod");
const addMethodOrig = addMethod.textContent;
function displayAddingMethod() {
    const person = {
        firstName: "John",
        lastName: "Doe",
        id: 5566,
};

// Add a Method
person.name = function() {
  return this.firstName + " " + this.lastName;
};


// Display Object Data
document.getElementById("addMethod").innerHTML =
"My father is " + person.name(); 
}
function resetAddingMethod() {
    addMethod.textContent = addMethodOrig;
}

const thisKeyword = document.getElementById("thisKeyword");
const thisKeywordOrigin = thisKeyword.textContent;
function sameMethod() {
const person1 = {
  name: "John",
  hello: function() {
    return "Hello " + this.name;
  }
};

const person2 = {
  name: "Anna",
  hello: function() {
    return "Hello " + this.name;
  }
};

document.getElementById("thisKeyword").innerHTML = person1.hello() + " , " + person2.hello();
}
function resetSameMethod() {
    thisKeyword.textContent = thisKeywordOrigin;
}

const thisAlone = document.getElementById("thisAlone");
const thisAloneOrigin = thisAlone.textContent;
function displaythisAlone() {
    let x = this;
    document.getElementById("thisAlone").innerHTML = "This is: " + x;
}
function resetThisAlone() {
    thisAlone.textContent = thisAloneOrigin;
}

const thisInFunc = document.getElementById("thisInFunc");
const thisInFuncOrigin = thisInFunc.textContent;
function displaythisInFunc() {
    document.getElementById("thisInFunc").innerHTML = "This is: " + myFunction();
    function myFunction() {
        return this;
    }
}
function resetdisplaythisInFunc() {
    thisInFunc.textContent = thisInFuncOrigin;
}

const loop = document.getElementById("loop");
const loopOrigin = loop.textContent;
function displayForLoop() {
    const animal = {
        name: "Percy",
        age: 1,
        city: "Jeanerette"
    };
    let text = "";
    for (let x in animal) {
        text += animal[x] + " ";
    };
    document.getElementById("loop").innerHTML = text;
}


const arr = document.getElementById("value");
const arrOrigin = arr.textContent;
function displayValues() {
        const animal1 = {
        name: "Percy",
        age: 1,
        city: "Jeanerette"
    };
    const myArray = Object.values(animal1);
    let textArr = myArray.toString();
    document.getElementById("value").innerHTML = textArr;
}

function displayForLoopReset() {
    loop.textContent = loopOrigin;
}

function displayValuesReset() {
    arr.textContent = arrOrigin;
}

const objEntries = document.getElementById("objEntries" );
const objEntriesOrigin = objEntries.textContent;
function displayObjEntries() {
    const fruits = {Bananas:300, Oranges:200, Apples:500};
    let textFruit = "";
    for (let [fruit, amount] of Object.entries(fruits)) {
        textFruit += fruit + ": " + amount + "<br>";
    }
    document.getElementById("objEntries" ).innerHTML = textFruit;
}
function displayObjEntriesReset() {
    objEntries.textContent = objEntries;
}

const constr1 = document.getElementById("constr1");
const constr1Origin = constr1.textContent;
function displayObjConstr() {
    function Person(first, last, age, eye) {
        this.firstName = first;
        this.lastName = last;
        this.age = age;
        this.eyeColor = eye;
    }

    const myFather = new Person("Fuck", "You", 92, "Amber");
    document.getElementById("constr1").innerHTML =
    "My sloth is " + myFather.age + ".";
}
function displayObjConstrReset() {
    constr1.textContent = constr1;
}