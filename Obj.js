// 1. Object modification via methods with validation
const bankAccount = {
  owner: "Shashi",
  balance: 5000,

  deposit(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Deposit amount must be a positive number.");
    }
    this.balance += amount;
    return this.balance;
  },

  withdraw(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number.");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds.");
    }
    this.balance -= amount;
    return this.balance;
  },

  showBalance() {
    console.log(`${this.owner}'s balance: ${this.balance}`);
  },
};

bankAccount.deposit(2000);
bankAccount.withdraw(500);
bankAccount.showBalance(); // Shashi's balance: 6500

// 2. Basic property access
const user = {
  name: "kkk",
  age: 23,
  gender: "Male",
};

console.log(user.name, user.age, user.gender);

// 3. Object destructuring with aliasing to avoid name collisions
const student = {
  name: "Ravi",
  age: 21,
  marks: 85,
  city: "Hyderabad",
};

const { name: studentName, marks } = student;
console.log(studentName, marks); // Ravi 85
