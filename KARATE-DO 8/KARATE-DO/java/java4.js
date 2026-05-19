const viewBtn = document.querySelector(".text button");
const paragraphs = document.querySelectorAll(".text p");

if (viewBtn) {
    if (paragraphs.length > 1) {
        paragraphs[1].style.display = "none";
    }

    viewBtn.addEventListener("click", () => {

        if (paragraphs[1].style.display === "none") {
            paragraphs[1].style.display = "block";
            viewBtn.innerText = "View Less";
        } else {
            paragraphs[1].style.display = "none";
            viewBtn.innerText = "View More";
        }

        console.log("View button clicked");
    });
}

const image = document.querySelector(".image-box img");

if (image) {
    image.addEventListener("click", () => {
        alert("This is a Kata performance!");
    });
}

window.addEventListener("load", () => {

    const textSection = document.querySelector(".text");
    const imageBox = document.querySelector(".image-box");

    if (textSection && imageBox) {
        textSection.style.opacity = "0";
        textSection.style.transform = "translateX(-30px)";

        imageBox.style.opacity = "0";
        imageBox.style.transform = "translateX(30px)";

        setTimeout(() => {
            textSection.style.transition = "0.5s ease";
            textSection.style.opacity = "1";
            textSection.style.transform = "translateX(0)";
        }, 200);

        setTimeout(() => {
            imageBox.style.transition = "0.5s ease";
            imageBox.style.opacity = "1";
            imageBox.style.transform = "translateX(0)";
        }, 400);
    }
});