// toUpperCase
let a = 'nnn'
console.log(a.toUpperCase());

//toLowerCase
let b = 'AbDNS'
console.log(b.toLowerCase());
 
//includes
let c = "i have a car"
console.log(c.includes("have"));

//startsWith
let d = 'Green color'
console.log(d.startsWith("Green"));

//endswith
let e = 'Blue color'
console.log(e.endsWith("color"));

//slice
let f = "ooo myy gwadddd"
console.log(f.slice(0,9));

//toString
let num = 23
console.log(num.toString());

// 1. trim() - Removes whitespace from both ends of a string
let str1 = "   Hello World!   ";
console.log(str1.trim()); // Output: "Hello World!"

// 2. replace() / replaceAll() - Replaces specified values in a string
let str2 = "I like apples and apples";
console.log(str2.replace("apples", "oranges")); // Output: "I like oranges and apples"
console.log(str2.replaceAll("apples", "oranges")); // Output: "I like oranges and oranges"

// 3. split() - Splits a string into an array of substrings
let str3 = "apple,banana,cherry";
let fruitsArray = str3.split(",");
console.log(fruitsArray); // Output: ["apple", "banana", "cherry"]

// 4. indexOf() - Returns the index of the first occurrence of a value (-1 if not found)
let str4 = "JavaScript";
console.log(str4.indexOf("Script")); // Output: 4

// 5. repeat() - Returns a new string with a specified number of copies
let str5 = "Ha!";
console.log(str5.repeat(3)); // Output: "Ha!Ha!Ha!"

// 6. Template Literals (String Interpolation) - Embeds variables using backticks ``
let name = "Alex";
let age = 25;
let str6 = `My name is ${name} and I am ${age} years old.`;
console.log(str6); // Output: "My name is Alex and I am 25 years old."

// 7. join() - Joins all elements of an array into a single string
let arrayToJoin = ["HTML", "CSS", "JS"];
console.log(arrayToJoin.join(" - ")); // Output: "HTML - CSS - JS"

// --- Additional Essential JavaScript Methods ---

// 8. charAt() - Returns the character at a specified index
let str7 = "Hello";
console.log(str7.charAt(1)); // Output: "e"

// 9. substring() - Extracts characters between two indices (does not accept negative indexes)
let str8 = "JavaScript";
console.log(str8.substring(0, 4)); // Output: "Java"

// 10. concat() - Joins two or more strings
let str9 = "Hello";
console.log(str9.concat(" ", "World!")); // Output: "Hello World!"

// 11. map() - Creates a new array with the results of calling a function on every element
let numbers = [1, 2, 3];
let doubled = numbers.map(n => n * 2);
console.log(doubled); // Output: [2, 4, 6]

// 12. filter() - Returns a new array with all elements that pass the test implemented by the function
let ages = [12, 18, 20, 15, 22];
let adults = ages.filter(age => age >= 18);
console.log(adults); // Output: [18, 20, 22]

// 13. reduce() - Executes a reducer function on each array element, resulting in a single output value
let sum = [1, 2, 3, 4].reduce((accumulator, current) => accumulator + current, 0);
console.log(sum); // Output: 10

// 14. find() - Returns the first element in the array that satisfies the provided testing function
let inventory = [5, 12, 8, 130, 44];
let found = inventory.find(element => element > 10);
console.log(found); // Output: 12

// 15. some() - Checks if at least one array element passes the test implemented by the function
let scores = [45, 60, 32, 80];
let hasPassingScore = scores.some(score => score >= 50);
console.log(hasPassingScore); // Output: true

// --- STRING METHODS (CONTD.) ---

// 16. padStart() & padEnd() - Pads string with another string until it reaches specified length
let str10 = "5";
console.log(str10.padStart(4, "0")); // Output: "0005"
console.log(str10.padEnd(4, "*"));   // Output: "5***"

// 17. charCodeAt() - Returns the UTF-16 code (integer) at a specified index
let str11 = "ABC";
console.log(str11.charCodeAt(0)); // Output: 65

// 18. match() - Matches a string against a regular expression
let str12 = "The rain in SPAIN stays mainly in the plain";
console.log(str12.match(/ain/g)); // Output: ["ain", "ain", "ain"]


// --- ARRAY METHODS (MUTATING & NON-MUTATING) ---

// 19. push() & pop() - Add/remove elements from the end of an array
let stack = [1, 2];
stack.push(3); 
console.log(stack); // Output: [1, 2, 3]
let last = stack.pop();
console.log(last);  // Output: 3

// 20. shift() & unshift() - Add/remove elements from the beginning of an array
let queue = ["b", "c"];
queue.unshift("a"); 
console.log(queue); // Output: ["a", "b", "c"]
let first = queue.shift();
console.log(first); // Output: "a"

// 21. splice() - Adds, removes, or replaces elements in place
let items = ["Red", "Green", "Blue"];
items.splice(1, 1, "Yellow"); // Removes 1 item at index 1, inserts "Yellow"
console.log(items); // Output: ["Red", "Yellow", "Blue"]

// 22. every() - Checks if ALL array elements pass the condition
let prices = [10, 20, 30];
let allAffordable = prices.every(p => p < 50);
console.log(allAffordable); // Output: true

// 23. includes() [Array] - Checks if an array contains a certain element
let pets = ["cat", "dog", "bat"];
console.log(pets.includes("dog")); // Output: true

// 24. flat() & flatMap() - Flattens nested array elements
let nested = [1, 2, [3, 4, [5]]];
console.log(nested.flat(2)); // Output: [1, 2, 3, 4, 5]

// 25. Array.from() - Creates an array from an array-like or iterable object
let charArray = Array.from("Code");
console.log(charArray); // Output: ["C", "o", "d", "e"]


// --- OBJECT & UTILITY METHODS ---

// 26. Object.keys() / Object.values() / Object.entries() - Inspect object structure
let user = { name: "Sarah", role: "Developer" };
console.log(Object.keys(user));   // Output: ["name", "role"]
console.log(Object.values(user)); // Output: ["Sarah", "Developer"]
console.log(Object.entries(user));// Output: [["name", "Sarah"], ["role", "Developer"]]

// 27. Object.assign() - Copies properties from source objects to a target object
let target = { a: 1 };
let source = { b: 2, c: 3 };
let merged = Object.assign(target, source);
console.log(merged); // Output: { a: 1, b: 2, c: 3 }

// 28. JSON.stringify() & JSON.parse() - Convert objects to JSON strings and back
let data = { id: 101, status: "Active" };
let jsonString = JSON.stringify(data);
console.log(jsonString); // Output: '{"id":101,"status":"Active"}'
let parsedData = JSON.parse(jsonString);
console.log(parsedData.status); // Output: "Active"

// --- MORE STRING & INDEXING METHODS ---

// 29. at() - Supports negative indices on strings AND arrays (cleaner than slice/bracket hacks)
let word = "JavaScript";
console.log(word.at(-1)); // Output: "t"
console.log([10, 20, 30].at(-2)); // Output: 20

// 30. trimStart() & trimEnd() - Trim whitespace from only one side
let raw = "  hello  ";
console.log(raw.trimStart()); // Output: "hello  "
console.log(raw.trimEnd());   // Output: "  hello"

// 31. matchAll() - Returns an iterator of all regex matches (including capture groups)
let text = "id:1, id:2, id:3";
let matches = [...text.matchAll(/id:(\d+)/g)].map(m => m[1]);
console.log(matches); // Output: ["1", "2", "3"]

// 32. localeCompare() - Culture-aware string sorting
let names = ["Zara", "álvaro", "Bob"];
names.sort((a, b) => a.localeCompare(b));
console.log(names); // Output: ["álvaro", "Bob", "Zara"]


// --- MORE ARRAY METHODS (SEARCH & NON-MUTATING COPIES) ---

// 33. findLast() & findLastIndex() - Search from the right without reversing
let nums = [10, 55, 20, 80, 15];
console.log(nums.findLast(n => n > 50));      // Output: 80
console.log(nums.findLastIndex(n => n > 50)); // Output: 3

// 34. flatMap() - Map first, then flatten one level (replaces map().flat())
let sentences = ["hi there", "js rocks"];
let words = sentences.flatMap(s => s.split(" "));
console.log(words); // Output: ["hi", "there", "js", "rocks"]

// 35. toSorted(), toReversed(), toSpliced(), with() - Immutable counterparts to sort/reverse/splice
let original = [3, 1, 2];
console.log(original.toSorted());          // Output: [1, 2, 3]
console.log(original.toReversed());        // Output: [2, 1, 3]
console.log(original.toSpliced(1, 1, 9)); // Output: [3, 9, 2]
console.log(original.with(0, 99));         // Output: [99, 1, 2]
console.log(original);                     // Output: [3, 1, 2] (unchanged)

// 36. Array.isArray() - Reliable array check (typeof [] is "object")
console.log(Array.isArray([1, 2])); // Output: true
console.log(Array.isArray("12"));   // Output: false


// --- OBJECT, CLONING & GROUPING UTILITIES ---

// 37. Object.fromEntries() - Reverse of Object.entries() (great after filtering/mapping entries)
let entries = [["a", 1], ["b", 2]];
console.log(Object.fromEntries(entries)); // Output: { a: 1, b: 2 }

// 38. structuredClone() - Deep copy (handles nested objects, arrays, Dates, Maps, Sets)
let profile = { user: "Sam", meta: { tags: ["dev"] } };
let clone = structuredClone(profile);
clone.meta.tags.push("ts");
console.log(profile.meta.tags); // Output: ["dev"]

// 39. Object.groupBy() - Group array items by a key
let people = [
  { name: "Ana", dept: "eng" },
  { name: "Ben", dept: "design" },
  { name: "Cara", dept: "eng" }
];
let byDept = Object.groupBy(people, p => p.dept);
console.log(byDept.eng.length); // Output: 2

// 40. Object.freeze() / Object.seal() - Lock down object shape or values
let config = Object.freeze({ env: "prod" });
// config.env = "dev"; // Fails silently in sloppy mode, throws TypeError in strict mode


// --- COLLECTIONS: SET & MAP ---

// 41. Set - Deduplicate values & run set operations
let uniqueTags = new Set(["js", "ts", "js"]);
console.log([...uniqueTags]); // Output: ["js", "ts"]

let setA = new Set([1, 2, 3]);
let setB = new Set([2, 3, 4]);
console.log([...setA.intersection(setB)]); // Output: [2, 3]
console.log([...setA.union(setB)]);        // Output: [1, 2, 3, 4]

// 42. Map - Key-value store supporting any key type (objects, functions, primitives)
let cache = new Map();
let keyObj = { id: 1 };
cache.set(keyObj, "cachedValue");
console.log(cache.get(keyObj)); // Output: "cachedValue"


// --- ASYNC & PROMISE COMBINATORS ---

// 43. Promise.allSettled() - Wait for all promises, even if some reject
let results = await Promise.allSettled([
  Promise.resolve("ok"),
  Promise.reject(new Error("fail"))
]);
console.log(results.map(r => r.status)); // Output: ["fulfilled", "rejected"]

// 44. Promise.any() - Resolves with the first fulfilled promise (ignores rejections unless all fail)
let fastest = await Promise.any([
  Promise.reject("slow error"),
  Promise.resolve("fast win")
]);
console.log(fastest); // Output: "fast win"
