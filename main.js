function myFunction() {
    let demo = document.getElementById("demo1");
    if (demo.innerHTML === "A Paragraph is born.") {
        demo.innerHTML = "A Paragraph changes.";
    }
    else {
        demo.innerHTML = "A Paragraph is born.";
    }

    console.log("Button clicked!");
}


document.getElementById("innerhtml").innerHTML = "<h2>Howdy Lil' Elephant</h2>";

document.getElementById("innertext").innerText = "Hello again Ellie";

let y = 89;
const lname = "Rumple";

document.getElementById("kw2").innerHTML = lname + " is " + y + " years old.";


