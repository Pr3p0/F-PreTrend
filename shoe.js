var cart = [];
var wishlist = [];


function addToCart(name, price, image) {

    var product = {
        name: name,
        price: price,
        image: image
    };

    cart.push(product);

    document.getElementById("cartCount").textContent = cart.length;

    alert(name + " has been added to your cart.");
}


function addToWishlist(name, price, image) {

    var product = {
        name: name,
        price: price,
        image: image
    };

    wishlist.push(product);

    alert(name + " has been added to your wishlist.");
}


function toggleDropdown(id) {

    var dropdown = document.getElementById(id);

    if (dropdown.style.display == "block") {

        dropdown.style.display = "none";

    } else {

        dropdown.style.display = "block";
    }
}