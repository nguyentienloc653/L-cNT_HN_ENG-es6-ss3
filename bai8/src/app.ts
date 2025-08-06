function toNumber(value: number | string): number | null {
  let num = typeof value === "string" ? Number(value) : value;
  return isNaN(num) ? null : num;
}

function add(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "loi";
  return numA + numB;
}

function subtract(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "loi";
  return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "loi";
  return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) return "loi";
  return numA / numB;
}

console.log(add("10", 5));
console.log(subtract("20", 4));
console.log(multiply("3", 7));
console.log(divide("50", 5));
