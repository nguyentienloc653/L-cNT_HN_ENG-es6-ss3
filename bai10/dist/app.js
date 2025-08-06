"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function hasUniqueChar(word) {
  const charSet = new Set();
  for (let char of word) {
    if (charSet.has(char)) {
      return false;
    }
    charSet.add(char);
  }
  return true;
}
function findLongestUniqueWord(sentence) {
  const words = sentence.split(" ");
  let longestWord = "";
  for (let word of words) {
    if (hasUniqueChar(word) && word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}
console.log(
  findLongestUniqueWord("hello world apple banana orange pumpkin cucumber")
);
//# sourceMappingURL=app.js.map
