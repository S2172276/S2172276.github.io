var order = {};
var price = 0;
var price_grid = {
    "small": 6.99,
    "medium": 10.99,
    "large": 14.99,
    "tomato": 2.99,
    "marinara": 2.99,
    "alfredo": 3.49,
    "cream cheese": 3.49,
    "BBQ": 3.49,
    "pesto": 3.49,
    "pepperoni": 0.50,
    "mushrooms": 0.25,
    "onions": 0.25,
    "sausage": 0.75,
    "bacon": 0.50,
    "olives": 0.25,
    "green peppers": 0.25,
    "pineapple": 0.10,
    "extra cheese": 0.10
    "garlic bread": 3.50,
    "chicken wings": 4.00,
    "soda": 1.50
};

function validate() {
    var selectedToppings = [];
    for (var i = 0; i < toppings.length; i++) {
        if (toppings[i].checked) {
            selectedToppings.push(toppings[i].value);
        }
    }
    if (selectedToppings.length > 5) {
        alert("You can only select up to 5 toppings.");
        return false;
    }
    var selected_size = document.querySelector('input[name="size"]:checked');
    if (!selected_size) {
        alert("Please select a pizza size.");
        return false;
    }
    var selected_crust = document.getElementById("crust").value;
    if (!selected_crust) {
        alert("Please select a pizza crust.");
        return false;
    }
    var selected_sauce = document.querySelector('input[name="sauce"]:checked');
    if (!selected_sauce) {
        alert("Please select a pizza sauce.");
        return false;
    }
    var zip_code = document.getElementById("zip_code").value;
    if (!zip_code) {
        alert("Please enter your zip code.");
        return false;
    }
    return true;
}
function order(){
    order.size = document.getElementById("size").value;
    price += price_grid[order.size]; // Add the price of the selected size to the total price
    order.crust = document.getElementById("crust").value;
    var sauces = document.getElementsByName("sauce");
    for (var i = 0; i < sauces.length; i++) {
        if (sauces[i].checked) {
            order.sauce = sauces[i].value;
            price += price_grid[sauces[i].value]; // Add the price of the selected sauce to the total price
            break;
        }
    }
    var toppings = document.getElementsByName("toppings");
    order.toppings = [];
    for (var i = 0; i < toppings.length; i++) {
        if (toppings[i].checked) {
            order.toppings.push(toppings[i].value);
            price += price_grid[toppings[i].value]; // Add the price of the selected topping to the total price
        }
    }
    var extra_dishes = document.getElementsByName("extra_dish");
    order.extra_dishes = [];
    for (var i = 0; i < extra_dishes.length; i++) {
        if (extra_dishes[i].checked) {
            order.extra_dishes.push(extra_dishes[i].value);
            price += price_grid[extra_dishes[i].value]; // Add the price of the selected extra dish to the total price
        }
    }
order.zip_code = document.getElementById("zip_code").value;

}
function writeOrderSummary() {
    var orderSummary = "Order Summary:\n";
    orderSummary += "Size: " + order.size + "\n";
    orderSummary += "Crust: " + order.crust + "\n";
    orderSummary += "Sauce: " + order.sauce + "\n";
    orderSummary += "Toppings: " + order.toppings.join(", ") + "\n";
    orderSummary += "Extra Dishes: " + order.extra_dishes.join(", ") + "\n";
    orderSummary += "Zip Code: " + order.zip_code + "\n";
    orderSummary += "Total Price: $" + price.toFixed(2) + "\n";
    alert(orderSummary);
}
