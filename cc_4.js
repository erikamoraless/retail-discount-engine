const products = [
    {name: "comic book", category: "books", price: 4.99, inventory: 10},
    {name: "novel", category: "books", price: 9.99, inventory: 5},
    {name: "textbook", category: "books", price: 59.99, inventory: 2},
    {name: "laptop", category: "electronics", price: 999.99, inventory: 3},
    {name: "smartphone", category: "electronics", price: 699.99, inventory: 7},
]

const toMoney = (n) => Math.round(n * 100) / 100;

