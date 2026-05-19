const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {
    link.addEventListener("click", function () {
        menuLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});

const joinBtn = document.querySelector(".btn");

if (joinBtn) {
    joinBtn.addEventListener("click", function () {
        this.innerText = "Loading...";
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            ?.scrollIntoView({ behavior: "smooth" });
    });
});