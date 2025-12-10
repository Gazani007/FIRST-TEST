function calculate() {
    const num1 = Number(document.getElementById("a").value);
    const num2 = Number(document.getElementById("b").value);
    const op   = document.getElementById("sele").value;

    let result;

    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error: Divide by zero";
            break;
        default:
            result = "Invalid operator";
    }

    document.getElementById("res").textContent = result;
}
