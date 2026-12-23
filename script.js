
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        icon: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        icon: "⌚"
    },
    {
        id: 3,
        name: "Laptop Bag",
        price: 899,
        icon: "🎒"
    },
    {
        id: 4,
        name: "Camera",
        price: 3999,
        icon: "📷"
    },
    {
        id: 5,
        name: "Sneakers",
        price: 1999,
        icon: "👟"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 699,
        icon: "🕶️"
    }
];

let cart = [];

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const itemCount =
    document.getElementById("itemCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutModal =
    document.getElementById("checkoutModal");

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Display products
function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.icon;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(image, name, price, button);

        productContainer.appendChild(card);
    });
}

// Add to cart
function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Change quantity
function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(
            product => product.id !== productId
        );
    }

    updateCart();
}

// Remove item
function removeItem(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();
}

// Calculate item count
function calculateItemCount() {

    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// Calculate total price
function calculateTotal() {

    return cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );
}

// Update shopping cart
function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";
        cartItems.className = "empty-cart";

    } else {

        cartItems.className = "";

        cart.forEach(item => {

            const row = document.createElement("div");
            row.className = "cart-item";

            const info = document.createElement("div");

            const name = document.createElement("h3");
            name.textContent = item.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(
                item.price * item.quantity
            );

            info.append(name, price);

            const controls = document.createElement("div");
            controls.className = "quantity-controls";

            const minus = document.createElement("button");
            minus.textContent = "−";
            minus.setAttribute("aria-label", "Decrease quantity");

            minus.addEventListener("click", () => {
                changeQuantity(item.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const plus = document.createElement("button");
            plus.textContent = "+";
            plus.setAttribute("aria-label", "Increase quantity");

            plus.addEventListener("click", () => {
                changeQuantity(item.id, 1);
            });

            const remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.className = "remove-btn";

            remove.addEventListener("click", () => {
                removeItem(item.id);
            });

            controls.append(minus, quantity, plus, remove);
            row.append(info, controls);

            cartItems.appendChild(row);
        });
    }

    const count = calculateItemCount();

    cartCount.textContent = count;
    itemCount.textContent = count;

    cartTotal.textContent = formatPrice(calculateTotal());
}

// Checkout preview
function openCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty! Add some products first.");
        return;
    }

    const checkoutDetails =
        document.getElementById("checkoutDetails");

    checkoutDetails.innerHTML = "";

    cart.forEach(item => {

        const line = document.createElement("p");

        line.textContent =
            `${item.name} × ${item.quantity} = ` +
            formatPrice(item.price * item.quantity);

        checkoutDetails.appendChild(line);
    });

    document.getElementById("checkoutTotal").textContent =
        "Total: " + formatPrice(calculateTotal());

    checkoutModal.hidden = false;
}

// Close modal
function closeCheckout() {
    checkoutModal.hidden = true;
}

// Confirm demo order
function confirmOrder() {

    if (cart.length === 0) {
        closeCheckout();
        return;
    }

    alert("Your demo order has been confirmed!");

    cart = [];

    updateCart();

    closeCheckout();
}

// Event listeners
document.getElementById("checkoutBtn")
    .addEventListener("click", openCheckout);

document.getElementById("closeModal")
    .addEventListener("click", closeCheckout);

document.getElementById("confirmBtn")
    .addEventListener("click", confirmOrder);

checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) {
        closeCheckout();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCheckout();
    }
});

// Start application
displayProducts();
updateCart();
