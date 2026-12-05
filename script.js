document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ JavaScript cargado correctamente");

    const titulo = document.getElementById("titulo");
    if (titulo) {
        titulo.addEventListener("click", () => {
            titulo.textContent = "¡Bienvenido a mi portafolio! 🚀";
            titulo.style.color = "#3498db";
        });
    }

    const foto = document.getElementById("perfil");
    if (foto) {
        foto.addEventListener("click", () => {
            foto.style.borderRadius = "50%";
            foto.style.border = "4px solid white";
            foto.style.transform = "scale(1.1)";
            foto.style.transition = "all 0.3s ease";
        });
    }

    const primeraSeccion = document.querySelector(".seccion");
    if (primeraSeccion) {
        console.log("Primera sección:", primeraSeccion.querySelector("h3").textContent);
    }

    const todasLasListas = document.querySelectorAll("ul");
    console.log("Total de listas en la página:", todasLasListas.length);

    const secciones = document.getElementsByClassName("seccion");
    console.log("Total de secciones:", secciones.length);

    for (let i = 0; i < secciones.length; i++) {
        console.log("Sección " + (i + 1) + ":", secciones[i].querySelector("h3").textContent);
    }

    const nuevoMensaje = document.createElement("div");
    nuevoMensaje.innerHTML = `
        <h3 style="color: #3498db; text-align: center; margin-top: 30px;">
            🚀 ¡Página creada con HTML, CSS y JavaScript!
        </h3>
        <p style="text-align: center; color: white;">
            Desarrollado por Jose Deyner Landazuri - ${new Date().getFullYear()}
        </p>
    `;
    document.body.appendChild(nuevoMensaje);

    const hora = new Date().getHours();
    const saludo = document.createElement("p");
    saludo.style.textAlign = "center";
    saludo.style.color = "white";
    saludo.style.fontStyle = "italic";
    saludo.style.marginTop = "20px";

    if (hora >= 5 && hora < 12) {
        saludo.textContent = "☀️ ¡Buenos días! Bienvenido a mi portafolio.";
    } else if (hora >= 12 && hora < 19) {
        saludo.textContent = "🌤️ ¡Buenas tardes! Gracias por visitarme.";
    } else {
        saludo.textContent = "🌙 ¡Buenas noches! Espero que estés teniendo un buen día.";
    }

    if (foto) {
        foto.parentNode.insertBefore(saludo, foto.nextSibling);
    }

    // ----- Formulario de contacto -----
    const formulario = document.getElementById("formularioContacto");
    const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault(); // Evita que la página se recargue

            const nombre = document.getElementById("nombre").value;
            const correo = document.getElementById("correo").value;
            const telefono = document.getElementById("telefono").value;
            const asunto = document.getElementById("asunto").value;
            const mensaje = document.getElementById("mensaje").value;

            // Guardar todo en localStorage
            localStorage.setItem("nombre", nombre);
            localStorage.setItem("correo", correo);
            localStorage.setItem("telefono", telefono);
            localStorage.setItem("asunto", asunto);
            localStorage.setItem("mensaje", mensaje);

            console.log("📬 Datos guardados en localStorage");

            formulario.reset();

            // Alerta de confirmación
            alert("✅ Datos guardados correctamente. ¡Gracias por tu mensaje!");

            // Mensaje en pantalla (se oculta a los 5 segundos)
            mensajeConfirmacion.style.display = "block";
            setTimeout(() => {
                mensajeConfirmacion.style.display = "none";
            }, 5000);
        });
    }

});