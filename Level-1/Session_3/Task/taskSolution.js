"use strict";
/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file
============================================ */
// ---------- 1️⃣ Sync vs Async — Why Bother? ----------
// Blocking version
function cookRice() {
    console.log("Rice starting...");
    let total = 0;
    for (let i = 0; i < 1000000000; i++) {
        total += i;
    }
    console.log("Rice done!");
}
// Non-blocking version
function cookRiceAsync(delay) {
    console.log("Rice starting...");
    setTimeout(() => {
        console.log("Rice done!");
    }, delay);
}
cookRice();
console.log("Am Farouk yells at the next customer");
cookRiceAsync(2000);
console.log("Am Farouk yells at the next customer");
// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------
// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------
// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------
// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------
