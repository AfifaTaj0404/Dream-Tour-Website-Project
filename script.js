const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    const namePattern = /^[A-Za-z\s]+$/;
    let isValid = true;

    if (nameValue === "") {
      nameError.textContent = "Please enter your name";
      isValid = false;
    } else if (!namePattern.test(nameValue)) {
      nameError.textContent = "Name should contain only letters";
      isValid = false;
    }

    if (emailValue === "") {
      emailError.textContent = "Please enter your email";
      isValid = false;
    } else if (!emailValue.includes("@")) {
      emailError.textContent = "Please enter a valid email";
      isValid = false;
    }

    if (isValid) {
      alert("Form submitted successfully!");
      form.reset();
    }
  });
}


const goaCard = document.getElementById("goaCard");
const manaliCard = document.getElementById("manaliCard");
const keralaCard = document.getElementById("keralaCard");

if (goaCard) {
  goaCard.addEventListener("click", () => {
    window.location.href = "goa.html";
  });
}

if (manaliCard) {
  manaliCard.addEventListener("click", () => {
    window.location.href = "manali.html";
  });
}

if (keralaCard) {
  keralaCard.addEventListener("click", () => {
    window.location.href = "kerala.html";
  });
}


let cart = JSON.parse(localStorage.getItem("tourCart")) || [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const popupCount = document.getElementById("popupCount");
const popupAmount = document.getElementById("popupAmount");
const cartPopup = document.getElementById("cartPopup");


function updateCartUI() {
  if (!cartCount) return;

  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price;

    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });

  popupCount.textContent = cart.length;
  popupAmount.textContent = total;
}


document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation(); 

    const name = this.dataset.name;
    const price = Number(this.dataset.price);

    cart.push({ name, price });
    localStorage.setItem("tourCart", JSON.stringify(cart));

    updateCartUI();
    alert("Package added to cart!");
  });
});


const cartIcon = document.querySelector(".cart");
if (cartIcon) {
  cartIcon.addEventListener("click", () => {
    updateCartUI();
    cartPopup.style.display = "block";
  });
}


function closeCart() {
  cartPopup.style.display = "none";
}

document.addEventListener("DOMContentLoaded", updateCartUI);





