const loadingScreen = document.querySelector(".loading-screen")
const loadingText = document.querySelector(".loading-text")
const loadingSkip = document.querySelector(".loading-skip")
const siteContent = document.querySelector(".site-content")
const bgCanvas = document.querySelector(".bgCanvas");
const ctx = bgCanvas.getContext("2d");
const dpr = window.devicePixelRatio || 1;
const loadingTime = Math.floor(Math.random() * (30000 - 7000 + 1)) + 7000;
const bgSeed = Math.floor(Math.random() * 999999999) + 1;
const hideScreen = document.querySelector(".hideScreen")
const BSODTarget = 777777
const BSODKey = 'l';
let BSODTriggered = false;
const BSOD = document.querySelector(".BSOD")
const BSODTimer = setInterval(() => {
    const BSODn = Math.floor(Math.random() * 1000000) + 1;

    if (BSODn === BSODTarget) {
        clearInterval(BSODTimer);
        triggerBSOD();
    }
}, 1000);
let seed = localStorage.getItem("bgSeed");
const loadingMessages = [
    "Loading...",
    "Dialing up...",
    "Downloading more RAM...",
    "Counting the pixels...",
    "Uhhh....",
    "Why's this taking so long?",
    "Almost there! (Probably)",
    "Loading the loading screen...",
    "Bribing the server...",
    "Loading... something?",
    "Looking for the CSS file...",
    "Vibe coding the website quickly...",
    "Running a background check on you...",
    "Trying to find that one bug...",
    "Procrastinating...",
    "Adding more salt...",
    "The line is long...",
    "Hope you're having a good day :3",
    "Vibe check",
    "Adding sparkles",
    "Wait did you take a ticket?",
    "Did you bring the money?",
    "Did you bring the good stuff?",
    "Tbh, it's not worth it",
    "You're still here?",
    "Touch grass.",
    "You are: #000069 in line.",
    "You are NOT the father.",
    `You shouldn't wait ${loadingTime / 1000} seconds for this.`
]
const loadingMessagesDone = [
    "Done! Nothing exploded.",
    "Loaded absolutely nothing.",
    "Finally!",
    "Loaded. I think.",
    "This better be good.",
    "Now Serving: 69.",
    "You actually waited?",
    "You should've just skipped.",
    `${loadingTime / 1000} seconds was too much.`
]
const loadingMessagesSkipped = [
    "Why you so impatient?",
    "Fine, I guess.",
    "Really?",
    "K",
    "Rude.",
    "I put so much effort into this!",
    "You're missing out.",
    "I have no words.",
    "Why can't you wait?",
    `Come on, it was only gonna be ${loadingTime / 1000} seconds!`
]
const loadingTextChange = setInterval(() => {
    loadingText.textContent = loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
}, 1500)
bgCanvas.width = bgCanvas.clientWidth * dpr;
bgCanvas.height = bgCanvas.clientHeight * dpr;

if (seed === null) {
    seed = bgSeed;
    localStorage.setItem("bgSeed", bgSeed);
}

siteContent.classList.add("hidden")
history.scrollRestoration = "manual";
window.scrollTo(0, 0)
Number(seed);
ctx.scale(dpr, dpr);
ctx.fillStyle = "#93dd1d"
ctx.fillRect(500, 250, 25, 25);

if (loadingSkip) {
    loadingSkip.addEventListener("click", () => {
        clearInterval(loadingTextChange)
        loadingText.textContent = loadingMessagesSkipped[Math.floor(Math.random() * loadingMessagesSkipped.length)];
        loadingScreen.classList.add("hidden")
        setTimeout(() => {
            siteContent.classList.remove("hidden")
            loadingScreen.style.display = "none"
            document.body.style.overflow = "scroll";
        }, 2000)
    })
}

if (window.location.search == "?showScreen") {
    hideScreen.classList.add("hidden")
    history.replaceState(null, '', window.location.pathname + window.location.hash);
    setTimeout(() => {
        clearInterval(loadingTextChange)
        loadingText.textContent = loadingMessagesDone[Math.floor(Math.random() * loadingMessagesDone.length)];
        loadingScreen.classList.add("hidden")
        setTimeout(() => {
            siteContent.classList.remove("hidden")
            loadingScreen.style.display = "none"
            document.body.style.overflow = "scroll";
        }, 2000)
    }, loadingTime)
}

if (window.location.search == "?showScreen-s") {
    hideScreen.classList.add("hidden")
    clearInterval(loadingTextChange)
    siteContent.classList.remove("hidden")
    loadingScreen.style.display = "none"
    document.body.style.overflow = "scroll";
}

document.addEventListener('keydown', (l) => {
    if (l.key === BSODKey) triggerBSOD();
});

function triggerBSOD() {
    if (BSODTriggered) return;
    BSODTriggered = true;
    clearInterval(BSODTimer)
    console.log('uh oh...')
    BSOD.style.display = 'block'
    setTimeout(() => {
        location.reload();
        window.location.replace(window.location.pathname + window.location.hash);
    }, 6500);
}