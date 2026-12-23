/*
  CAMBIO DE COLOR
  Al tocar cualquiera de las dos O, una cortina pasa la página de blanco a negro, o al revés.
  Cómo se ve la cortina está en estilos/color.css.
*/

const pagina = document.documentElement;              // la etiqueta <html>
const cortina = document.querySelector('.cortina');   // la hoja que voltea los colores
const oGrande = document.querySelector('.o-grande');  // la O de "Omar"
const oChica = document.querySelector('.o-chica');    // la O del menú
const pista = document.querySelector('.pista');       // la palabra "Toca" dentro de la O

// La cortina cerrada encima de la página blanca se ve igual que la página negra.
// Por eso se puede cambiar una por la otra sin que nadie lo note.
function cambiarColor() {
  // Paso 1: la página se pone blanca y la cortina se queda donde está. Se ve igual que antes.
  pagina.dataset.color = 'blanco';
  pagina.classList.add('cambiando');
  cortina.getBoundingClientRect();  // hace que el navegador termine este paso antes de seguir

  // Paso 2: la cortina se cierra o se abre. Si tocas otra vez, se devuelve desde donde va.
  const negro = pagina.classList.toggle('negro');
  if (cortina.getAnimations().length === 0) terminarCambio();

  localStorage.setItem('color', negro ? 'negro' : 'blanco');  // para la próxima visita
  pista.classList.add('fuera');                               // quien la tocó ya sabe lo que hace
}

// Paso 3: la cortina llegó. La página toma el color nuevo y la cortina se guarda.
function terminarCambio() {
  pagina.dataset.color = pagina.classList.contains('negro') ? 'negro' : 'blanco';
  pagina.classList.remove('cambiando');
}

cortina.addEventListener('transitionend', terminarCambio);
oGrande.addEventListener('click', cambiarColor);
oChica.addEventListener('click', cambiarColor);
