// Функции работы с интерфейсом

// Заполняет выпадающий список категорий
export function renderCategoryOptions(selectEl, categories) {
  selectEl.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Все категории";
  selectEl.appendChild(allOption);

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    selectEl.appendChild(option);
  });
}

// Создаёт DOM-узел карточки товара
function createCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.className = "card-title";
  title.textContent = product.title;

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "card-price";
  price.textContent = `${product.price.toLocaleString("ru-RU")} ₽`;

  card.append(category, title, price);
  return card;
}

// Отрисовывает список товаров и пустое состояние
export function renderProducts(container, products, emptyEl, infoEl) {
  container.innerHTML = "";

  if (products.length === 0) {
    emptyEl.hidden = false;
    infoEl.textContent = "";
    return;
  }

  emptyEl.hidden = true;
  infoEl.textContent = `Найдено товаров: ${products.length}`;

  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    fragment.appendChild(createCard(product));
  });
  container.appendChild(fragment);
}