document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Simple form validation
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (!name || !email || !message || !email.includes("@")) {
      alert("Please fill out all fields with valid information.");
      return;
    }

    // Show success page
    window.location.href = "success.html";
  });
