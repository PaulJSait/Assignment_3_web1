/********* create variables *********/
// cost per day (full-day rate by default) and number of days currently selected
let costPerDay = 35;
let dayCounter = 0;

// elements on the screen that are clicked or modified
const dayButtons = document.querySelectorAll(".day-selector li");
const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");
const clearButton = document.getElementById("clear-button");
const calculatedCost = document.getElementById("calculated-cost");

/********* calculate *********/
// set the innerHTML of the calculated-cost element to the appropriate value
function calculateCost() {
    calculatedCost.innerHTML = dayCounter * costPerDay;
}

/********* colour change days of week *********/
// apply the "clicked" class to the selected day, update the day counter and recalculate the cost
function selectDay(event) {
    const day = event.currentTarget;

    // only count a day the first time it is clicked
    if (!day.classList.contains("clicked")) {
        day.classList.add("clicked");
        dayCounter++;
    }
    calculateCost();
}

dayButtons.forEach(function (day) {
    day.addEventListener("click", selectDay);
});

/********* clear days *********/
// remove the "clicked" class from all days, reset the counter and set the cost to 0
function clearDays() {
    dayButtons.forEach(function (day) {
        day.classList.remove("clicked");
    });
    dayCounter = 0;
    calculateCost();
}

clearButton.addEventListener("click", clearDays);

/********* change rate *********/
// half-day button: rate is $20, "clicked" moves from full to half, cost is recalculated
function selectHalfDay() {
    costPerDay = 20;
    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    calculateCost();
}

// full-day button: rate is back to $35, "clicked" moves from half to full, cost is recalculated
function selectFullDay() {
    costPerDay = 35;
    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    calculateCost();
}

halfButton.addEventListener("click", selectHalfDay);
fullButton.addEventListener("click", selectFullDay);