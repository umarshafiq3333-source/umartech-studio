emailjs.init({
    publicKey: "tO3P7MRSTHb40CqbL"
});

const contactForm = document.querySelector('form[name="contact"]');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;

        emailjs.sendForm(
            'service_fxy7jh5',
            'template_wrr7yug',
            contactForm
        )
        .then(function() {
            alert('Message sent successfully!');
            contactForm.reset();
        })
        .catch(function(error) {
            console.error('EmailJS Error:', error);
            alert('Message could not be sent. Check Console for error.');
        })
        .finally(function() {
            submitButton.disabled = false;
        });
    });
}