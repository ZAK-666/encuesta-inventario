const fecha = new Date().toLocaleString();

doc.fontSize(16).text("ENCUESTA DE INVENTARIO", { align: "center" });
doc.moveDown();

doc.text(`Rol: ${rol}`);
doc.text(`Fecha: ${fecha}`);
doc.moveDown();

for (let key in data) {
    if (key !== "rol") {
        let valor = Array.isArray(data[key]) ? data[key].join(", ") : data[key];
        doc.text(`${key}: ${valor}`);
    }
}