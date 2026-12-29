
// Obtener los elementos del formulario
const nombre = document.getElementById("name");
const correo = document.getElementById("email");
const comentario = document.getElementById("feedback");

// Enfocar el campo del nombre al cargar la página
document.addEventListener("DOMContentLoaded", function () {
    if (nombre) {
        nombre.focus();
    }
    loadComments();
});

// Enviar comentario y guardarlo en localStorage
function submitComment() {

    // Comprobar que existan los campos necesarios
    if (!nombre || !comentario) {
        alert("No se encontraron los campos del formulario.");
        return;
    }

    // Obtener los valores escritos
    const nombreValor = nombre.value.trim();
    const correoValor = correo ? correo.value.trim() : "";
    const comentarioValor = comentario.value.trim();

    // Validar nombre
    if (nombreValor === "") {
        alert("Favor de escribir su nombre.");
        nombre.focus();
        return;
    }

    // Evitar números en el nombre
    if (/[0-9]/.test(nombreValor)) {
        alert("No se admiten números en el nombre.");
        nombre.value = "";
        nombre.focus();
        return;
    }

    // Validar comentario
    if (comentarioValor === "") {
        alert("Favor de escribir un comentario.");
        comentario.focus();
        return;
    }

    // Validar el correo únicamente si el usuario lo escribió
    if (correoValor !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoValor)) {
        alert("Por favor, escribe un correo electrónico válido.");
        correo.focus();
        return;
    }

    // Crear el nuevo comentario
    const newComment = {
        nombre: nombreValor,
        correo: correoValor,
        comentario: comentarioValor
    };

    // Obtener comentarios existentes
    let comments = JSON.parse(localStorage.getItem("comments")) || [];

    // Agregar el comentario al inicio
    comments.unshift(newComment);

    // Guardar en localStorage
    localStorage.setItem("comments", JSON.stringify(comments));

    // Limpiar formulario
    nombre.value = "";
    if (correo) correo.value = "";
    comentario.value = "";

    // Actualizar los comentarios
    loadComments();

    // Devolver el cursor al campo del nombre
    nombre.focus();
}

// Cargar comentarios desde localStorage
function loadComments() {

    const comments = JSON.parse(localStorage.getItem("comments")) || [];
    const commentsContainer = document.getElementById("commentsContainer");

    if (!commentsContainer) return;

    // Limpiar comentarios anteriores
    commentsContainer.innerHTML = "";

    comments.forEach((comment, index) => {

        const commentBox = document.createElement("div");
        commentBox.classList.add("comment-box");

        // Nombre
        const titulo = document.createElement("h3");
        titulo.textContent = "Nombre: " + comment.nombre;
        commentBox.appendChild(titulo);

        // Correo: mostrar solamente si existe
        if (comment.correo && comment.correo.trim() !== ""){
            const email = document.createElement("p");
            const content = document.createElement("b");
            content.textContent = "Correo: " + comment.correo;
            email.appendChild(content);
            commentBox.appendChild(email);
        }

        // Comentario
        const texto = document.createElement("p");
        const contenido = document.createElement("b");

        contenido.textContent = comment.comentario;

        texto.appendChild(contenido);
        commentBox.appendChild(texto);

        // Botón editar
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.style.cursor = "pointer";
        btnEditar.style.background = "#26e";
        btnEditar.style.boxShadow = "5px 5px 2px 0 #000";

        btnEditar.onclick = function () {
            editComment(index);
        };

        // Botón eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.style.cursor = "pointer";
        btnEliminar.style.marginLeft = "10px";
        btnEliminar.style.background = "rgb(255, 0, 0)";
        btnEliminar.style.boxShadow = "5px 5px 2px 0 #000";

        btnEliminar.onclick = function () {
            deleteComment(index);
        };

        // Agregar botones
        commentBox.appendChild(btnEditar);
        commentBox.appendChild(btnEliminar);

        // Agregar comentario al contenedor
        commentsContainer.appendChild(commentBox);
    });
}

// Editar comentario
function editComment(index) {

    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    const comment = comments[index];

    if (!comment) return;

    // Recuperar los datos en el formulario
    nombre.value = comment.nombre;
    if (correo) correo.value = comment.correo || "";
    comentario.value = comment.comentario;

    // Eliminar el original para reemplazarlo al guardar
    comments.splice(index, 1);

    localStorage.setItem("comments", JSON.stringify(comments));

    // Actualizar la lista
    loadComments();

    // Enfocar el nombre
    nombre.focus();
}

// Eliminar comentario
function deleteComment(index) {

    let comments = JSON.parse(localStorage.getItem("comments")) || [];

    if (!comments[index]) return;

    if (confirm("¿Estás seguro de que deseas eliminar este comentario?")) {

        comments.splice(index, 1);

        localStorage.setItem("comments", JSON.stringify(comments));

        loadComments();
        nombre.focus();
    }
}
nombre.focus();