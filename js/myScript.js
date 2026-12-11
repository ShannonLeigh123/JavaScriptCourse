function changeFunction() {
    let demo = document.getElementById("demo2");
    if (demo.innerHTML === "A Different Paragraph.") {
        demo.innerHTML = "Keep on Changing......";
    }
    else {
        demo.innerHTML = "A Different Paragraph.";
    }

    console.log("Button clicked!");

}

function filePathFunction() {
    let demo = document.getElementById("demo3");
    if (demo.innerHTML === "So Many Paragraphs!") {
        demo.innerHTML = "Never stop Changing......";
    }
    else {
        demo.innerHTML = "So Many Paragraphs!";
    }

    console.log("Button clicked!");

}

function noFilePathFunction() {
    let demo = document.getElementById("demo4");
    if (demo.innerHTML === "So Many More Paragraphs!") {
        demo.innerHTML = "Never stop adapting......";
    }
    else {
        demo.innerHTML = "So Many More Paragraphs!";
    }

    console.log("Button clicked!");

}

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

let z = 102;
const mname = "Blah";

document.getElementById("kw3").innerHTML = mname + " is " + y + " years old.";



