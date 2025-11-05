// changing text
const words = ["developer", "designer", "creator", "engineer"];
let i = 0;
const textEl = document.getElementById("changingText");

function changeWord() {
  textEl.textContent = words[i];
  i = (i + 1) % words.length;
}
changeWord(); // initial
setInterval(changeWord, 1500);

// menu button toggle
const menuBtn = document.getElementById("menuBtn");
const menuStuff = document.getElementById("menuStuff");

menuBtn.addEventListener("click", () => {
  menuStuff.classList.toggle("hidden");
});
