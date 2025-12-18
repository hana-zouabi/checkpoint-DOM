// Sélection du prix total
const totalPriceElement = document.querySelector(".total");

// Fonction pour recalculer le prix total
function updateTotalPrice() {
  let total = 0;

  const products = document.querySelectorAll(".card");

  products.forEach((product) => {
    const unitPrice = parseInt(
      product.querySelector(".unit-price").textContent
    );
    const quantity = parseInt(product.querySelector(".quantity").textContent);

    total += unitPrice * quantity;
  });

  totalPriceElement.textContent = total + " $";
}

// Boutons +
const plusButtons = document.querySelectorAll(".fa-plus-circle");
plusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotalPrice();
  });
});

// Boutons -
const minusButtons = document.querySelectorAll(".fa-minus-circle");
minusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    if (parseInt(quantitySpan.textContent) > 0) {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) - 1;
      updateTotalPrice();
    }
  });
});

// SUPPRESSION PRODUIT — VERSION GARANTIE
document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".card");
    const productContainer = card.parentNode; // <-- le vrai container
    productContainer.remove();
    updateTotalPrice();
  });
});

// Boutons like (coeur)
const heartButtons = document.querySelectorAll(".fa-heart");
heartButtons.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("text-danger");
  });
});
