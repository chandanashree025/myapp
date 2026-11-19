
function showSurprise() {
    const surprise = document.getElementById("surprise");

    surprise.innerHTML =
        "🎊 You are amazing! May all your dreams come true! 💖🎂";

    createConfetti();
}

function createConfetti() {
    const emojis = ["🎉", "🎊", "💖", "✨", "🎈"];

    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("span");

        confetti.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "25px";
        confetti.style.zIndex = "10";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(110vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: "linear"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }
}
