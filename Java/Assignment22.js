setTimeout(() => {
    console.log("Order placed 🍔");
}, 1000);

const timer = setInterval(() => {
    console.log("Preparing your food...");
}, 2000);

setTimeout(() => {
    clearInterval(timer);
    console.log("Food preparation stopped.");
}, 6000);

//Task 2 Callback Functions

function orderFood(callback) {
    setTimeout(() => {
        console.log("Order placed");
        callback();
    }, 1000);
}
function prepareFood(callback) {
    setTimeout(() => {
        console.log("Preparing your food");
        callback();
    }, 2000);
}
function deliverFood(callback) {
    setTimeout(() => {
        console.log("Food delivered");
        callback();
    }, 2000);
}
function enjoyFood() {
    setTimeout(() => {
        console.log("Enjoy your food");
    }, 1000);
}
orderFood(() => {
    prepareFood(() => {
        deliverFood(() => {
            enjoyFood();
        });
    });
});

//Nested Callbacks
setTimeout(() => {
    console.log("Order placed 🍔");

    setTimeout(() => {
        console.log("Preparing your food... 👨‍🍳");

        setTimeout(() => {
            console.log("Food delivered 🚗");

            setTimeout(() => {
                console.log("Enjoy your food! 😋");
            }, 1000);

        }, 2000);

    }, 2000);

}, 1000);