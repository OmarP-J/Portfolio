/*
  MENÚ
  Al bajar, de la O grande sale una pequeña que rueda hasta el menú. Al subir, vuelve.
  El viaje lo hace estilos/menu.css cuando aquí se pone o se quita la palabra "bajando".
  La página y las dos O (pagina, oGrande y oChica) vienen de scripts/color.js.
*/

const menu = document.querySelector('nav');
const contacto = document.querySelector('#contacto');

// Mientras la O viaja, le dice al CSS en cada cuadro dónde está la grande.
// Así no se pierde aunque muevas la página a mitad de camino.
function seguirALaGrande() {
  const grande = oGrande.getBoundingClientRect();
  const barra = menu.getBoundingClientRect();
  const circulo = oChica.offsetHeight;

  // Lo que hay desde el sitio de la O en el menú hasta el centro de la grande
  const x = (grande.left + grande.width / 2) - (barra.left + oChica.offsetLeft + circulo / 2);
  const y = (grande.top + grande.height / 2) - (barra.top + oChica.offsetTop + circulo / 2);

  // Si la grande se va por arriba, la pequeña no la sigue: se queda en la línea del menú y sale ya encogida.
  // seVe es 1 cuando la grande se ve entera y 0 cuando ya no se ve.
  const seVe = limitar(grande.bottom / grande.height, 0, 1);

  oChica.style.setProperty('--x', `${x}px`);
  oChica.style.setProperty('--y', `${Math.max(y, 0)}px`);
  oChica.style.setProperty('--tamano', 1 + (grande.width / circulo - 1) * seVe);

  if (oChica.getAnimations().length > 0) requestAnimationFrame(seguirALaGrande);
}

addEventListener('scroll', () => {
  const bajando = scrollY > 40;

  if (bajando !== pagina.classList.contains('bajando')) {
    pagina.classList.toggle('bajando');
    seguirALaGrande();
  }

  // Cuando el contacto llega arriba, el menú se pinta al revés igual que él
  menu.classList.toggle('al-reves', contacto.getBoundingClientRect().top < 40);
});
