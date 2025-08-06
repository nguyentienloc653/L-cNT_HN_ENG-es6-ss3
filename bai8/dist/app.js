"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function toNumber(value) {
    let num = typeof value === "string" ? Number(value) : value;
    return isNaN(num) ? null : num;
}
function add(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "loi";
    return numA + numB;
}
function subtract(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "loi";
    return numA - numB;
}
function multiply(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "loi";
    return numA * numB;
}
function divide(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null)
        return "loi";
    return numA / numB;
}
console.log(add("10", 5));
console.log(subtract("20", 4));
console.log(multiply("3", 7));
console.log(divide("50", 5));
//# sourceMappingURL=app.js.map