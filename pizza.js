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
    alert("Your order has been placed successfully!");
    return true;
}
