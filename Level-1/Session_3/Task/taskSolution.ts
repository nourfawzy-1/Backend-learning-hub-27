/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice() : void{
  console.log("Rice starting...");

  let total = 0;
  for (let i = 0; i < 1000000000; i++) {
    total += i;
  }

  console.log("Rice done!");
}



// Non-blocking version
function cookRiceAsync(delay: number) : void{
  console.log("Rice starting...");

  setTimeout(() => {
    console.log("Rice done!");
  }, delay);
}



cookRice();
console.log("Am Farouk yells at the next customer");

cookRiceAsync(1000);
console.log("Am Farouk yells at the next customer");



// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------


function orderRice(callback: (message: string) => void): void {
  console.log("Calling the rice supplier...");

  setTimeout(() => {
    callback("Rice delivered!");
  }, 1000);
}

orderRice((message) => {
  console.log(message);
});


console.log("Am Farouk keeps serving customers while waiting");


// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

const koshariOrder = new Promise<string>((resolve) => {
  setTimeout(() => {
    resolve("Order ready! 🍝");
  }, 2000);
});

koshariOrder
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });

const sauceOrder = new Promise<string>((_, reject) => {
  reject("We're out of da2a!");
});

sauceOrder.catch((error) => {
  console.error(error);
});






// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Rice ready");
    }, 1000);
  });
}

function getChickpeas(rice: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Chickpeas ready, rice was: " + rice);
    }, 1000);
  });
}

function getSauce(chickpeas: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Sauce added, previous: " + chickpeas);
    }, 1000);
  });
}

getRice()
  .then((rice) => getChickpeas(rice))
  .then((chickpeas) => getSauce(chickpeas))
  .then((completeOrder) => {
    console.log(completeOrder);
  })
  .catch((error) => {
    console.error(error);
  });





// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------


async function makeKoshari(): Promise<void> {
  try {
    const rice = await getRice();
    const chickpeas = await getChickpeas(rice);
    const completeOrder = await getSauce(chickpeas);
    console.log(completeOrder);
  } catch (error) {
    console.error(error);
  }
}

makeKoshari();


