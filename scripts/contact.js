// when the "submit-button" is clicked, the contents of the contact-page are replaced
// with a single <p> element that reads "Thank you for your message!" in size 24 font.
const submitButton = document.getElementById("submit-button");
const contactPage = document.getElementById("contact-page");

function thankUser(event) {
    // stop the form from reloading the page
    event.preventDefault();

    const message = document.createElement("p");
    message.textContent = "Thank you for your message!";
    message.style.fontSize = "24px";

    contactPage.innerHTML = "";
    contactPage.appendChild(message);
}

submitButton.addEventListener("click", thankUser);