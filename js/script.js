// MediCare Plus - shared JavaScript
// Book Appointment form: validation + confirmation message (no backend)
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("appointmentForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var department = document.getElementById("department").value;
    var doctor = document.getElementById("doctor").value;
    var date = document.getElementById("date").value;
    var message = document.getElementById("appointmentMessage");

    if (!name || !email || !department || !doctor || !date) {
      message.textContent = "Please fill in all the required fields.";
      message.style.color = "#c0392b";
      return;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      message.textContent = "Please enter a valid email address.";
      message.style.color = "#c0392b";
      return;
    }

    message.textContent =
      "Thank you, " + name + "! Your appointment request with " + doctor +
      " (" + department + ") on " + date + " has been received. " +
      "We will confirm it at " + email + ".";
    message.style.color = "#1e8449";
    form.reset();
  });
});
