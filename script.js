document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.;

    let name = document.getElementById("name").value;

    document.getElementById("response").innerText =
    "Thank you " + name + "! Your message is ready.";

    document.getElementById("contactForm").reset();

});