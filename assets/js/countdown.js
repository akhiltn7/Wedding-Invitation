/* ==========================================
   WEDDING COUNTDOWN
========================================== */

const weddingDate = new Date("August 27, 2026 08:00:00").getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function animateNumber(element, value){

    if(element.textContent !== value){

        element.style.transform = "scale(1.2)";
        element.style.opacity = "0.6";

        setTimeout(() => {

            element.textContent = value;

            element.style.transform = "scale(1)";
            element.style.opacity = "1";

        },150);

    }

}

function updateCountdown(){

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if(distance <= 0){

        clearInterval(timer);

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        const title = document.querySelector(".countdown-section h2");

        if(title){

            title.innerHTML = "💍 The Wedding Has Begun 💍";

        }

        if(typeof confetti === "function"){

            confetti({

                particleCount:250,

                spread:120,

                origin:{y:0.6}

            });

        }

        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(

        (distance % (1000 * 60 * 60 * 24))

        /

        (1000 * 60 * 60)

    );

    const minutes = Math.floor(

        (distance % (1000 * 60 * 60))

        /

        (1000 * 60)

    );

    const seconds = Math.floor(

        (distance % (1000 * 60))

        /

        1000

    );

    animateNumber(daysElement, String(days).padStart(2,"0"));

    animateNumber(hoursElement, String(hours).padStart(2,"0"));

    animateNumber(minutesElement, String(minutes).padStart(2,"0"));

    animateNumber(secondsElement, String(seconds).padStart(2,"0"));

}

updateCountdown();

const timer = setInterval(updateCountdown,1000);