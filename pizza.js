function order() {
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
    alert("Your order has been placed successfully!");
    return true;
}
