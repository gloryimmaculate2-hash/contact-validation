document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const fullNameInput = document.getElementById('fullName').value.trim();
    const emailInput = document.getElementById('email2').value.trim();
    const phoneNumberInput = document.getElementById('phoneNumber').value.trim();
    const messageInput = document.querySelector('.message-7').value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    if (fullNameInput === "") {
        nameError.textContent = "Full name is required";
        isValid = false;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(emailInput)) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    const phonePattern = /^0\d{10}$/; ///^\+?234\d{10}$/;
    if (!phonePattern.test(phoneNumberInput)) {
        phoneError.textContent = "Enter a valid phone number";
        isValid = false;
    }

    if (messageInput.length < 3) {
        messageError.textContent = "Message must be atleast 3 characters";
        isValid = false;
    }

    if (isValid) {
        alert("Message sent successfully!");
        this.reset();
    }

    console.log({ fullNameInput, emailInput, phoneNumberInput, messageInput });
});