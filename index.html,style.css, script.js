<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JavaScript & DOM Assignment</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>🚀 JavaScript & DOM Manipulation Assignment</h1>
  
  <h2>Part 4: DOM Interactions</h2>
  <button id="btn">Click Me</button>
  <p id="message">Waiting for interaction...</p>
  
  <h3>Dynamic List</h3>
  <ul id="list">
    <li>Item 1</li>
    <li>Item 2</li>
  </ul>

  <script src="script.js"></script>body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f9;
  text-align: center;
  padding: 20px;
}

button {
  padding: 10px 20px;
  background: #0077cc;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #005fa3;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  background: #e6e6e6;
  margin: 5px;
  padding: 8px;
  border-radius: 4px;
}
</body>
</html>// 🚀 JavaScript Assignment
// Ashley203093

// ===============================
// Part 1: Variables & Conditionals
// ===============================
let age = 20; // change this value to test
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are underage.");
}

// ===============================
// Part 2: Functions
// ===============================

// Function 1: Calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}
console.log("Total price:", calculateTotal(100, 3));

// Function 2: Format a name
function formatName(name) {
  return name.trim().toUpperCase();
}
console.log("Formatted Name:", formatName("   Ashley   "));

// ===============================
// Part 3: Loops
// ===============================

// Example 1: For loop through an array
let fruits = ["Mango", "Banana", "Apple"];
for (let i = 0; i < fruits.length; i++) {
  console.log("Fruit:", fruits[i]);
}

// Example 2: While loop (countdown)
let count = 5;
while (count > 0) {
  console.log("Countdown:", count);
  count--;
}

// ===============================
// Part 4: DOM Manipulation
// ===============================

// Example 1: Change text on button click
document.getElementById("btn").addEventListener("click", function() {
  document.getElementById("message").innerText = "🎉 Button was clicked!";
});

// Example 2: Change background color
document.body.style.backgroundColor = "#d9f7ff";

// Example 3: Add a new list item dynamically
let newItem = document.createElement("li");
newItem.textContent = "Item 3 (added by JS)";
document.getElementById("list").appendChild(newItem);
