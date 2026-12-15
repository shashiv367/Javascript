// ============================================================
// JAVASCRIPT HOISTING & CALL STACK — CLEAN DEMO
// ============================================================

console.log("=== 0. CALL STACK & EXECUTION ORDER ===");
console.log("A:", stackNumber); // undefined (hoisted var)
var stackNumber = 10;
console.log("B:", stackNumber); // 10

function first() {
    console.log("Inside first()");
    second();
}

function second() {
    console.log("Inside second()");
    third();
}

function third() {
    console.log("Inside third()");
}

first();
console.log("Program finished");


console.log("\n=== 1. VAR HOISTING ===");
console.log(a); // undefined
var a = 10;
console.log(a); // 10


console.log("\n=== 2. FUNCTION DECLARATION HOISTING ===");
hello(); // Works: full function is hoisted

function hello() {
    console.log("Hello JavaScript");
}


console.log("\n=== 3. FUNCTION & ARROW EXPRESSIONS ===");
// helloExpr(); // TypeError: helloExpr is not a function
// greet();     // TypeError: greet is not a function

var helloExpr = function () {
    console.log("Hello from function expression");
};

var greet = () => {
    console.log("Hello from arrow function");
};

helloExpr();
greet();


console.log("\n=== 4. MULTIPLE VAR & REDECLARATION ===");
console.log(p, q); // undefined undefined
var p = 50;
var q = 60;
console.log(p, q); // 50 60

var dup = 10;
var dup = 20;      // Redeclaration allowed with var (avoid in modern JS)
console.log(dup);  // 20


console.log("\n=== 5. FUNCTION SCOPE & SHADOWING ===");
var x = 100;

function testShadowing() {
    console.log("Inside test (before):", x); // undefined (local var shadows global x)
    var x = 200;
    console.log("Inside test (after):", x);  // 200
}

testShadowing();
console.log("Global x:", x); // 100


console.log("\n=== 6. NESTED FUNCTION & LEXICAL SCOPE ===");
var value = 10;

function outer() {
    console.log("Outer (before):", value); // undefined
    var value = 20;

    function inner() {
        console.log("Inner:", value); // 20 (resolved from outer's scope)
    }

    inner();
}

outer();


console.log("\n=== 7. LET & CONST (MODERN COMPARISON / TDZ) ===");
// console.log(modernVar); // ReferenceError: Cannot access 'modernVar' before initialization
let modernVar = 30;
const fixedVar = 40;
console.log(modernVar, fixedVar); // 30 40
