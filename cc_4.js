
"use strict";

// step 2
const products = [
  { name: "laptop",     category: "electronics", price: 1000.99, inventory: 10 },
  { name: "shirt",      category: "apparel",     price: 9.99,    inventory: 5 },
  { name: "banana",     category: "groceries",   price: 2.99,    inventory: 2 },
  { name: "couch",      category: "household",   price: 999.99,  inventory: 3 },
  { name: "smartphone", category: "electronics", price: 699.99,  inventory: 7 },
];

const toMoney = (n) => Math.round(n * 100) / 100;

// step 3
function priceAfterCategoryDiscount(product) {
  let rate = 0;

  switch (product.category) {
    case "electronics":
      rate = 0.20; break;
    case "apparel":
      rate = 0.15; break;
    case "groceries":
    case "household":
      rate = 0.10; break;
    default:
      rate = 0;    break;
  }

  const discounted = toMoney(product.price * (1 - rate));
  return { rate, discounted };
}

for (const p of products) {
  const { rate, discounted } = priceAfterCategoryDiscount(p);
  p.categoryDiscountRate = rate;
  p.priceAfterCategoryDiscount = discounted; 
}

console.log("== Category discounts applied ==");
console.table(
  products,
  ["name", "category", "price", "categoryDiscountRate", "priceAfterCategoryDiscount", "inventory"]
);

// step 4
function extraDiscountRate(customerType) {
  let rate = 0;
  if (customerType === "student") {
    rate = 0.05;
  } else if (customerType === "senior") {
    rate = 0.07;
  } else {
    rate = 0;
  }
  return rate;
}

// step 5
const customers = [
  {
    id: 1,
    customerType: "regular",
    cart: { laptop: 1, banana: 5, shirt: 2 }, 
  },
  {
    id: 2,
    customerType: "student",
    cart: { smartphone: 1, couch: 1, shirt: 1 },
  },
  {
    id: 3,
    customerType: "senior",
    cart: { laptop: 1, couch: 2, banana: 2 },
  },
];

function getProductByName(name) {
  return products.find((p) => p.name === name);
}

console.log("== Checkout simulations (3 customers) ==");
for (const customer of customers) {                   
  const extraRate = extraDiscountRate(customer.customerType);
  let subtotal = 0;                                   

  console.log(`\nCustomer #${customer.id} (${customer.customerType}) cart:`);

  for (const [itemName, qtyRequested] of Object.entries(customer.cart)) {
    const prod = getProductByName(itemName);
    if (!prod) {
      console.warn(`  - ${itemName} not found in inventory.`);
      continue;
    }

    const qtySold = Math.min(qtyRequested, prod.inventory);
    if (qtySold < qtyRequested) {
      console.warn(`  - Requested ${qtyRequested} x ${itemName}, only ${qtySold} available.`);
    }

    
    const line = toMoney(prod.priceAfterCategoryDiscount * qtySold);
    subtotal += line;

    
    prod.inventory -= qtySold;

    console.log(`  - ${itemName} x${qtySold} @ $${prod.priceAfterCategoryDiscount} = $${line}`);
  }

  const discountAmount = toMoney(subtotal * extraRate);
  const total = toMoney(subtotal - discountAmount);

  console.log(`  Subtotal: $${subtotal}`);
  console.log(`  Extra discount (${Math.round(extraRate * 100)}%): -$${discountAmount}`);
  console.log(`  Total due: $${total}`);
}

// step 6
console.log("\nKey/Value pairs");                    
const sample = products[0];
for (const key in sample) {
  console.log(`${key}: ${sample[key]}`);
}

// step 7
console.log("\nAll product info after inventory updates (Object.entries) ==");
for (const p of products) {
  const entries = Object.entries(p);
  const line = entries.map(([k, v]) => `${k}: ${v}`).join(" | ");
  console.log(line);
}
