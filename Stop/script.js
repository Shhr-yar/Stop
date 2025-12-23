
// ================= ELEMENT REFERENCES =================

// this gets the slider element moving
let slider = document.getElementById("slider");

// this gets the green target zone
let target = document.getElementById("target");

// this one gets the main game container
let game = document.getElementById("game");

// this gets the home screen
let home = document.getElementById("home");

// this gets the result screen
let result = document.getElementById("result");

// This gets the text element that shows win or loss
let resultText = document.getElementById("resultText");

// This gets the text element that shows the current level
let levelText = document.getElementById("levelText");


// Text element that shows the current level
let position = 0; 
let speed = 2;    
let direction = 1;
let level = 1;
let interval;

// ================= GAME FLOW FUNCTIONS =================
function startGame() {
 home.classList.add("hidden");
 game.classList.remove("hidden");
 level = 1;
 startLevel();
}
function startLevel() {
 levelText.innerText = "Level " + level;
 position = 0;
 speed = level + 1;
 clearInterval(interval);
 interval = setInterval(moveSlider, 20);
}
function moveSlider() {
 position += speed * direction;
 if (position >= 290 || position <= 0) {
 direction *= -1;
 }
 slider.style.left = position + "px";
}
function stopSlider() {
 clearInterval(interval);
 let sliderPos = slider.offsetLeft;
 let targetPos = target.offsetLeft;
 if (sliderPos >= targetPos && sliderPos <= targetPos + 40) {
 level++;
 if (level > 5) {
 endGame(true);
 } else {
 startLevel();
 }
 } else {
 endGame(false);
 }
}
function endGame(win) {
 game.classList.add("hidden");
 result.classList.remove("hidden");
 resultText.innerText = win ? "You Win!" : "You Lost!";
}
function goHome() {
 result.classList.add("hidden");
 home.classList.remove("hidden");
}

// ================= KEYBOARD CONTROLS =================
document.addEventListener("keydown", function(event) {
 if (event.code === "Space") {
 stopSlider();
 }
});