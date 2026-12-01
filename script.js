
"use strict";

/* =========================================
   15 MIN SAMOSA - COMPLETE FRONTEND SYSTEM
   ========================================= */

const $ = (id) => document.getElementById(id);

const money = (amount) => {
  return "₹" + Number(amount).toFixed(0);
};

const safeRead = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

/* =========================================
   MENU DATABASE
   ========================================= */

const menu = [
  {
    id: 1,
    name: "Pohe",
    price: 40,
    category: "Breakfast",
    emoji: "🍲",
    description: "Classic Maharashtrian pohe with peanuts.",
    time: "8 AM – 12 PM",
    popular: true
  },
  {
    id: 2,
    name: "Upma",
    price: 40,
    category: "Breakfast",
    emoji: "🥣",
    description: "Soft, savoury and comforting upma.",
    time: "8 AM – 12 PM"
  },
  {
    id: 3,
    name: "Idli Sambar",
    price: 40,
    category: "Breakfast",
    emoji: "🥥",
    description: "Soft idlis served with hot sambar.",
    time: "8 AM – 12 PM",
    popular: true
  },
  {
    id: 4,
    name: "Medu Wada",
    price: 60,
    category: "Breakfast",
    emoji: "🍩",
    description: "Crispy South Indian lentil wada.",
    time: "8 AM – 12 PM"
  },
  {
    id: 5,
    name: "Idli Wada",
    price: 50,
    category: "Breakfast",
    emoji: "🍘",
    description: "A classic breakfast combination.",
    time: "8 AM – 12 PM"
  },
  {
    id: 6,
    name: "Batata Wada Sambar",
    price: 60,
    category: "Breakfast",
    emoji: "🥔",
    description: "Potato wada served with sambar.",
    time: "8 AM – 12 PM"
  },
  {
    id: 7,
    name: "Wada Pav",
    price: 25,
    category: "Snacks",
    emoji: "🍔",
    description: "Mumbai-style spicy wada pav.",
    time: "8 AM – 7 PM",
    popular: true
  },
  {
    id: 8,
    name: "Kanda Bhaji",
    price: 50,
    category: "Snacks",
    emoji: "🧅",
    description: "Golden and crispy onion fritters.",
    time: "8 AM – 7 PM"
  },
  {
    id: 9,
    name: "Bread Pattice",
    price: 40,
    category: "Snacks",
    emoji: "🥪",
    description: "Golden bread pattice with filling.",
    time: "8 AM – 7 PM"
  },
  {
    id: 10,
    name: "Sabudana Khichdi",
    price: 60,
    category: "Snacks",
    emoji: "🍚",
    description: "Sabudana cooked with peanuts.",
    time: "8 AM – 7 PM"
  },
  {
    id: 11,
    name: "Sabudana Wada",
    price: 60,
    category: "Snacks",
    emoji: "🟠",
    description: "Crispy tapioca and peanut wada.",
    time: "8 AM – 7 PM"
  },
  {
    id: 12,
    name: "Misal Pav",
    price: 70,
    category: "Snacks",
    emoji: "🍲",
    description: "Spicy misal served with pav.",
    time: "8 AM – 7 PM",
    popular: true
  },
  {
    id: 13,
    name: "Kothimbir Wadi",
    price: 50,
    category: "Snacks",
    emoji: "🌿",
    description: "Traditional coriander snack.",
    time: "8 AM – 7 PM"
  },
  {
    id: 14,
    name: "Dahiwada",
    price: 60,
    category: "Snacks",
    emoji: "🥣",
    description: "Soft wada topped with chilled curd.",
    time: "8 AM – 7 PM"
  },
  {
    id: 15,
    name: "Mini Batata Wada",
    price: 50,
    category: "Snacks",
    emoji: "🥔",
    description: "Bite-sized potato wada.",
    time: "8 AM – 7 PM"
  },
  {
    id: 16,
    name: "Thalipith",
    price: 60,
    category: "Snacks",
    emoji: "🫓",
    description: "Traditional savoury flatbread.",
    time: "8 AM – 7 PM"
  },
  {
    id: 17,
    name: "Lime Juice",
    price: 30,
    category: "Drinks",
    emoji: "🍋",
    description: "Refreshing lime drink.",
    time: "8 AM – 7 PM"
  },
  {
    id: 18,
    name: "Kokam Sarbat",
    price: 30,
    category: "Drinks",
    emoji: "🥤",
    description: "Refreshing kokam cooler.",
    time: "8 AM – 7 PM"
  },
  {
    id: 19,
    name: "Buttermilk",
    price: 30,
    category: "Drinks",
    emoji: "🥛",
    description: "Chilled traditional buttermilk.",
    time: "8 AM – 7 PM"
  },
  {
    id: 20,
    name: "Watermelon Juice",
    price: 60,
    category: "Drinks",
    emoji: "🍉",
    description: "Fresh watermelon juice.",
    time: "8 AM – 7 PM"
  },
  {
    id: 21,
    name: "Cold Coffee",
    price: 40,
    category: "Drinks",
    emoji: "🧋",
    description: "Chilled creamy cold coffee.",
    time: "8 AM – 7 PM"
  },
  {
    id: 22,
    name: "Thali",
    price: 150,
    category: "Meals",
    emoji: "🍛",
    description: "A complete traditional meal.",
    time: "12–3 PM & 7–9:30 PM",
    popular: true
  },
  {
    id: 23,
    name: "Mini Thali Chapati",
    price: 80,
    category: "Meals",
    emoji: "🍱",
    description: "Mini meal served with chapati.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 24,
    name: "Mini Thali Rice",
    price: 80,
    category: "Meals",
    emoji: "🍱",
    description: "Mini meal served with rice.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 25,
    name: "Dal Khichdi",
    price: 80,
    category: "Meals",
    emoji: "🍚",
    description: "Comforting dal and rice khichdi.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 26,
    name: "Dahi Bhat",
    price: 80,
    category: "Meals",
    emoji: "🥣",
    description: "Cooling and creamy curd rice.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 27,
    name: "Pav Bhaji",
    price: 100,
    category: "Meals",
    emoji: "🍲",
    description: "Buttery pav with spicy bhaji.",
    time: "12–3 PM & 7–9:30 PM",
    popular: true
  },
  {
    id: 28,
    name: "Extra Pav",
    price: 20,
    category: "Meals",
    emoji: "🍞",
    description: "Extra pav for your meal.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 29,
    name: "Chapati",
    price: 10,
    category: "Meals",
    emoji: "🫓",
    description: "Fresh soft chapati.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 30,
    name: "Aamrakhand",
    price: 60,
    category: "Desserts",
    emoji: "🍮",
    description: "Sweet and creamy mango dessert.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 31,
    name: "Shrikhand",
    price: 60,
    category: "Desserts",
    emoji: "🍨",
    description: "Traditional creamy shrikhand.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 32,
    name: "Gulab Jamun",
    price: 60,
    category: "Desserts",
    emoji: "🍡",
    description: "Classic syrup-soaked sweet.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 33,
    name: "Fruit Salad",
    price: 80,
    category: "Desserts",
    emoji: "🍓",
    description: "A colourful bowl of fresh fruits.",
    time: "12–3 PM & 7–9:30 PM"
  },
  {
    id: 34,
    name: "Samosa Combo",
    price: 50,
    category: "Combos",
    emoji: "🥟",
    description: "Two crispy samosas with chutney.",
    time: "8 AM – 7 PM",
    popular: true
  },
  {
    id: 35,
    name: "Wada Pav Combo",
    price: 65,
    category: "Combos",
    emoji: "🍔",
    description: "Wada pav with a refreshing lime drink.",
    time: "8 AM – 7 PM"
  },
  {
    id: 36,
    name: "Breakfast Combo",
    price: 75,
    category: "Combos",
    emoji: "🍳",
    description: "Pohe and a chilled buttermilk.",
    time: "8 AM – 12 PM"
  },
  {
    id: 37,
    name: "Evening Snack Combo",
    price: 110,
    category: "Combos",
    emoji: "🍟",
    description: "Kanda bhaji, wada pav and lime juice.",
    time: "4 PM – 7 PM"
  },
  {
    id: 38,
    name: "Mini Meal Combo",
    price: 120,
    category: "Combos",
    emoji: "🍱",
    description: "Mini thali with a sweet treat.",
    time: "12–3 PM & 7–9:30 PM"
  }
];

/* =========================================
   APPLICATION STATE
   ========================================= */

let cart = safeRead("samosaCart", {});
let orders = safeRead("samosaOrders", []);
let activeCategory = "All";
let activeCoupon = "";
let toastTimer = null;

const coupons = {
  CAMPUS10: {
    minimum: 100,
    discount: 10
  },
  SAMOOSA20: {
    minimum: 150,
    discount: 20
  },
  STUDENT15: {
    minimum: 200,
    discount: 15
  }
};

/* =========================================
   LOCAL STORAGE
   ========================================= */

function saveCart() {
  localStorage.setItem("samosaCart", JSON.stringify(cart));
}

function saveOrders() {
  localStorage.setItem("samosaOrders", JSON.stringify(orders));
}

function saveTheme(theme) {
  localStorage.setItem("samosaTheme", theme);
}

/* =========================================
   TOAST NOTIFICATION
   ========================================= */

function showToast(message) {
  const toast = $("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* =========================================
   MENU RENDERING
   ========================================= */

function renderMenu() {
  const grid = $("foodGrid");

  if (!grid) return;

  const searchValue = $("search").value
    .trim()
    .toLowerCase();

  let filteredItems = menu.filter((item) => {
    const categoryMatch =
      activeCategory === "All" ||
      item.category === activeCategory;

    const searchMatch =
      item.name.toLowerCase().includes(searchValue) ||
      item.description.toLowerCase().includes(searchValue) ||
      item.category.toLowerCase().includes(searchValue);

    return categoryMatch && searchMatch;
  });

  const sortValue = $("sort").value;

  if (sortValue === "low") {
    filteredItems.sort((a, b) => a.price - b.price);
  }

  if (sortValue === "high") {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  if (sortValue === "az") {
    filteredItems.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortValue === "featured") {
    filteredItems.sort((a, b) =>
      Number(Boolean(b.popular)) - Number(Boolean(a.popular))
    );
  }

  $("itemCount").textContent =
    `${filteredItems.length} ITEMS TO MAKE YOUR DAY`;

  if (filteredItems.length === 0) {
    grid.innerHTML = `
      <div class="no-items">
        <h3>No food found 😕</h3>
        <p>Try a different search or category.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredItems.map((item, index) => {
    return `
      <article class="food-card"
        style="animation-delay:${Math.min(index * 35, 350)}ms">

        <div class="food-image">

          <span class="food-tag">
            ${item.category.toUpperCase()}
          </span>

          ${item.popular ? `
            <span class="popular-tag">POPULAR</span>
          ` : ""}

          <span class="food-emoji">${item.emoji}</span>
        </div>

        <div class="food-info">

          <h3>${item.name}</h3>

          <p>${item.description}</p>

          <div class="food-bottom">

            <span class="food-price">
              ${money(item.price)}
            </span>

            <button
              class="add-btn"
              data-add="${item.id}"
              type="button">
              + ADD
            </button>

          </div>

          <div class="food-time">
            ◷ ${item.time}
          </div>

        </div>
      </article>
    `;
  }).join("");
}

/* =========================================
   CATEGORY FILTER
   ========================================= */

function setCategory(category, button) {
  activeCategory = category;

  document.querySelectorAll(".category").forEach((item) => {
    item.classList.remove("active");
  });

  if (button) {
    button.classList.add("active");
  }

  renderMenu();
}

/* =========================================
   CART MANAGEMENT
   ========================================= */

function addToCart(id) {
  const item = menu.find((product) => product.id === Number(id));

  if (!item) {
    showToast("This item is unavailable.");
    return;
  }

  cart[id] = (Number(cart[id]) || 0) + 1;

  saveCart();
  renderCart();

  showToast(`${item.name} added to your bag!`);
}

function changeQuantity(id, amount) {
  if (!cart[id]) return;

  cart[id] = Number(cart[id]) + Number(amount);

  if (cart[id] <= 0) {
    delete cart[id];
  }

  saveCart();
  renderCart();
}

function clearCart() {
  cart = {};
  activeCoupon = "";

  saveCart();
  renderCart();
}

/* =========================================
   BILL CALCULATIONS
   ========================================= */

function getSubtotal() {
  let total = 0;

  Object.entries(cart).forEach(([id, quantity]) => {
    const item = menu.find((product) => product.id === Number(id));

    if (item) {
      total += item.price * Number(quantity);
    }
  });

  return total;
}

function getCartCount() {
  return Object.values(cart).reduce((total, quantity) => {
    return total + Number(quantity);
  }, 0);
}

function getDiscount() {
  if (!activeCoupon) return 0;

  const coupon = coupons[activeCoupon];

  if (!coupon) return 0;

  const subtotal = getSubtotal();

  if (subtotal < coupon.minimum) return 0;

  return Math.round(
    subtotal * coupon.discount / 100
  );
}

function getFinalTotal() {
  return Math.max(0, getSubtotal() - getDiscount());
}

/* =========================================
   CART DISPLAY
   ========================================= */

function renderCart() {
  const list = $("cartList");

  if (!list) return;

  const entries = Object.entries(cart).filter(([id, quantity]) => {
    return Number(quantity) > 0 &&
      menu.some(item => item.id === Number(id));
  });

  $("cartCount").textContent = getCartCount();

  if (entries.length === 0) {
    list.innerHTML = `
      <div class="empty-cart">
        <span>🥟</span>
        <h3>Your bag is waiting.</h3>
        <p>Add something delicious from the menu.</p>
      </div>
    `;
  } else {
    list.innerHTML = entries.map(([id, quantity]) => {
      const item = menu.find(product => product.id === Number(id));

      return `
        <div class="cart-item">

          <div class="cart-item-emoji">
            ${item.emoji}
          </div>

          <div class="cart-item-info">

            <b>${item.name}</b>

            <small>${money(item.price)} each</small>

            <div class="qty">

              <button
                type="button"
                data-change="${id}"
                data-amount="-1">
                −
              </button>

              <span>${quantity}</span>

              <button
                type="button"
                data-change="${id}"
                data-amount="1">
                +
              </button>

            </div>

          </div>

          <strong>
            ${money(item.price * quantity)}
          </strong>

        </div>
      `;
    }).join("");
  }

  $("subtotal").textContent = money(getSubtotal());
  $("discount").textContent = money(getDiscount());
  $("total").textContent = money(getFinalTotal());

  $("checkout").disabled = getCartCount() === 0;

  if (activeCoupon) {
    const coupon = coupons[activeCoupon];

    if (getSubtotal() < coupon.minimum) {
      $("couponMessage").textContent =
        `Add items worth ${money(coupon.minimum)} to use this coupon.`;
    } else {
      $("couponMessage").textContent =
        `${activeCoupon} applied successfully!`;
    }
  }
}

/* =========================================
   COUPON SYSTEM
   ========================================= */

function applyCoupon() {
  const input = $("coupon").value.trim().toUpperCase();

  if (!input) {
    showToast("Enter a coupon code first.");
    return;
  }

  const coupon = coupons[input];

  if (!coupon) {
    activeCoupon = "";
    $("couponMessage").textContent = "Invalid coupon code.";
    renderCart();
    showToast("Coupon not found.");
    return;
  }

  if (getSubtotal() < coupon.minimum) {
    activeCoupon = "";
    $("couponMessage").textContent =
      `Minimum order required: ${money(coupon.minimum)}`;

    renderCart();
    showToast("Your cart value is too low for this coupon.");
    return;
  }

  activeCoupon = input;

  renderCart();

  $("couponMessage").textContent =
    `${input} applied successfully!`;

  showToast(`${coupon.discount}% discount applied!`);
}

/* =========================================
   CART OPEN / CLOSE
   ========================================= */

function openCart() {
  $("cartPanel").classList.add("open");
  $("shade").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartPanel").classList.remove("open");
  $("shade").classList.remove("show");
  document.body.style.overflow = "";
}

/* =========================================
   CHECKOUT MODAL
   ========================================= */

function openCheckout() {
  if (getCartCount() === 0) {
    showToast("Your bag is empty.");
    return;
  }

  $("modalTotal").textContent = money(getFinalTotal());

  closeCart();

  $("checkoutModal").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  $("checkoutModal").classList.remove("show");
  document.body.style.overflow = "";
}

/* =========================================
   ORDER TOKEN GENERATOR
   ========================================= */

function generateOrderToken() {
  let token;

  do {
    const number = Math.floor(
      100000 + Math.random() * 900000
    );

    token = "SAM" + number;

  } while (orders.some(order => order.token === token));

  return token;
}

/* =========================================
   PLACE ORDER
   ========================================= */

function placeOrder(event) {
  event.preventDefault();

  if (getCartCount() === 0) {
    showToast("Your cart is empty.");
    return;
  }

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const pickup = $("pickupSlot").value;
  const note = $("note").value.trim();

  if (name.length < 2) {
    showToast("Please enter a valid name.");
    return;
  }

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    showToast("Enter a valid 10-digit mobile number.");
    return;
  }

  if (!pickup) {
    showToast("Please select a pickup preference.");
    return;
  }

  const orderItems = Object.entries(cart).map(([id, quantity]) => {
    const item = menu.find(product => product.id === Number(id));

    return {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: Number(quantity),
      emoji: item.emoji
    };
  });

  const order = {
    token: generateOrderToken(),
    name: name,
    phone: phone,
    pickup: pickup,
    note: note,
    items: orderItems,
    subtotal: getSubtotal(),
    discount: getDiscount(),
    total: getFinalTotal(),
    coupon: activeCoupon,
    status: "Order received",
    createdAt: new Date().toLocaleString()
  };

  orders.unshift(order);

  saveOrders();

  $("orderToken").textContent = order.token;

  closeCheckout();

  $("successModal").classList.add("show");

  cart = {};
  activeCoupon = "";

  $("coupon").value = "";
  $("couponMessage").textContent = "";

  $("checkoutForm").reset();

  saveCart();
  renderCart();
}

/* =========================================
   ORDER TRACKING
   ========================================= */

function trackOrder(event) {
  event.preventDefault();

  const token = $("trackInput").value.trim().toUpperCase();

  const order = orders.find(item => {
    return item.token.toUpperCase() === token;
  });

  const result = $("trackResult");

  if (!order) {
    result.innerHTML = `
      <div class="track-result-card">
        <strong>Order not found.</strong>
        <p>Please check your token and try again.</p>
      </div>
    `;

    return;
  }

  const itemList = order.items.map(item => {
    return `${item.name} × ${item.quantity}`;
  }).join(", ");

  result.innerHTML = `
    <div class="track-result-card">

      <strong>ORDER ${order.token}</strong>

      <p><b>Status:</b> ${order.status}</p>

      <p><b>Pickup:</b> ${order.pickup}</p>

      <p><b>Items:</b> ${itemList}</p>

      <p><b>Subtotal:</b> ${money(order.subtotal)}</p>

      <p><b>Discount:</b> ${money(order.discount)}</p>

      <p><b>Total:</b> ${money(order.total)}</p>

      <p><b>Placed:</b> ${order.createdAt}</p>

    </div>
  `;
}

/* =========================================
   THEME SYSTEM
   ========================================= */

function applySavedTheme() {
  const savedTheme = localStorage.getItem("samosaTheme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    $("themeBtn").textContent = "☾";
  } else {
    document.body.classList.remove("light");
    $("themeBtn").textContent = "☼";
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light");

  const theme = isLight ? "light" : "dark";

  saveTheme(theme);

  $("themeBtn").textContent = isLight ? "☾" : "☼";
}

/* =========================================
   MOBILE NAVIGATION
   ========================================= */

function toggleMobileMenu() {
  $("navigation").classList.toggle("show");
}

function closeMobileMenu() {
  $("navigation").classList.remove("show");
}

/* =========================================
   SCROLL EFFECTS
   ========================================= */

function updateScrollEffects() {
  const scrollTop = window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress = pageHeight > 0
    ? (scrollTop / pageHeight) * 100
    : 0;

  $("progress").style.width = progress + "%";

  if (scrollTop > 450) {
    $("backTop").classList.add("show");
  } else {
    $("backTop").classList.remove("show");
  }
}

function goToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================================
   SCROLL REVEAL
   ========================================= */

function setupReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => {
    observer.observe(element);
  });
}

/* =========================================
   CURSOR LIGHT EFFECT
   ========================================= */

function setupCursorGlow() {
  const glow = $("cursorGlow");

  if (!glow) return;

  if (window.matchMedia("(pointer: coarse)").matches) {
    glow.style.display = "none";
    return;
  }

  document.addEventListener("mousemove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });
}

/* =========================================
   FAQ ACCORDION
   ========================================= */

function setupFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach(other => {
        if (other !== item) {
          other.open = false;
        }
      });
    });
  });
}

/* =========================================
   NAVIGATION ACTIVE LINK
   ========================================= */

function setupActiveNavigation() {
  const sections = document.querySelectorAll("main section[id]");

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const id = entry.target.id;

      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + id
        );
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => observer.observe(section));
}

/* =========================================
   EVENT LISTENERS
   ========================================= */

function setupEvents() {

  // Add products to cart
  $("foodGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (!button) return;

    addToCart(button.dataset.add);
  });

  // Change product quantity
  $("cartList").addEventListener("click", event => {
    const button = event.target.closest("[data-change]");

    if (!button) return;

    changeQuantity(
      button.dataset.change,
      Number(button.dataset.amount)
    );
  });

  // Category buttons
  $("categories").addEventListener("click", event => {
    const button = event.target.closest("[data-cat]");

    if (!button) return;

    setCategory(button.dataset.cat, button);
  });

  // Search
  $("search").addEventListener("input", renderMenu);

  // Sorting
  $("sort").addEventListener("change", renderMenu);

  // Open and close cart
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("shade").addEventListener("click", closeCart);

  // Coupon
  $("applyCoupon").addEventListener("click", applyCoupon);

  // Checkout
  $("checkout").addEventListener("click", openCheckout);

  $("modalClose").addEventListener("click", closeCheckout);

  $("checkoutForm").addEventListener("submit", placeOrder);

  // Order tracking
  $("trackForm").addEventListener("submit", trackOrder);

  // Success modal
  $("successDone").addEventListener("click", () => {
    $("successModal").classList.remove("show");
    document.body.style.overflow = "";

    const token = $("orderToken").textContent;

    $("trackInput").value = token;

    $("track").scrollIntoView({
      behavior: "smooth"
    });

    const order = orders.find(item => item.token === token);

    if (order) {
      const fakeEvent = new Event("submit", {
        cancelable: true
      });

      $("trackForm").dispatchEvent(fakeEvent);
    }
  });

  // Theme
  $("themeBtn").addEventListener("click", toggleTheme);

  // Mobile menu
  $("mobileMenu").addEventListener("click", toggleMobileMenu);

  document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Scroll progress and back-to-top
  window.addEventListener("scroll", updateScrollEffects);

  $("backTop").addEventListener("click", goToTop);

  // Close modal when clicking outside its card
  $("checkoutModal").addEventListener("click", event => {
    if (event.target === $("checkoutModal")) {
      closeCheckout();
    }
  });

  $("successModal").addEventListener("click", event => {
    if (event.target === $("successModal")) {
      $("successModal").classList.remove("show");
      document.body.style.overflow = "";
    }
  });

  // Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
      closeCheckout();
      $("successModal").classList.remove("show");
      document.body.style.overflow = "";
    }
  });
}

/* =========================================
   APPLICATION INITIALIZATION
   ========================================= */

function initializeApp() {
  applySavedTheme();

  setupEvents();
  setupReveal();
  setupCursorGlow();
  setupFAQ();
  setupActiveNavigation();

  renderMenu();
  renderCart();

  updateScrollEffects();

  // Remove loading screen even if another feature fails.
  setTimeout(() => {
    $("loader").classList.add("hide");
  }, 500);
}

document.addEventListener("DOMContentLoaded", initializeApp);

window.addEventListener("load", () => {
  $("loader").classList.add("hide");
});
