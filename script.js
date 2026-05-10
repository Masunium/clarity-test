// ===== PRODUCT DATABASE =====
const products = [
  // ТЕХНИКА (TECH)
  {
    id: 1,
    name: "Ноутбук ASUS VivoBook",
    category: "tech",
    price: 52000,
    rating: 4.8,
    reviews: 347,
    orders: 1253,
    image: "💻",
    description: "Мощный ноутбук для работы и учебы"
  },
  {
    id: 2,
    name: "Смартфон Samsung Galaxy A52",
    category: "tech",
    price: 35000,
    rating: 4.6,
    reviews: 521,
    orders: 2187,
    image: "📱",
    description: "Флагманский смартфон с отличной камерой"
  },
  {
    id: 3,
    name: "Наушники Sony WH-1000XM4",
    category: "tech",
    price: 28000,
    rating: 4.9,
    reviews: 892,
    orders: 3421,
    image: "🎧",
    description: "Беспроводные наушники с шумоподавлением"
  },
  {
    id: 4,
    name: "Планшет Apple iPad Air",
    category: "tech",
    price: 45000,
    rating: 4.7,
    reviews: 234,
    orders: 876,
    image: "🖥️",
    description: "Портативный планшет для развлечений"
  },
  {
    id: 5,
    name: "Веб-камера Logitech C920",
    category: "tech",
    price: 5500,
    rating: 4.5,
    reviews: 156,
    orders: 2341,
    image: "📷",
    description: "Качественная камера для видеоконференций"
  },

  // КНИГИ (BOOKS)
  {
    id: 6,
    name: "JavaScript для начинающих",
    category: "books",
    price: 1200,
    rating: 4.4,
    reviews: 287,
    orders: 5642,
    image: "📚",
    description: "Полный курс JavaScript с практическими примерами"
  },
  {
    id: 7,
    name: "Python для анализа данных",
    category: "books",
    price: 1850,
    rating: 4.7,
    reviews: 412,
    orders: 3821,
    image: "📖",
    description: "Научись обрабатывать данные на Python"
  },
  {
    id: 8,
    name: "Веб-дизайн: современный подход",
    category: "books",
    price: 1450,
    rating: 4.5,
    reviews: 198,
    orders: 2134,
    image: "🎨",
    description: "Основы современного веб-дизайна"
  },
  {
    id: 9,
    name: "Микросервисы и архитектура",
    category: "books",
    price: 2100,
    rating: 4.6,
    reviews: 156,
    orders: 1234,
    image: "🏗️",
    description: "Проектирование масштабируемых систем"
  },
  {
    id: 10,
    name: "React в действии",
    category: "books",
    price: 1900,
    rating: 4.8,
    reviews: 523,
    orders: 4123,
    image: "⚛️",
    description: "Полное руководство по React"
  },

  // ОДЕЖДА (CLOTHES)
  {
    id: 11,
    name: "Футболка хлопковая",
    category: "clothes",
    price: 450,
    rating: 4.3,
    reviews: 234,
    orders: 8764,
    image: "👕",
    description: "Комфортная футболка из качественного хлопка"
  },
  {
    id: 12,
    name: "Джинсы классические",
    category: "clothes",
    price: 2200,
    rating: 4.6,
    reviews: 456,
    orders: 5234,
    image: "👖",
    description: "Стильные джинсы на любой случай"
  },
  {
    id: 13,
    name: "Кроссовки спортивные",
    category: "clothes",
    price: 4500,
    rating: 4.7,
    reviews: 678,
    orders: 6234,
    image: "👟",
    description: "Удобные кроссовки для занятий спортом"
  },
  {
    id: 14,
    name: "Куртка демисезонная",
    category: "clothes",
    price: 5800,
    rating: 4.5,
    reviews: 345,
    orders: 3124,
    image: "🧥",
    description: "Теплая куртка для переходного сезона"
  },
  {
    id: 15,
    name: "Носки спортивные (набор)",
    category: "clothes",
    price: 600,
    rating: 4.2,
    reviews: 123,
    orders: 12345,
    image: "🧦",
    description: "Набор из 5 пар спортивных носков"
  },

  // ДЛЯ ДОМА (HOME)
  {
    id: 16,
    name: "Светодиодная лампа",
    category: "home",
    price: 350,
    rating: 4.6,
    reviews: 567,
    orders: 9876,
    image: "💡",
    description: "Экономичная LED лампа E27"
  },
  {
    id: 17,
    name: "Полотенце махровое",
    category: "home",
    price: 800,
    rating: 4.4,
    reviews: 234,
    orders: 5432,
    image: "🛁",
    description: "Мягкое махровое полотенце 70x140"
  },
  {
    id: 18,
    name: "Кухонный нож",
    category: "home",
    price: 1200,
    rating: 4.7,
    reviews: 345,
    orders: 3456,
    image: "🔪",
    description: "Профессиональный кухонный нож"
  },
  {
    id: 19,
    name: "Кастрюля нержавеющая",
    category: "home",
    price: 2500,
    rating: 4.5,
    reviews: 223,
    orders: 2345,
    image: "🍲",
    description: "Кастрюля из нержавеющей стали 3л"
  },
  {
    id: 20,
    name: "Постельное белье",
    category: "home",
    price: 3200,
    rating: 4.6,
    reviews: 412,
    orders: 4123,
    image: "🛏️",
    description: "Комплект постельного белья 1.5 спальный"
  },

  // СПОРТ (SPORTS)
  {
    id: 21,
    name: "Гантели разборные",
    category: "sports",
    price: 4500,
    rating: 4.7,
    reviews: 234,
    orders: 2341,
    image: "💪",
    description: "Набор гантелей от 2 до 10 кг"
  },
  {
    id: 22,
    name: "Yoga коврик",
    category: "sports",
    price: 1800,
    rating: 4.5,
    reviews: 567,
    orders: 5234,
    image: "🧘",
    description: "Профессиональный коврик для йоги"
  },
  {
    id: 23,
    name: "Скакалка спортивная",
    category: "sports",
    price: 650,
    rating: 4.3,
    reviews: 145,
    orders: 8764,
    image: "🪢",
    description: "Скоростная скакалка из PVC"
  },
  {
    id: 24,
    name: "Фитнес-браслет",
    category: "sports",
    price: 3500,
    rating: 4.6,
    reviews: 456,
    orders: 3124,
    image: "⌚",
    description: "Умный браслет с отслеживанием активности"
  },
  {
    id: 25,
    name: "Мяч для фитнеса",
    category: "sports",
    price: 1200,
    rating: 4.4,
    reviews: 234,
    orders: 4567,
    image: "⚽",
    description: "Гимнастический мяч диаметр 65см"
  }
];

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || 0;

function getStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = "★".repeat(fullStars);
  if (hasHalfStar) stars += "☆";
  return stars;
}

function renderProducts(productsToRender) {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "";

  if (productsToRender.length === 0) {
    container.innerHTML = '<p style="text-align: center; padding: 40px;">Товары не найдены</p>';
    return;
  }

  productsToRender.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.category = product.category;
    card.innerHTML = `
      <div style="font-size: 24px; margin-bottom: 10px;">${product.image}</div>
      <h3>${product.name}</h3>
      <p class="card-description">${product.description}</p>
      <div class="card-price">${product.price.toLocaleString()} ₽</div>
      <div class="card-rating">
        <span class="stars">${getStarRating(product.rating)}</span>
        <span>${product.rating}</span>
      </div>
      <div class="card-orders">👥 ${product.reviews} отзывов | 📦 ${product.orders.toLocaleString()} заказов</div>
      <button class="buy-btn" data-id="${product.id}">Добавить в корзину</button>
    `;
    container.appendChild(card);
  });

  // Add event listeners to new buttons
  document.querySelectorAll(".buy-btn").forEach(btn => {
    btn.addEventListener("click", (e) => addToCart(parseInt(e.target.dataset.id)));
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="empty-cart">🛒 Корзина пуста</div>';
    cartTotal.textContent = "0 ₽";
    document.getElementById("checkoutBtn").disabled = true;
  } else {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} ₽</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Удалить</button>
        </div>
      </div>
    `).join("");

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString() + " ₽";
    document.getElementById("checkoutBtn").disabled = false;
  }
}

// ===== THEME TOGGLE =====
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// ===== PROMO MODAL =====
const promoBtn = document.getElementById("promoBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

promoBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// ===== CART SIDEBAR =====
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("show");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});

// ===== CHECKOUT =====
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");

checkoutBtn.addEventListener("click", () => {
  const orderNumber = Math.floor(100000 + Math.random() * 900000);
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  document.getElementById("orderNumber").textContent = orderNumber;
  document.getElementById("orderAmount").textContent = total.toLocaleString() + " ₽";

  // Update statistics
  orders += cart.reduce((sum, item) => sum + item.quantity, 0);
  localStorage.setItem("orders", orders);
  document.getElementById("ordersCount").textContent = (15847 + orders).toLocaleString();

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();

  // Show modal
  checkoutModal.classList.remove("hidden");
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});

closeCheckout.addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

document.getElementById("continueShoppingBtn").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.classList.add("hidden");
  }
});

// ===== SEARCH AND FILTER =====
const searchInput = document.getElementById("searchInput");
const sortInput = document.getElementById("sortInput");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeCategory = "all";

function filterAndSearch() {
  let filtered = products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      product.description.toLowerCase().includes(searchInput.value.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort
  const sortValue = sortInput.value;
  switch (sortValue) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "popular":
      filtered.sort((a, b) => b.orders - a.orders);
      break;
  }

  renderProducts(filtered);
}

searchInput.addEventListener("input", filterAndSearch);
sortInput.addEventListener("change", filterAndSearch);

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    filterAndSearch();
  });
});

// ===== FEEDBACK FORM =====
const form = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "⚠️ Пожалуйста, заполните все поля!";
    formMessage.style.color = "red";
    return;
  }

  // Simulate form submission
  formMessage.textContent = "✅ Спасибо! Ваше сообщение отправлено. Мы ответим вам в течение 24 часов.";
  formMessage.style.color = "green";

  form.reset();
  document.getElementById("subject").value = "";

  setTimeout(() => {
    formMessage.textContent = "";
  }, 5000);
});

// ===== INITIALIZE =====
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  updateCartUI();

  // Load and display orders count
  document.getElementById("ordersCount").textContent = (15847 + orders).toLocaleString();
});