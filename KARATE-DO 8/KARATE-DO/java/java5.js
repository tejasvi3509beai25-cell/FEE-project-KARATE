function showForm(type) {
    const choiceBox = document.getElementById("choiceBox");
    const formBox = document.getElementById("formBox");
    const formTitle = document.getElementById("formTitle");

    choiceBox.style.display = "none";
    formBox.style.display = "block";

    if (type === "student") {
        formTitle.innerText = "Student Registration";
    } else {
        formTitle.innerText = "Visitor Registration";
    }
}

const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("Form submitted successfully!");
        console.log("Form submitted");
    });
}