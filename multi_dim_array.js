// ==========================================
// 1. MULTIDIMENSIONAL ARRAYS
// ==========================================

// Example 1: Access and traverse a 2D array
{
    const matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ];

    console.log(matrix[0][0]); // 10
    console.log(matrix[1][2]); // 60
    console.log(matrix[2][1]); // 80

    for (const row of matrix) {
        for (const value of row) {
            console.log(value);
        }
    }
}

// Example 2: Sum of all elements
{
    const nums = [
        [10, 20],
        [30, 40]
    ];

    const sum = nums.flat().reduce((acc, val) => acc + val, 0);
    console.log("Sum:", sum); // 100
}

// Example 3: Find largest element
{
    const data = [
        [12, 45],
        [67, 23],
        [89, 34]
    ];

    let max = data[0]?.[0];
    for (const row of data) {
        for (const value of row) {
            if (max === undefined || value > max) {
                max = value;
            }
        }
    }

    console.log("Largest:", max); // 89
}

// Example 4: Row-wise totals
{
    const marks = [
        [80, 90, 70],
        [60, 75, 85],
        [90, 95, 88]
    ];

    marks.forEach((row, idx) => {
        const total = row.reduce((acc, score) => acc + score, 0);
        console.log(`Row ${idx + 1} Total:`, total);
    });
}

// Example 5: Matrix addition (assumes equal dimensions)
{
    const A = [
        [1, 2],
        [3, 4]
    ];
    const B = [
        [5, 6],
        [7, 8]
    ];

    const result = A.map((row, i) =>
        row.map((val, j) => val + B[i][j])
    );

    console.log("Matrix Addition:", result); // [[6, 8], [10, 12]]
}

// Example 6: Transpose of a matrix
{
    const originalMatrix = [
        [1, 2, 3],
        [4, 5, 6]
    ];

    const cols = originalMatrix[0]?.length ?? 0;
    const transpose = Array.from({ length: cols }, (_, j) =>
        originalMatrix.map((row) => row[j])
    );

    console.log("Transpose:", transpose); // [[1, 4], [2, 5], [3, 6]]
}


// ==========================================
// 2. ARRAY DESTRUCTURING
// ==========================================

// Example 1: Basic extraction, skipping, and defaults
{
    const fruits = ["Apple", "Mango", "Orange"];
    const [f1, f2, f3] = fruits;
    console.log(f1, f2, f3);

    const numbers = [10, 20, 30, 40];
    const [n1, , n3] = numbers;
    console.log(n1, n3); // 10 30

    const colors = ["Red"];
    const [c1, c2 = "Blue", c3 = "Green"] = colors;
    console.log(c1, c2, c3); // Red Blue Green
}

// Example 2: Swap two variables
{
    let x = 100;
    let y = 200;

    [x, y] = [y, x];
    console.log(x, y); // 200 100
}

// Example 3: Rest pattern, nested arrays, and function return values
{
    const values = [1, 2, 3, 4, 5];
    const [first, second, ...remaining] = values;
    console.log(first, second, remaining); // 1 2 [3, 4, 5]

    const studentMarks = [
        ["John", 80],
        ["David", 90]
    ];
    const [[name1, mark1], [name2, mark2]] = studentMarks;
    console.log(name1, mark1, "|", name2, mark2);

    const getStudent = () => ["Rahul", 21, "CSE"];
    const [studentName, age, branch] = getStudent();
    console.log(studentName, age, branch);
}


// ==========================================
// 3. SPREAD OPERATOR (...)
// ==========================================

// Example 1: Shallow copy, merge, insert, and function arguments
{
    const base = [1, 2, 3];
    const copy = [...base];
    const merged = [...[10, 20], ...[30, 40]];
    const withBounds = [1, ...[2, 3, 4], 5];
    const prepended = [10, ...[20, 30, 40]];

    console.log(copy, merged, withBounds, prepended);

    const add = (a, b, c) => a + b + c;
    console.log(add(...[10, 20, 30])); // 60
}

// Example 2: Min/max, string split, and deduplication
{
    const marksArray = [45, 89, 67, 23, 99];
    console.log("Max:", Math.max(...marksArray)); // 99
    console.log("Min:", Math.min(...marksArray)); // 23

    const letters = [..."JAVASCRIPT"];
    console.log(letters);

    const uniqueArray = [...new Set([1, 2, 2, 3, 3, 4, 5])];
    console.log(uniqueArray); // [1, 2, 3, 4, 5]
}

// Example 3: Object spread (add and override properties)
{
    const student = { name: "Rahul", age: 21 };
    const updatedStudent = { ...student, branch: "CSE" };

    const employee = { name: "John", salary: 30000 };
    const newEmployee = { ...employee, salary: 40000 };

    console.log(updatedStudent, newEmployee);
}
