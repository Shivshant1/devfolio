// Dark/Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Contact Form Validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "❌ Please fill all fields.";
    formMsg.style.color = "red";
    return;
  }

  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    formMsg.textContent = "❌ Enter a valid email.";
    formMsg.style.color = "red";
    return;
  }

  formMsg.textContent = "✅ Message sent successfully!";
  formMsg.style.color = "green";
  form.reset();
});
