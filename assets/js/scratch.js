/* ==========================================
   PREMIUM SCRATCH CARD
========================================== */

const canvas = document.getElementById("scratchCanvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    const container = document.querySelector(".scratch-container");

    let isDrawing = false;

    let revealed = false;

    function resizeCanvas() {

        canvas.width = container.offsetWidth;

        canvas.height = container.offsetHeight;

        drawScratchLayer();

    }

    function drawScratchLayer() {

        ctx.globalCompositeOperation = "source-over";

        // Gold Gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);

        gradient.addColorStop(0, "#d4af37");
        gradient.addColorStop(0.5, "#f7df7b");
        gradient.addColorStop(1, "#b8860b");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Decorative Text
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 26px Poppins";
        ctx.textAlign = "center";
        ctx.fillText("Scratch Here", canvas.width / 2, canvas.height / 2 - 10);

        ctx.font = "18px Poppins";
        ctx.fillText("✨ Reveal the Wedding Date ✨", canvas.width / 2, canvas.height / 2 + 30);

        ctx.globalCompositeOperation = "destination-out";
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    function getPosition(e) {

        const rect = canvas.getBoundingClientRect();

        if (e.touches) {

            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };

        }

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };

    }

    function scratch(e) {

        if (!isDrawing) return;

        const pos = getPosition(e);

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2);
        ctx.fill();

        checkReveal();
    }

    function checkReveal() {

        if (revealed) return;

        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);

        let transparent = 0;

        for (let i = 3; i < pixels.data.length; i += 4) {

            if (pixels.data[i] === 0) {

                transparent++;

            }

        }

        const percent = transparent / (canvas.width * canvas.height);

        if (percent > 0.45) {

            revealed = true;

            canvas.style.transition = ".8s";

            canvas.style.opacity = "0";

            flowerBurst();

        }

    }

    function flowerBurst() {

        if (typeof confetti === "function") {

            confetti({
                particleCount: 180,
                spread: 90,
                origin: { y: 0.6 }
            });

        }

        const flowers = ["🌸","🌺","🌼","💮","🌷"];

        for(let i=0;i<40;i++){

            const flower=document.createElement("div");

            flower.innerHTML=flowers[Math.floor(Math.random()*flowers.length)];

            flower.style.position="fixed";
            flower.style.left=Math.random()*100+"vw";
            flower.style.top="-30px";
            flower.style.fontSize=(18+Math.random()*18)+"px";
            flower.style.zIndex="9999";
            flower.style.transition="transform 5s linear";

            document.body.appendChild(flower);

            requestAnimationFrame(()=>{

                flower.style.transform=`translateY(${window.innerHeight+100}px) rotate(${Math.random()*720}deg)`;

            });

            setTimeout(()=>flower.remove(),5000);

        }

    }

    /* Mouse */

    canvas.addEventListener("mousedown", () => isDrawing = true);

    canvas.addEventListener("mouseup", () => isDrawing = false);

    canvas.addEventListener("mouseleave", () => isDrawing = false);

    canvas.addEventListener("mousemove", scratch);

    /* Touch */

    canvas.addEventListener("touchstart", () => isDrawing = true);

    canvas.addEventListener("touchend", () => isDrawing = false);

    canvas.addEventListener("touchmove", function(e){

        e.preventDefault();

        scratch(e);

    }, { passive:false });

}