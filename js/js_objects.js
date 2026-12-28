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
