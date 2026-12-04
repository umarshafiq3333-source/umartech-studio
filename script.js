// EmailJS Initialization
emailjs.init({
    publicKey: "tO3P7MRSTHb40CqbL"
});

// Contact Form
const contactForm = document.querySelector('form[name="contact"]');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const response = document.getElementById("response");

        emailjs.sendForm(
            'service_fxy7jh5',
            'template_wrr7yug',
            contactForm
        )
        .then(function() {
            alert('Message sent successfully!');
            if (response) {
                response.innerText = "Thank you " + name + "! Your message has been sent.";
            }
            contactForm.reset();
        })
        .catch(function(error) {
            console.error('EmailJS Error:', error);
            alert('Message could not be sent. Please check EmailJS settings.');
        });
    });
}