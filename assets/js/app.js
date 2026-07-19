/* ==========================================
   JITHIN ❤️ VARSHA
   APP.JS
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1800);

});

/* ==========================================
OPEN INVITATION
========================================== */

const cover = document.getElementById("cover");

const main = document.getElementById("mainContent");

const openBtn = document.getElementById("openInvitation");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

openBtn.addEventListener("click", () => {

    cover.classList.add("hide");

    main.classList.add("show");

    document.body.style.overflowY = "auto";

    music.play();

    musicBtn.classList.add("playing");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================================
MUSIC BUTTON
========================================== */

let playing = true;

musicBtn.addEventListener("click", () => {

    if (playing) {

        music.pause();

        musicBtn.classList.remove("playing");

    } else {

        music.play();

        musicBtn.classList.add("playing");

    }

    playing = !playing;

});

/* ==========================================
AOS
========================================== */

AOS.init({

    duration: 1200,

    once: true,

    offset: 100

});

/* ==========================================
LIGHTBOX
========================================== */

GLightbox({

    touchNavigation: true,

    loop: true,

    zoomable: true,

    autoplayVideos: true

});

/* ==========================================
SCROLL TO TOP
========================================== */

const topBtn = document.createElement("div");

topBtn.id = "scrollTop";

topBtn.innerHTML = "<i class='fa-solid fa-arrow-up'></i>";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================================
FLOATING PETALS
========================================== */

const petalContainer = document.getElementById("petal-container");

const flowers = [

    "🌸",

    "🌺",

    "🌼",

    "💮"

];

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize = (18 + Math.random() * 18) + "px";

    petal.style.animationDuration = (6 + Math.random() * 5) + "s";

    petal.style.opacity = Math.random();

    petalContainer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 11000);

}

setInterval(createPetal, 500);

/* ==========================================
GOLD SPARKLES
========================================== */

for (let i = 0; i < 20; i++) {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "%";

    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.animationDelay = Math.random() * 3 + "s";

    document.body.appendChild(sparkle);

}

/* ==========================================
HERO PARALLAX
========================================== */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero-bg");

    if (hero) {

        hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;

    }

});

/* ==========================================
BUTTON RIPPLE
========================================== */

document.querySelectorAll("button,a").forEach(btn => {

    btn.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";

        circle.style.height = diameter + "px";

        circle.style.position = "absolute";

        circle.style.borderRadius = "50%";

        circle.style.background = "rgba(255,255,255,.4)";

        circle.style.left = e.offsetX - diameter / 2 + "px";

        circle.style.top = e.offsetY - diameter / 2 + "px";

        circle.style.transform = "scale(0)";

        circle.style.transition = ".6s";

        this.appendChild(circle);

        requestAnimationFrame(() => {

            circle.style.transform = "scale(3)";

            circle.style.opacity = "0";

        });

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

/* ==========================================
SECTION REVEAL
========================================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-in");

        }

    });

}, {

    threshold: .2

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});

/* ==========================================
CONFETTI ON OPEN
========================================== */

openBtn.addEventListener("click", () => {

    confetti({

        particleCount: 180,

        spread: 90,

        origin: {

            y: .6

        }

    });

});

/* ==========================================
END
========================================== */