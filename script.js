// 🚀 Part 1: Basics - Variables, Conditionals
function checkAge() {
  let age = document.getElementById("ageInput").value;
  let result = "";

  if (age >= 18) {
    result = "✅ You are eligible to vote!";
  } else if (age > 0) {
    result = "❌ You are too young to vote.";
  } else {
    result = "⚠️ Please enter a valid age.";
  }

  document.getElementById("ageResult").innerText = result;
}

// ❤️ Part 2: Functions - Reusable Logic
function calculateTotal(price, quantity) {
  let total = price * quantity;
  document.getElementById("totalResult").innerText = "Total = $" + total;
  return total;
}

function toggleText() {
  let para = document.getElementById("togglePara");
  if (para.style.display === "none") {
    para.style.display = "block";
  } else {
    para.style.display = "none";
  }
}

// 🔁 Part 3: Loops - Repetition
function showNumbers() {
  let list = document.getElementById("numberList");
  list.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

function countdown(start) {
  let list = document.getElementById("countdownList");
  list.innerHTML = "";
  let i = start;
  while (i >= 0) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
    i--;
  }
}

// 🌐 Part 4: DOM Manipulation
function changeHeading() {
  let heading = document.querySelector("h1");
  heading.innerText = "🎉 Heading Changed with JavaScript!";
}

function addNewItem() {
  let list = document.getElementById("dynamicList");
  let li = document.createElement("li");
  li.textContent = "New Item " + (list.children.length + 1);
  list.appendChild(li);
}
