# 🎮 TeachGame - Plataforma Educativa Interactiva

TeachGame es una aplicación web educativa que permite a estudiantes y docentes acceder a juegos didácticos en áreas como Matemáticas, Música y Ciencias.  
Además, incluye un sistema básico de registro e inicio de sesión utilizando **LocalStorage** como mecanismo de persistencia.

---

## 📂 Estructura del Proyecto



Proyecto-TeachGame/
│
├── Controller/
│ └── usuarioController.js # Controlador para registro y login
│
├── Models/
│ └── UsuarioModel.js # Modelo que contiene la estructura de usuarios
│
├── Helpers/
│ └── local-storage.js # Métodos para guardar y consultar datos
│
├── Views/
│ ├── css/
│ │ ├── estilosLogin.css # Estilos para el login
│ │ ├── estilosInicio.css # Estilos para la pantalla de inicio
│ │ └── plantilla.css # Estilos para las páginas de juegos
│ │
│ ├── img/
│ │ ├── logo.jpg
│ │ ├── matematicas.jpg
│ │ ├── musica.jpg
│ │ └── ciencia.jpg
│ │
│ ├── icons/
│ │ ├── robot.svg
│ │ ├── send.svg
│ │ ├── folder2.svg
│ │ └── pencil.svg
│ │
│ ├── login.html # Página de acceso
│ ├── inicio.html # Página principal tras iniciar sesión
│ └── juegos/
│ └── matematicas.html # Ejemplo de juego
│
└── index.html # Puede redirigir al login o servir de menú



---

## 🧠 Funcionamiento

| Acción | Descripción |
|-------|-------------|
| Registro | Se captura el usuario desde el modal → se guarda en LocalStorage |
| Login | Se comparan credenciales → si coinciden → redirige a inicio |
| Sesión | Se guarda el usuario activo en LocalStorage (`usuario`) |
| Juegos | Se accede desde la pantalla de inicio |

---

## 🔐 Flujo de Autenticación

1. El usuario se registra → se almacena en:

2. El login valida `correo` y `contraseña`.
3. Si son correctos:

4. Se redirige a:


---

## 🚀 Tecnologías Utilizadas

| Tecnología | Uso |
|-----------|-----|
| HTML5 | Estructura visual |
| CSS3 + Bootstrap | Estilos y diseño adaptable |
| JavaScript ES6 Módulos | Lógica, validaciones, controladores |
| LocalStorage | Persistencia de usuario sin backend |

---

## 📌 Consideraciones

- Si más adelante deseas **conectar a base de datos**, solo será necesario reemplazar la lógica de `localStorage` por peticiones a un Backend.
- El diseño permite crecimiento hacia panel docente y juegos personalizados. 

---

## ⚙️ Instalación y uso

1. Clonar el repositorio o descargar el proyecto:  
   ```bash
   git clone

## 1.2 Móviles 1  
   git clone https://github.com/Teachgame26/modelsTeachgame.git

2. Abrir la carpeta del proyecto en Visual Studio Code.

3. Abrir el archivo inicio.html en el navegador para visualizar la aplicación.

✨ Funcionalidades

🎯 Página de inicio con tarjetas de materias.

🔑 Login y Registro de usuarios.

📝 Publicación de recursos educativos.

🎨 Estilos modernos con Bootstrap y CSS propio.


📌 Próximos pasos

 Implementar autenticación real (con base de datos).

 Añadir **Links** de juegos interactivos por materia.

 
---

👨‍💻 Autor(as)

Mayerlin Cubides
Paola Arizmendi
Jhoana Peña
Proyecto desarrollado como práctica de HTML, CSS y JS en Visual Studio Code.
