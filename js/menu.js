// Abre y cierra el menú de navegación en pantallas pequeñas.
const botonMenu = document.querySelector("[data-menu-toggle]");
const menuPrincipal = document.querySelector("#menu-principal");

if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener("click", () => {
    const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", String(!menuAbierto));
    botonMenu.setAttribute("aria-label", menuAbierto ? "Abrir menú" : "Cerrar menú");
    menuPrincipal.classList.toggle("hidden", menuAbierto);
  });
}
