/*
  UTILIDADES
  Funciones pequeñas que usan las demás partes de la página.
*/

// ¿La persona pidió menos movimiento en su celular o computadora?
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Devuelve el número, sin dejar que se pase del mínimo ni del máximo
function limitar(numero, minimo, maximo) {
  return Math.min(Math.max(numero, minimo), maximo);
}

// Va de 0 a 1 mientras "numero" pasa de "desde" a "hasta". Arranca y frena suave.
function tramo(numero, desde, hasta) {
  const x = limitar((numero - desde) / (hasta - desde), 0, 1);
  return x * x * (3 - 2 * x);
}

// Hace vibrar el celular. Se le dice cuántos milisegundos, o una lista: vibra, para, vibra...
// Solo pasa en Android, y después de que la persona toca algo en la página: así lo pide el navegador.
function vibrar(tiempos) {
  const yaToco = navigator.userActivation?.hasBeenActive;
  if (navigator.vibrate && yaToco && !menosMovimiento) navigator.vibrate(tiempos);
}
