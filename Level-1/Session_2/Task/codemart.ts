/*
 * Part 0 - The Buggy JavaScript
 *
 * function calculateOrderTotal(items, discount) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total - discount;
}

const order = {
  customer: "Layla",
  items: [
    { price: "250 EGP", quantity: 2 },
    { price: 100, quantity: 1 }
  ]
};

console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
 * 
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

//function calculateOrderTotal(
//items: { price: number; quantity: number }[],
// discount: number
//): number {
//let total = 0;
//for (let i = 0; i < items.length; i++) {
//total += items[i].price * items[i].quantity;
//  }
//  return total - discount;
//}

// const order = {
//   customer: "Layla",
//   items: [
//     { price: "250 EGP", quantity: 2 },
//     { price: 100, quantity: 1 }
//   ]
// };

// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);



// ============================================================
// Part 2 - Order Status
// ============================================================



type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

function canCancelOrder(status: OrderStatus): boolean {
  return status === "pending" || status === "shipped";
}

console.log(canCancelOrder("pending"));   // true
console.log(canCancelOrder("delivered")); // false

// console.log(canCancelOrder("refunded"));




// ============================================================
// Part 3 - Warehouse Bins
// ============================================================


type WarehouseBin = [aisle: number, shelf: number];

const mainBin: WarehouseBin = [4, 12];
console.log(mainBin);

// const invalidBin: WarehouseBin = [12, "A"];




// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product {
  id: string;
  name: string;
  price: number;
  costPrice: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Order {
  id: string;
  customer: string;
  items: OrderItem[];
  status: OrderStatus;
  shippedAt?: string;
  readonly createdAt: string;
}

// b) Create some data //

const product: Product = {
  id: "101",
  name: "Reddragon mechanical Keyboard",
  price: 1850,
  costPrice: 1400
};

const pendingOrder: Order = {
  id: "ORD-1",
  customer: "Layla",
  status: "pending",
  createdAt: new Date().toISOString(),
  items: [
    { product, quantity: 2 }
  ]
};

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);

// pendingOrder.status = "refunded";

// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01";


// e) Update the total function //

function calculateOrderTotal(
  items: OrderItem[],
  discount: number = 0
): number {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].product.price * items[i].quantity;
  }
  return total - discount;
}

console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================


const products: Product[] = [product];

function findProductById(id: string | number): Product | undefined {
  const searchId = typeof id === "number" ? id.toString() : id;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id === searchId) {
      return products[i];
    }
  }
  return undefined;
}

const p1 = findProductById("101");
if (p1) {
  console.log(p1);
} else {
  console.log("Not found");
}

const p2 = findProductById(101);
if (p2) {
  console.log(p2);
} else {
  console.log("Not found");
}





// ============================================================
// Part 6 - Generics
// ============================================================


function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(getFirst(pendingOrder.items));
console.log(getFirst(["f", "n","o"]));
console.log(getFirst([]));

interface ApiResponse<T> {
  data: T;
  message: string;
}

const orderRes: ApiResponse<Order> = { data: pendingOrder, message: "ok" };
const productRes: ApiResponse<Product> = { data: product, message: "ok" };
console.log(orderRes);
console.log(productRes);

// const invalidRes: ApiResponse<Order> = { data: "wrong", message: "error" };






// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id" | "name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

const newProd: NewProduct = {
  name: "G102 Mouse",
  price: 1100,
  costPrice: 850
};
const preview: ProductPreview = {
  id: "102",
  name: "G102 Mouse"
};
const update: ProductUpdate = { price: 1200 };
const pubProd: PublicProduct = {
  id: "102",
  name: "G102 Mouse",
  price: 1200
};

console.log(newProd);
console.log(preview);
console.log(update);
console.log(pubProd);

function createProduct(input: NewProduct): Product {
  return {
    id: Date.now().toString(),
    ...input
  };
}

function updateProduct(product: Product, changes: ProductUpdate): Product {
  return {
    ...product,
    ...changes
  };
}

const updatedProduct = updateProduct(product, { price: 2000 });
console.log(product);
console.log(updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
  const { costPrice, ...rest } = product;
  return rest;
}

const publicResult = toPublicProduct(product);
console.log(publicResult);
// console.log(publicResult.costPrice);