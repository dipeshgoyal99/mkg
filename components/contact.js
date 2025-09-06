// components/contact.js
document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("b1RTW5JTtxfw4Lo0Y"); // apna EmailJS public key daalo

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const params = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      message: document.getElementById("message").value
    };

    status.textContent = "⏳ Sending...";

    emailjs.send("service_dod1bqr", "template_awnnlrs", params)
      .then(() => {
        status.style.color = "green";
        status.textContent = "✅ Thank you! Your message has been sent.";
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        status.style.color = "red";
        status.textContent = "❌ Error sending message. Try again later.";
      });
  });
});
