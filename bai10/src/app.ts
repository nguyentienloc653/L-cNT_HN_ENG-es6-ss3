function hasUniqueChar(word: string): boolean {
  const charSet = new Set<string>();
  for (let char of word) {
    if (charSet.has(char)) {
      return false;
    }
    charSet.add(char);
  }
  return true;
}

function findLongestUniqueWord(sentence: string): string {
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
