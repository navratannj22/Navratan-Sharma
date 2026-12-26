
// Initialize EmailJS
emailjs.init({
    publicKey: "vs_T3SX3E5708llXo",
});

// Get Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const submitBtn = document.getElementById("submit-btn");
    const status = document.getElementById("form-status");

    // Loading State
    submitBtn.disabled = true;
    submitBtn.innerText = "Sending...";

    // Send Email
    emailjs.sendForm(
        "service_9kxa2vu",
        "template_9w5x4gi",
        contactForm
    )

    .then(function () {

        status.innerText = "Message sent successfully!";
        status.style.color = "lightgreen";

        contactForm.reset();

    })

    .catch(function (error) {

        console.error("Email Error:", error);

        status.innerText = "Failed to send message. Please try again.";
        status.style.color = "red";

    })

    .finally(function () {

        submitBtn.disabled = false;
        submitBtn.innerText = "Send Enquiry";

    });

});
