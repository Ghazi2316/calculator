const display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        if (display.value.trim() === "") return;

        // Validate that the expression only contains numbers, operators, and decimals
        if (!/^[0-9+\-*/.() ]+$/.test(display.value)) {
            display.value = "Error";
            return;
        }

        const result = Function(`"use strict"; return (${display.value})`)();
        display.value = Number.isFinite(result) ? result : "Error";
    } catch {
        display.value = "Error";
    }
}