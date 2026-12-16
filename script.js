document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");
    const progressBar = document.getElementById("progressBar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav a");

    // 1. Бургер-меню
    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("open");
            });
        });
    }

    // 2. Прогресс-бар и активный пункт
    window.addEventListener("scroll", function () {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;

        if (progressBar) {
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
            progressBar.style.width = scrolled + "%";
        }

        if (sections.length && navLinks.length) {
            let current = "";
            sections.forEach(function (section) {
                if (scrollTop >= section.offsetTop - 120) {
                    current = section.getAttribute("id");
                }
            });

            navLinks.forEach(function (link) {
                const href = link.getAttribute("href");
                if (href && href.startsWith("#")) {
                    link.classList.remove("active");
                    if (href === "#" + current) {
                        link.classList.add("active");
                    }
                }
            });
        }
    });
});