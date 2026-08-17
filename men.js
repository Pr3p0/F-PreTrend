var cart = [];
var wishlist = [];


function addToCart(name, price, image) {

    var product = {
        name: name,
        price: price,
        image: image
    };

    cart.push(product);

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


function searchCategory(searchBox) {

    var searchText = searchBox.value.toLowerCase();

    var products = document.getElementsByClassName("product-card");

    for (var i = 0; i < products.length; i++) {

        var productName = products[i].getAttribute("data-name").toLowerCase();

        if (productName.includes(searchText)) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";
        }
    }
}


function personIcon() {

    window.location.href = "login.html";
}


function showCart() {

    if (cart.length == 0) {

        alert("Your cart is empty.");

    } else {

        alert("You have " + cart.length + " item(s) in your cart.");
    }
}


function showWishlist() {

    if (wishlist.length == 0) {

        alert("Your wishlist is empty.");

    } else {

        alert("You have " + wishlist.length + " item(s) in your wishlist.");
    }
}


function supportIcon() {

    alert("Welcome to PreTrend Support.");
}


function languageIcon() {

    alert("Language: English");
}