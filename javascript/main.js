// Accordion (About page) - resource from w3schools + freecodecamp + lecture notes
const buttons = document.getElementsByClassName("accordion");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    const panel = document.getElementById(this.getAttribute("aria-controls"));

    panel.hidden = !panel.hidden;
    this.setAttribute("aria-expanded", !panel.hidden);
    this.classList.toggle("active");
  });
}

// Reduced stimulation (all pages)
const toggleButton = document.getElementById("accessibility-toggle");

function setMode(isOn) {
    if (isOn === true) {
        document.body.classList.add("reduced-stimulation");
    }
    else {
        document.body.classList.remove("reduced-stimulation");
    }
    toggleButton.setAttribute("aria-pressed", isOn);

    const settings = { reducedStimulation: isOn };
    localStorage.setItem("settings", JSON.stringify(settings));
}

if (toggleButton) {
    const saved = localStorage.getItem("settings");
    if (saved !== null) {
        const savedSettings = JSON.parse(saved);
        setMode(savedSettings.reducedStimulation);
    }

    toggleButton.addEventListener("click", function() {
        const isOn = document.body.classList.contains("reduced-stimulation");
        setMode(!isOn);
    });
}

// Contact form validation
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const method = document.getElementById("contact-method").value;
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let allGood = true;

    // clear old errors
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("phone-error").textContent = "";
    document.getElementById("message-error").textContent = "";

    if (name.length < 2) {
      document.getElementById("name-error").textContent = "Please enter your full name.";
      allGood = false;
    }
    if (!emailRegex.test(email)) {
      document.getElementById("email-error").textContent = "Please enter a valid email.";
      allGood = false;
    }
    if (method === "phone" && phone.length < 7) {
      document.getElementById("phone-error").textContent = "Please enter your phone number.";
      allGood = false;
    }
    if (message.length < 10) {
      document.getElementById("message-error").textContent = "Your message must be at least 10 characters.";
      allGood = false;
    }

    const status = document.getElementById("form-status");

    if (allGood) {
      status.className = "success";
      status.textContent = "Thank you, " + name + "! We received your message.";
      form.reset();
    } else {
      status.className = "error-summary";
      status.textContent = "Please fix the errors above and try again.";
    }
  });
}