// --- Djogy Tohjy Translator ---
const keyboard = "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./";
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const translateBtn = document.getElementById('translateBtn');
const flipBtn = document.getElementById('flipBtn');
const status = document.getElementById('status');

function shiftRight(text) {
    let result = '';
    text = text.toLowerCase();
    for (let char of text) {
        let index = keyboard.indexOf(char);
        if (index === -1) result += char;
        else if (index === keyboard.length - 1) result += keyboard[0];
        else result += keyboard[index + 1];
    }
    return result;
}

function shiftLeft(text) {
    let result = '';
    text = text.toLowerCase();
    for (let char of text) {
        let index = keyboard.indexOf(char);
        if (index === -1) result += char;
        else if (index === 0) result += keyboard[keyboard.length - 1];
        else result += keyboard[index - 1];
    }
    return result;
}

translateBtn.addEventListener('click', () => {
    outputText.value = shiftRight(inputText.value);
    status.textContent = "Translating to Djogy Tohjy...";
});

flipBtn.addEventListener('click', () => {
    outputText.value = shiftLeft(inputText.value);
    status.textContent = "Translating back to normal text...";
});

// --- Starfield ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createStars(count = 200) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random()
        });
    }
}
createStars();

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();
        star.x += star.speed;
        if (star.x > canvas.width) {
            star.x = 0;
            star.y = Math.random() * canvas.height;
        }
    }
    requestAnimationFrame(drawStars);
}
drawStars();
