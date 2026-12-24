// Swiping works without this file. It adds the counter, dots and arrow buttons.
const slides = document.querySelector(".slides");
const count = document.querySelector(".count");
const dots = document.querySelector(".dots");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const total = slides.children.length;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let current = -1;

for (let i = 0; i < total; i++) dots.append(document.createElement("span"));

function update() {
  const i = Math.min(total - 1, Math.max(0, Math.round(slides.scrollLeft / slides.clientWidth)));
  if (i === current) return;
  current = i;
  count.textContent = `${i + 1}/${total}`;
  [...dots.children].forEach((dot, n) => dot.classList.toggle("on", n === i));
  prev.hidden = i === 0;
  next.hidden = i === total - 1;
}

function go(i) {
  slides.scrollTo({ left: i * slides.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
}

prev.addEventListener("click", () => go(current - 1));
next.addEventListener("click", () => go(current + 1));
slides.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  e.preventDefault();
  go(Math.min(total - 1, Math.max(0, current + (e.key === "ArrowRight" ? 1 : -1))));
});
slides.addEventListener("scroll", update, { passive: true });
addEventListener("resize", () => slides.scrollTo({ left: current * slides.clientWidth, behavior: "auto" }));

count.hidden = false;
update();
