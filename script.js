const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle instanceof HTMLButtonElement && mainNav instanceof HTMLElement) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      mainNav.classList.remove("is-open");
    });
  });
}

const cookieNotice = document.querySelector("#cookie-notice");
const cookieDismiss = document.querySelector("#cookie-dismiss");
const cookieNoticeKey = "red-alitas-cookie-notice-dismissed";

if (cookieNotice instanceof HTMLElement && cookieDismiss instanceof HTMLButtonElement) {
  if (window.localStorage.getItem(cookieNoticeKey) !== "true") {
    cookieNotice.hidden = false;
  }

  cookieDismiss.addEventListener("click", () => {
    window.localStorage.setItem(cookieNoticeKey, "true");
    cookieNotice.hidden = true;
  });
}
