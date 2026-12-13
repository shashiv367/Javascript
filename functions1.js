// 1. Factory Function
function createStudent(name, age, course) {
    return { name, age, course }; // shorthand property names
}

const student11 = createStudent("Hanu", 20, "CSE");
const student22 = createStudent("Ravi", 21, "ECE");
console.log("--- Factory Function ---", student11, student22);

// 2. Constructor Function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}

const student1 = new Student("Hanu", 20, "CSE");
const student2 = new Student("Ravi", 21, "ECE");
console.log("--- Constructor Function ---", student1, student2);

// 3. Regular vs. Arrow Functions
const greet = () => "hello";
const doubleNum = x => x * 2;
const addNum = (a, b) => a + b;
const multiply = (a, b) => {
    return a * b;
};

console.log("--- Functions ---", greet(), doubleNum(4), addNum(5, 10), multiply(3, 4));

// 4. Array Methods: filter, map, reduce
const numbers = [1, 2, 3, 4, 5, 6, 8, 9, 10];
const evens = numbers.filter(n => n % 2 === 0);
const squared = numbers.map(n => n ** 2);
const sum = numbers.reduce((acc, curr) => acc + curr, 0);

console.log("--- Array Methods ---", { evens, squared, sum });

// 5. ES6 Class
class AdvancedStudent {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    getDetails() {
        return `${this.name} is ${this.age} years old, studying ${this.course}.`;
    }
}

const student3 = new AdvancedStudent("Asha", 22, "AI & DS");
console.log("--- ES6 Class ---", student3.getDetails());

// 6. Destructuring
const user = { username: "Rahul", score: 95, location: "Delhi" };
const { username, score } = user;
const [firstColor, secondColor] = ["red", "green", "blue"];
console.log("--- Destructuring ---", `${username}: ${score}`, firstColor, secondColor);

// 7. Spread & Rest
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5, 6];

function summarizeScores(name, ...scores) {
    const total = scores.reduce((acc, curr) => acc + curr, 0);
    return `${name} total score: ${total}`;
}

console.log("--- Spread & Rest ---", arr2, summarizeScores("Amit", 80, 90, 85));
