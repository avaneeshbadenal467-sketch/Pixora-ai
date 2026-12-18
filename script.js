document.documentElement.classList.add("js-ready");

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) { menuButton.textContent = "☰"; menuButton.setAttribute("aria-label", "Open navigation"); }
}));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();

const copyButton = document.getElementById("copyBrief");
const copyStatus = document.getElementById("copyStatus");
copyButton?.addEventListener("click", async () => {
  const brief = "Hello PIXORA AI!\\n\\nBusiness / brand:\\nWhat I need (poster, reel, menu, website, etc.):\\nStyle or references:\\nDeadline:\\nAnything else:\\n";
  try {
    await navigator.clipboard.writeText(brief);
    copyStatus.textContent = "Enquiry copied! Paste it into your message and fill in the details.";
  } catch {
    copyStatus.textContent = "Clipboard unavailable here. You can select and copy this enquiry: " + brief.replaceAll("\\n", " ");
  }
});
