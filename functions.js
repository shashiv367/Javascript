const greet = () => "hello world";
console.log(greet());

const formatUser = (user) => `varr ${user}`;
const user = "NNN";
console.log(formatUser(user));

const add = (n1, n2) => n1 + n2;
const sum = add(4, 5);
console.log(sum);
console.log(add);

const greetWelcome = () => "Hello, Welcome to JS";
console.log(greetWelcome());

const evenOrOdd = (num) => {
  if (!Number.isInteger(num)) {
    console.log("Not an integer");
    return;
  }
  console.log(num % 2 === 0 ? "Even" : "Odd");
};
evenOrOdd(4);

const largest = (a, b, c) => {
  if (a >= b && a >= c) {
    console.log(a);
  } else if (b >= a && b >= c) {
    console.log(b);
  } else {
    console.log(c);
  }
};
largest(12, 33, 14);

const factorial = (n) => {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("Factorial is defined for non-negative integers.");
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
};
console.log(factorial(8));

const VOWELS = new Set(["a", "e", "i", "o", "u"]);
const countVowels = (str) => {
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if (VOWELS.has(ch)) {
      count++;
    }
  }
  return count;
};
console.log(countVowels("howling"));

const reverseString = (str) => str.split("").reverse().join("");
console.log(reverseString("Belloo"));

const isPalindrome = (str) => {
  const normalized = str.toLowerCase();
  return normalized === reverseString(normalized);
};
console.log(isPalindrome("madam"));

const greetByName = (name) => {
  console.log(`Hello ${name}`);
};
greetByName("bello");

const createStudent = (name, age, course) => ({ name, age, course });
const student1 = createStudent("Hanu", 20, "CSE");
console.log(student1);
