/*
  CONTACTO
  Avisa cuándo entran las manos con el celular. El pulgar y la luz de la pantalla
  los mueve estilos/contacto.css.
*/

const celular = document.querySelector('.celular');
let relojDeLaLuz;  // espera a que la pantalla prenda

// Las manos entran cuando el sitio del celular ya se ve completo, y salen cuando te vas
addEventListener('scroll', () => {
  // Si la pantalla es bajita y el celular no cabe entero, basta con que se vea casi todo
  const loQueDebeVerse = Math.min(celular.offsetHeight, innerHeight - 100);
  const finDeLaVentana = scrollY + innerHeight;
  const llego = finDeLaVentana > celular.offsetTop + loQueDebeVerse;

  if (llego === celular.classList.contains('llego')) return;
  celular.classList.toggle('llego', llego);

  // La luz sale cuando --entrada pasa de 0.71, y --entrada tarda 2.2 segundos en ir de 0 a 1.
  // Se mira por dónde va, porque puede venir de regreso.
  const entrada = Number(getComputedStyle(celular).getPropertyValue('--entrada'));
  const faltaParaLaLuz = (0.71 - entrada) * 2200;

  // Vibra cuando prende: un toque corto del pulgar y otro más largo. Si te vas antes, no vibra.
  clearTimeout(relojDeLaLuz);
  if (llego && faltaParaLaLuz > 0) {
    relojDeLaLuz = setTimeout(() => vibrar([25, 80, 70]), faltaParaLaLuz);
  }
});
