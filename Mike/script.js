// ============================
// EVENT HANDLING & FEATURES
// ============================

// Feature 1: Dark Mode Toggle
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Feature 2: Live Character Counter for Textarea
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", () => {
  charCount.textContent = `${messageInput.value.length} / 200`;
});

// ============================
// CUSTOM FORM VALIDATION
// ============================

const form = document.getElementById("feedbackForm");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop form from submitting immediately
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  // Validate name
  const name = document.getElementById("username").value.trim();
  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Name must be at least 3 characters.";
    isValid = false;
  }

  // Validate email (basic regex)
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // Validate message
  const message = messageInput.value.trim();
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
    isValid = false;
  }

  // If all checks pass
  if (isValid) {
    alert("✅ Form submitted successfully!");
    form.reset();
    charCount.textContent = "0 / 200"; // Reset character count
  }
});

// ============================
// EXTRA INTERACTION SECTION
// ============================

const funBtn = document.getElementById("funBtn");
const funResult = document.getElementById("funResult");

funBtn.addEventListener("click", () => {
  const messages = [
    "🎉 You are awesome!",
    "🚀 Keep going, you're doing great!",
    "🌟 Believe in yourself!",
    "🔥 You're on fire!"
  ];
  // Pick a random message
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  funResult.textContent = randomMessage;
});
