// Sends the contact form to contact.php in the background and shows the result under the button.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");
  var status = document.getElementById("contact-form-status");
  if (!form || !status) return;

  var button = form.querySelector('button[type="submit"]');

  var colors = { success: "#198754", error: "#dc3545" };

  function showStatus(text, kind) {
    status.style.color = colors[kind] || "";
    status.textContent = text;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    button.disabled = true;
    showStatus("Sending...", "");

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (result) {
        if (result.status === "success") {
          form.reset();
          showStatus("Thank you! Your message has been sent.", "success");
        } else {
          showStatus(result.message || "Sorry, something went wrong. Please try again.", "error");
        }
      })
      .catch(function () {
        showStatus("Sorry, your message could not be sent. Please email us at info@galsofttech.com.", "error");
      })
      .finally(function () {
        button.disabled = false;
      });
  });
});
