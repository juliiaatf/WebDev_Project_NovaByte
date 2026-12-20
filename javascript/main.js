// Accordion (About page) - resource from w3schools + freecodecamp + lecture notes
const buttons = document.getElementsByClassName("accordion");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    const panelId = this.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);

    if (panel.hidden === true) {
      panel.hidden = false;
      this.setAttribute("aria-expanded", "true");
    }
    else {
      panel.hidden = true;
      this.setAttribute("aria-expanded", "false");
    }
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
        // Stop the form from sending to check it first
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const method = document.getElementById("contact-method").value;
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9 +-]{7,15}$/;

        let allGood = true;

        // Clear old error messages
        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("phone-error").textContent = "";
        document.getElementById("message-error").textContent = "";

        if (name.length < 2) {
            document.getElementById("name-error").textContent = "Please enter your full name.";
            allGood = false;
        }

        if (emailRegex.test(email) === false) {
            document.getElementById("email-error").textContent = "Please enter a valid email, for example name@example.com.";
            allGood = false;
        }

        // Phone number is only needed if they chose phone
        if (method === "phone" && phoneRegex.test(phone) === false) {
            document.getElementById("phone-error").textContent = "Please enter a valid phone number (7 to 15 digits).";
            allGood = false;
        }

        if (message.length < 10) {
            document.getElementById("message-error").textContent = "Your message must be at least 10 characters long.";
            allGood = false;
        }

        const status = document.getElementById("form-status");

        if (allGood === true) {
            status.className = "success";
            status.textContent = "Thank you, " + name + "! We received your message.";
            form.reset();
        }
        else {
            status.className = "error-summary";
            status.textContent = "Please fix the errors above and try again.";
        }
    });
}