// Retrieve the products for the checkout page
async function loadCheckout() {

    try {

        // Send a GET request to the basket API
        const response = await fetch("/api/basket");

        // Convert the response into a JavaScript object
        const data = await response.json();

        // Redirect unauthenticated users to the login page
        if (response.status === 401) {
            window.location.href = "login.html";
            return;
        }

        // Check for server errors
        if (!response.ok) {
            alert(data.message);
            return;
        }

                // Get the checkout HTML elements
        const checkoutItems = document.getElementById("checkout-items");
        const checkoutTotal = document.getElementById("checkout-total");

        // Clear the checkout container
        checkoutItems.innerHTML = "";

        // Display the selected products
        for (const item of data.items) {
            checkoutItems.innerHTML += `
                <div class="basket-item">
                    <img src="${item.image}" alt="${item.name}">

                    <div class="basket-details">
                        <h3>${item.name}</h3>
                        <p>Price: €${item.price.toFixed(2)}</p>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Subtotal: €${item.subtotal.toFixed(2)}</p>
                    </div>
                </div>
            `;
        }

        // Display the total order price
        checkoutTotal.textContent = data.total.toFixed(2);

        // Get the Place Order button
        const placeOrderButton = document.getElementById("place-order-button");

        // Check if the basket is empty
        if (data.items.length === 0) {
            checkoutItems.textContent = "Your basket is empty";
            placeOrderButton.disabled = true;
        } else {
            placeOrderButton.disabled = false;
        }

    } catch (error) {

        // Handle connection errors
        alert("Error connecting to the server");

    }
}

// Load the checkout when the page opens
loadCheckout();

// Confirm the simulated order
async function placeOrder() {

    try {

        // Send the order request to the server
        const response = await fetch("/api/checkout", {
            method: "POST"
        });

        // Convert the server response into a JavaScript object
        const data = await response.json();

        // Check for server errors
        if (!response.ok) {
            alert(data.message);
            return;
        }

        // Display the order confirmation
        document.getElementById("order-message").textContent = data.message;

        // Refresh the checkout information
        await loadCheckout();

    } catch (error) {

        // Display the error details in the console
        console.log(error);

        // Handle connection errors
        alert("Error connecting to the server");

    }
}