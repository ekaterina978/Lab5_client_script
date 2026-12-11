// Главный файл: состояние и обработчики событий
import { products, getCategories } from "./data.js";
import { renderCategoryOptions, renderProducts } from "./ui.js";

// ---------- DOM ----------
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");
const catalogEl = document.getElementById("catalog");
const emptyEl = document.getElementById("empty-state");
const infoEl = document.getElementById("results-info");

// ---------- Состояние интерфейса ----------
const state = {
  query: "",
  category: "all",
  sort: "default",
};

// ---------- Логика фильтрации и сортировки ----------
function getFilteredProducts() {
  let result = products;

  // Поиск по названию (без учёта регистра)
  const query = state.query.trim().toLowerCase();
  if (query) {
    result = result.filter((p) => p.title.toLowerCase().includes(query));
  }

  // Фильтр по категории
  if (state.category !== "all") {
    result = result.filter((p) => p.category === state.category);
  }

  // Сортировка по цене
  if (state.sort === "price-asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return result;
}

function update() {
  const filtered = getFilteredProducts();
  renderProducts(catalogEl, filtered, emptyEl, infoEl);
}

// ---------- Инициализация ----------
function init() {
  renderCategoryOptions(categorySelect, getCategories());
  update();
}

// ---------- Обработчики ----------
searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  update();
});

categorySelect.addEventListener("change", (e) => {
  state.category = e.target.value;
  update();
});

sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  update();
});

init();