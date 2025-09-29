// ====================
// 🎯 Part 1: Basics
// ====================

function checkAge() {
  let age = document.getElementById("userAge").value;
  let result = "";

  if (age >= 18) {
    result = "You are an adult ✅";
  } else if (age > 0) {
    result = "You are a minor 🚸";
  } else {
    result = "Please enter a valid age!";
  }

  document.getElementById("ageResult").textContent = result;
}

function addNumbers() {
  let n1 = parseFloat(document.getElementById("num1").value) || 0;
  let n2 = parseFloat(document.getElementById("num2").value) || 0;
  let sum = n1 + n2;
  document.getElementById("sumResult").textContent = `Sum = ${sum}`;
}

// ====================
// ❤️ Part 2: Functions
// ====================

function calculateTotal(price, quantity) {
  return price * quantity;
}

function greetUser(name) {
  return `Hello, ${name}! Welcome to JavaScript 🎉`;
}

function showGreeting() {
  let msg = greetUser("Linda");
  document.getElementById("greetResult").textContent = msg;
}

// ====================
// 🔁 Part 3: Loops
// ====================

let fruits = ["🍎 Apple", "🍌 Banana", "🍒 Cherry", "🍇 Grapes"];

function showFruits() {
  let list = document.getElementById("fruitList");
  list.innerHTML = "";

  for (let i = 0; i < fruits.length; i++) {
    let li = document.createElement("li");
    li.textContent = fruits[i];
    list.appendChild(li);
  }

  fruits.forEach((fruit, index) => {
    console.log(`Fruit ${index + 1}: ${fruit}`);
  });
}

function countdown() {
  let n = 5;
  let result = "";
  while (n > 0) {
    result += n + " ";
    n--;
  }
  document.getElementById("countdownResult").textContent = result + "🎉";
}

// ====================
// 🌐 Part 4: DOM Magic
// ====================

document.getElementById("mainHeading").textContent = "✨ JavaScript Fundamentals in Action ✨";

document.getElementById("toggleBtn").addEventListener("click", () => {
  document.getElementById("toggleText").classList.toggle("highlight");
});

function addNewItem() {
  let list = document.getElementById("dynamicList");
  let newItem = document.createElement("li");
  newItem.textContent = "New Item added at " + new Date().toLocaleTimeString();
  list.appendChild(newItem);
}

function changeTheme() {
  document.body.classList.toggle("dark-mode");
}
