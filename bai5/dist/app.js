"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function capitalize(str) {
    if (str.length === 0)
        return "";
    return str[0]?.toUpperCase() + str.slice(1);
}
let firstName = "john";
let lastName = "doe";
if (firstName[0] !== firstName[0]?.toUpperCase()) {
    firstName = capitalize(firstName);
}
if (lastName[0] !== lastName[0]?.toUpperCase()) {
    lastName = capitalize(lastName);
}
let fullName = `${firstName} ${lastName}`;
console.log(fullName);
//# sourceMappingURL=app.js.map