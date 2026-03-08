// Handle contact form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    document.getElementById("formMessage").textContent = "Thank you, " + name + "! Your message has been sent.";
    document.getElementById("formMessage").style.color = "green";
    this.reset();
  } else {
    document.getElementById("formMessage").textContent = "Please fill out all fields.";
    document.getElementById("formMessage").style.color = "red";
  }
});

