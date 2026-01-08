/** 1. Reverses the given string */
function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}
console.log(reverseString("hello"));

/** 2. Counts the number of vowels in a string */
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();
    for (let j = 0; j < vowels.length; j++) {
      if (ch === vowels[j]) count++;
    }
  }
  return count;
}
console.log(countVowels("programming"));

/** 3. Checks if a string reads the same forwards and backwards */
function isPalindrome(str) {
  for (let i = 0, j = str.length - 1; i < j; i++, j--) {
    if (str[i] !== str[j]) return false;
  }
  return true;
}
console.log(isPalindrome("riyaz"));

/** 4. Returns the largest number from an array */
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}
console.log(findMax([5, 1, 9, 3]));

/** 5. Removes duplicate values from an array */
function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        exists = true;
        break;
      }
    }
    if (!exists) result.push(arr[i]);
  }
  return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

/** 6. Calculates the total sum of numbers in an array */
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));

/** 7. Filters and returns only the even numbers from an array */
function findEvenNumbers(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) result.push(arr[i]);
  }
  return result;
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));

/** 8. Capitalizes the first letter of every word in a sentence */
function capitalizeWords(str) {
  let result = "";
  let newWord = true;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (ch === " ") {
      newWord = true;
      result += ch;
    } else {
      if (newWord) {
        result += ch.toUpperCase();
        newWord = false;
      } else {
        result += ch;
      }
    }
  }
  return result;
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
