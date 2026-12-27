const fotos = document.querySelectorAll(".galerie-fotos img");
const lightbox = document.querySelector(".lightbox");
const nagyKep = document.querySelector(".lb-img");
let aktualis = 0;

function mutat(index) {
  // az utolsó után újra az első jön, és fordítva
  aktualis = (index + fotos.length) % fotos.length;
  nagyKep.src = fotos[aktualis].src;
  nagyKep.alt = fotos[aktualis].alt;
}

fotos.forEach((foto, index) => {
  foto.parentElement.addEventListener("click", () => {
    mutat(index);
    lightbox.showModal();
  });
});

document
  .querySelector(".lb-prev")
  .addEventListener("click", () => mutat(aktualis - 1));
document
  .querySelector(".lb-next")
  .addEventListener("click", () => mutat(aktualis + 1));
document
  .querySelector(".lb-close")
  .addEventListener("click", () => lightbox.close());

// kattintás a sötét háttérre: bezárás
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

// lapozás a billentyűzet nyilaival (az Esc magától bezár)
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mutat(aktualis - 1);
  if (e.key === "ArrowRight") mutat(aktualis + 1);
});

// Fel gomb: csak lejjebb görgetve látszik
const felGomb = document.querySelector(".fel");

window.addEventListener("scroll", () => {
  felGomb.classList.toggle("latszik", window.scrollY > 400);
});

// Hamburger menü
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector("header nav");

function menuAllapot(nyitva) {
  menu.classList.toggle("nyitva", nyitva);
  hamburger.setAttribute("aria-expanded", nyitva);
  hamburger.setAttribute(
    "aria-label",
    nyitva ? "Menü schließen" : "Menü öffnen"
  );
}

hamburger.addEventListener("click", () => {
  menuAllapot(!menu.classList.contains("nyitva"));
});

// menüpontra kattintva bezárul, az oldal pedig odagörget
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menuAllapot(false));
});
