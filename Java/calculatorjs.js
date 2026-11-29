function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b = 1) {
    if (b === 0) {
        return "Error";
    }
    return a / b;
}


const calculate = (a, b, op) => {
    if (op === "+") {
        return add(a, b);
    } else if (op === "-") {
        return sub(a, b);
    } else if (op === "*") {
        return mul(a, b);
    } else if (op === "/") {
        return div(a, b);
    } else {
        return "Invalid";
    }
};