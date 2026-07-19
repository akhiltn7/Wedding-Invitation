/* ==========================================
   PREMIUM MUSIC CONTROLLER
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!music || !musicBtn) return;

    // Initial settings
    music.volume = 0.35;

    let isPlaying = localStorage.getItem("musicPlaying") === "true";

    // Restore previous state
    if (isPlaying) {

        musicBtn.classList.add("playing");

    }

    /* ==========================================
       FADE IN
    ========================================== */

    function fadeIn() {

        music.volume = 0;

        music.play().catch(() => {});

        let volume = 0;

        const fade = setInterval(() => {

            volume += 0.02;

            if (volume >= 0.35) {

                volume = 0.35;

                clearInterval(fade);

            }

            music.volume = volume;

        }, 120);

    }

    /* ==========================================
       FADE OUT
    ========================================== */

    function fadeOut() {

        let volume = music.volume;

        const fade = setInterval(() => {

            volume -= 0.02;

            if (volume <= 0) {

                volume = 0;

                clearInterval(fade);

                music.pause();

            }

            music.volume = volume;

        }, 120);

    }

    /* ==========================================
       TOGGLE MUSIC
    ========================================== */

    function playMusic() {

        fadeIn();

        musicBtn.classList.add("playing");

        localStorage.setItem("musicPlaying", "true");

        isPlaying = true;

    }

    function pauseMusic() {

        fadeOut();

        musicBtn.classList.remove("playing");

        localStorage.setItem("musicPlaying", "false");

        isPlaying = false;

    }

    musicBtn.addEventListener("click", () => {

        if (isPlaying) {

            pauseMusic();

        } else {

            playMusic();

        }

    });

    /* ==========================================
       OPEN INVITATION
    ========================================== */

    const openBtn = document.getElementById("openInvitation");

    if (openBtn) {

        openBtn.addEventListener("click", () => {

            if (!isPlaying) {

                playMusic();

            }

        });

    }

    /* ==========================================
       TAB VISIBILITY
    ========================================== */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            music.volume = 0.15;

        } else {

            music.volume = 0.35;

        }

    });

});