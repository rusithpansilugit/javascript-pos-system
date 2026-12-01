//  Product array objects
const product = [
  {
    id: 1,
    name: "Club Sandwich",
    price: 8.5,
    category: "Food",
    stock: 12,
    icon: "🥪",
  },
  {
    id: 2,
    name: "Caesar Salad",
    price: 7.25,
    category: "Food",
    stock: 8,
    icon: "🥗",
  },
  {
    id: 3,
    name: "Beef Burger",
    price: 10.0,
    category: "Food",
    stock: 15,
    icon: "🍔",
  },
  {
    id: 4,
    name: "Margherita Pizza",
    price: 12.5,
    category: "Food",
    stock: 6,
    icon: "🍕",
  },
  {
    id: 5,
    name: "Pasta Bolognese",
    price: 9.75,
    category: "Food",
    stock: 3,
    icon: "🍝",
  },
  {
    id: 6,
    name: "Grilled Chicken",
    price: 11.0,
    category: "Food",
    stock: 9,
    icon: "🍗",
  },
  {
    id: 7,
    name: "Espresso",
    price: 2.5,
    category: "Drinks",
    stock: 99,
    icon: "☕",
  },
  {
    id: 8,
    name: "Latte",
    price: 3.75,
    category: "Drinks",
    stock: 99,
    icon: "🥛",
  },
  {
    id: 9,
    name: "Orange Juice",
    price: 3.0,
    category: "Drinks",
    stock: 14,
    icon: "🍊",
  },
  {
    id: 10,
    name: "Green Tea",
    price: 2.75,
    category: "Drinks",
    stock: 99,
    icon: "🍵",
  },
  {
    id: 11,
    name: "Sparkling Water",
    price: 1.5,
    category: "Drinks",
    stock: 20,
    icon: "💧",
  },
  {
    id: 12,
    name: "Smoothie",
    price: 4.5,
    category: "Drinks",
    stock: 7,
    icon: "🥤",
  },
  {
    id: 13,
    name: "Chips",
    price: 1.25,
    category: "Snacks",
    stock: 30,
    icon: "🍟",
  },
  {
    id: 14,
    name: "Trail Mix",
    price: 2.0,
    category: "Snacks",
    stock: 18,
    icon: "🥜",
  },
  {
    id: 15,
    name: "Granola Bar",
    price: 1.75,
    category: "Snacks",
    stock: 2,
    icon: "🍫",
  },
  {
    id: 16,
    name: "Popcorn",
    price: 2.25,
    category: "Snacks",
    stock: 11,
    icon: "🍿",
  },
  {
    id: 17,
    name: "Croissant",
    price: 2.5,
    category: "Bakery",
    stock: 8,
    icon: "🥐",
  },
  {
    id: 18,
    name: "Blueberry Muffin",
    price: 2.75,
    category: "Bakery",
    stock: 5,
    icon: "🧁",
  },
  {
    id: 19,
    name: "Sourdough Slice",
    price: 3.0,
    category: "Bakery",
    stock: 10,
    icon: "🍞",
  },
  {
    id: 20,
    name: "Cinnamon Roll",
    price: 3.25,
    category: "Bakery",
    stock: 4,
    icon: "🌀",
  },
  {
    id: 21,
    name: "Whole Milk",
    price: 1.8,
    category: "Dairy",
    stock: 15,
    icon: "🥛",
  },
  {
    id: 22,
    name: "Greek Yogurt",
    price: 2.5,
    category: "Dairy",
    stock: 6,
    icon: "🫙",
  },
  {
    id: 23,
    name: "Cheddar Cheese",
    price: 3.5,
    category: "Dairy",
    stock: 9,
    icon: "🧀",
  },
];

console.log(product);

const productGrid = document.getElementById("product-grid");

// here added a array to store products
let cart = [];

// add product function
const addToCart = (id) => {
  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  renderCart();
};

// change quantity function
const changeQty = (id, change) => {
  const existingItem = cart.find((item) => item.id === id);
  if (!existingItem) return;

  existingItem.qty += change;

  if (existingItem.qty <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }

  renderCart();
};

// sub total, tax and total price section
const updateTotals = () => {
  const subtotalPrice = document.getElementById("subtotal-price");
  const taxPrice = document.getElementById("tax-price");
  const totalPrice = document.getElementById("total-price");

  let subTotal = 0;

  cart.forEach((cartItem) => {
    const item = product.find((p) => p.id === cartItem.id);
    subTotal += item.price * cartItem.qty;
  });

  const tax = subTotal * 0.1;
  const total = subTotal + tax;

  subtotalPrice.textContent = `$${subTotal.toFixed(2)}`;
  taxPrice.textContent = `$${tax.toFixed(2)}`;
  totalPrice.textContent = `$${total.toFixed(2)}`;
};

// cart items
const cartItems = document.getElementById("cart-items");

const renderCart = () => {
  cartItems.innerHTML = "";

  cart.forEach((cartItem) => {
    const item = product.find((p) => p.id === cartItem.id);

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.icon} ${item.name}</span>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${cartItem.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <span>$${(item.price * cartItem.qty).toFixed(2)}</span>
      </div>
    `;
  });

  updateTotals();
};

// clear added items in the cart
const clearItems = document.getElementById("clear-cart");
const clear = () => {
  cart = [];
  renderCart();
  paymentOptions.innerHTML = "";
};

clearItems.addEventListener("click", clear);

function showProducts(items) {
  productGrid.innerHTML = "";

  items.forEach((item) => {
    productGrid.innerHTML += `
      <div class="product-card" onclick="addToCart(${item.id})">
        <span class="stock-badge">${item.stock}</span>
        <div class="prod-icon">${item.icon}</div>
        <p class="prod-name">${item.name}</p>
        <p class="prod-price">$${item.price.toFixed(2)}</p>
      </div>
    `;
  });
}

showProducts(product);

// category button active state
const dataCategoryButton = document.querySelectorAll(".catalog-buttons button");

dataCategoryButton.forEach((button) => {
  button.addEventListener("click", () => {
    dataCategoryButton.forEach((btn) => {
      btn.classList.remove("active-btn");
    });
    button.classList.add("active-btn");
  });
});

// Filter products by category

const filterButton = document.querySelectorAll(".catalog-buttons button");

filterButton.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    if (category === "All Items") {
      showProducts(product);
    } else if (category === "Food") {
      showProducts([
        product[0],
        product[1],
        product[2],
        product[3],
        product[4],
        product[5],
      ]);
    } else if (category === "Drinks") {
      showProducts([
        product[6],
        product[7],
        product[8],
        product[9],
        product[10],
        product[11],
      ]);
    } else if (category === "Snacks") {
      showProducts([product[12], product[13], product[14], product[15]]);
    } else if (category === "Bakery") {
      showProducts([product[16], product[17], product[18], product[19]]);
    } else {
      showProducts([product[20], product[21], product[22]]);
    }
  });
});

// search products

const searchProduct = document.getElementById("search-prod");

searchProduct.addEventListener("input", (e) => {
  const searchByName = e.target.value.toLowerCase();
  const filterProducts = product.filter((itemProd) => {
    return itemProd.name.toLowerCase().includes(searchByName);
  });
  showProducts(filterProducts);
});

// charge section
const chargeButton = document.getElementById("charge-btn");
const paymentOptions = document.getElementById("payment-options");

const handleChargetButton = () => {
  if (cart.length === 0) {
    alert("Please add items to the cart before proceeding to payment.");
    return;
  }

  paymentOptions.innerHTML = `
    <button id="cash-btn" onclick="showPaymentComplete('Cash')">💵 Cash</button>
    <button id="card-btn" onclick="showPaymentComplete('Card')">💳 Card</button>
  `;
};
chargeButton.addEventListener("click", handleChargetButton);

// new sale button

const newSaleButton = document.getElementById("new-sale-btn");
const handleNewSale = () => {
  cart = [];
  renderCart();
  paymentOptions.innerHTML = "";
  paymentCompleteCard.style.display = "none";
};

newSaleButton.addEventListener("click", handleNewSale);

// payment complete section (handle close button)
const closeButton = document.getElementById("close-btn");
const handleCloseButton = () => {
  paymentCompleteCard.style.display = "none";
};
closeButton.addEventListener("click", handleCloseButton);

// payment complete section and final summary
const paymentCompleteCard = document.getElementById("payment-complete-card");
const paymentMethodText = document.getElementById("payment-method-text");
const finalSummary = document.getElementById("final-summary");

const showPaymentComplete = (method) => {
  paymentCompleteCard.style.display = "block";
  paymentMethodText.textContent = `Paid with ${method}`;
  paymentOptions.innerHTML = "";

  const priceSection = document.querySelector(".price-section");
  finalSummary.innerHTML = cartItems.innerHTML + priceSection.innerHTML;
};
