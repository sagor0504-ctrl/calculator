// Get elements
const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

// Add value to display
function appendValue(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

// Clear display
function clearDisplay() {
    display.innerText = "0";
}

// Delete last character
function deleteLast() {
    if (display.innerText.length === 1) {
        display.innerText = "0";
    } else {
        display.innerText = display.innerText.slice(0, -1);
    }
}

// Calculate result
function calculate() {
    try {
        const expression = display.innerText;
        const result = eval(expression);

        display.innerText = result;
        addToHistory(expression + " = " + result);
    } catch (error) {
        display.innerText = "Error";
    }
}

// Add calculation to history
function addToHistory(text) {
    const item = document.createElement("div");
    item.className = "history-item";
    item.innerText = text;

    // Click history item to reuse expression
    item.onclick = () => {
        display.innerText = text.split("=")[0].trim();
    };

    historyList.prepend(item);
}

// Clear history
function clearHistory() {
    historyList.innerHTML = "";
}
