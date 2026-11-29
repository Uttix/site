const button = document.querySelector("#openLetter");
const letter = document.querySelector("#letter");

button.addEventListener("click", () => {
  const isOpen = letter.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
  letter.setAttribute("aria-hidden", String(!isOpen));
  button.innerHTML = isOpen
    ? '<span class="button-icon">♥</span> Закрыть письмо'
    : '<span class="button-icon">♡</span> Открыть письмо';
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  const symbols = ["✿", "❀", "♡"];
  function makePetal() {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 13) + "px";
    petal.style.setProperty("--drift", (Math.random() * 150 - 75) + "px");
    const duration = 8 + Math.random() * 8;
    petal.style.animationDuration = duration + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000);
  }
  setInterval(makePetal, 850);
}
