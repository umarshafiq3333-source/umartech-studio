document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.;

    let name = document.getElementById("name").value;

    document.getElementById("response").innerText =
    "Thank you " + name + "! Your message is ready.";

    document.getElementById("contactForm").reset();

});
(function () {
    emailjs.init({
        publicKey: "tO3P7MRSTHb40CqbL"
    });
})();
const contactForm = document.querySelector('form[name="contact"]');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        emailjs.sendForm(
            'service_fxy7jh5',
            'template_wrr7yug',
            this
        ).then(() => {
            alert('Message sent successfully!');
            contactForm.reset();
        }).catch((error) => {
            alert('Message could not be sent. Please try again.');
            console.log(error);
        });
    });
}