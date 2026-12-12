// ==========================================
// 1. Variables, Data Types & Literals
// ==========================================

let num = 1 + 2;
console.log(num); // 3

let uname = `javascript`;
console.log(uname); // javascript

let job = `True`;
console.log(job); // True

num = 9.6;
console.log(num); // 9.6

// Constants & Types
const pi = 3.14;
console.log(typeof pi);  // "number"
console.log(typeof job); // "string"

/*
  Data Types:
  Primitive: Number, String, Boolean, Null, Undefined, Symbol, BigInt
  Object: Object, Array, Function, etc.
*/

// Numeric Separator & BigInt
let num2 = 100_00_000;
console.log(num2); // 10000000
console.log(Number.MAX_VALUE + 10); // 1.7976931348623157e+308 (precision limit)

let num3 = 104040n;
console.log(num3 + 2n); // 104042n

// Strings & Escaping
let fname = "Shashi";
let lname = "Vardhan";
let u_name = `${fname} ${lname}`;
console.log(u_name); // "Shashi Vardhan"

let user = 'Shashi Vardhan "WWW"';
console.log(user); // Shashi Vardhan "WWW"

let bool = 5 < 6;
console.log(typeof bool); // "boolean"

// Template Literals
let a = 4;
let b = 5;
let res = a + b;
console.log(`The addition of ${a} and ${b} is ${res}`);


// ==========================================
// 2. Explicit Type Conversion (Coercion)
// ==========================================

let strNum = "123";
let convertedNum = Number(strNum);
console.log(convertedNum, typeof convertedNum); // 123 "number"

let count = 0;
console.log(Boolean(count));   // false (0 is falsy)
console.log(Boolean("Hello")); // true (non-empty strings are truthy)


// ==========================================
// 3. Conditional Execution & Logical Operators
// ==========================================

let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("Access granted.");
} else {
  console.log("Access denied.");
}

// Ternary Operator
let accessLevel = age >= 18 ? "Adult" : "Minor";
console.log(`Access level: ${accessLevel}`);


// ==========================================
// 4. Objects (Key-Value Pairs)
// ==========================================

let developer = {
  firstName: fname,
  lastName: lname,
  role: "Software Engineer",
  skills: ["JavaScript", "Node.js", "Python"],
  greet() {
    return `Hello, I am ${this.firstName} ${this.lastName}!`;
  }
};

console.log(developer.greet());
console.log(`Primary skill: ${developer.skills[0]}`);


// ==========================================
// 5. Arrays & Modern Array Methods
// ==========================================

let scores = [10, 25, 40, 55, 70];

let doubledScores = scores.map((score) => score * 2);
console.log("Doubled Scores:", doubledScores); // [20, 50, 80, 110, 140]

let highScores = scores.filter((score) => score > 30);
console.log("Scores > 30:", highScores); // [40, 55, 70]

let totalScore = scores.reduce((acc, curr) => acc + curr, 0);
console.log("Total Sum:", totalScore); // 200


// ==========================================
// 6. Destructuring & Spread Operator
// ==========================================

let [firstSkill, secondSkill] = developer.skills;
console.log(`Skills extracted: ${firstSkill}, ${secondSkill}`);

let { role } = developer;
console.log(`Extracted role: ${role}`);

let updatedScores = [...scores, 85, 100];
console.log("Updated Scores Array:", updatedScores);


// ==========================================
// 7. Asynchronous JavaScript: Promises & Async/Await
// ==========================================

const fetchUserData = (userId) => {
  return new Promise((resolve, reject) => {
    console.log("\n[Promise] Fetching user data...");

    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, username: "ShashiV", status: "Active" });
      } else {
        reject(new Error("Invalid User ID"));
      }
    }, 1500);
  });
};

fetchUserData(101)
  .then((data) => {
    console.log("[Promise .then()] Received:", data);
  })
  .catch((err) => {
    console.error("[Promise .catch()] Error:", err.message);
  });

const getUserProfile = async (id) => {
  try {
    console.log("[Async/Await] Initiating request...");
    const user = await fetchUserData(id);
    console.log(`[Async/Await] Welcome back, ${user.username}!`);
    return user;
  } catch (error) {
    console.error("[Async/Await Error]:", error.message);
  }
};

getUserProfile(202);

const fetchPosts = async () => {
  try {
    console.log("\n[Fetch API] Querying JSONPlaceholder...");
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const postData = await response.json();
    console.log("[Fetch API] Post Title:", postData.title);
  } catch (err) {
    console.error("[Fetch Error]:", err.message);
  }
};

fetchPosts();

const loadDashboardData = async () => {
  const task1 = new Promise((res) => setTimeout(() => res("Analytics Loaded"), 1000));
  const task2 = new Promise((res) => setTimeout(() => res("Notifications Loaded"), 500));

  try {
    const [analytics, notifications] = await Promise.all([task1, task2]);
    console.log("\n[Promise.all] Results:", { analytics, notifications });
  } catch (error) {
    console.error("[Promise.all Error]:", error);
  }
};

loadDashboardData();
