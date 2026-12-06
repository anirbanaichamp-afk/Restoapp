const restaurant = {
  name: "RestoApp Demo Restaurant",
  city: "Kolkata",
  cuisine: "Multi-cuisine Indian restaurant",
  currency: "INR"
};

const imageNote = "Representative photo; may not depict the exact dish.";
const menuNote = "Demo menu data. Confirm recipe, portion size, allergens and price before publishing.";

const menuRows = [
  ["ST001", "Starters", "Paneer Tikka", "Char-grilled paneer cubes marinated with yoghurt and Indian spices.", 249, "Veg", true, "15-20 min", "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&auto=format&fit=crop&q=85"],
  ["ST002", "Starters", "Hara Bhara Kebab", "Spinach and green-pea patties with herbs, shallow-fried until crisp.", 189, "Veg", true, "15 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"],
  ["ST003", "Starters", "Crispy Corn", "Golden fried sweet corn tossed with chilli, herbs and seasoning.", 179, "Veg", false, "12 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"],
  ["ST004", "Starters", "Veg Spring Rolls", "Crisp rolls filled with seasoned vegetables, served with dipping sauce.", 169, "Veg", false, "15 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"],
  ["ST005", "Starters", "Aloo Tikki Chaat", "Spiced potato patties topped with yoghurt, chutneys and sev.", 159, "Veg", true, "15 min", "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&auto=format&fit=crop&q=85"],
  ["ST006", "Starters", "Chicken Tikka", "Boneless chicken marinated in yoghurt and spices, cooked in a tandoor-style finish.", 289, "Non-Veg", true, "20 min", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop&q=85"],
  ["ST007", "Starters", "Tandoori Chicken (Half)", "Chicken marinated in aromatic spices and roasted until smoky and tender.", 349, "Non-Veg", true, "30 min", "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900&auto=format&fit=crop&q=85"],
  ["ST008", "Starters", "Fish Finger", "Crisp crumb-coated fish strips served with a tangy dip.", 279, "Non-Veg", false, "20 min", "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&auto=format&fit=crop&q=85"],
  ["ST009", "Starters", "Chilli Chicken", "Indo-Chinese chicken tossed with peppers, onion and chilli sauce.", 269, "Non-Veg", false, "20 min", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop&q=85"],
  ["ST010", "Starters", "Chicken Seekh Kebab", "Minced chicken kebabs seasoned with herbs and grilled.", 299, "Non-Veg", true, "20 min", "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900&auto=format&fit=crop&q=85"],
  ["MC011", "Main Course", "Paneer Butter Masala", "Paneer simmered in a creamy tomato, butter and cashew-style gravy.", 279, "Veg", true, "20 min", "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&auto=format&fit=crop&q=85"],
  ["MC012", "Main Course", "Kadai Paneer", "Paneer cooked with capsicum, onion and freshly ground kadai spices.", 269, "Veg", true, "20 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["MC013", "Main Course", "Dal Makhani", "Slow-cooked black lentils finished with butter and cream.", 229, "Veg", true, "25 min", "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&auto=format&fit=crop&q=85"],
  ["MC014", "Main Course", "Chana Masala", "Chickpeas cooked in a tangy onion-tomato masala.", 199, "Veg", true, "20 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["MC015", "Main Course", "Mix Veg Curry", "Seasonal vegetables simmered in a mildly spiced Indian gravy.", 219, "Veg", true, "20 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["MC016", "Main Course", "Malai Kofta", "Soft vegetable and paneer dumplings in a rich, mildly sweet gravy.", 269, "Veg", true, "25 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["MC017", "Main Course", "Butter Chicken", "Tandoor-style chicken pieces in a buttery tomato and cream gravy.", 329, "Non-Veg", true, "25 min", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop&q=85"],
  ["MC018", "Main Course", "Chicken Curry (Bengali Style)", "Chicken cooked with potato in a homestyle Bengali onion-ginger gravy.", 299, "Non-Veg", true, "30 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["MC019", "Main Course", "Kadai Chicken", "Chicken cooked with capsicum, onion and robust kadai masala.", 319, "Non-Veg", true, "25 min", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop&q=85"],
  ["MC020", "Main Course", "Mutton Kosha", "Slow-cooked mutton in a deep, aromatic Bengali-style bhuna gravy.", 429, "Non-Veg", true, "40 min", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&auto=format&fit=crop&q=85"],
  ["RI021", "Rice & Biryani", "Veg Dum Biryani", "Fragrant basmati rice layered with vegetables, herbs and biryani spices.", 239, "Veg", true, "30 min", "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&auto=format&fit=crop&q=85"],
  ["RI022", "Rice & Biryani", "Chicken Biryani", "Aromatic basmati rice layered with spiced chicken and fried onions.", 299, "Non-Veg", true, "30 min", "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&auto=format&fit=crop&q=85"],
  ["RI023", "Rice & Biryani", "Mutton Biryani", "Kolkata-inspired biryani with tender mutton, fragrant rice and potato.", 379, "Non-Veg", true, "35 min", "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&auto=format&fit=crop&q=85"],
  ["RI024", "Rice & Biryani", "Jeera Rice", "Steamed basmati rice tempered with cumin and ghee.", 149, "Veg", false, "15 min", "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85"],
  ["RI025", "Rice & Biryani", "Veg Fried Rice", "Wok-tossed rice with mixed vegetables and light seasoning.", 189, "Veg", false, "15 min", "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85"],
  ["RI026", "Rice & Biryani", "Egg Fried Rice", "Wok-tossed rice with egg, spring onion and seasoning.", 199, "Non-Veg", false, "15 min", "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85"],
  ["RI027", "Rice & Biryani", "Chicken Fried Rice", "Wok-tossed rice with chicken, vegetables and savoury seasoning.", 229, "Non-Veg", false, "18 min", "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85"],
  ["BR028", "Breads", "Butter Naan", "Soft leavened flatbread brushed with butter.", 59, "Veg", false, "8 min", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=900&auto=format&fit=crop&q=85"],
  ["BR029", "Breads", "Garlic Naan", "Tandoor-style naan topped with garlic, coriander and butter.", 79, "Veg", false, "8 min", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=900&auto=format&fit=crop&q=85"],
  ["BR030", "Breads", "Tandoori Roti", "Whole-wheat flatbread cooked in a tandoor-style oven.", 35, "Veg", false, "7 min", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=900&auto=format&fit=crop&q=85"],
  ["BR031", "Breads", "Lachha Paratha", "Layered whole-wheat flatbread cooked with a light brush of oil.", 69, "Veg", false, "10 min", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=900&auto=format&fit=crop&q=85"],
  ["IC032", "Indo-Chinese", "Veg Hakka Noodles", "Wok-tossed noodles with vegetables, soy and mild spices.", 189, "Veg", false, "15 min", "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop&q=85"],
  ["IC033", "Indo-Chinese", "Chicken Hakka Noodles", "Wok-tossed noodles with chicken strips and vegetables.", 229, "Non-Veg", false, "18 min", "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop&q=85"],
  ["IC034", "Indo-Chinese", "Veg Manchurian (Gravy)", "Vegetable dumplings in a savoury Indo-Chinese garlic-soy gravy.", 199, "Veg", false, "20 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"],
  ["IC035", "Indo-Chinese", "Chilli Fish", "Crisp fish pieces tossed with peppers, onion and chilli sauce.", 289, "Non-Veg", false, "20 min", "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&auto=format&fit=crop&q=85"],
  ["IC036", "Indo-Chinese", "Schezwan Fried Rice", "Spicy wok-fried rice with vegetables and Schezwan sauce.", 199, "Veg", false, "15 min", "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&auto=format&fit=crop&q=85"],
  ["DE037", "Desserts", "Gulab Jamun (2 pcs)", "Soft milk-solid dumplings soaked in cardamom-scented syrup.", 99, "Veg", false, "5 min", "https://images.unsplash.com/photo-1551024506-0d7b4b8f8b3d?w=900&auto=format&fit=crop&q=85"],
  ["DE038", "Desserts", "Baked Rasgulla", "A Bengali-inspired baked cottage-cheese dessert with a caramelised top.", 129, "Veg", false, "8 min", "https://images.unsplash.com/photo-1551024506-0d7b4b8f8b3d?w=900&auto=format&fit=crop&q=85"],
  ["DE039", "Desserts", "Chocolate Brownie", "Rich chocolate brownie served as a classic dessert portion.", 149, "Veg", false, "5 min", "https://images.unsplash.com/photo-1551024506-0d7b4b8f8b3d?w=900&auto=format&fit=crop&q=85"],
  ["DE040", "Desserts", "Vanilla Ice Cream", "Two scoops of classic vanilla ice cream.", 99, "Veg", false, "5 min", "https://images.unsplash.com/photo-1551024506-0d7b4b8f8b3d?w=900&auto=format&fit=crop&q=85"],
  ["BV041", "Beverages", "Sweet Lassi", "Chilled yoghurt drink blended with sugar.", 99, "Veg", false, "5 min", "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&auto=format&fit=crop&q=85"],
  ["BV042", "Beverages", "Salted Lassi", "Chilled savoury yoghurt drink with roasted cumin.", 99, "Veg", false, "5 min", "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&auto=format&fit=crop&q=85"],
  ["BV043", "Beverages", "Fresh Lime Soda", "Refreshing lime drink served sweet, salted or mixed.", 89, "Veg", false, "5 min", "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&auto=format&fit=crop&q=85"],
  ["BV044", "Beverages", "Cold Coffee", "Chilled coffee blended with milk and a touch of sweetness.", 139, "Veg", false, "5 min", "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&auto=format&fit=crop&q=85"],
  ["BV045", "Beverages", "Masala Chai", "Indian milk tea brewed with warming spices.", 49, "Veg", false, "7 min", "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&auto=format&fit=crop&q=85"],
  ["SA046", "Salads & Sides", "Green Salad", "Fresh cucumber, tomato, onion and seasonal greens.", 99, "Veg", false, "5 min", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85"],
  ["SA047", "Salads & Sides", "Raita", "Cooling yoghurt side with cucumber and roasted cumin.", 79, "Veg", false, "5 min", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85"],
  ["SA048", "Salads & Sides", "Papad (2 pcs)", "Crisp roasted papad served as a light accompaniment.", 39, "Veg", false, "5 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"],
  ["SA049", "Salads & Sides", "Boiled Egg (2 pcs)", "Two boiled eggs served with a pinch of salt and pepper.", 69, "Non-Veg", false, "8 min", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&auto=format&fit=crop&q=85"],
  ["SA050", "Salads & Sides", "French Fries", "Golden potato fries served with tomato ketchup.", 129, "Veg", false, "12 min", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&auto=format&fit=crop&q=85"]
];

const menuItems = menuRows.map(([id, category, name, description, price, foodType, isPopular, preparationTime, imageUrl]) => ({
  id,
  restaurantName: restaurant.name,
  city: restaurant.city,
  category,
  name,
  description,
  price,
  currency: restaurant.currency,
  priceStatus: "SAMPLE_PRICE_NOT_VERIFIED",
  priceIsVerified: false,
  foodType,
  isVegetarian: foodType === "Veg",
  isAvailable: true,
  isPopular,
  preparationTime,
  imageUrl,
  imageNote,
  restaurantMenuNote: menuNote
}));

const categories = ["All", ...new Set(menuItems.map((item) => item.category))];
const categoryIcons = {
  All: "🍽️",
  Starters: "🥟",
  "Main Course": "🍛",
  "Rice & Biryani": "🍚",
  Breads: "🫓",
  "Indo-Chinese": "🍜",
  Desserts: "🍰",
  Beverages: "🥤",
  "Salads & Sides": "🥗"
};
const cart = new Map();
let activeCategory = "All";
let activeFilter = "All";
let searchQuery = "";
let toastTimeout;

const categoryList = document.querySelector("#categories");
const foodFilters = document.querySelector("#food-filters");
const menuGrid = document.querySelector("#menu-grid");
const cartPanel = document.querySelector("#cart-panel");
const cartOverlay = document.querySelector("#cart-overlay");
const cartItems = document.querySelector("#cart-items");
const cartFooter = document.querySelector("#cart-footer");
const toast = document.querySelector("#toast");

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: restaurant.currency,
    maximumFractionDigits: 0
  }).format(value);
}

function renderCategories() {
  categoryList.innerHTML = categories.map((category) => `
    <button class="category${category === activeCategory ? " active" : ""}"
      type="button" aria-pressed="${category === activeCategory}" data-category="${category}">
      <span class="emoji" aria-hidden="true">${categoryIcons[category] || "🍴"}</span>
      <strong>${category === "All" ? "All items" : category}</strong>
    </button>
  `).join("");
}

function addImageFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((image) => {
    const showFallback = () => {
      const container = image.parentElement;
      image.remove();
      if (container) container.classList.add("image-unavailable");
    };
    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });
}

function renderMenu() {
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesFilter = activeFilter === "All"
      || (activeFilter === "Popular" ? item.isPopular : item.foodType === activeFilter);
    const searchableText = `${item.name} ${item.description} ${item.category} ${item.foodType}`.toLowerCase();
    return item.isAvailable && matchesCategory && matchesFilter && searchableText.includes(searchQuery);
  });

  document.querySelector("#result-text").textContent =
    `Showing ${filteredItems.length} menu item${filteredItems.length === 1 ? "" : "s"}`;
  if (filteredItems.length === 0) {
    menuGrid.innerHTML = '<div class="no-results">No dishes found. Try another search or category.</div>';
    return;
  }

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="food-card">
      <div class="food-image" data-fallback-icon="${categoryIcons[item.category] || "🍴"}">
        <img data-fallback src="${item.imageUrl}" alt="${item.name} — representative food photo" loading="lazy">
        ${item.isPopular ? '<span class="food-badge">⭐ POPULAR</span>' : ""}
      </div>
      <div class="food-info">
        <div class="food-title-row">
          <h3 class="food-title">${item.name}</h3>
          <span class="veg-dot${item.isVegetarian ? "" : " nonveg"}" aria-hidden="true"></span>
          <span class="sr-only">${item.foodType}</span>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-bottom">
          <div><div class="price">${formatPrice(item.price)}</div><div class="prep">⏱ ${item.preparationTime}</div></div>
          <button class="add-btn" type="button" data-add="${item.id}" aria-label="Add ${item.name} to cart">ADD +</button>
        </div>
      </div>
    </article>
  `).join("");
  addImageFallbacks(menuGrid);
}

function getCartQuantity() {
  return [...cart.values()].reduce((total, quantity) => total + quantity, 0);
}

function renderCart() {
  const count = getCartQuantity();
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-count").setAttribute("aria-label", `${count} items in cart`);

  const entries = [...cart.entries()];
  if (entries.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div class="big" aria-hidden="true">🛍️</div>
        <h3>Your cart is waiting</h3>
        <p>Add something delicious from the menu.</p>
      </div>`;
    cartFooter.innerHTML = `
      <div class="bill-line"><span>Subtotal</span><strong>${formatPrice(0)}</strong></div>
      <p class="cart-note">Sample subtotal only. Taxes and delivery are not included.</p>`;
    return;
  }

  let subtotal = 0;
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    subtotal += item.price * quantity;
    return `
      <div class="cart-row">
        <div><strong>${item.name}</strong><small>${formatPrice(item.price)} each</small></div>
        <div class="qty" aria-label="${item.name} quantity">
          <button type="button" data-qty="${id}" data-delta="-1" aria-label="Remove one ${item.name}">−</button>
          <strong>${quantity}</strong>
          <button type="button" data-qty="${id}" data-delta="1" aria-label="Add one ${item.name}">+</button>
        </div>
      </div>`;
  }).join("");
  cartFooter.innerHTML = `
    <div class="bill-line"><span>Item subtotal</span><strong>${formatPrice(subtotal)}</strong></div>
    <p class="cart-note">Sample subtotal only. Taxes and delivery are not included.</p>
    <div class="bill-line bill-total"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <button class="checkout" id="checkout-button" type="button">Continue to checkout →</button>`;
}

function announce(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setCartOpen(isOpen) {
  cartPanel.classList.toggle("open", isOpen);
  cartOverlay.hidden = !isOpen;
  cartOverlay.classList.toggle("open", isOpen);
  cartPanel.inert = !isOpen;
  cartPanel.setAttribute("aria-hidden", String(!isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) document.querySelector("#close-cart").focus();
  else document.querySelector("#open-cart").focus();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth", block: "start" });
});

foodFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  foodFilters.querySelectorAll("[data-filter]").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });
  renderMenu();
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const item = menuItems.find((menuItem) => menuItem.id === button.dataset.add);
  cart.set(item.id, (cart.get(item.id) || 0) + 1);
  renderCart();
  announce(`${item.name} added to your cart`);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const id = button.dataset.qty;
  const nextQuantity = cart.get(id) + Number(button.dataset.delta);
  if (nextQuantity > 0) cart.set(id, nextQuantity);
  else cart.delete(id);
  renderCart();
});

cartFooter.addEventListener("click", (event) => {
  if (event.target.closest("#checkout-button")) {
    announce("Demo checkout — connect payment and order services to go live.");
  }
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  searchQuery = document.querySelector("#menu-search").value.trim().toLowerCase();
  renderMenu();
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#menu-search").addEventListener("input", (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  renderMenu();
});

document.querySelector("#open-cart").addEventListener("click", () => setCartOpen(true));
document.querySelector("#close-cart").addEventListener("click", () => setCartOpen(false));
cartOverlay.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartPanel.classList.contains("open")) setCartOpen(false);
});

addImageFallbacks(document.querySelector(".hero-photo"));
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderCategories();
renderMenu();
renderCart();
