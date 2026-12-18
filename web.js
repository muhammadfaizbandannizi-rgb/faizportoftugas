
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // SMOOTH SCROLL NAVIGATION
    // ==================================

    const links = document.querySelectorAll('.navbar a');

    links.forEach(function (link) {

        link.addEventListener('click', function (event) {

            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }

        });

    });


    // ==================================
    // WHATSAPP CONTACT FORM
    // ==================================

    const contactForm = document.querySelector(".contact-form");

    const nomorWhatsApp = "628XXXXXXXXXX";

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama = contactForm.querySelector(
            'input[type="text"]'
        ).value;

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value;

        const pesan = contactForm.querySelector(
            "textarea"
        ).value;

        const isiPesan =
            `Halo, saya ${nama}.\n\n` +
            `Email: ${email}\n\n` +
            `Pesan: ${pesan}`;

        const linkWhatsApp =
            `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(isiPesan)}`;

        window.open(linkWhatsApp, "_blank");

    });

});
