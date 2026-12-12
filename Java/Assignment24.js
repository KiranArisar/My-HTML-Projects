let storeName = "My Online Store";
let taxRate = 0.17;
let isStoreOpen = true;

let products = [
    {
        id: 1,
        name: "Laptop",
        price: 100000,
        quantity: 2
    },
    {
        id: 2,
        name: "Headphones",
        price: 5000,
        quantity: 3
    },
    {
        id: 3,
        name: "Keyboard",
        price: 3000,
        quantity: 2
    }
];

function calculateSubtotal(product) {
    return product.price * product.quantity;
}
function calculateTax(amount, rate) {
    return amount * rate;
}
function calculateTotal(subtotal, tax) {
    return subtotal + tax;
}
function processOrder(products, callback) {

    products.forEach(function(product) {
        callback(product);
    });

}
console.log("Store Name:", storeName);
console.log("Store Open:", isStoreOpen);

if (isStoreOpen) {

    processOrder(products, function(product) {

        let subtotal = calculateSubtotal(product);

        let tax = calculateTax(subtotal, taxRate);

        let total = calculateTotal(subtotal, tax);

        console.log("Product ID:", product.id);
        console.log("Product Name:", product.name);
        console.log("Price:", product.price);
        console.log("Quantity:", product.quantity);
        console.log("Subtotal:", subtotal);
        console.log("Tax:", tax);
        console.log("Total:", total);

        console.log("--------------------------------");

    });

} else {
    console.log("Sorry! Store is currently closed.");
}