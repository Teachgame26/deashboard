import { Usuarios } from "../Models/UsuarioModel.js";
import { consultarLocalStorage, guardarLocalStorage } from "../Helpers/local-storage.js";

// registro.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registroForm");
  const tableBody = document.getElementById("usuariosTableBody");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    // Crear nueva fila en la tabla
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td>${nombre}</td>
      <td>${correo}</td>
      <td>${password}</td>
    `;

    tableBody.appendChild(newRow);

    // Limpiar formulario
    form.reset();

    alert("Usuario registrado correctamente ✅");
  });
});
