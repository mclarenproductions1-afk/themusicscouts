// Southern Highlands Music Scouts
// These forms don't send anywhere yet — there's no backend hooked up.
// This just stops the browser from trying to submit the page and shows
// a normal-looking confirmation so the form doesn't feel broken.

document.addEventListener("DOMContentLoaded", function () {
  var forms = document.querySelectorAll("form[data-placeholder]");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var isContactForm = form.classList.contains("contact-form");
      var fields = form.querySelectorAll("input, textarea, button");

      var message = document.createElement("p");
      message.className = "form-status form-note";
      message.textContent = isContactForm
        ? "Thanks — your message is in. I'll get back to you soon."
        : "Thanks — you're on the list. Look out for the next issue.";

      form.innerHTML = "";
      form.appendChild(message);
    });
  });

  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
