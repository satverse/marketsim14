const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const qty = document.getElementById("qty");
const cost = document.getElementById("cost");

const price = 3546.77;

// Show popup
openModal.onclick = () => {
  modal.style.display = "flex";
};

// Close popup
closeModal.onclick = () => {
  modal.style.display = "none";
};

// Update total cost
qty.oninput = () => {
  cost.textContent = "₹" + (qty.value * price).toFixed(2);
};
