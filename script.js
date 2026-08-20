// Southern Highlands — The Music Scouts
// Sign-up and contact forms are placeholders only — no submissions are sent yet.
// This file simply stops the browser from trying to "submit" anywhere and
// gives a small, honest confirmation so the form doesn't feel broken.

document.addEventListener("DOMContentLoaded", function () {
  var forms = document.querySelectorAll("form[data-placeholder]");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var note = form.querySelector(".form-status");
      if (!note) {
        note = document.createElement("p");
        note.className = "form-status form-note";
        form.appendChild(note);
      }
      note.textContent = "Sign-ups aren't switched on yet — thanks for your patience while we get set up.";
    });
  });

  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
