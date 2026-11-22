
// 1. MULTIDIMENSIONAL ARRAYS

let matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

// Accessing elements
console.log(matrix[0][0]); // 10
console.log(matrix[1][2]); // 60
console.log(matrix[2][1]); // 80

// Traversing a 2D array
for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(matrix[i][j]);
    }
}


// 2. ARRAY DESTRUCTURING

let fruits = ["Apple", "Banana", "Mango"];

// Extracting array elements into variables
let [first, second, third] = fruits;

console.log(first);  // Apple
console.log(second); // Banana
console.log(third);  // Mango

// Skipping elements
let numbers = [10, 20, 30, 40];
let [a, , c] = numbers;

console.log(a); // 10
console.log(c); // 30

// Default values
let colors = ["Red"];
let [color1, color2 = "Blue"] = colors;

console.log(color1); // Red
console.log(color2); // Blue


// 3. SPREAD OPERATOR (...)

// Copying an array
let arr1 = [1, 2, 3];
let arr2 = [...arr1];

console.log(arr2); // [1, 2, 3]

// Combining two arrays
let x = [10, 20];
let y = [30, 40];

let combined = [...x, ...y];

console.log(combined); // [10, 20, 30, 40]

// Adding elements
let original = [2, 3, 4];
let updated = [1, ...original, 5];

console.log(updated); // [1, 2, 3, 4, 5]

// Finding maximum using spread
let values = [10, 50, 30, 90, 20];

console.log(Math.max(...values)); // 90
console.log(Math.min(...values)); // 10


// ==========================================
// 1. MULTIDIMENSIONAL ARRAYS
// ==========================================

// Example 1: Create and print a 2D array
let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("2D Array:", arr);
console.log(arr[0][1]); // 2
console.log(arr[2][2]); // 9


// Example 2: Print all elements using nested loops
let matrix = [
    [10, 20],
    [30, 40],
    [50, 60]
];

for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(matrix[i][j]);
    }
}


// Example 3: Find sum of all elements
let nums = [
    [10, 20],
    [30, 40]
];

let sum = 0;

for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums[i].length; j++) {
        sum += nums[i][j];
    }
}

console.log("Sum:", sum); // 100


// Example 4: Find largest element
let data = [
    [12, 45],
    [67, 23],
    [89, 34]
];

let max = data[0][0];

for (let row of data) {
    for (let value of row) {
        if (value > max) {
            max = value;
        }
    }
}

console.log("Largest:", max); // 89


// Example 5: Find row-wise sums
let marks = [
    [80, 90, 70],
    [60, 75, 85],
    [90, 95, 88]
];

for (let i = 0; i < marks.length; i++) {
    let total = 0;

    for (let j = 0; j < marks[i].length; j++) {
        total += marks[i][j];
    }

    console.log("Row", i + 1, "Total:", total);
}


// Example 6: Matrix addition
let A = [
    [1, 2],
    [3, 4]
];

let B = [
    [5, 6],
    [7, 8]
];

let result = [];

for (let i = 0; i < A.length; i++) {
    result[i] = [];

    for (let j = 0; j < A[i].length; j++) {
        result[i][j] = A[i][j] + B[i][j];
    }
}

console.log("Matrix Addition:", result);
// [[6, 8], [10, 12]]


// Example 7: Transpose of a matrix
let originalMatrix = [
    [1, 2, 3],
    [4, 5, 6]
];

let transpose = [];

for (let j = 0; j < originalMatrix[0].length; j++) {
    transpose[j] = [];

    for (let i = 0; i < originalMatrix.length; i++) {
        transpose[j][i] = originalMatrix[i][j];
    }
}

console.log("Transpose:", transpose);
// [[1, 4], [2, 5], [3, 6]]


// ==========================================
// 2. ARRAY DESTRUCTURING
// ==========================================

// Example 1: Basic destructuring
let fruits = ["Apple", "Mango", "Orange"];

let [f1, f2, f3] = fruits;

console.log(f1, f2, f3);


// Example 2: Skip elements
let numbers = [10, 20, 30, 40];

let [n1, , n3] = numbers;

console.log(n1); // 10
console.log(n3); // 30


// Example 3: Default values
let colors = ["Red"];

let [c1, c2 = "Blue", c3 = "Green"] = colors;

console.log(c1, c2, c3);
// Red Blue Green


// Example 4: Swap two variables
let x = 100;
let y = 200;

[x, y] = [y, x];

console.log(x); // 200
console.log(y); // 100


// Example 5: Rest operator in destructuring
let values = [1, 2, 3, 4, 5];

let [first, second, ...remaining] = values;

console.log(first);     // 1
console.log(second);    // 2
console.log(remaining); // [3, 4, 5]


// Example 6: Nested array destructuring
let studentMarks = [
    ["John", 80],
    ["David", 90]
];

let [[name1, mark1], [name2, mark2]] = studentMarks;

console.log(name1, mark1);
console.log(name2, mark2);


// Example 7: Function returning an array
function getStudent() {
    return ["Rahul", 21, "CSE"];
}

let [studentName, age, branch] = getStudent();

console.log(studentName);
console.log(age);
console.log(branch);


// ==========================================
// 3. SPREAD OPERATOR
// ==========================================

// Example 1: Copy an array
let a = [1, 2, 3];

let b = [...a];

console.log(b); // [1, 2, 3]


// Example 2: Merge arrays
let arr1 = [10, 20];
let arr2 = [30, 40];

let merged = [...arr1, ...arr2];

console.log(merged); // [10, 20, 30, 40]


// Example 3: Add elements to an array
let oldArray = [2, 3, 4];

let newArray = [1, ...oldArray, 5];

console.log(newArray); // [1, 2, 3, 4, 5]


// Example 4: Find maximum and minimum
let marksArray = [45, 89, 67, 23, 99];

console.log(Math.max(...marksArray)); // 99
console.log(Math.min(...marksArray)); // 23


// Example 5: Convert string into array
let word = "JAVASCRIPT";

let letters = [...word];

console.log(letters);
// ["J","A","V","A","S","C","R","I","P","T"]


// Example 6: Remove duplicates
let duplicateArray = [1, 2, 2, 3, 3, 4, 5];

let uniqueArray = [...new Set(duplicateArray)];

console.log(uniqueArray); // [1, 2, 3, 4, 5]


// Example 7: Insert an element at the beginning
let original = [20, 30, 40];

let updated = [10, ...original];

console.log(updated); // [10, 20, 30, 40]


// Example 8: Spread operator with objects
let student = {
    name: "Rahul",
    age: 21
};

let updatedStudent = {
    ...student,
    branch: "CSE"
};

console.log(updatedStudent);
// {name: "Rahul", age: 21, branch: "CSE"}


// Example 9: Update object properties
let employee = {
    name: "John",
    salary: 30000
};

let newEmployee = {
    ...employee,
    salary: 40000
};

console.log(newEmployee);
// {name: "John", salary: 40000}


// Example 10: Pass array values as function arguments
function add(a, b, c) {
    return a + b + c;
}

let valuesArray = [10, 20, 30];

console.log(add(...valuesArray)); // 60
