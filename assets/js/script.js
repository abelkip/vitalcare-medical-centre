document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       BACKGROUND SLIDESHOW
    ===================================== */

    const slides = document.querySelectorAll(".hero-background");
    const indicators = document.querySelectorAll(".indicator");

    let currentSlide = 0;
    let slideshowTimer = null;

    function showSlide(index) {

        if (slides.length === 0) return;

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        indicators.forEach(indicator => {
            indicator.classList.remove("active");
        });

        currentSlide = index;

        slides[currentSlide].classList.add("active");

        if (indicators[currentSlide]) {
            indicators[currentSlide].classList.add("active");
        }
    }

    function nextSlide() {

        currentSlide = (currentSlide + 1) % slides.length;

        showSlide(currentSlide);
    }

    function startSlideshow() {

        clearInterval(slideshowTimer);

        if (slides.length > 1) {
            slideshowTimer = setInterval(nextSlide, 5000);
        }
    }

    indicators.forEach((indicator, index) => {

        indicator.addEventListener("click", function () {

            showSlide(index);
            startSlideshow();

        });

    });

    if (slides.length > 0) {
        showSlide(0);
        startSlideshow();
    }


    /* =====================================
       HAMBURGER MENU
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const sideMenu = document.getElementById("sideMenu");
    const menuOverlay = document.getElementById("menuOverlay");
    const menuClose = document.getElementById("menuClose");

    function openMenu() {

        sideMenu.classList.add("active");
        menuOverlay.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

        document.body.style.overflow = "hidden";
    }

    function closeMenu() {

        sideMenu.classList.remove("active");
        menuOverlay.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        document.body.style.overflow = "";
    }

    if (menuToggle && sideMenu && menuOverlay && menuClose) {

        menuToggle.addEventListener("click", openMenu);

        menuClose.addEventListener("click", closeMenu);

        menuOverlay.addEventListener("click", closeMenu);

        document.querySelectorAll(".menu-links a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    } else {

        console.error("VitalCare menu elements are missing. Check index.html.");

    }


    /* =====================================
       PAUSE SLIDESHOW WHEN TAB IS HIDDEN
    ===================================== */

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            clearInterval(slideshowTimer);
        } else {
            startSlideshow();
        }

    });

});