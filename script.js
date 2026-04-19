let images = [
    "https://upload.wikimedia.org/wikipedia/en/7/7b/Shrek_character.png",
    "https://upload.wikimedia.org/wikipedia/en/3/3b/SpongeBob_SquarePants_character.svg",
    "https://upload.wikimedia.org/wikipedia/en/f/f6/Tom_Tom_and_Jerry.png",
    "https://upload.wikimedia.org/wikipedia/en/0/05/Mickey_Mouse.png",
    "https://upload.wikimedia.org/wikipedia/en/3/3a/Minions_characters.png"
];

let index = 0;
let slide = document.getElementById("slide");

setInterval(() => {
    index = (index + 1) % images.length;
    slide.src = images[index];
}, 2000);