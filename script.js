const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear old errors
  nameError.textContent = "";
  emailError.textContent = "";

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();

  const namePattern = /^[A-Za-z\s]+$/;
  let isValid = true;

  // NAME VALIDATION
  if (nameValue === "") {
    nameError.textContent = "Please enter your name";
    isValid = false;
  } else if (!namePattern.test(nameValue)) {
    nameError.textContent = "Name should contain only letters";
    isValid = false;
  }

  // EMAIL VALIDATION
  if (emailValue === "") {
    emailError.textContent = "Please enter your email";
    isValid = false;
  } else if (!emailValue.includes("@")) {
    emailError.textContent = "Please enter a valid email";
    isValid = false;
  }

  // SUCCESS
  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    alert("Explore this destination!");
  });
});




