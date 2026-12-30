document.addEventListener("DOMContentLoaded", function () {
    const avisoMostrado = localStorage.getItem("avisoKnowerTec");

    if (!avisoMostrado){
        alert(
            "AVISO SOBRE LOS CERTIFICADOS\n\n" +
            "Los certificados emitidos por Knower Tec no tienen carácter oficial " +
            "ni equivalen a una certificación académica o profesional " + 
            "reconocida por una institución educativa o entidad certificadora.\n" +
            "Su finalidad es reconocer el esfuerzo, la dedicación y el progreso " +
            "de los participantes, y servir como incentivo para continuar " + 
            "aprendiendo y desarrollando nuevas habilidades.\n\n" +
            "¡Sigue aprendiendo, avanzando y alcanzando tus metas!\n" + 
            "¡Gracias por tu visita!"
        );
        localStorage.setItem("avisoKnowerTec", "true");
    }
});