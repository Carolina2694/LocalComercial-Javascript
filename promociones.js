function calcularPromo() {
  const cantidadCesto = parseInt(document.getElementById("cantidadCesto")?.value || 0);
  const cantidadCuna = parseInt(document.getElementById("cantidadCuna")?.value || 0);
  const cantidadCatre = parseInt(document.getElementById("cantidadCatre")?.value || 0);

  const precioCesto = 12000;
  const precioCuna = 95000;
  const precioCatre = 85000;

  const totalSinDescuento = (cantidadCesto * precioCesto) + (cantidadCuna * precioCuna) + (cantidadCatre * precioCatre);

  // Calcular cada descuento por separado
  let descuentos = [];
  
  // Promo 3x2 en cestos (por cada grupo de 3, pagás 2)
  if (cantidadCesto >= 3) {
    const gruposDeTres = Math.floor(cantidadCesto / 3);
    const descuentoCestos = gruposDeTres * precioCesto;
    descuentos.push({
      nombre: "Promo 3x2 en cestos",
      valor: descuentoCestos
    });
  }

  // Promo 50% en la segunda cuna (aplica en cada par de cunas)
  if (cantidadCuna >= 2) {
    const paresDeCunas = Math.floor(cantidadCuna / 2);
    const descuentoCunas = paresDeCunas * precioCuna * 0.5;
    descuentos.push({
      nombre: "Promo 50% en cada segunda cuna",
      valor: descuentoCunas
    });
  }

  // Promo 20% si llevás al menos 1 cuna y 1 catre
  if (cantidadCuna >= 1 && cantidadCatre >= 1) {
    const subtotal = (cantidadCuna * precioCuna) + (cantidadCatre * precioCatre);
    const descuentoCombo = subtotal * 0.2;
    descuentos.push({
      nombre: "Promo 20% por llevar cuna y catre",
      valor: descuentoCombo
    });
  }

  // Elegir el mayor descuento
  let promoAplicada = "Sin promoción";
  let descuento = 0;
  if (descuentos.length > 0) {
    const mejorPromo = descuentos.reduce((max, promo) => promo.valor > max.valor ? promo : max, descuentos[0]);
    descuento = mejorPromo.valor;
    promoAplicada = mejorPromo.nombre;
  }

  const totalFinal = totalSinDescuento - descuento;

document.getElementById("resultado").innerHTML = `
  <h3>Resumen de tu compra</h3>
  <ul>
    <li><strong>Cestos:</strong> ${cantidadCesto} x $${precioCesto.toLocaleString()}</li>
    <li><strong>Cunas:</strong> ${cantidadCuna} x $${precioCuna.toLocaleString()}</li>
    <li><strong>Catres:</strong> ${cantidadCatre} x $${precioCatre.toLocaleString()}</li>
    <li><strong>Total sin descuento:</strong> $${totalSinDescuento.toLocaleString()}</li>
    <li><strong>Promoción aplicada:</strong> ${promoAplicada}</li>
    <li><strong>Descuento:</strong> $${descuento.toLocaleString()}</li>
    <li><strong>Total final:</strong> $${totalFinal.toLocaleString()}</li>
  </ul>
`;
}

