"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function removeDuplicate(str) {
    let seen = new Set();
    let result = "";
    for (let char of str) {
        if (!seen.has(char)) {
            seen.add(char);
            result += char;
        }
    }
    return result;
}
console.log(removeDuplicate("banana"));
console.log(removeDuplicate("hello world"));
//# sourceMappingURL=app.js.map