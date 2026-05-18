const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');
const colorChips = document.querySelectorAll('.color-chip');
const sizeChips = document.querySelectorAll('.size-chip');
const decreaseQty = document.getElementById('decreaseQty');
const increaseQty = document.getElementById('increaseQty');
const quantityLabel = document.getElementById('quantity');
const addToCartButton = document.getElementById('addToCart');
const feedback = document.getElementById('feedback');

let quantity = 1;
let cartCount = 0;
let selectedColor = 'Azul';
let selectedSize = 'P';

function updateActive(elements, activeElement) {
  elements.forEach((element) => element.classList.remove('active'));
  activeElement.classList.add('active');
}

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => {
    const image = thumbnail.dataset.image;
    mainImage.src = image;
    updateActive(thumbnails, thumbnail);
  });
});

colorChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    updateActive(colorChips, chip);
    selectedColor = chip.dataset.color;
    mainImage.src = chip.dataset.image;
    feedback.textContent = `Cor selecionada: ${selectedColor}`;
  });
});

sizeChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    updateActive(sizeChips, chip);
    selectedSize = chip.dataset.size;
    feedback.textContent = `Tamanho selecionado: ${selectedSize}`;
  });
});

decreaseQty.addEventListener('click', () => {
  if (quantity > 1) {
    quantity -= 1;
    quantityLabel.textContent = quantity;
  }
});

increaseQty.addEventListener('click', () => {
  if (quantity < 10) {
    quantity += 1;
    quantityLabel.textContent = quantity;
  }
});

addToCartButton.addEventListener('click', () => {
  cartCount += quantity;
  feedback.textContent = `Adicionado ${quantity} item(s) ao carrinho. Total: ${cartCount}`;
  feedback.style.color = '#0f4d92';
  setTimeout(() => {
    feedback.textContent = '';
  }, 2500);
});
