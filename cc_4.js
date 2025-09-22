
//step 2
const products = [
    {name: "laptop", category: "electronics", price: 1000.99, inventory: 10},
    {name: "shirt", category: "apparel", price: 9.99, inventory: 5},
    {name: "banana", category: "groceries", price: 2.99, inventory: 2},
    {name: "couch", category: "household", price: 999.99, inventory: 3},
    {name: "smartphone", category: "electronics", price: 699.99, inventory: 7},
]

const toMoney = (n) => Math.round(n * 100) / 100;

//step 3
function priceAfterCategoryDiscount(product){
    let rate = 0;

    switch(product.category){
        case "electronics":
            rate = 0.20;
            break;
        case "apparel":
            rate = 0.15;
            break;
        case "groceries":
        case "household":
            rate = 0.10;
            break;
        default:
            rate = 0;
            break;
    }

    const discounted = toMoney(product.price * (1 - rate));
    return {rate, discounted};
}

for (const p of products){
    const {rate, discounted} = priceAfterCategoryDiscount(p);
    p.categoryDiscountRate = rate;
    p.priceAfterCategoryDiscount = discounted;
}
console.log("Category discounts applied ==");
console.table(products, ["name", "category", "price", "categoryDiscountRate", "priceAfterCategory", "inventory"]);

//step 4
function extraDiscountRate(customerType){
    let rate = 0;
    if (customerType == "student"){
        rate = 0.05;
    }
    else if (customerType == "senior"){
        rate = 0.07;
    }
    else{
        rate = 0;
    }
    return rate;
}

