// 1. Object and method
const laptop = {
  brand: "Dell",
  price: 45000,
  ram: "16gb",
  storage: "512gb",

  getLaptop() {
    console.log("Hii");
    return "hello World";
  },
};

console.log(laptop.getLaptop());

// 2. String methods
const channelName = "cnn";
console.log(channelName.toUpperCase());

const leagueName = "WWER";
console.log(leagueName.toLowerCase());

const statusText = "I have been working";
console.log(statusText.includes("have")); // true
console.log(statusText.includes("wwer")); // false

const sentence = "I have a car with keys on it";
console.log(sentence.slice(1, 5)); // " hav"
console.log(sentence.slice(2, 6)); // "have"

// 3. Array methods and chaining
const numbers = [10, 20, 30];
numbers.forEach((num) => console.log(num));

const person = {
  name: "Shashi",
  age: 21,

  introduce() {
    console.log(`My name is ${this.name}`);
    console.log(`I am ${this.age} years old`);
  },
};

person.introduce();

const multiply = (a, b) => a * b;
const add = (a, b) => a + b;
console.log("Multiplication:", multiply(5, 4));
console.log("Addition:", add(10, 20));

const prices = [100, 200, 300];
const discountedPrices = prices.map((price) => price - 10);
console.log("Discounted Prices:", discountedPrices);

const ages = [15, 22, 18, 30, 12];
const adults = ages.filter((age) => age >= 18);
console.log("Adults:", adults);

const users = [
  { name: "Rahul", active: true },
  { name: "Anita", active: false },
  { name: "Kiran", active: true },
];

const activeUserNames = users
  .filter((user) => user.active)
  .map((user) => user.name);

console.log("Active User Names:", activeUserNames);

// 4. Asynchronous JavaScript: setTimeout, Promises, and async/await
console.log("Start");

setTimeout(() => {
  console.log("This prints after 2 seconds");
}, 2000);

console.log("End");

const fetchUserData = (shouldSucceed = true) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ userId: 101, username: "Shashi_Dev" });
      } else {
        reject(new Error("Failed to fetch user data."));
      }
    }, 1500);
  });

fetchUserData(true)
  .then((data) => console.log("Success:", data))
  .catch((error) => console.error("Failed:", error.message));

const getUserProfile = async () => {
  try {
    console.log("Fetching profile...");
    const result = await fetchUserData(true);
    console.log("Profile loaded successfully:", result);
  } catch (err) {
    console.error("Caught an error:", err.message);
  } finally {
    console.log("Process finished.");
  }
};

getUserProfile();
