// Данные каталога. Минимум 8 товаров.
export const products = [
  { id: 1, title: "Ноутбук Lenovo IdeaPad", category: "Электроника", price: 54990 },
  { id: 2, title: "Смартфон Samsung Galaxy", category: "Электроника", price: 32990 },
  { id: 3, title: "Наушники Sony WH-1000", category: "Электроника", price: 18990 },
  { id: 4, title: "Книга «Чистый код»", category: "Книги", price: 2490 },
  { id: 5, title: "Книга «JavaScript. Подробное руководство»", category: "Книги", price: 3590 },
  { id: 6, title: "Кресло офисное Ergo", category: "Мебель", price: 21990 },
  { id: 7, title: "Стол письменный дубовый", category: "Мебель", price: 27990 },
  { id: 8, title: "Кофеварка De'Longhi", category: "Бытовая техника", price: 15990 },
  { id: 9, title: "Пылесос Dyson V12", category: "Бытовая техника", price: 49990 },
  { id: 10, title: "Рюкзак городской", category: "Аксессуары", price: 3490 },
];

// Уникальные категории для фильтра
export function getCategories() {
  return [...new Set(products.map((p) => p.category))];
}