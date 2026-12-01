/*
 * The Great Pizza Disaster of 2026:
 * Ahmed is starving at 2 AM waiting on a pizza ordered 20 minutes ago,
 * while Khaled the delivery guy is lost with a dead GPS. This script tracks
 * hunger, delivery conditions, order details, totals, and stops when the pizza is delivered to ahmed.
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="ahmed";
const pizzaFlavor="pepperoni";



// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10;
let isPizzaHot = true;
const deliveryAddress = "14 elhegaz street, cairo, egypt";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);



// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let tip = 15;
let orderTotal = Number("85") + tip + true;

// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let pizzaCost = 85;
let totalBill = pizzaCost + tip;
let minutesWaiting = 45 + 15;
if( minutesWaiting % 2 == 0){
let minutesWaitingiseven=true;
}else{
let minutesWaitingiseven=false;
}


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let result1 = 2 + 3 * 4 - 1;
let result2 = (2 + 3) * (4 - 1);
console.log("Result 1:", result1);
console.log("Result 2:", result2);



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzaHot && hungerLevel > 7) {
  console.log("OPEN THE DOOR AND SPRINT");
} else if (hungerLevel >= 5 && hungerLevel <= 7) {
  console.log("Walk, you have dignity");
} else {
  console.log("Order sushi next time");
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let isHungry = hungerLevel > 5;
//hungerLevel > 5 returns a boolean value (true or false)
//if (hungerLevel > 5) { ... } is an if statement that uses the boolean value

// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));



// ==========================================
// 9️⃣ Template Literals
// ==========================================

// ==========================================
// 9 Template Literals
// ==========================================
console.log(`deliviring to ${studentName}, ordered a ${pizzaFlavor} pizza, total bill is ${totalBill}, after waiting ${minutesWaiting} minutes.`);


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

// ==========================================
// 10 Intro to Arrays & Objects
// ==========================================


let toppings = ["mozzarella", "pepperoni", "salsa"];

const order = {
  customer: studentName,
  flavor: pizzaFlavor,
  isDelivered: false
};
order.isDelivered = true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
// ==========================================
// 11 Functions & Arrow Functions
// ==========================================

// calculating total payment (order price with tip) 
function calculateTotal(price, tip) {
  return price + tip;
}

const calculateTotalArrow = (price, tip) => {
  return price + tip;
};


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
// ==========================================
// 12 Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < 3; i++) {
  console.log("Delivering to " + stops[i]);

  if (stops[i] == "Ahmed") {
    break;
  }
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
