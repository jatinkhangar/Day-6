document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent form from submitting

    let isValid = true;
    let nameInput = document.getElementById("name");
    let emailInput = document.getElementById("email");
    let messageInput = document.getElementById("message");
    let successMessage = document.getElementById("success-message");

    // Clear previous errors
    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
    successMessage.textContent = "";

    // Name validation
    if (nameInput.value.trim() === "") {
        nameInput.nextElementSibling.textContent = "Name is required";
        isValid = false;
    }

    // Email validation using regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
        emailInput.nextElementSibling.textContent = "Email is required";
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailInput.nextElementSibling.textContent = "Invalid email format";
        isValid = false;
    }

    // Message validation
    if (messageInput.value.trim() === "") {
        messageInput.nextElementSibling.textContent = "Message is required";
        isValid = false;
    }

    // If valid, show success
    if (isValid) {
        successMessage.textContent = "Form submitted successfully! (Demo only)";
        // Optionally clear inputs
        nameInput.value = "";
        emailInput.value = "";
        messageInput.value = "";
    }
});
