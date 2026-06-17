/ ==========================================
// Bano Qabil JavaScript Assignment 1
// Student Name: Farah Tanvir
// Instructor: Ms. Sumbul Muhammad Saleem
// ==========================================

console.log("--- PART 1: BEGINNER LEVEL ---");

// 1. Program to print your name
let myName = "Farah Tanvir";
console.log("1. My name is: " + myName);

// 2. Program to add two numbers
let num1 = 15;
let num2 = 10;
let sum = num1 + num2;
console.log("2. Addition Result (15 + 10): " + sum);

// 3. Program to subtract two numbers
let a = 25;
let b = 7;
let difference = a - b;
console.log("3. Subtraction Result (25 - 7): " + difference);

// 4. Program to multiply two numbers
let x = 6;
let y = 8;
let product = x * y;
console.log("4. Multiplication Result (6 * 8): " + product);

// 5. Program to divide two numbers
let total = 100;
let parts = 4;
let quotient = total / parts;
console.log("5. Division Result (100 / 4): " + quotient);


console.log("\n--- PART 2: CONDITIONAL STATEMENTS ---");

// 6. Program to check whether a number is even or odd
let checkNum = 14;
if (checkNum % 2 === 0) {
    console.log("6. " + checkNum + " is an Even number.");
} else {
    console.log("6. " + checkNum + " is an Odd number.");
}

// 7. Program to check if a person is eligible to vote
let age = 19;
if (age >= 18) {
    console.log("7. Age " + age + ": Eligible to vote.");
} else {
    console.log("7. Age " + age + ": Not eligible to vote yet.");
}

// 8. Program to check if a number is positive or negative
let value = -5;
if (value > 0) {
    console.log("8. " + value + " is a Positive number.");
} else if (value < 0) {
    console.log("8. " + value + " is a Negative number.");
} else {
    console.log("8. The number is zero.");
}

// 9. Program to check if a number is greater than 100
let score = 125;
if (score > 100) {
    console.log("9. " + score + " is greater than 100.");
} else {
    console.log("9. " + score + " is not greater than 100.");
}

// 10. Program to check if a student passed or failed
let studentMarks = 45;
let passingMarks = 40;
if (studentMarks >= passingMarks) {
    console.log("10. Marks: " + studentMarks + " -> Result: Passed!");
} else {
    console.log("10. Marks: " + studentMarks + " -> Result: Failed.");
}
Press Ctrl + S to save.

Step 2: Create a simple viewer page so your friend can see it work
Instead of double-clicking the script file and breaking it, we will make a clean HTML viewer file.

Create a new file in VS Code named: run-assignment.html

Paste this exact code inside it:

HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Farah's Assignment Runner</title>
    <style>
        body { font-family: sans-serif; text-align: center; padding-top: 50px; background: #f0f4f8; }
        .card { background: white; padding: 30px; display: inline-block; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        h1 { color: #2b8f77; }
        p { color: #555; font-size: 18px; }
        kbd { background: #eee; padding: 3px 6px; border-radius: 4px; border: 1px solid #ccc; font-family: monospace; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Farah's JavaScript Assignment</h1>
        <p>The code is running perfectly behind the scenes!</p>
        <p>Press <kbd>F12</kbd> on your keyboard and click the <strong>Console</strong> tab to verify the answers.</p>
    </div>

    <script src="assignment.js"></script>
</body>
</html>