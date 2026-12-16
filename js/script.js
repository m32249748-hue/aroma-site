// Автоматично показує поточний рік у підвалі кожної сторінки.
document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});
