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
const icon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  menuStuff.classList.toggle("hidden");

  // Toggle between hamburger and X icon
  if (menuStuff.classList.contains("hidden")) {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  } else {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  }
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
  const isClickInsideMenu = menuStuff.contains(event.target);
  const isClickOnButton = menuBtn.contains(event.target);

  if (
    !isClickInsideMenu &&
    !isClickOnButton &&
    !menuStuff.classList.contains("hidden")
  ) {
    menuStuff.classList.add("hidden");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
