
const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let firstNumber = "";
let operator = "";
let waitingForSecond = false;

buttons.addEventListener("click", function(event) {
    const button = event.target;

    if (button.dataset.number !== undefined) {
        const value = button.dataset.number;

        if (waitingForSecond) {
            display.value = "";
            waitingForSecond = false;
        }

        if (value === "." && display.value.includes(".")) return;

        display.value += value;
    }

    if (button.dataset.operator) {
        if (display.value === "") return;

        firstNumber = display.value;
        operator = button.dataset.operator;
        waitingForSecond = true;
    }

    if (button.dataset.action === "calculate") {
        if (!operator || display.value === "" || waitingForSecond) return;

        const secondNumber = Number(display.value);
        const first = Number(firstNumber);
        let result;

        switch (operator) {
            case "+":
                result = first + secondNumber;
                break;
            case "-":
                result = first - secondNumber;
                break;
            case "*":
                result = first * secondNumber;
                break;
            case "/":
                result = secondNumber === 0 ? "Error" : first / secondNumber;
                break;
        }

        display.value = result;
        operator = "";
        waitingForSecond = true;
    }

    if (button.dataset.action === "clear") {
        display.value = "";
        firstNumber = "";
        operator = "";
        waitingForSecond = false;
    }

    if (button.dataset.action === "delete") {
        if (waitingForSecond) return;
        display.value = display.value.slice(0, -1);
    }
});
