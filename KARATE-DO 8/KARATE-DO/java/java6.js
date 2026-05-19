const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {
    link.addEventListener("click", function () {
        menuLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");

        console.log("Menu clicked:", this.innerText);
    });
});

const joinBtn = document.querySelector(".btn");

if (joinBtn) {
    joinBtn.addEventListener("click", function (e) {
        e.preventDefault();

        this.innerText = "Loading...";

        setTimeout(() => {
            window.location.href = "joinkaratenow.html";
        }, 1000);
    });
}

window.addEventListener("load", () => {
    const heroText = document.querySelector(".hero-text");

    if (heroText) {
        heroText.style.opacity = "0";
        heroText.style.transform = "translateY(30px)";

        setTimeout(() => {
            heroText.style.transition = "0.8s ease";
            heroText.style.opacity = "1";
            heroText.style.transform = "translateY(0)";
        }, 200);
    }
});

window.addEventListener("scroll", () => {
    const about = document.querySelector(".about");

    if (about) {
        const position = about.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            about.style.opacity = "1";
            about.style.transform = "translateY(0)";
            about.style.transition = "0.8s ease";
        } else {
            about.style.opacity = "0";
            about.style.transform = "translateY(50px)";
        }
    }
});