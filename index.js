/** 1. Reverses the given string */
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello"));

/** 2. Counts the number of vowels in a string */
function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
console.log(countVowels("programming"));

/** 3. Checks if a string reads the same forwards and backwards */
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}
console.log(isPalindrome("madam"));

/** 4. Returns the largest number from an array */
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax([5, 1, 9, 3]));

/** 5. Removes duplicate values from an array */
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

/** 6. Calculates the total sum of numbers in an array */
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) sum += num;
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));

/** 7. Filters and returns only the even numbers from an array */
function findEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));

/** 8. Capitalizes the first letter of every word in a sentence */
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
console.log(capitalizeWords("hello world"));

/** 9. Calculates the factorial of a given number */
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}
console.log(factorial(5));

/** 10. Prints numbers 1-20 with 'Ping' for multiples of 3 and 'Pong' for 5 */
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("PingPong");
    else if (i % 3 === 0) console.log("Ping");
    else if (i % 5 === 0) console.log("Pong");
    else console.log(i);
  }
}
pingPong();
