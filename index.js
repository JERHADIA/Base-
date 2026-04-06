const form = document.querySelector("#email-box");
const submitButton = document.querySelector("#submit-btn");
const errorMessage = document.querySelector("#error-message");
const emailInput = document.querySelector("#email");



function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


form.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();;
    if (validateEmail(email)) {
        errorMessage.style.display = "none";
        emailInput.style.borderColor = "hsl(0, 36%, 70%)";
        alert("Thank you for subscribing!");
    } else {
        errorMessage.style.display = "block";
        emailInput.style.borderColor = "hsl(0, 100%, 67%)";
    }
});