// ========================================
// JAVASCRIPT CALL STACK & EVENT LOOP
// ========================================

console.log("===== NESTED CALL & RETURN FLOW =====");
console.log("Program Started");

function third() {
    console.log("Inside third()");
}

function second() {
    console.log("Inside second()");
    third();
    console.log("Back to second()");
}

function first() {
    console.log("Inside first()");
    second();
    console.log("Back to first()");
}

first();
console.log("Program Finished");


console.log("===== EXAMPLE 8: DEEP CALL CHAIN =====");
function A() {
    console.log("A");
}

function B() {
    console.log("B");
    A();
}

function C() {
    console.log("C");
    B();
}

C();


console.log("===== EXAMPLE 9: RECURSION (SAFE BASE CASE) =====");
function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("factorial() expects a non-negative integer");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

console.log("4! =", factorial(4)); // 24


console.log("===== EXAMPLE 11: STACK OVERFLOW (CAUGHT SAFELY) =====");
function blowStack() {
    return blowStack();
}

try {
    blowStack();
} catch (err) {
    console.log("Caught expected error:", err.name, "-", err.message);
}


console.log("===== EXAMPLE 12: MACROTASK QUEUE (setTimeout) =====");
console.log("1. Synchronous Start");

setTimeout(() => {
    console.log("3. Timeout Callback (Macrotask)");
}, 0);

console.log("2. Synchronous End");


console.log("===== EXAMPLE 13: MICROTASK QUEUE (Promises) vs MACROTASK =====");
console.log("1. Stack Start");

setTimeout(() => console.log("4. Macrotask (setTimeout)"), 0);
Promise.resolve().then(() => console.log("3. Microtask (Promise)"));

console.log("2. Stack End");


console.log("===== EXAMPLE 14: CONSOLE.TRACE() =====");
function levelOne() {
    levelTwo();
}

function levelTwo() {
    console.trace("Current Call Stack Trace");
}

levelOne();
