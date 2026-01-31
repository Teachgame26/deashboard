document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    const mensaje = document.createElement("p");
    mensaje.textContent = "Tu progreso actual es del 70% 📊";
    main.appendChild(mensaje);
  });