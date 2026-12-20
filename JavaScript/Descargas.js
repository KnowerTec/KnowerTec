function Boton(cursoId, nombreId) {
    //Obtener los elementos del DOM
    let checkbox = document.getElementById(cursoId);
    let nombreInput = document.getElementById(nombreId);
    let nombre = nombreInput.value.trim();
    //Verificar si se ha marcado el checkbox y si el nombre no está vacío
    if (!checkbox.checked) {
        alert("Debes marcar la casilla para confirmar que has completado el curso.");
        return;
    }
    if (nombre === "") {
        alert("Por favor, ingresa tu nombre para generar el certificado.");
        return;
    }
   // Crear un nuevo documento PDF con jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    // Configurar fuente
    doc.setFont("helvetica", "normal");
    // Centrar el título
    doc.setFontSize(20);
    doc.text("Certificado de Finalización de Curso", 105, 30, { align: "center" });
    // Agregar subtítulos centrados
    doc.setFontSize(14);
    doc.text(`Este certificado se otorga a: ${nombre}`, 105, 45, {align: "center"});
    doc.text(`Por haber completado satisfactoriamente el curso de: ${cursoId.replace("curso", "")}`, 105, 55, {align: "center"});
    // Agregar mensaje de agradecimiento centrado
    const mensaje = "Agradezco sinceramente tu interés y dedicación al completar este curso.\n" +
        "Ha sido un placer acompañarte en este proceso de aprendizaje y crecimiento.\n" +
        "Espero que la experiencia haya sido enriquecedora y que los conocimientos\n" +
        "adquiridos te sean útiles en tu futuro profesional.\n" +
        "Te deseo mucho éxito en todos tus proyectos.";
    doc.text(mensaje, 105, 70, {align: "center"});
        // Descargar el archivo PDF
        doc.save(`Certificado_${nombre}_${cursoId.replace("curso", "")}.pdf`);
    };