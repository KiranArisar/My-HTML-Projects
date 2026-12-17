// JavaScript program to find prime numbers up to a given number n
function findprimenumbers(n){
console.log("Prime numbers upto " + n + " are:");
for (let num = 2; num <= n; num++) {
        let isPrime = true;
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            console.log(num);
        }
}
}
findprimenumbers(20);
// Function to convert Celsius into Fahrenheit
function celsiusToFahrenheit(celsius) {

    let fahrenheit = (celsius * 9 / 5) + 32;

    return fahrenheit;
}
console.log("0°C in Fahrenheit is:", celsiusToFahrenheit(0));
console.log("100°C in Fahrenheit is:", celsiusToFahrenheit(100));

//Function to find elements that exist in only one of the two arrays
function twoarrays(a1,a2){
    let result = [];
    for(let items of a1)
    {
        if(!a2.includes(items)){
            result.push(items);
        }
    }
    for(let items of a2)
    {
        if(!a1.includes(items)){
            result.push(items);
        }
    }
    return result;
};
let array1 = [1, 2, 3, 4, 5];
let array2 = [3, 4, 5, 6, 7];

let difference = twoarrays(array1, array2);

console.log("Difference between arrays:", difference);
//Factorialize a Number — Input: a positive integer → Output: its factorial
function factorialize(num) {
    let factorial = 1;
    for(let i= 1;i <=num;i++){
        factorial = factorial * i;
    }
    return factorial;
}
console.log("Factorial of 5 is:", factorialize(5));
//Find the Longest Word in a String — Input: a sentence string → Output: the length of the longest word
function longestword(a){
    let words = a.split(" ");
    let longest = " ";
    for(let word of words){
        if(word.length > longest.length){
            longest = word;
        }
    }
    return longest.length;
}
let sentence = "JavaScript is an interesting programming language";

let longestLength = longestword(sentence);

console.log("Length of longest word:", longestLength);

//Missing Letter — Input: a sequence of consecutive letters with one missing → Output: the missing letter
function missingletter(str) {
    for (let i=0;i<str.length-1;i++){
        let current = str.charCodeAt(i);
        let next = str.charCodeAt(i + 1);

          if (next - current > 1) {

            return String.fromCharCode(current + 1);

        }
    }
    return undefined;
}
console.log("Missing letter in 'abce':", missingletter("abce"));
//Repeat a String Repeat a String — Input: a string and a number n → Output: the string repeated n times
function repeatString(str, n) {
    let result = "";
    for(let i=1;i<=n;i++){
        result = result + str;
    }
    return result;
}
console.log("Repeat 'Hello' 3 times:", repeatString("Hello", 3));
//Return Largest Numbers in Arrays — Input: an array of arrays → Output: an array of the largest number from each sub-array
function largestNumbers(arrays) {
    let result = [];
    for(let arr of arrays){
        let largest = arr[0];
        for(let num of arr){
            if(num > largest){
                largest = num;
            }
        }
        result.push(largest);
    }
    return result;
}
let numbers = [
    [10, 20, 30],
    [5, 15, 25],
    [100, 50, 75],
    [8, 12, 6]
];
console.log("Largest numbers in each sub-array:", largestNumbers(numbers));
//Reverse a String — Input: a string → Output: the reversed string
function reverseString(str) {
    let reversed = "";
    for(let i = str.length - 1; i >= 0; i--){
        reversed += str[i];
    }
    return reversed;
}
console.log("Reversed string of 'Hello World':", reverseString("Hello World"));

//Search and Replace — Input: a sentence, a word to replace, and the replacement word → Output: the sentence with the word replaced (preserving case)
function searchAndReplace(sentence, word, replacement) {

    let regex = new RegExp("\\b" + word + "\\b", "gi");

    let result = sentence.replace(regex, function(match) {

        if (match === match.toUpperCase()) {
            return replacement.toUpperCase();
        }

        if (match[0] === match[0].toUpperCase()) {
            return replacement[0].toUpperCase() + replacement.slice(1).toLowerCase();
        }

        return replacement.toLowerCase();

    });

    return result;
}
console.log("Search and Replace:", searchAndReplace("The quick brown fox jumps over the lazy dog", "quick", "slow"));

//SecondLargest — Input: an array of numbers → Output: the second largest number
function secondLargest(arr) {

    let largest = -Infinity;
    let second = -Infinity;

    for (let num of arr) {

        if (num > largest) {

            second = largest;
            largest = num;

        } else if (num < largest && num > second) {

            second = num;

        }

    }
     if (second === -Infinity) {
        return "No second largest number";
    }

    return second;
}
console.log("Second largest number in [1, 2, 3, 4, 5]:", secondLargest([1, 2, 3, 4, 5]));

//Sum All Odd Fibonacci Numbers — Input: a number n → Output: the sum of all odd Fibonacci numbers ≤ n

function sumOddFibonacci(n) {

    let first = 0;
    let second = 1;
    let sum = 0;

    while (first <= n) {

    
        if (first % 2 !== 0) {

            sum = sum + first;

        }

    
        let next = first + second;

        first = second;
        second = next;

    }

    return sum;
}
console.log("Sum of all odd Fibonacci numbers ≤ 10:", sumOddFibonacci(10));

//Sum of All range — Input: two numbers (start, end) → Output: the sum of all numbers in that range
function sumAll(start, end) {

    let sum = 0;

    for (let i = start; i <= end; i++) {

        sum = sum + i;

    }

    return sum;
}
console.log("Sum of all numbers from 1 to 10:", sumAll(1, 10));

//Title Case a Sentence — Input: a sentence → Output: the sentence with the first letter of each word capitalized

function titleCase(sentence) {

    let words = sentence.toLowerCase().split(" ");

    let result = [];

    for (let word of words) {

        let capitalized = word.charAt(0).toUpperCase() + word.slice(1);

        result.push(capitalized);

    }

    return result.join(" ");
}
console.log("Title case of 'the quick brown fox':", titleCase("the quick brown fox"));

//vowelsAndConsonants — Input: a string → Output: the count (or lists) of vowels and consonants

function vowelsAndConsonants(str) {

    let vowels = [];
    let consonants = [];

    str = str.toLowerCase();

    for (let char of str) {

        if (char >= "a" && char <= "z") {

            if (
                char === "a" ||
                char === "e" ||
                char === "i" ||
                char === "o" ||
                char === "u"
            ) {

                vowels.push(char);

            } else {

                consonants.push(char);

            }

        }

    }

    console.log("Vowels:", vowels);
    console.log("Consonants:", consonants);

    console.log("Vowel Count:", vowels.length);
    console.log("Consonant Count:", consonants.length);

}