/* =========================
   PRETREND ORDERS / CHECKOUT
   ========================= */

document.addEventListener("DOMContentLoaded", function () {

    const ordersContainer =
        document.getElementById("ordersContainer");


    /* =========================
       GET CHECKOUT ITEMS
       ========================= */

    let checkoutItems =
        JSON.parse(
            localStorage.getItem("checkoutItems")
        ) || [];


    /* =========================
       EMPTY CHECKOUT
       ========================= */

    if (checkoutItems.length === 0) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <i class="fa-solid fa-box-open"></i>

                <h2>
                    No order yet
                </h2>

                <p>
                    Your order will appear here after checkout.
                </p>

                <a href="index1.html">
                    Start Shopping
                </a>

            </div>

        `;

        return;

    }


    /* =========================
       ORDER INFORMATION
       ========================= */

    let orderNumber =
        "PT-" +
        Math.floor(
            100000 + Math.random() * 900000
        );


    let orderDate =
        new Date().toLocaleDateString(
            "en-NG",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    /* =========================
       TOTAL
       ========================= */

    let total = 0;


    checkoutItems.forEach(function (item) {

        total +=
            Number(item.price) *
            Number(item.quantity);

    });


    /* =========================
       DELIVERY DATE
       ========================= */

    let deliveryDate =
        new Date();

    deliveryDate.setDate(
        deliveryDate.getDate() + 5
    );


    let deliveryDateText =
        deliveryDate.toLocaleDateString(
            "en-NG",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    /* =========================
       PRODUCTS
       ========================= */

    let productsHTML = "";


    checkoutItems.forEach(function (item) {

        productsHTML += `

            <div class="order-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="order-product-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        Price: ₦${Number(item.price).toLocaleString("en-NG")}
                    </p>

                    <p>
                        Quantity: ${item.quantity}
                    </p>

                    <strong>
                        ₦${(
                            Number(item.price) *
                            Number(item.quantity)
                        ).toLocaleString("en-NG")}
                    </strong>

                </div>

            </div>

        `;

    });


    /* =========================
       ORDER PAGE
       ========================= */

    ordersContainer.innerHTML = `

        <div class="order-card">


            <!-- ORDER HEADER -->

            <div class="order-header">

                <div>

                    <p>
                        Order Number
                    </p>

                    <h2>
                        ${orderNumber}
                    </h2>

                    <p>
                        Order placed on ${orderDate}
                    </p>

                </div>


                <span class="order-status">
                    Order Placed
                </span>

            </div>



            <!-- PRODUCTS -->

            <div class="order-products">

                <h2>
                    Your Items
                </h2>

                ${productsHTML}

            </div>



            <!-- TOTAL -->

            <div class="order-total">

                <span>
                    Order Total
                </span>

                <strong>
                    ₦${total.toLocaleString("en-NG")}
                </strong>

            </div>



            <!-- DELIVERY -->

            <div class="delivery-section">

                <h2>
                    🚚 Delivery Information
                </h2>

                <p>
                    <strong>
                        Estimated Delivery:
                    </strong>
                    ${deliveryDateText}
                </p>

                <p>
                    Your order is currently being prepared.
                </p>

            </div>



            <!-- TRACKING -->

            <div class="tracking-section">

                <h2>
                    📦 Track Your Order
                </h2>


                <div class="tracking-container">


                    <div class="tracking-step active">

                        <div class="tracking-icon">
                            ✓
                        </div>

                        <p>
                            Order Placed
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step">

                        <div class="tracking-icon">
                            2
                        </div>

                        <p>
                            Processing
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step">

                        <div class="tracking-icon">
                            3
                        </div>

                        <p>
                            Shipped
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step">

                        <div class="tracking-icon">
                            4
                        </div>

                        <p>
                            Delivered
                        </p>

                    </div>


                </div>

            </div>



            <!-- PAYMENT -->

            <div class="payment-section">

                <h2>
                    💳 Payment
                </h2>


                <p>
                    Select how you would like to pay.
                </p>


                <select id="paymentMethod">

                    <option value="">
                        Select Payment Method
                    </option>

                    <option value="transfer">
                        Bank Transfer
                    </option>

                    <option value="card">
                        Debit / Credit Card
                    </option>

                    <option value="cash">
                        Cash on Delivery
                    </option>

                </select>



                <!-- BANK TRANSFER -->

                <div
                    id="bankTransfer"
                    class="bank-details"
                    style="display:none;"
                >

                    <h3>
                        Bank Transfer Details
                    </h3>

                    <p>
                        Bank: PreTrend Bank
                    </p>

                    <p>
                        Account Name: PreTrend
                    </p>

                    <p>
                        Account Number: 1234567890
                    </p>

                    <p>
                        Amount to Pay:
                        <strong>
                            ₦${total.toLocaleString("en-NG")}
                        </strong>
                    </p>

                    <button
                        onclick="confirmPayment()"
                    >
                        I Have Made Payment
                    </button>

                </div>



                <!-- CARD -->

                <div
                    id="cardPayment"
                    class="card-payment"
                    style="display:none;"
                >

                    <h3>
                        Card Payment
                    </h3>

                    <input
                        type="text"
                        placeholder="Card Number"
                    >

                    <input
                        type="text"
                        placeholder="Card Holder Name"
                    >

                    <input
                        type="text"
                        placeholder="Expiry Date"
                    >

                    <input
                        type="text"
                        placeholder="CVV"
                    >

                    <button
                        onclick="confirmPayment()"
                    >
                        Pay ₦${total.toLocaleString("en-NG")}
                    </button>

                </div>


            </div>


        </div>

    `;


    /* =========================
       PAYMENT SELECTION
       ========================= */

    const paymentMethod =
        document.getElementById(
            "paymentMethod"
        );


    paymentMethod.addEventListener(
        "change",
        function () {

            const bankTransfer =
                document.getElementById(
                    "bankTransfer"
                );

            const cardPayment =
                document.getElementById(
                    "cardPayment"
                );


            bankTransfer.style.display =
                "none";

            cardPayment.style.display =
                "none";


            if (
                this.value ===
                "transfer"
            ) {

                bankTransfer.style.display =
                    "block";

            }


            if (
                this.value ===
                "card"
            ) {

                cardPayment.style.display =
                    "block";

            }

        }
    );

});



/* =========================
   CONFIRM PAYMENT
   ========================= */

function confirmPayment() {

    alert(
        "Payment submitted successfully! Your order is being processed."
    );

    // Clear the cart after successful payment
    clearCart();

}