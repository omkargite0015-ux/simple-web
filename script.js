function showAlert() {
    const messages = [
        'Hello there!',
        'Hope you are having a great day!',
        'Welcome to your upgraded site!',
        'JavaScript is awesome!'
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
}

function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');

    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
    } else {
        body.setAttribute('data-theme', 'dark');
    }
}

let count = 0;
function incrementCounter() {
    count++;
    document.getElementById('counter-value').textContent = count;
}

function updateClock() {
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        const now = new Date();
        clockElement.textContent = now.toLocaleTimeString();
    }
}

setInterval(updateClock, 1000);
window.onload = updateClock;
