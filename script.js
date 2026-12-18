
document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.querySelector(
                '[name="name"]'
            ).value.trim();

            const email = document.querySelector(
                '[name="email"]'
            ).value.trim();

            const phone = document.querySelector(
                '[name="phone"]'
            ).value.trim();

            const interest = document.querySelector(
                '[name="interest"]'
            ).value;

            const message = document.querySelector(
                '[name="message"]'
            ).value.trim();

            const whatsappMessage =
                `Hello Anchored Real Estate!

I would like to make an enquiry.

Full Name: ${name}
Email: ${email}
Phone: ${phone}
Interest: ${interest}

Message:
${message}

I look forward to hearing from you.`;

            const whatsappURL =
                "https://wa.me/2348102219875?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }

});
