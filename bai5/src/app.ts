function capitalize(str: string): string {
  if (str.length === 0) return "";
  return str[0]?.toUpperCase() + str.slice(1);
}

let firstName: string = "john";
let lastName: string = "doe";

if (firstName[0] !== firstName[0]?.toUpperCase()) {
  firstName = capitalize(firstName);
}

if (lastName[0] !== lastName[0]?.toUpperCase()) {
  lastName = capitalize(lastName);
}

let fullName: string = `${firstName} ${lastName}`;
console.log(fullName);
