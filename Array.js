// ==========================================
// 1. ADDING & REMOVING ELEMENTS (Mutating)
// ==========================================

let arr = [10, 20, 30];
arr.push(40);
console.log(arr); // [10, 20, 30, 40]

arr.push(50, 60);
console.log(arr); // [10, 20, 30, 40, 50, 60]

let arr2 = [10, 20, 30, 40];
let removed = arr2.pop();
console.log(arr2);    // [10, 20, 30]
console.log(removed); // 40

// shift() & unshift() (beginning of array)
let queue = [20, 30];
queue.unshift(10);    // adds to start -> [10, 20, 30]
let first = queue.shift(); // removes from start -> 10
console.log(queue, first); // [20, 30] 10

// splice(start, deleteCount, ...itemsToAdd)
let arr3 = [10, 20, 30, 40, 50];
arr3.splice(2, 1);
console.log(arr3); // [10, 20, 40, 50]


// ==========================================
// 2. COPYING & SLICING (Non-Mutating)
// ==========================================

let arr4 = [10, 20, 30, 40, 50];
let result = arr4.slice(1, 4);
console.log(result); // [20, 30, 40]
console.log(arr4);   // [10, 20, 30, 40, 50]

// Shallow copy of entire array
let arr33 = [2, 3, 4];
console.log(arr33.slice(0)); // [2, 3, 4]


// ==========================================
// 3. SEARCHING & CHECKING
// ==========================================

let arr5 = [10, 20, 30, 40];
console.log(arr5.includes(30));  // true
console.log(arr5.includes(100)); // false

let arr6 = [10, 20, 30, 20, 40];
console.log(arr6.lastIndexOf(20)); // 3

let numbers3 = [10, 20, 30, 40];
let index = numbers3.findIndex(x => x > 25);
console.log(index); // 2

let found = numbers3.find(x => x > 25);
console.log(found); // 30

console.log(numbers3.some(x => x > 35));  // true (at least one matches)
console.log(numbers3.every(x => x > 15)); // false (not all match)


// ==========================================
// 4. SORTING & REVERSING (Mutating)
// ==========================================

let names = ["Ravi", "Arun", "John"];
names.sort();
console.log(names); // ["Arun", "John", "Ravi"]

// Default sort converts to strings!
let numbers = [10, 5, 100, 25];
numbers.sort();
console.log(numbers); // [10, 100, 25, 5]

// Numeric sort with compare function
let numbers1 = [10, 5, 100, 25];
numbers1.sort((a, b) => a - b);
console.log(numbers1); // [5, 10, 25, 100]

let arr7 = [10, 20, 30, 40];
arr7.reverse();
console.log(arr7); // [40, 30, 20, 10]


// ==========================================
// 5. JOINING, MERGING & FLATTENING
// ==========================================

let arr8 = ["Java", "JavaScript", "Python"];
let result1 = arr8.join(", ");
console.log(result1); // "Java, JavaScript, Python"

let arr11 = [1, 2, 3];
let arr22 = [4, 5, 6];
let result2 = arr11.concat(arr22);
console.log(result2); // [1, 2, 3, 4, 5, 6]

let arr9 = [1, 2, [3, 4], [5, 6]];
console.log(arr9.flat()); // [1, 2, 3, 4, 5, 6]

// flatMap() = map() followed by flat(1)
let sentences = ["Hello world", "JS arrays"];
console.log(sentences.flatMap(s => s.split(" "))); // ["Hello", "world", "JS", "arrays"]


// ==========================================
// 6. ITERATION & TRANSFORMATION
// ==========================================

let numbers2 = [10, 20, 30, 40];
numbers2.forEach(x => {
    console.log(x);
});

let students = [
    { name: "Ravi", marks: 80 },
    { name: "Arun", marks: 45 },
    { name: "John", marks: 90 }
];

// filter(): keeps items matching condition
let passed = students.filter(student => student.marks >= 50);
console.log(passed);
// [{ name: "Ravi", marks: 80 }, { name: "John", marks: 90 }]

// map(): transforms every item
let studentNames = students.map(student => student.name);
console.log(studentNames); // ["Ravi", "Arun", "John"]

// reduce(): collapses array into a single value
let total = students.reduce((sum, student) => sum + student.marks, 0);
console.log(total); // 215

let numbers4 = [10, 50, 20, 80, 30];
let max = numbers4.reduce((a, b) => (a > b ? a : b));
console.log(max); // 80
