
// =========================
// ELEMENTS
// =========================

const coverScreen = document.getElementById("coverScreen");
const invitation = document.getElementById("invitation");
const openBtn = document.getElementById("openBtn");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");

const petalsContainer = document.getElementById("petalsContainer");

let isOpened = false;
let petalsInterval;


// =========================
// OPEN THE GATE
// =========================

openBtn.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;

    // Open both gate doors
    coverScreen.classList.add("opened");

    // Reveal invitation
    setTimeout(function () {
        invitation.classList.add("show");
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 850);

    // Remove cover after animation
    setTimeout(function () {
        coverScreen.style.display = "none";
    }, 2200);

    // Show music control
    musicBtn.classList.add("visible");

    // Start music after user interaction
    music.play()
        .then(function () {
            musicBtn.classList.add("playing");
            musicIcon.textContent = "♫";
        })
        .catch(function () {
            musicBtn.classList.remove("playing");
            musicIcon.textContent = "♫";
        });

    // Start falling petals
    startPetals();

});


// =========================
// MUSIC BUTTON
// =========================

musicBtn.addEventListener("click", function () {

    if (music.paused) {

        music.play()
            .then(function () {
                musicBtn.classList.add("playing");
                musicIcon.textContent = "♫";
            })
            .catch(function () {
                musicIcon.textContent = "♫";
            });

    } else {

        music.pause();
        musicBtn.classList.remove("playing");
        musicIcon.textContent = "♪";

    }

});


// =========================
// COUNTDOWN
// =========================

// December 18, 2026 at 7:00 PM
const eventDate = new Date(2026, 11, 18, 19, 0, 0).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = eventDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();
setInterval(updateCountdown, 1000);


// =========================
// FALLING PETALS
// =========================

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    const size = Math.random() * 9 + 7;
    const duration = Math.random() * 5 + 6;
    const position = Math.random() * 100;

    petal.style.left = position + "%";
    petal.style.width = size + "px";
    petal.style.height = size * 1.4 + "px";
    petal.style.animationDuration = duration + "s";

    const shades = [
        "#d9a2a8",
        "#c77d8c",
        "#e8c2c0",
        "#bd9a68"
    ];

    petal.style.background =
        shades[Math.floor(Math.random() * shades.length)];

    petalsContainer.appendChild(petal);

    setTimeout(function () {
        petal.remove();
    }, duration * 1000);

}


function startPetals() {

    if (petalsInterval) return;

    // Create a few petals immediately
    for (let i = 0; i < 12; i++) {
        setTimeout(createPetal, i * 250);
    }

    // Continue creating petals
    petalsInterval = setInterval(function () {
        createPetal();
    }, 650);

}


// =========================
