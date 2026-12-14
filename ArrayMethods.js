

// 1. INITIALIZATION & MUTATION BASICS
let arr = [10, 20, 30, 40, 50, 60, 70];
console.log("=== 1. MUTATION BASICS ===");
console.log("Initial arr:", arr);

// pop: Removes and returns the last element
const popped = arr.pop();
console.log("After pop():", arr, "| Removed:", popped); // [10, 20, 30, 40, 50, 60]

// push: Adds one or more elements to the end and returns new length
arr.push(33);
console.log("After push(33):", arr); // [10, 20, 30, 40, 50, 60, 33]

// shift: Removes and returns the first element
const shifted = arr.shift();
console.log("After shift():", arr, "| Removed:", shifted); // [20, 30, 40, 50, 60, 33]

// unshift: Adds one or more elements to the beginning and returns new length
arr.unshift(22);
console.log("After unshift(22):", arr); // [22, 20, 30, 40, 50, 60, 33]

// indexOf: Finds the first index of a specified element (-1 if not found)
console.log("Index of 30:", arr.indexOf(30)); // 2


/**
 * ==========================================
 * 2. ITERATION & TRANSFORMATION METHODS
 * ==========================================
 */
console.log("\n=== 2. ITERATION & TRANSFORMATION ===");

// forEach: Executes a provided function once for each element (returns undefined)
console.log("forEach output:");
arr.forEach((num, index) => {
    console.log(`  Index ${index}: ${num}`);
});

// map: Creates a new array with the return values of the callback
let mappedArr = arr.map((num) => num + 10);
console.log("Original arr (unchanged by map):", arr);
console.log("Mapped arr (+10):", mappedArr);

// filter: Creates a shallow copy containing elements that pass the condition
let filteredArr = arr.filter((num) => num > 10 && num < 55);
console.log("Filtered arr (10 < x < 55):", filteredArr);


/**
 * ==========================================
 * 3. SEARCHING & TESTING METHODS
 * ==========================================
 */
console.log("\n=== 3. SEARCHING & TESTING ===");

// find: Returns the first element that satisfies the condition (or undefined)
let foundItem = arr.find((num) => num === 33);
console.log("Found item (=== 33):", foundItem);

// findIndex: Returns the index of the first matching element (or -1)
let foundIndex = arr.findIndex((num) => num === 40);
console.log("Found index of 40:", foundIndex);

// includes: Checks if a value exists in the array (uses SameValueZero, handles NaN)
console.log("Includes 50?", arr.includes(50));

// some: Checks if at least one element passes the test
let hasLargeNum = arr.some((num) => num > 50);
console.log("Has any number > 50?", hasLargeNum);

// every: Checks if all elements pass the test
let allPositive = arr.every((num) => num > 0);
console.log("Are all numbers positive?", allPositive);


/**
 * ==========================================
 * 4. REDUCING & ACCUMULATING
 * ==========================================
 */
console.log("\n=== 4. REDUCING & ACCUMULATING ===");

// reduce: Accumulates a single value from left to right
let sum = arr.reduce((accumulator, currentVal) => accumulator + currentVal, 0);
console.log("Sum of all elements (reduce):", sum);

// reduceRight: Accumulates from right to left
let concatenated = arr.reduceRight((acc, val) => `${acc}-${val}`, "Start");
console.log("ReduceRight result:", concatenated);


/**
 * ==========================================
 * 5. SORTING, SLICING & FLATTENING
 * ==========================================
 */
console.log("\n=== 5. SORTING, SLICING & FLATTENING ===");

// slice: Returns a shallow copy of a portion (start inclusive, end exclusive)
let sliced = arr.slice(1, 4);
console.log("Slice(1, 4) of arr:", sliced);

// sort: Sorts elements in place (default compares UTF-16 code units as strings)
let unsorted = [5, 20, 1, 100, 3];
let sortedNumeric = [...unsorted].sort((a, b) => a - b);
console.log("Sorted numeric array:", sortedNumeric); // [1, 3, 5, 20, 100]

// reverse: Reverses an array in place
let reversed = [...sortedNumeric].reverse();
console.log("Reversed array:", reversed); // [100, 20, 5, 3, 1]

// flat: Flattens nested arrays up to a given depth
let nested = [1, [2, 3], [4, [5, 6]]];
console.log("Flattened (depth 1):", nested.flat(1));
console.log("Flattened (depth Infinity):", nested.flat(Infinity));

// flatMap: Maps each element then flattens by depth 1
let flatMapped = [1, 2, 3].flatMap((x) => [x, x * 2]);
console.log("FlatMap result:", flatMapped); // [1, 2, 2, 4, 3, 6]


/**
 * ==========================================
 * 6. ADVANCED ES6+ CONCEPTS
 * ==========================================
 */
console.log("\n=== 6. ADVANCED ES6+ CONCEPTS ===");

// Destructuring arrays with rest syntax
const [first, second, ...restOfArray] = arr;
console.log("First:", first);
console.log("Second:", second);
console.log("Rest of Array:", restOfArray);

// Spread operator (...) for copying and merging
const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];
const combined = [...arrayA, 99, ...arrayB];
console.log("Combined via Spread:", combined);

// Array.from() and Array.of()
const range = Array.from({ length: 5 }, (_, index) => (index + 1) * 10);
console.log("Array.from generated range:", range); // [10, 20, 30, 40, 50]

const customArray = Array.of(7, 8, 9);
console.log("Array.of result:", customArray);


/**
 * ==========================================
 * 7. METHOD CHAINING (Functional Style)
 * ==========================================
 */
console.log("\n=== 7. METHOD CHAINING ===");

const processedResult = arr
    .filter((n) => n % 2 === 0)       // Keep even numbers
    .map((n) => n * 2)               // Double them
    .reduce((acc, n) => acc + n, 0); // Sum them

console.log("Chained result (filter -> map -> reduce):", processedResult);
