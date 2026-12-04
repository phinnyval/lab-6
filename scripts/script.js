/****************** YOUR NAME: Phinny Guadalupe******************/

/****************** create variables ******************/
/* create variables to hold the values for modelName and duration */

let modelName = "XYZ";
let duration = 0;

function recalculate() {
    let costLabel = document.getElementById("calculated-cost");
    let totalCost = 0;
    if (modelName === "XYZ") {
        totalCost = duration * 100;
    } else if (modelName === "CPRG") {
        totalCost = duration * 213;
    }
    costLabel.innerHTML = totalCost.toFixed(2);
}






/****************** model button logic ******************/

let modelButton = document.getElementById("model-button");
function changeModel() {
    let modelLabel = document.getElementById("model-text");
    if (modelName === "XYZ") {
        modelName = "CPRG";
        modelLabel.innerHTML = "Model CPRG";
    } else if (modelName === "CPRG") {
        modelName = "XYZ";
        modelLabel.innerHTML = "Model XYZ";
    }
    recalculate();
}
modelButton.addEventListener("click", changeModel);







/****************** duration button logic ******************/
/*  - first, create a variable to represent the "Change Duration" pseudo-button.
    - then, create a function called changeDuration() that will
        - create a variable to represent the duration-text span element
        - prompt() the user for a new duration
        - save the result of the prompt() to the duration variable
        - change the innerHTML of the duration-text span element to this new value
        - recalculate() the total cost/
    - finally, attach this function to the "Change Duration" pseudo-button, so it runs whenever the button is clicked.
*/

let durationButton = document.getElementById("duration-button");
function changeDuration() {
    let durationLabel = document.getElementById("duration-text");
    let newDuration = prompt("Enter the number of days:", duration);
    if (newDuration !== null && newDuration.trim() !== "") {
        let days = Number(newDuration);
        if (Number.isInteger(days) && days >= 0) {
            duration = days;
            durationLabel.innerHTML = duration;
            recalculate();
        } else {
            alert("Please enter a non-negative whole number.");
        }
    }
}
durationButton.addEventListener("click", changeDuration);



