const text = "You are not just my love, you are my smile, my strength, my peace, my forever and always 💕";

let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

window.onload = typeWriter;

function playMusic() {
    const music = document.getElementById("bg-music");
    music.play().catch(() => {
        alert("Click once more to allow music ❤️");
    });
}