/* ==========================================
   PREMIUM GALLERY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Initialize GLightbox
    const lightbox = GLightbox({

        selector: ".glightbox",

        touchNavigation: true,

        loop: true,

        zoomable: true,

        draggable: true,

        openEffect: "zoom",

        closeEffect: "fade",

        slideEffect: "slide"

    });

    /* ==========================
       IMAGE FADE-IN
    ========================== */

    const images = document.querySelectorAll(".gallery img");

    images.forEach((img) => {

        img.style.opacity = "0";

        img.style.transform = "scale(.9)";

        img.onload = () => {

            img.style.transition = "1s ease";

            img.style.opacity = "1";

            img.style.transform = "scale(1)";

        };

        // If image is already cached
        if (img.complete) {

            img.onload();

        }

    });

    /* ==========================
       HOVER EFFECT
    ========================== */

    images.forEach((img) => {

        img.addEventListener("mouseenter", () => {

            img.style.transform = "scale(1.08)";

        });

        img.addEventListener("mouseleave", () => {

            img.style.transform = "scale(1)";

        });

    });

    /* ==========================
       MOBILE TAP EFFECT
    ========================== */

    images.forEach((img) => {

        img.addEventListener("touchstart", () => {

            img.style.transform = "scale(.96)";

        });

        img.addEventListener("touchend", () => {

            img.style.transform = "scale(1)";

        });

    });

});