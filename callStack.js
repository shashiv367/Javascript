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

===== NESTED CALL & RETURN FLOW =====
Program Started
Inside first()
Inside second()
Inside third()
Back to second()
Back to first()
Program Finished
===== EXAMPLE 8: DEEP CALL CHAIN =====
C
B
A
===== EXAMPLE 9: RECURSION (SAFE BASE CASE) =====
4! = 24
===== EXAMPLE 11: STACK OVERFLOW (CAUGHT SAFELY) =====
Caught expected error: RangeError - Maximum call stack size exceeded
===== EXAMPLE 12: MACROTASK QUEUE (setTimeout) =====
1. Synchronous Start
2. Synchronous End
3. Timeout Callback (Macrotask)
===== EXAMPLE 13: MICROTASK QUEUE (Promises) vs MACROTASK =====
1. Stack Start
2. Stack End
3. Microtask (Promise)
4. Macrotask (setTimeout)
===== EXAMPLE 14: CONSOLE.TRACE() =====
Trace: Current Call Stack Trace
    at levelTwo (...)
    at levelOne (...)
    at ...

console.log("===== EXAMPLE 15: ASYNC/AWAIT & MICROTASK DRAINING =====");
console.log("1. Script Start");

setTimeout(() => {
    console.log("6. Macrotask (setTimeout)");
}, 0);

async function runAsync() {
    console.log("2. Inside async (before await)");
    await Promise.resolve(); // Suspends & schedules continuation as a microtask
    console.log("4. Resumed after await (Microtask)");
}

runAsync();

queueMicrotask(() => {
    console.log("5. queueMicrotask callback");
});

console.log("3. Script End");


console.log("===== EXAMPLE 16: MICROTASK CHAINING BEFORE NEXT MACROTASK =====");
console.log("Start");

setTimeout(() => console.log("Macrotask 1"), 0);

Promise.resolve()
    .then(() => {
        console.log("Microtask A");
        return Promise.resolve();
    })
    .then(() => {
        console.log("Microtask B (runs before Macrotask 1)");
    });

console.log("End");
