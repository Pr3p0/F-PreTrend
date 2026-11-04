/* =========================
   PRETREND JAVASCRIPT
   ========================= */


let cart = JSON.parse(localStorage.getItem("pretrendCart")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("pretrendWishlist")) || [];


/* =========================
   SAVE CART
   ========================= */

function saveCart() {

    localStorage.setItem(
        "pretrendCart",
        JSON.stringify(cart)
    );

}

/* =========================
   SAVE WISHLIST
   ========================= */

function saveWishlist() {

    localStorage.setItem(
        "pretrendWishlist",
        JSON.stringify(wishlist)
    );

}


/* =========================
   DROPDOWN
   ========================= */

function toggleDropdown(id) {

    let dropdown =
        document.getElementById(id);

    let allDropdowns =
        document.getElementsByClassName("dropdown");


    for (let i = 0;
        i < allDropdowns.length;
        i++) {

        if (allDropdowns[i].id != id) {

            allDropdowns[i]
                .classList
                .remove("show");

        }

    }


    dropdown.classList.toggle("show");



    if (id == "cartDropdown") {

        showMiniCart();

    }

}


/* =========================
   CLOSE DROPDOWN
   ========================= */

document.addEventListener(
    "click",
    function (event) {

        if (!event.target.closest(".icon-container")) {

            let dropdowns =
                document.getElementsByClassName(
                    "dropdown"
                );


            for (let i = 0;
                i < dropdowns.length;
                i++) {

                dropdowns[i]
                    .classList
                    .remove("show");

            }

        }

    }
);


/* =========================
   ADD TO CART
   ========================= */

function addToCart(
    name,
    price,
    image
) {
    let found = false;
    for (let i = 0;
        i < cart.length;
        i++) {
        if (cart[i].name == name) {

            cart[i].quantity =
                cart[i].quantity + 1;

            found = true;
        }
    }
    if (found == false) {
        let product = {

            name: name,

            price: price,

            image: image,

            quantity: 1
        };
        cart.push(product);
    }
    saveCart();

    updateCartCount();

    showMiniCart();
}


/* =========================
   CART COUNT
   ========================= */

function updateCartCount() {

    let total = 0;


    for (let i = 0;
        i < cart.length;
        i++) {

        total =
            total + cart[i].quantity;

    }


    let count =
        document.getElementById(
            "cartCount"
        );


    if (count) {

        count.textContent = total;

    }

}


/* =========================
   MINI CART
   ========================= */

function showMiniCart() {

    let area =
        document.getElementById(
            "miniCartItems"
        );


    if (!area) {

        return;

    }


    area.innerHTML = "";


    if (cart.length == 0) {

        area.innerHTML =
            "<p>Your cart is empty.</p>";

        return;

    }


    for (let i = 0;
        i < cart.length;
        i++) {

        area.innerHTML +=

            '<div class="mini-cart-item">' +

            '<img src="' +
            cart[i].image +
            '">' +

            '<div>' +

            '<p>' +
            cart[i].name +
            '</p>' +

            '<strong>₦' +
            formatPrice(cart[i].price) +
            '</strong>' +

            '<small>Qty: ' +
            cart[i].quantity +
            '</small>' +

            '</div>' +

            '</div>';

    }

}


/* =========================
   FORMAT PRICE
   ========================= */

function formatPrice(price) {

    return Number(price)
        .toLocaleString("en-NG");

}


/* =========================
   CART PAGE
   ========================= */
function displayCartPage() {

    let area = document.getElementById("fullCartItems");

    let totalArea = document.getElementById("cartTotal");

    if (!area) {
        return;
    }

    area.innerHTML = "";

    if (cart.length == 0) {

        area.innerHTML =
            '<div class="empty-cart">' +
            '<h2>Your cart is empty.</h2>' +
            '<p>Start shopping to add items.</p>' +
            '</div>';

        if (totalArea) {
            totalArea.textContent = "₦0";
        }

        return;
    }


    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        /*
        CLOTHING ITEMS
        These products will have size and colour options.
        */

        let clothingWords = [
            "shirt",
            "t-shirt",
            "tee",
            "dress",
            "trousers",
            "jeans",
            "pants",
            "hoodie",
            "jacket",
            "sweater",
            "blazer",
            "polo",
            "shorts",
            "skirt",
            "top",
            "cardigan",
            "tracksuit",
            "suit",
            "outfit",
            "linen",
            "denim",
            "cargo",
            "chinos"
        ];

        let productName = item.name.toLowerCase();

        let isClothing = false;

        for (let j = 0; j < clothingWords.length; j++) {

            if (productName.includes(clothingWords[j])) {

                isClothing = true;

                break;
            }
        }


        /*
        SIZE AND COLOUR OPTIONS
        */

        let optionsHTML = "";


        if (isClothing) {

            optionsHTML = `

                <div class="cart-options">

                    <label>
                        Size:
                    </label>

                    <select
                        onchange="updateCartOption(${i}, 'size', this.value)"
                    >

                        <option value="">
                            Select Size
                        </option>

                        <option value="XS">
                            XS
                        </option>

                        <option value="S">
                            S
                        </option>

                        <option value="M">
                            M
                        </option>

                        <option value="L">
                            L
                        </option>

                        <option value="XL">
                            XL
                        </option>

                    </select>


                    <label>
                        Colour:
                    </label>

                    <select
                        onchange="updateCartOption(${i}, 'colour', this.value)"
                    >

                        <option value="">
                            Select Colour
                        </option>

                        <option value="Black">
                            Black
                        </option>

                        <option value="White">
                            White
                        </option>

                        <option value="Grey">
                            Grey
                        </option>

                        <option value="Brown">
                            Brown
                        </option>

                        <option value="Blue">
                            Blue
                        </option>

                        <option value="Red">
                            Red
                        </option>

                    </select>

                </div>

            `;
        }


        /*
        CART ITEM
        */

        area.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >


                <div class="cart-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ₦${formatPrice(item.price)}
                    </p>

                    <p>
                        Quantity: ${item.quantity}
                    </p>


                    ${optionsHTML}


                </div>


                <button
                    class="delete-button"
                    onclick="removeFromCart(${i})"
                >

                    Delete

                </button>

            </div>

        `;
    }


    if (totalArea) {

        totalArea.textContent =
            "₦" +
            formatPrice(getCartTotal());

    }
}


/*
UPDATE SIZE / COLOUR
*/

function updateCartOption(index, option, value) {

    cart[index][option] = value;

    saveCart();
}


/*
CHECK THAT CLOTHING HAS SIZE + COLOUR
*/

function validateCartOptions() {

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let clothingWords = [
            "shirt",
            "t-shirt",
            "tee",
            "dress",
            "trousers",
            "jeans",
            "pants",
            "hoodie",
            "jacket",
            "sweater",
            "blazer",
            "polo",
            "shorts",
            "skirt",
            "top",
            "cardigan",
            "tracksuit",
            "suit",
            "outfit",
            "linen",
            "denim",
            "cargo",
            "chinos"
        ];

        let productName = item.name.toLowerCase();

        let isClothing = false;

        for (let j = 0; j < clothingWords.length; j++) {

            if (productName.includes(clothingWords[j])) {

                isClothing = true;

                break;
            }
        }


        if (isClothing) {

            if (!item.size) {

                alert(
                    "Please select a size for " +
                    item.name
                );

                return false;
            }


            if (!item.colour) {

                alert(
                    "Please select a colour for " +
                    item.name
                );

                return false;
            }
        }
    }

    return true;
}

/* =========================
   CART TOTAL
   ========================= */

function getCartTotal() {

    let total = 0;


    for (let i = 0;
        i < cart.length;
        i++) {

        total =
            total +
            (
                cart[i].price *
                cart[i].quantity
            );

    }


    return total;

}


/* =========================
   REMOVE CART ITEM
   ========================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    updateCartCount();

    showMiniCart();

    displayCartPage();

}


/* =========================
   CLEAR CART
   ========================= */

function clearCart() {

    cart = [];

    saveCart();

    updateCartCount();

    showMiniCart();

    displayCartPage();

}


/* =========================
   WISHLIST
   ========================= */

function addToWishlist(
    name,
    price,
    image
) {

    let found = false;


    for (let i = 0;
        i < wishlist.length;
        i++) {

        if (wishlist[i].name == name) {

            wishlist.splice(i, 1);

            found = true;

            break;

        }

    }


    if (found == false) {

        wishlist.push({

            name: name,

            price: price,

            image: image

        });

    }


    saveWishlist();

    updateWishlistCount();

    displayWishlistPage();

}


/* =========================
   WISHLIST PAGE
   ========================= */

function displayWishlistPage() {

    let area =
        document.getElementById(
            "wishlistItems"
        );


    let totalArea =
        document.getElementById(
            "wishlistTotal"
        );


    if (!area) {

        return;

    }


    area.innerHTML = "";


    if (wishlist.length == 0) {

        area.innerHTML =
            '<div class="empty-wishlist">' +

            "<h2>Your wishlist is empty.</h2>" +

            "<p>Save your favourite items here.</p>" +

            "</div>";


        if (totalArea) {

            totalArea.textContent = 0;

        }

        return;

    }


    for (let i = 0;
        i < wishlist.length;
        i++) {

        area.innerHTML +=

            '<div class="wishlist-item">' +

            '<img src="' +
            wishlist[i].image +
            '">' +

            '<div class="wishlist-item-info">' +

            '<h3>' +
            wishlist[i].name +
            '</h3>' +

            '<p class="wishlist-item-price">' +
            '₦' +
            formatPrice(wishlist[i].price) +
            '</p>' +

            '</div>' +

            '<div class="wishlist-buttons">' +

            '<button class="add-cart-button" ' +
            'onclick="addWishlistToCart(' +
            i +
            ')">' +

            'Add to Cart' +

            '</button>' +

            '<button class="delete-wishlist-button" ' +
            'onclick="removeFromWishlist(' +
            i +
            ')">' +

            'Delete' +

            '</button>' +

            '</div>' +

            '</div>';

    }


    if (totalArea) {

        totalArea.textContent =
            wishlist.length;

    }

}


/* =========================
   REMOVE FROM WISHLIST
   ========================= */

function removeFromWishlist(index) {

    wishlist.splice(index, 1);

    saveWishlist();

    updateWishlistCount();

    displayWishlistPage();

}


/* =========================
   CLEAR WISHLIST
   ========================= */

function clearWishlist() {

    wishlist = [];

    saveWishlist();

    updateWishlistCount();

    displayWishlistPage();

}


/* =========================
   ADD WISHLIST ITEM TO CART
   ========================= */

function addWishlistToCart(index) {

    let item = wishlist[index];


    addToCart(
        item.name,
        item.price,
        item.image
    );

}


/* =========================
   WISHLIST COUNT
   ========================= */

function updateWishlistCount() {

    let count =
        document.getElementById(
            "wishlistCount"
        );


    if (count) {

        count.textContent =
            wishlist.length;

    }

}

/* =========================
   SEARCH
   ========================= */

function searchProducts(input) {

    let word =
        input.value.toLowerCase();

    let products =
        document.getElementsByClassName(
            "product-card"
        );

    for (let i = 0;
        i < products.length;
        i++) {

        let name =
            products[i]
                .getAttribute(
                    "data-name"
                )
                .toLowerCase();

        if (
            name.indexOf(word) != -1
        ) {

            products[i].style.display =
                "block";

        } else {

            products[i].style.display =
                "none";
        }
    }
}


/* =========================
   NEWSLETTER
   ========================= */
function subscribe(input) {

    let value =
        input.value.trim();


    if (value == "") {

        return;

    }

    else if (
        value.indexOf("@") == -1 ||
        value.indexOf(".") == -1
    ) {

        return;

    }

    else {

        input.value = "";

    }

}

/* =========================
   LANGUAGE
   ========================= */

function changeLanguage(language) {
}


/* =========================
   SOCIAL MEDIA
   ========================= */

function openSocialMedia(platform) {

    if (platform == "facebook") {

        window.open(
            "https://facebook.com",
            "_blank"
        );

    }

    else if (platform == "instagram") {

        window.open(
            "https://instagram.com",
            "_blank"
        );

    }

    else if (platform == "youtube") {

        window.open(
            "https://youtube.com",
            "_blank"
        );

    }

    else if (platform == "linkedin") {

        window.open(
            "https://linkedin.com",
            "_blank"
        );

    }

}


/* =========================
   LOGIN
   ========================= */

function loginUser() {

    let email =
        document.getElementById(
            "loginEmail"
        ).value;

    let password =
        document.getElementById(
            "loginPassword"
        ).value;

    if (
        email == "" ||
        password == ""
    ) {

        return;

    }

    else {

        window.location.href =
            "index1.html";

    }
}


/* =========================
   REGISTER
   ========================= */

function registerUser() {

    let name =
        document.getElementById(
            "registerName"
        ).value;

    let email =
        document.getElementById(
            "registerEmail"
        ).value;

    let password =
        document.getElementById(
            "registerPassword"
        ).value;


    if (
        name == "" ||
        email == "" ||
        password == ""
    ) {

        alert(
            "Please fill in all fields."
        );

    }

    else {

        alert(
            "Account created successfully!"
        );

        window.location.href =
            "login.html";

    }

}

function goToCheckout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add some products first."
        );

        return;
    }


    if (!validateCartOptions()) {

        return;
    }


    localStorage.setItem(
        "checkoutItems",
        JSON.stringify(cart)
    );


    window.location.href = "orders.html";
}

/* =========================
   START
   ========================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCartCount();

        updateWishlistCount();

        showMiniCart();

        displayCartPage();

        displayWishlistPage();

    }
);