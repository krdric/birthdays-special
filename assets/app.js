
// ==========================================
// PERSONAL DETAILS
// ==========================================

const PERSON_NAME = "Aditi";

const BIRTHDAY_MESSAGE =
"Happy Birthday to my favourite person, Aditi! You are one of the most special people in my life. May your days be filled with happiness, your heart with peace, and your life with beautiful memories. Keep smiling, keep shining, and never stop believing in your dreams. You deserve all the love in the world. ❤️";

const MUSIC_PATH = "music/birthday-song.mp3";


// ==========================================
// HELPER FUNCTION
// ==========================================

const $ = (id) => document.getElementById(id);


// ==========================================
// NAME SETUP
// ==========================================

$("heroName").textContent = PERSON_NAME;
$("cakeName").textContent = PERSON_NAME;
$("footerName").textContent = PERSON_NAME;


// ==========================================
// BACKGROUND MUSIC
// ==========================================

const audio = $("birthdayMusic");

audio.src = MUSIC_PATH;
audio.loop = true;

let musicStarted = false;

$("musicToggle").addEventListener("click", async () => {

    if (audio.paused) {

        try {

            await audio.play();

            musicStarted = true;

            $("musicLabel").textContent = "Pause music";

        } catch (error) {

            $("musicLabel").textContent = "Tap to play";

            console.log("Music could not play:", error);

        }

    } else {

        audio.pause();

        $("musicLabel").textContent = "Play music";

    }

});

audio.addEventListener("play", () => {
    $("musicLabel").textContent = "Pause music";
});

audio.addEventListener("pause", () => {
    $("musicLabel").textContent = "Play music";
});


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(id) {

    const target = document.getElementById(id)
        ? id
        : "welcome";

    document.querySelectorAll(".page").forEach(page => {

        page.classList.toggle(
            "active",
            page.id === target
        );

    });

    if (location.hash !== "#" + target) {

        history.pushState(
            { page: target },
            "",
            "#" + target
        );

    }

    if (target === "message") {
        startTyping();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Navigation buttons

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.go);

    });

});


// Browser back and forward buttons

window.addEventListener("popstate", () => {

    const id = location.hash.slice(1) || "welcome";

    document.querySelectorAll(".page").forEach(page => {

        page.classList.toggle(
            "active",
            page.id === id
        );

    });

    if (id === "message") {
        startTyping();
    }

});


// Initial page

const initial = location.hash.slice(1);

if (initial && $(initial)) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.toggle(
            "active",
            page.id === initial
        );

    });

}


// ==========================================
// CAKE AND CANDLE ANIMATION
// ==========================================

$("blowCandles").addEventListener("click", () => {

    $("flames").classList.add("off");

    $("wishNote").textContent =
        "Your wish has been sent to the universe. ✨";

    burstConfetti(150);

});


// ==========================================
// PHOTO SLIDESHOW
// ==========================================

let photos = [];

let photoIndex = 0;

let slideshowTimer = null;

let playing = true;

const slide = $("slideImage");


// Load photos.json

async function loadPhotos() {

    try {

        const response = await fetch(
            "photos.json",
            { cache: "no-store" }
        );

        if (!response.ok) {

            throw new Error("photos.json not found");

        }

        const photoList = await response.json();

        if (!Array.isArray(photoList)) {

            throw new Error("Invalid photo list");

        }

        // Remove hidden, trashed and unsupported files

        photos = photoList.filter(photo => {

            if (typeof photo !== "string") {
                return false;
            }

            const filename = decodeURIComponent(
                photo.split("/").pop()
            );

            if (
                filename.startsWith(".") ||
                filename.startsWith(".trashed-")
            ) {
                return false;
            }

            return /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(filename);

        });

        if (!photos.length) {

            $("photoStatus").textContent =
                "No valid photos found";

            $("photoCounter").textContent = "0 / 0";

            return;

        }

        $("photoPlaceholder").hidden = true;

        slide.hidden = false;

        $("photoStatus").textContent =
            photos.length + " memories found";

        photoIndex = 0;

        showPhoto();

        if (photos.length > 1) {

            startSlideshow();

        }

    } catch (error) {

        console.error("Photo loading error:", error);

        $("photoStatus").textContent =
            "Photo list unavailable. Generate photos.json first.";

    }

}


// Load and display individual photo

function showPhoto() {

    if (!photos.length) return;

    let attempts = 0;

    function tryPhoto() {

        if (attempts >= photos.length) {

            clearInterval(slideshowTimer);

            $("photoStatus").textContent =
                "No working photos found";

            slide.hidden = true;

            $("photoPlaceholder").hidden = false;

            return;

        }

        const currentPhoto = photos[photoIndex];

        const nextImage = new Image();

        nextImage.onload = () => {

            slide.src = nextImage.src;

            slide.hidden = false;

            slide.style.opacity = "1";

            $("photoPlaceholder").hidden = true;

            $("photoCounter").textContent =
                (photoIndex + 1) + " / " + photos.length;

            $("progressBar").style.width =
                ((photoIndex + 1) / photos.length * 100) + "%";

            $("photoCaption").textContent =
                "Memory " + (photoIndex + 1) +
                " · Forever special ♡";

            $("photoStatus").textContent =
                photos.length + " memories loaded";

        };

        nextImage.onerror = () => {

            console.warn(
                "Skipping broken photo:",
                currentPhoto
            );

            attempts++;

            photoIndex = (photoIndex + 1) % photos.length;

            tryPhoto();

        };

        nextImage.src = currentPhoto;

    }

    slide.style.opacity = "0";

    tryPhoto();

}


// Next photo

function nextPhoto() {

    if (!photos.length) return;

    photoIndex = (photoIndex + 1) % photos.length;

    showPhoto();

}


// Previous photo

function previousPhoto() {

    if (!photos.length) return;

    photoIndex =
        (photoIndex - 1 + photos.length) % photos.length;

    showPhoto();

}


// Start slideshow

function startSlideshow() {

    clearInterval(slideshowTimer);

    playing = true;

    slideshowTimer = setInterval(() => {

        nextPhoto();

    }, 4200);

    $("pauseSlideshow").textContent = "Ⅱ Pause";

}


// Stop slideshow

function stopSlideshow() {

    clearInterval(slideshowTimer);

    playing = false;

    $("pauseSlideshow").textContent = "▶ Play";

}


// Photo navigation buttons

$("nextPhoto").addEventListener(
    "click",
    nextPhoto
);

$("previousPhoto").addEventListener(
    "click",
    previousPhoto
);


// Pause and resume

$("pauseSlideshow").addEventListener("click", () => {

    if (playing) {

        stopSlideshow();

    } else if (photos.length > 1) {

        startSlideshow();

    }

});


// Start loading photos

loadPhotos();


// ==========================================
// TYPING BIRTHDAY MESSAGE
// ==========================================

let typed = false;

function startTyping() {

    if (typed) return;

    typed = true;

    let i = 0;

    const output = $("typedMessage");

    output.textContent = "";

    function tick() {

        if (i < BIRTHDAY_MESSAGE.length) {

            output.textContent +=
                BIRTHDAY_MESSAGE.charAt(i);

            i++;

            setTimeout(tick, 32);

        }

    }

    tick();

}


// ==========================================
// CONFETTI ANIMATION
// ==========================================

const canvas = $("confetti");

const ctx = canvas.getContext("2d");

let bits = [];

let raf = 0;


// Canvas resize

function resize() {

    const d = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * d;

    canvas.height = window.innerHeight * d;

    ctx.setTransform(d, 0, 0, d, 0, 0);

}

window.addEventListener("resize", resize);

resize();


// Confetti explosion

function burstConfetti(count = 110) {

    const colors = [
        "#ff83b6",
        "#ffd58a",
        "#ffffff",
        "#c084fc",
        "#ff4f8b"
    ];

    for (let i = 0; i < count; i++) {

        bits.push({

            x: Math.random() * window.innerWidth,

            y: -Math.random() *
                window.innerHeight * 0.4,

            v: 2 + Math.random() * 4,

            s: 3 + Math.random() * 5,

            r: Math.random() * 6,

            c: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

    if (!raf) {

        draw();

    }

}


// Draw confetti

function draw() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    bits.forEach(p => {

        p.y += p.v;

        p.r += 0.08;

        p.x += Math.sin(p.y * 0.02);

        ctx.save();

        ctx.translate(p.x, p.y);

        ctx.rotate(p.r);

        ctx.fillStyle = p.c;

        ctx.fillRect(
            -p.s / 2,
            -p.s / 2,
            p.s,
            p.s
        );

        ctx.restore();

    });


    bits = bits.filter(
        p => p.y < window.innerHeight + 20
    );


    if (bits.length) {

        raf = requestAnimationFrame(draw);

    } else {

        cancelAnimationFrame(raf);

        raf = 0;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

}


// ==========================================
// FINAL CELEBRATION
// ==========================================

$("finalCelebrate").addEventListener("click", () => {

    burstConfetti(240);

    setTimeout(() => {

        burstConfetti(180);

    }, 450);

});


// ==========================================
// WEBSITE INITIALIZATION COMPLETE
// ==========================================

console.log("Birthday website loaded successfully ❤️");

console.log("Birthday person:", PERSON_NAME);

console.log("Photos will load from photos.json");

