// =====================================================
//  CampusMart — script.js
//  University Student Marketplace
// =====================================================

"use strict";

// ---- CONSTANTS ----
const ADMIN_PASSWORD = "admin123";
const LS_USER_KEY    = "campusmart_user";
const LS_PRODUCTS_KEY = "campusmart_products";
const LS_WISHLIST_KEY = "campusmart_wishlist";
const API_BASE = "api";

// ---- DEFAULT PRODUCTS ----
const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Engineering Mathematics (Vol. I & II)",
    price: 380,
    category: "books",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
    description: "Complete set of Engineering Math textbooks, 3rd edition. Covers Calculus, Linear Algebra, and Differential Equations. Lightly highlighted, excellent condition.",
    condition: "Like New",
    seller: "Arif Ahmed",
    contact: "+880 1711-000001",
    date: Date.now() - 86400000 * 5
  },
  {
    id: "p2",
    name: "Dell Inspiron 15 Laptop",
    price: 28500,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
    description: "Intel Core i5, 8GB RAM, 512GB SSD. Runs Windows 11 perfectly. Selling because I upgraded. Battery lasts 5–6 hours. Charger included.",
    condition: "Good",
    seller: "Nadia Islam",
    contact: "+880 1722-000002",
    date: Date.now() - 86400000 * 3
  },
  {
    id: "p3",
    name: "Wooden Study Chair",
    price: 1200,
    category: "furniture",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    description: "Comfortable wooden study chair with cushion. Used for one semester. No damage. Perfect for hostel room. Easy to carry.",
    condition: "Good",
    seller: "Rafiq Hasan",
    contact: "+880 1733-000003",
    date: Date.now() - 86400000 * 7
  },
  {
    id: "p4",
    name: "Sony WH-1000XM4 Headphones",
    price: 8500,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description: "Noise-cancelling over-ear headphones. Incredible sound quality. Used for 4 months, works perfectly. Comes with original box and cable.",
    condition: "Like New",
    seller: "Sumaiya Khatun",
    contact: "+880 1744-000004",
    date: Date.now() - 86400000 * 1
  },
  {
    id: "p5",
    name: "Single Bed + Mattress",
    price: 4500,
    category: "furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    description: "Standard single bed frame with a foam mattress. Used for one year. Sturdy and clean. Selling as I am leaving the hostel.",
    condition: "Fair",
    seller: "Torikul Islam",
    contact: "+880 1755-000005",
    date: Date.now() - 86400000 * 10
  },
  {
    id: "p6",
    name: "Anker 20000mAh Power Bank",
    price: 1800,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
    description: "Anker PowerCore 20000mAh. Dual USB-A output. Charges phones multiple times. Barely used, only 3 months old.",
    condition: "Like New",
    seller: "Riya Das",
    contact: "+880 1766-000006",
    date: Date.now() - 86400000 * 2
  },
  {
    id: "p7",
    name: "TP-Link Wi-Fi Router",
    price: 1100,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
    description: "TP-Link N300 wireless router. Works perfectly. Range is excellent for a hostel room. Selling as dorm provides internet now.",
    condition: "Good",
    seller: "Mizan Rahman",
    contact: "+880 1777-000007",
    date: Date.now() - 86400000 * 6
  },
  {
    id: "p8",
    name: "Introduction to Algorithms (CLRS)",
    price: 650,
    category: "books",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80",
    description: "Classic algorithm textbook (3rd edition). Some pencil marks on a few pages but all readable. Essential for CS students.",
    condition: "Good",
    seller: "Farhan Kabir",
    contact: "+880 1788-000008",
    date: Date.now() - 86400000 * 4
  },
  {
    id: "p9",
    name: "Samsung Galaxy A54",
    price: 14000,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    description: "6.4\" AMOLED display, 128GB storage, 6GB RAM. Comes with original charger and back cover. Bought 6 months ago.",
    condition: "Like New",
    seller: "Shirin Akter",
    contact: "+880 1799-000009",
    date: Date.now() - 86400000 * 8
  },
  {
    id: "p10",
    name: "Study Table with Drawers",
    price: 2800,
    category: "furniture",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
    description: "Wooden study table with 3 drawers and a bookshelf on top. Perfect size for a student room. 2 years old, solid condition.",
    condition: "Good",
    seller: "Mahmud Ali",
    contact: "+880 1800-000010",
    date: Date.now() - 86400000 * 9
  },
  {
    id: "p11",
    name: "USB-C Laptop Charger (65W)",
    price: 550,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1625591340249-3a7c49d74a9d?w=600&q=80",
    description: "Universal 65W USB-C charger compatible with most modern laptops. Works great, cable is in good shape.",
    condition: "Good",
    seller: "Priya Sen",
    contact: "+880 1811-000011",
    date: Date.now() - 86400000 * 11
  },
  {
    id: "p12",
    name: "Physics Lab Coat (Size M)",
    price: 200,
    category: "other",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    description: "Standard white lab coat, medium size. Used for 2 semesters. Washed and clean. Required for all lab courses.",
    condition: "Good",
    seller: "Tanvir Hossain",
    contact: "+880 1822-000012",
    date: Date.now() - 86400000 * 14
  }
];

// ---- STATE ----
let state = {
  user: null,
  products: [],
  wishlist: [],
  activeCategory: "all",
  searchQuery: "",
  sortBy: "newest"
};

// ---- UTILS ----
function generateId() {
  return "p" + Date.now() + Math.random().toString(36).slice(2, 6);
}

function formatPrice(n) {
  return "৳" + Number(n).toLocaleString("en-IN");
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return days + " days ago";
}

function getCategoryEmoji(cat) {
  const map = { books: "📚", electronics: "💻", furniture: "🪑", gadgets: "🎧", other: "📦" };
  return map[cat] || "📦";
}

function showToast(msg, duration = 2800) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), duration);
}

// ---- STORAGE HELPERS ----
function saveProducts() {
  localStorage.setItem(LS_PRODUCTS_KEY, JSON.stringify(state.products));
}

function loadProducts() {
  const stored = localStorage.getItem(LS_PRODUCTS_KEY);
  return stored ? JSON.parse(stored) : DEFAULT_PRODUCTS;
}

function saveWishlist() {
  localStorage.setItem(LS_WISHLIST_KEY, JSON.stringify(state.wishlist));
}

function loadWishlist() {
  const stored = localStorage.getItem(LS_WISHLIST_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveUser(user) {
  localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
}

function loadUser() {
  const stored = localStorage.getItem(LS_USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

// ---- API HELPERS ----
async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}/${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!data.success) {
    throw new Error(data.message || "Request failed.");
  }
  return data;
}

async function loginWithBackend(username, password) {
  const body = new URLSearchParams({ username, password });
  return apiRequest("login.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
}

async function loadProductsFromBackend() {
  const data = await apiRequest("products.php");
  return data.products || [];
}

async function createProductOnBackend(product) {
  const body = new URLSearchParams({
    name: product.name,
    price: String(product.price),
    category: product.category,
    condition: product.condition || "Good",
    image: product.image || "",
    description: product.description,
    seller: product.seller || "Anonymous",
    contact: product.contact || ""
  });
  return apiRequest("products.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
}

async function deleteProductOnBackend(id, seller) {
  const body = new URLSearchParams({ id, seller });
  return apiRequest("delete-product.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
}

// ---- AUTH ----
function initLogin() {
  const btnLogin   = document.getElementById("btn-login");
  const togglePw   = document.getElementById("toggle-pw");
  const pwInput    = document.getElementById("login-password");
  const errEl      = document.getElementById("login-error");

  togglePw.addEventListener("click", () => {
    const isText = pwInput.type === "text";
    pwInput.type = isText ? "password" : "text";
    togglePw.textContent = isText ? "👁" : "🙈";
  });

  pwInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") attemptLogin();
  });
  document.getElementById("login-username").addEventListener("keydown", (e) => {
    if (e.key === "Enter") attemptLogin();
  });

  btnLogin.addEventListener("click", attemptLogin);

  async function attemptLogin() {
    const username = document.getElementById("login-username").value.trim();
    const password = pwInput.value.trim();

    if (!username) {
      document.getElementById("login-username").focus();
      errEl.innerHTML = "<span>⚠</span> Please enter your name.";
      errEl.classList.remove("hidden");
      return;
    }
    try {
      await loginWithBackend(username, password);
    } catch (err) {
      // Fallback for direct file-open / no PHP server mode.
      if (password !== ADMIN_PASSWORD) {
        errEl.innerHTML = "<span>⚠</span> Incorrect access code. Please try again.";
        errEl.classList.remove("hidden");
        pwInput.value = "";
        pwInput.focus();
        return;
      }
    }

    errEl.classList.add("hidden");
    const user = { name: username, initial: username[0].toUpperCase() };
    state.user = user;
    saveUser(user);
    await startApp();
  }
}

function logout() {
  state.user = null;
  localStorage.removeItem(LS_USER_KEY);
  document.getElementById("app").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("login-password").value = "";
  document.getElementById("login-username").value = "";
}

// ---- APP INIT ----
async function startApp() {
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  // Set user info in UI
  const name = state.user.name;
  const initial = state.user.initial;

  document.getElementById("display-username").textContent = name;
  document.getElementById("user-avatar").textContent = initial;
  document.getElementById("hero-username").textContent = name.split(" ")[0];
  document.getElementById("profile-name").textContent = name;
  document.getElementById("profile-avatar").textContent = initial;

  // Load products & wishlist
  try {
    const backendProducts = await loadProductsFromBackend();
    state.products = backendProducts.length ? backendProducts : loadProducts();
    saveProducts();
  } catch (err) {
    state.products = loadProducts();
  }
  state.wishlist = loadWishlist();

  updateStats();
  renderProducts();
  renderWishlistPanel();
  renderMyListings();
  updateWishlistCount();
}

// ---- STATS ----
function updateStats() {
  document.getElementById("stat-total").textContent = state.products.length;
}

// ---- FILTER & SORT LOGIC ----
function getFilteredProducts() {
  let list = [...state.products];

  // Category filter
  if (state.activeCategory !== "all") {
    list = list.filter(p => p.category === state.activeCategory);
  }

  // Search filter
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  if (state.sortBy === "newest") {
    list.sort((a, b) => b.date - a.date);
  } else if (state.sortBy === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  }

  return list;
}

// ---- RENDER PRODUCTS ----
function renderProducts() {
  const grid       = document.getElementById("products-grid");
  const emptyState = document.getElementById("empty-state");
  const countEl    = document.getElementById("results-count");
  const labelEl    = document.getElementById("results-label");

  const filtered = getFilteredProducts();

  // Update label
  const catLabel = state.activeCategory === "all" ? "All Listings" :
    getCategoryEmoji(state.activeCategory) + " " +
    state.activeCategory.charAt(0).toUpperCase() + state.activeCategory.slice(1);
  labelEl.textContent = catLabel;
  countEl.textContent = filtered.length + " item" + (filtered.length !== 1 ? "s" : "");

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map((p, i) => createProductCardHTML(p, i)).join("");

  // Bind card events
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      // Prevent detail open when clicking buttons
      if (e.target.closest(".btn-wish-card") || e.target.closest(".btn-contact") || e.target.closest(".btn-delete")) return;
      openProductDetail(card.dataset.id);
    });
  });

  grid.querySelectorAll(".btn-wish-card").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.id, btn);
    });
  });

  grid.querySelectorAll(".btn-contact").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      contactSeller(btn.dataset.id);
    });
  });

  grid.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteProduct(btn.dataset.id);
    });
  });
}

function createProductCardHTML(p, animIndex = 0) {
  const isWished  = state.wishlist.includes(p.id);
  const isOwn     = p.seller === state.user.name;
  const imgSrc    = p.image || `https://via.placeholder.com/600x400/1e1e1e/f5a623?text=${encodeURIComponent(p.name)}`;

  return `
    <div class="product-card" data-id="${p.id}" style="animation-delay:${animIndex * 0.04}s">
      <div class="card-img">
        <img src="${imgSrc}" alt="${p.name}" loading="lazy"
          onerror="this.src='https://via.placeholder.com/600x400/1e1e1e/f5a623?text=No+Image'" />
        <span class="card-cat-badge">${getCategoryEmoji(p.category)} ${p.category}</span>
        <span class="card-condition-badge">${p.condition || "Good"}</span>
        <button class="btn-wish-card ${isWished ? "wished" : ""}" data-id="${p.id}" title="${isWished ? "Remove from wishlist" : "Add to wishlist"}">
          ${isWished ? "❤" : "♡"}
        </button>
      </div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-desc">${p.description}</div>
        <div class="card-footer">
          <div class="card-price">${formatPrice(p.price)}</div>
          <div class="card-seller">by ${p.seller || "Anonymous"} · ${timeAgo(p.date)}</div>
        </div>
        <div class="card-actions">
          <button class="btn-contact" data-id="${p.id}">📞 Contact</button>
          ${isOwn ? `<button class="btn-delete" data-id="${p.id}">🗑 Delete</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

// ---- PRODUCT DETAIL ----
function openProductDetail(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;

  const isWished = state.wishlist.includes(p.id);
  const imgSrc   = p.image || `https://via.placeholder.com/600x400/1e1e1e/f5a623?text=${encodeURIComponent(p.name)}`;

  document.getElementById("detail-content").innerHTML = `
    <div class="detail-grid">
      <div class="detail-img">
        <img src="${imgSrc}" alt="${p.name}"
          onerror="this.src='https://via.placeholder.com/600x400/1e1e1e/f5a623?text=No+Image'" />
      </div>
      <div class="detail-info">
        <div class="detail-cat">${getCategoryEmoji(p.category)} ${p.category.toUpperCase()}</div>
        <div class="detail-title">${p.name}</div>
        <div class="detail-price">${formatPrice(p.price)}</div>
        <div class="detail-meta">
          <span>🏷 ${p.condition || "Good"}</span>
          <span>📅 ${timeAgo(p.date)}</span>
        </div>
        <div class="detail-desc">${p.description}</div>
        <div class="detail-seller">👤 Listed by <strong>${p.seller || "Anonymous"}</strong></div>
        <div class="detail-btns">
          <button class="btn-contact-big" id="detail-contact-btn">📞 Contact Seller</button>
          <button class="btn-wish-big ${isWished ? "wished" : ""}" id="detail-wish-btn">${isWished ? "❤" : "♡"}</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("detail-overlay").classList.remove("hidden");

  document.getElementById("detail-contact-btn").addEventListener("click", () => contactSeller(p.id));
  document.getElementById("detail-wish-btn").addEventListener("click", (e) => {
    toggleWishlist(p.id, e.currentTarget);
    e.currentTarget.textContent = state.wishlist.includes(p.id) ? "❤" : "♡";
  });
}

// ---- WISHLIST ----
function toggleWishlist(id, btnEl) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    btnEl.innerHTML = "❤";
    btnEl.classList.add("wished");
    showToast("❤ Added to wishlist");
  } else {
    state.wishlist.splice(idx, 1);
    btnEl.innerHTML = "♡";
    btnEl.classList.remove("wished");
    showToast("Removed from wishlist");
  }
  saveWishlist();
  updateWishlistCount();
  renderWishlistPanel();
  document.getElementById("wishlist-stat").textContent = state.wishlist.length;
}

function updateWishlistCount() {
  document.getElementById("wishlist-count").textContent = state.wishlist.length;
  document.getElementById("wishlist-stat").textContent = state.wishlist.length;
}

function renderWishlistPanel() {
  const container = document.getElementById("wishlist-items");
  if (state.wishlist.length === 0) {
    container.innerHTML = '<p class="empty-wish">No items in wishlist yet.</p>';
    return;
  }
  const items = state.wishlist.map(id => state.products.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = items.map(p => {
    const imgSrc = p.image || "https://via.placeholder.com/100";
    return `
      <div class="wishlist-item" data-id="${p.id}">
        <img src="${imgSrc}" alt="${p.name}"
          onerror="this.src='https://via.placeholder.com/100'" />
        <div class="wishlist-item-info">
          <h4>${p.name}</h4>
          <span>${formatPrice(p.price)}</span>
        </div>
        <button class="btn-rm-wish" data-id="${p.id}" title="Remove">✕</button>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".btn-rm-wish").forEach(btn => {
    btn.addEventListener("click", () => {
      // Find the card button if visible
      const cardBtn = document.querySelector(`.btn-wish-card[data-id="${btn.dataset.id}"]`);
      toggleWishlist(btn.dataset.id, cardBtn || btn);
    });
  });

  container.querySelectorAll(".wishlist-item").forEach(item => {
    item.addEventListener("click", (e) => {
      if (e.target.closest(".btn-rm-wish")) return;
      openProductDetail(item.dataset.id);
    });
  });
}

// ---- CONTACT SELLER ----
function contactSeller(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  const contact = p.contact || "No contact info available";
  showToast(`📞 Contact ${p.seller}: ${contact}`, 4000);
}

// ---- DELETE PRODUCT ----
async function deleteProduct(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  if (p.seller !== state.user.name) {
    showToast("⚠ You can only delete your own listings.");
    return;
  }
  if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;

  try {
    await deleteProductOnBackend(id, state.user.name);
  } catch (err) {
    // Continue with local delete fallback when backend isn't available.
  }

  state.products = state.products.filter(x => x.id !== id);
  // Also remove from wishlist
  state.wishlist = state.wishlist.filter(wid => wid !== id);
  saveProducts();
  saveWishlist();
  updateStats();
  renderProducts();
  renderWishlistPanel();
  renderMyListings();
  updateWishlistCount();
  showToast("🗑 Listing deleted.");
}

// ---- ADD PRODUCT ----
function openModal() {
  document.getElementById("modal-overlay").classList.remove("hidden");
  document.getElementById("modal-error").classList.add("hidden");
  // Clear form
  ["prod-name","prod-price","prod-image","prod-desc","prod-contact"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("prod-category").value = "";
  document.getElementById("prod-condition").value = "Like New";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

async function submitProduct() {
  const name      = document.getElementById("prod-name").value.trim();
  const price     = document.getElementById("prod-price").value.trim();
  const category  = document.getElementById("prod-category").value;
  const condition = document.getElementById("prod-condition").value;
  const image     = document.getElementById("prod-image").value.trim();
  const desc      = document.getElementById("prod-desc").value.trim();
  const contact   = document.getElementById("prod-contact").value.trim();
  const errEl     = document.getElementById("modal-error");

  if (!name || !price || !category || !desc) {
    errEl.classList.remove("hidden");
    return;
  }
  errEl.classList.add("hidden");

  const product = {
    id:          generateId(),
    name,
    price:       parseFloat(price),
    category,
    condition,
    image:       image || "",
    description: desc,
    seller:      state.user.name,
    contact,
    date:        Date.now()
  };

  try {
    const result = await createProductOnBackend(product);
    if (result.product && result.product.id) {
      product.id = result.product.id;
      product.date = result.product.date || product.date;
    }
  } catch (err) {
    // Keep current local behavior if backend is unavailable.
  }

  state.products.unshift(product);
  saveProducts();
  updateStats();
  renderProducts();
  renderMyListings();
  closeModal();
  showToast("✅ Listing published successfully!");
}

// ---- MY LISTINGS ----
function renderMyListings() {
  const grid    = document.getElementById("my-listings-grid");
  const emptyEl = document.getElementById("my-listings-empty");
  const countEl = document.getElementById("my-listings-count");

  const myItems = state.products.filter(p => p.seller === state.user.name);
  countEl.textContent = myItems.length;

  if (myItems.length === 0) {
    grid.innerHTML = "";
    emptyEl.classList.remove("hidden");
    return;
  }
  emptyEl.classList.add("hidden");
  grid.innerHTML = myItems.map((p, i) => createProductCardHTML(p, i)).join("");

  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-wish-card") || e.target.closest(".btn-contact") || e.target.closest(".btn-delete")) return;
      openProductDetail(card.dataset.id);
    });
  });
  grid.querySelectorAll(".btn-wish-card").forEach(btn => {
    btn.addEventListener("click", (e) => { e.stopPropagation(); toggleWishlist(btn.dataset.id, btn); });
  });
  grid.querySelectorAll(".btn-contact").forEach(btn => {
    btn.addEventListener("click", (e) => { e.stopPropagation(); contactSeller(btn.dataset.id); });
  });
  grid.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", (e) => { e.stopPropagation(); deleteProduct(btn.dataset.id); });
  });
}

// ---- EVENT LISTENERS ----
function initEventListeners() {
  // Logout
  document.getElementById("btn-logout").addEventListener("click", logout);

  // Add product modal
  document.getElementById("btn-open-modal").addEventListener("click", openModal);
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target === document.getElementById("modal-overlay")) closeModal();
  });
  document.getElementById("btn-submit-product").addEventListener("click", submitProduct);

  // Detail modal close
  document.getElementById("detail-close").addEventListener("click", () => {
    document.getElementById("detail-overlay").classList.add("hidden");
  });
  document.getElementById("detail-overlay").addEventListener("click", (e) => {
    if (e.target === document.getElementById("detail-overlay")) {
      document.getElementById("detail-overlay").classList.add("hidden");
    }
  });

  // Search
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim();
    renderProducts();
  });

  // Category tabs
  document.getElementById("category-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    state.activeCategory = tab.dataset.cat;
    renderProducts();
  });

  // Sort
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Wishlist panel toggle
  document.getElementById("btn-wishlist-toggle").addEventListener("click", () => {
    const panel = document.getElementById("wishlist-panel");
    panel.classList.toggle("hidden");
  });
  document.getElementById("btn-close-wishlist").addEventListener("click", () => {
    document.getElementById("wishlist-panel").classList.add("hidden");
  });

  // Keyboard: close modals with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      document.getElementById("detail-overlay").classList.add("hidden");
      document.getElementById("wishlist-panel").classList.add("hidden");
    }
  });
}

// ---- BOOT ----
function boot() {
  initLogin();
  initEventListeners();

  // Check for existing session
  const saved = loadUser();
  if (saved) {
    state.user = saved;
    startApp();
  }
}

document.addEventListener("DOMContentLoaded", boot);
