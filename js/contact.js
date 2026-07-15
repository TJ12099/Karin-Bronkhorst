document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");

    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const name = form.elements.name.value.trim();
        const phone = form.elements.phone.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        const subject = encodeURIComponent("Website appointment enquiry");
        const body = encodeURIComponent(
            `Name: ${name}\n` +
                `Phone: ${phone}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
        );

        window.location.href = `mailto:reception@karinbronkhorst.co.za?subject=${subject}&body=${body}`;

        if (statusEl) {
            statusEl.textContent =
                "Your email app should open with your message ready to send. If it does not open, please email reception@karinbronkhorst.co.za directly.";
            statusEl.hidden = false;
        }
    });
});
