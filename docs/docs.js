const sidebar = document.querySelector("#lesson-nav");
const toggle = document.querySelector("#menu-toggle");
const mobile = window.matchMedia("(max-width: 680px)");
const links = [...sidebar.querySelectorAll('nav a[href^="#"]')];
const sections = links.map((link) => document.getElementById(link.hash.slice(1)));

document.documentElement.classList.add("enhanced");

function setMenu(open) {
  sidebar.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

function syncLayout() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") === "false"));
mobile.addEventListener("change", syncLayout);
syncLayout();

for (const link of links) {
  link.addEventListener("click", () => {
    if (mobile.matches) {
      const target = document.getElementById(link.hash.slice(1));
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      setMenu(false);
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

let frame = 0;
function updateNav() {
  frame = 0;
  const threshold = document.querySelector(".topbar").offsetHeight + 70;
  let current = 0;
  for (let index = 0; index < sections.length; index += 1) {
    if (sections[index].getBoundingClientRect().top > threshold) break;
    current = index;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections.length - 1;
  }
  links.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleNav() {
  if (!frame) frame = window.requestAnimationFrame(updateNav);
}
window.addEventListener("scroll", scheduleNav, { passive: true });
window.addEventListener("resize", scheduleNav);
window.addEventListener("hashchange", scheduleNav);
scheduleNav();

for (const example of document.querySelectorAll(".example")) {
  const code = example.querySelector("pre code");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-button";
  button.textContent = "Copy code";
  button.setAttribute("aria-live", "polite");
  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Code selected";
    }
    reset = setTimeout(() => { button.textContent = "Copy code"; }, 2000);
  });
  example.querySelector("figcaption").append(button);
}
