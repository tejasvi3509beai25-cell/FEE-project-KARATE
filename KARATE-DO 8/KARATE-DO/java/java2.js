const loginLink = document.querySelector(".nav-btns a");

if (loginLink) {
    loginLink.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Login feature coming soon!");
    });
}

const trialBtn = document.querySelector(".nav-btns button");

if (trialBtn) {
    trialBtn.addEventListener("click", function () {
        this.innerText = "Starting...";
        console.log("Free trial started");
    });
}

const submitBtn = document.querySelector(".hero-form button");
const inputField = document.querySelector(".hero-form input");

if (submitBtn && inputField) {
    submitBtn.addEventListener("click", function () {
        const userInput = inputField.value.trim();

        if (userInput === "") {
            alert("Please enter your question!");
        } else {
            alert("Your question: " + userInput);
            console.log("User question:", userInput);

            inputField.value = ""; 
        }
    });
}

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.1)";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

const gridImages = document.querySelectorAll(".grid img");

gridImages.forEach(img => {
    img.addEventListener("click", () => {
        alert("This is a Kumite technique!");
    });
});