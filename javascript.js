let balloonInterval;
let confettiInterval;

function startSurprise() {
    document.getElementById("music").play();
    launchFireworks();

    document.getElementById("letterBox").style.display = "block";

    // start balloons ONLY once
    if (!balloonInterval) {
        balloonInterval = setInterval(createBalloon, 500);
    }

    // start confetti
    if (!confettiInterval) {
        confettiInterval = setInterval(createConfetti, 200);
    }
}

function openLetter() {
    const box = document.getElementById("messageBox");
    box.style.display = "block";

    // smooth pop animation
    box.style.animation = "fadeIn 0.8s ease, floatBox 3s ease-in-out infinite";
}

/* 🎈 Balloon animation */
function createBalloon() {
    const b = document.createElement("div");
    b.className = "balloon";

    b.style.left = Math.random() * window.innerWidth + "px";

    const colors = ["#ff4d6d", "#ff9e00", "#00c2ff", "#7b2cbf", "#00ff94"];
    b.style.background = colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 20 + 30;
    b.style.width = size + "px";
    b.style.height = size + 10 + "px";

    // random speed
    b.style.animationDuration = (Math.random() * 3 + 4) + "s";

    document.body.appendChild(b);

    setTimeout(() => {
        b.remove();
    }, 7000);
}

/* 🎊 Confetti animation */
function createConfetti() {
    const c = document.createElement("div");
    c.className = "confetti";

    c.style.left = Math.random() * window.innerWidth + "px";

    const colors = ["red", "yellow", "blue", "green", "pink"];
    c.style.background = colors[Math.floor(Math.random() * colors.length)];

    // random fall speed
    c.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(c);

    setTimeout(() => {
        c.remove();
    }, 5000);
}
function openLetter() {
    const msg = `Dear Bhavadharini 💖

You are the most special person in my life 💫  
I hope your day is filled with happiness 🎂✨  

❤️ Forever Yours`;

    const full = document.getElementById("fullMessage");
    const textArea = document.getElementById("secretText");

    full.classList.add("show");
    textArea.innerHTML = "";

    let i = 0;

    function typeMsg() {
        if (i < msg.length) {
            textArea.innerHTML += msg.charAt(i);
            i++;
            setTimeout(typeMsg, 40);
        }
    }

    typeMsg();
}