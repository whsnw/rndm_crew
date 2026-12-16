document.addEventListener("DOMContentLoaded", () => {

    // 1. Бургер-меню для мобильных
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");

    burgerBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    // Закрываем меню при клике по ссылке
    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
        });
    });

    // 2. Прогресс-бар скролла + активный пункт меню
    const progressBar = document.getElementById("progressBar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav a");

    window.addEventListener("scroll", () => {
        // Полоса прогресса
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrolled + "%";

        // Подсветка активного раздела
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (scrollTop >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

                navLinks.forEach(link => {
            const href = link.getAttribute("href");
            if (href.startsWith("#")) {
                link.classList.remove("active");
                if (href === "#" + current) {
                    link.classList.add("active");
                }
            }
        });
        });
    });

});