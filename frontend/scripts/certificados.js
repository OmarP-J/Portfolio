/*
  CERTIFICADOS
  Arma el libro con lo que hay en datos/certificados.js y pasa las hojas.
  Cómo gira cada hoja está en estilos/certificados.css.
*/

const mesa = document.querySelector('.mesa');
const libro = document.querySelector('.libro');
const anterior = document.querySelector('#anterior');
const siguiente = document.querySelector('#siguiente');

// En celular se ve una página. Desde tablet se ven dos.
const dosPaginas = matchMedia('(min-width: 600px)');


// ---------- Lo que dice cada página ----------

const portada = `
  <h3 class="titulo-libro">Certificados</h3>
  <p class="abajo">Omar Polanco</p>
`;

const indice = `
  <h3>Índice</h3>
  <ol>
    ${certificados.map((certificado, i) => `
      <li><button data-pagina="${i + 2}">${certificado.nombre} <span>${i + 1}</span></button></li>
    `).join('')}
  </ol>
`;

function crearCertificado(certificado, i) {
  // Convierte los datos en renglones: "Fecha" a la izquierda y el valor a la derecha
  const renglones = Object.entries(certificado.datos).map(([dato, valor]) => `
    <div><dt>${dato}</dt><dd>${valor}</dd></div>
  `).join('');

  return `
    <p>${certificado.lugar}</p>
    <h3>${certificado.nombre}</h3>
    <dl class="abajo">${renglones}</dl>
    <p>
      Compruébalo en
      <a href="${certificado.enlace}" target="_blank">${certificado.enlace.replace('https://', '')}</a>
    </p>
    <p class="numero">${i + 1}</p>
  `;
}

const paginas = [portada, indice, ...certificados.map(crearCertificado)];
const ultima = paginas.length - 1;


// ---------- Armar las hojas ----------

// Cada hoja tiene dos caras: la primera se ve antes de pasarla y la segunda después
for (let i = 0; i < paginas.length; i += 2) {
  libro.innerHTML += `
    <div class="hoja" style="--numero: ${i / 2}">
      <div class="cara">${paginas[i]}</div>
      <div class="cara dorso al-reves">${paginas[i + 1] || ''}</div>
    </div>
  `;
}
libro.querySelector('.cara').classList.add('al-reves');  // la portada va negra


// ---------- Pasar las hojas ----------

let paginaActual = 0;  // la que se está viendo. La 0 es la portada
let salto;             // el reloj que pasa varias hojas seguidas, para ir a un certificado del índice

function mostrarPagina(nueva) {
  clearTimeout(salto);  // si iba saltando a otra página, manda lo último que tocaste
  paginaActual = nueva;
  const pasadas = Math.ceil(paginaActual / 2);

  libro.style.setProperty('--pasadas', pasadas);
  libro.classList.toggle('cerrado', paginaActual === 0);
  libro.classList.toggle('a-la-derecha', paginaActual % 2 === 0);
  libro.querySelectorAll('.hoja').forEach((hoja, i) => {
    hoja.classList.toggle('pasada', i < pasadas);
  });

  // inert apaga los enlaces de las páginas que no se ven
  libro.querySelectorAll('.cara').forEach((cara, i) => {
    const seVe = dosPaginas.matches ? Math.ceil(i / 2) === pasadas : i === paginaActual;
    cara.inert = !seVe;
  });

  anterior.disabled = paginaActual === 0;
  siguiente.disabled = pasadas === Math.ceil(ultima / 2) && (dosPaginas.matches || paginaActual === ultima);
}

// pasar(1) va hacia adelante y pasar(-1) hacia atrás
function pasar(direccion) {
  const cuantas = dosPaginas.matches ? 2 : 1;
  mostrarPagina(limitar(paginaActual + direccion * cuantas, 0, ultima));
}

// Desde el índice, pasa las hojas una por una hasta llegar
function irA(destino) {
  if (paginaActual >= destino) return;
  mostrarPagina(Math.min(paginaActual + 2, destino));
  salto = setTimeout(() => irA(destino), 110);
}


// ---------- Las formas de pasar una hoja ----------

// Con las flechas
anterior.addEventListener('click', () => pasar(-1));
siguiente.addEventListener('click', () => pasar(1));

// Tocando el libro
mesa.addEventListener('click', (evento) => {
  // Los enlaces y las flechas hacen lo suyo
  if (evento.target.closest('a, .borde')) return;

  const titulo = evento.target.closest('[data-pagina]');  // tocó un título del índice
  if (titulo) return irA(Number(titulo.dataset.pagina));

  // La mitad derecha va hacia adelante y la izquierda hacia atrás
  const caja = mesa.getBoundingClientRect();
  const tocoLaDerecha = evento.clientX > caja.left + caja.width / 2;
  pasar(tocoLaDerecha || paginaActual === 0 ? 1 : -1);
});

// Deslizando el dedo
let dondeEmpezo = 0;
mesa.addEventListener('touchstart', (evento) => {
  dondeEmpezo = evento.touches[0].clientX;
});
mesa.addEventListener('touchend', (evento) => {
  const recorrido = evento.changedTouches[0].clientX - dondeEmpezo;
  if (recorrido < -40) pasar(1);
  if (recorrido > 40) pasar(-1);
});

// Si giras la tableta o cambias el tamaño de la ventana, se acomoda
dosPaginas.addEventListener('change', () => mostrarPagina(paginaActual));


// ---------- Arrancar ----------

// Empieza cerrado y se abre solo cuando llegas a él
mostrarPagina(0);
new IntersectionObserver((avisos, vigilante) => {
  if (!avisos[0].isIntersecting) return;
  if (paginaActual === 0) pasar(1);
  vigilante.disconnect();
}, { threshold: 0.5 }).observe(mesa);
