/*
  SOBRE MÍ
  Rompe la hoja de papel mientras bajas: los dedos salen de uno en uno, la agarran
  y la abren con dos jalones. Si sigues bajando, la hoja se cierra desde arriba.
  Cómo se ve cada cosa está en estilos/sobre-mi.css.

  Todo sale de dos números, "avance" y "cierre", y los dos salen de cuánto has bajado.
  Por eso la animación va contigo: si bajas avanza, si subes se devuelve y si paras se queda.
*/

let avance = 0;  // 0 es la hoja entera y 1 es abierta del todo
let cierre = 0;  // 0 es abierta y 1 es cerrada otra vez


// ---------- Lo que puedes cambiar ----------

// La hoja se queda quieta un rato mientras bajas.
// Cuando llevas el 60% de esa bajada ya está abierta, y en el 75% se empieza a cerrar.
const YA_ABRIO = 0.6;
const SE_CIERRA = 0.75;

// En qué parte del avance pasa cada cosa
const PRIMER_DEDO = 0.02;
const ENTRE_DEDOS = 0.05;  // lo que espera cada dedo después del anterior
const RAJA = 0.44;
const JALON_1 = 0.52;
const JALON_2 = 0.74;
const TEXTO = 0.84;

// La forma de la apertura, de arriba abajo. Cada renglón dice a qué altura va
// y hasta dónde llega el borde a la izquierda y a la derecha.
// El 0 es el centro de la hoja, y se mide en --u igual que en el CSS.
const FORMA = [
  [-400,   10,   10],  // la punta de arriba
  [-360,  -65,   80],
  [-330, -135,  155],
  [-300, -190,  230],
  [-270, -315,  340],
  [-245, -345,  320],  // desde aquí los lados van casi derechos...
  [ 195, -320,  305],  // ...hasta aquí
  [ 220, -305,  305],
  [ 240, -245,  285],
  [ 270, -185,  215],
  [ 300, -140,  150],
  [ 330,  -95,   90],
  [ 360,  -55,   35],
  [ 400,  -20,  -20],  // la punta de abajo
];

const LADO = 225;   // hasta esta altura, los lados se estiran para que quepa la descripción
const PUNTA = 175;  // lo que mide cada punta. Las puntas no se estiran


// ---------- Las partes de la escena ----------

const sobreMi = document.querySelector('#sobre-mi');
const escena = document.querySelector('.escena');    // la hoja con todo lo que lleva encima
const papel = document.querySelector('.papel');
const lineasDelFilo = document.querySelectorAll('.filo path');
const ventana = document.querySelector('.ventana');  // el espacio donde cabe la apertura
const descripcion = document.querySelector('.descripcion');

// Cada dedo y cada pedazo de papel. A qué altura va y en qué orden sale están en index.html.
const piezas = [...document.querySelectorAll('.pieza')].map((caja) => {
  const esIzquierda = caja.classList.contains('lado-izquierdo');
  const orden = Number(caja.style.getPropertyValue('--orden'));

  return {
    caja,
    imagen: caja.querySelector('img'),
    fila: Number(caja.style.getPropertyValue('--fila')),
    sale: PRIMER_DEDO + orden * ENTRE_DEDOS,
    lado: esIzquierda ? -1 : 1,
    lejos: esIzquierda ? 315 : 325,  // a cuánto del centro queda cuando la hoja está abierta
  };
});

const dedos = piezas.filter((pieza) => pieza.caja.classList.contains('dedo'));
const pedazos = piezas.filter((pieza) => !dedos.includes(pieza));


// ---------- El tamaño de las cosas ----------

let medidas;

function medir() {
  const u = dedos[0].caja.getBoundingClientRect().height / 280;  // cuántos píxeles son una --u
  const espacio = ventana.offsetHeight / 2;
  const texto = descripcion.offsetHeight / 2;

  // Los lados se estiran si la descripción es larga, pero sin salirse de la pantalla.
  // 24 es lo que la descripción se puede meter en las puntas.
  const lados = limitar(texto - 24 * u, LADO * u, espacio - PUNTA * u);

  medidas = {
    u,
    ancho: ventana.offsetWidth / 2 / 340,  // lo mismo que u, pero para lo que se abre hacia los lados
    lados,
    alto: lados + PUNTA * u,
    anchoHoja: papel.offsetWidth,
    altoHoja: papel.offsetHeight,
    centroX: papel.offsetWidth / 2,
    centroY: ventana.offsetTop + espacio,
    sobra: Math.max(texto - 24 * u - lados, 0) * 2,  // lo que no cabe en una pantalla chiquita
  };
  sobreMi.style.setProperty('--sobra', `${medidas.sobra}px`);
  dibujar();
}

// A cuántos píxeles del centro queda una altura de FORMA
function enPantalla(altura) {
  const enElLado = limitar(altura, -LADO, LADO);
  return enElLado / LADO * medidas.lados + (altura - enElLado) * medidas.u;
}

// Cuánto le falta a la hoja para cerrarse a esta altura. En 1 está abierta y en 0 ya se cerró.
// Después sigue bajando de 0: así cada dedo sabe hace cuánto se cerró donde él está.
function faltaPorCerrar(y) {
  return Math.min((y / medidas.alto + 1.8 - cierre * 2.8) / 0.8, 1);
}

// Cuánto está abierta a esta altura, de 0 a 1. Va redondeado, y por eso se cierra en forma de punta.
function abiertaEn(y) {
  const falta = Math.max(faltaPorCerrar(y), 0);
  return falta * (2 - falta);
}


// ---------- Dibujar ----------

function dibujar() {
  // "bajado" es cuánto has bajado desde que la hoja llegó arriba,
  // y "recorrido" es todo lo que hay que bajar mientras ella está quieta
  const bajado = -sobreMi.getBoundingClientRect().top;
  const recorrido = sobreMi.offsetHeight - escena.offsetHeight - medidas.sobra;

  if (menosMovimiento) {
    avance = 1;  // quien pidió menos movimiento la encuentra abierta
  } else {
    avance = limitar(bajado / (recorrido * YA_ABRIO), 0, 1);
    cierre = limitar((bajado - medidas.sobra - recorrido * SE_CIERRA) / (recorrido * (1 - SE_CIERRA)), 0, 1);
  }

  // Cuánto han abierto la hoja los dos jalones, de 0 a 1
  const jalado = 0.47 * tramo(avance, JALON_1, JALON_1 + 0.18) + 0.53 * tramo(avance, JALON_2, JALON_2 + 0.19);

  moverDedos(jalado);
  const borde = calcularBorde(jalado);
  recortarHoja(borde);
  dibujarFilo(borde);
  moverPedazos(borde);
  avisarAlCSS(jalado);

  // Si la descripción no cabe, empieza por el principio y va subiendo mientras bajas
  const subida = limitar(bajado - recorrido * YA_ABRIO, 0, medidas.sobra);
  descripcion.style.translate = `0 ${medidas.sobra / 2 - subida}px`;

  sentirLaRotura(jalado, borde);
}

// Le pasa al CSS lo que necesita para el filo, el título y los renglones
function avisarAlCSS(jalado) {
  const enElMedio = jalado * abiertaEn(0);

  sobreMi.style.setProperty('--filo', tramo(jalado, 0, 0.2) * (1 - tramo(cierre, 0.8, 1)));
  sobreMi.style.setProperty('--abierto', `${(320 * medidas.ancho * enElMedio).toFixed(1)}px`);
  sobreMi.style.setProperty('--titulo', 1 - tramo(enElMedio, 0.5, 0.95));
  sobreMi.style.setProperty('--renglones', limitar((avance - TEXTO) / (1 - TEXTO), 0, 1));
}


// ---------- Los dedos y los pedazos de papel ----------

// Se asoman por su rendija y se van con el borde de la hoja.
// Cuando la hoja se cierra vuelven con ella, y al llegar al centro la sueltan y se meten.
function moverDedos(jalado) {
  const { u, ancho } = medidas;

  for (const dedo of dedos) {
    const y = dedo.fila * u;
    const agarra = tramo(faltaPorCerrar(y), -0.3, 0.1);
    const afuera = tramo(avance, dedo.sale, dedo.sale + 0.09) * agarra;
    const distancia = dedo.lejos * ancho * jalado * abiertaEn(y) - 250 * u * (1 - afuera);

    // La rendija se abre antes de que salga el dedo, se pone más ancha cuando pasa y se cierra cuando se mete
    dedo.rendija = u * (14 * tramo(avance, dedo.sale - 0.02, dedo.sale + 0.03) * agarra ** 3 + 20 * afuera);
    dedo.caja.classList.toggle('cerca', distancia < 130 * u);
    mover(dedo, distancia);
  }
}

// Van pegados al borde. Crecen cuando la hoja se abre y se encogen cuando se cierra.
function moverPedazos(borde) {
  const { u, centroX, centroY } = medidas;

  for (const pedazo of pedazos) {
    const y = pedazo.fila * u;
    const punto = borde.find((uno) => uno.y >= centroY + y);  // el del borde que está a su altura
    const distancia = pedazo.lado === 1 ? punto.derecha - centroX : centroX - punto.izquierda;
    const crece = tramo(distancia, 70 * u, 230 * u) * tramo(faltaPorCerrar(y), 0.6, 1);

    pedazo.imagen.style.scale = `${crece} 1`;
    mover(pedazo, distancia);
  }
}

// Pone una pieza a esta distancia del centro de la hoja
function mover(pieza, distancia) {
  pieza.imagen.style.translate = `${(pieza.lado * distancia).toFixed(1)}px`;
}


// ---------- El borde roto ----------

// Entre un renglón y otro de FORMA van muchos puntos. Cada uno se tuerce al azar, pero parecido
// al anterior. Por eso parece papel, y se rompe distinto cada vez que abres la página.
const puntos = [];
let torcido = 0;

for (let altura = -400; altura <= 400; altura += 4) {
  const i = Math.max(FORMA.findIndex((renglon) => renglon[0] >= altura), 1);
  const [altura1, izquierda1, derecha1] = FORMA[i - 1];
  const [altura2, izquierda2, derecha2] = FORMA[i];
  const parte = (altura - altura1) / (altura2 - altura1);

  torcido = torcido * 0.8 + (Math.random() - 0.5) * 6;
  puntos.push({
    altura,
    torcido,
    izquierda: izquierda1 + (izquierda2 - izquierda1) * parte,
    derecha: derecha1 + (derecha2 - derecha1) * parte,
  });
}

// Devuelve por dónde va el borde ahora mismo: de cada punto, a qué altura está, su izquierda y su derecha
function calcularBorde(jalado) {
  const { u, ancho, alto, centroX, centroY } = medidas;
  const largoDeLaRaja = alto * 1.02 * tramo(avance, RAJA, RAJA + 0.12);

  return puntos.map((punto) => {
    const y = enPantalla(punto.altura);
    const abierto = ancho * jalado * abiertaEn(y);

    // Lo menos que se abre: la raja que corre antes de romperse (cuando la hoja se cierra, se borra)
    // o la rendija por donde sale un dedo
    let minimo = Math.abs(y) < largoDeLaRaja ? 0.6 * (1 - cierre) : 0;
    for (const dedo of dedos) {
      const lejos = (y / u - dedo.fila) / 58;
      if (Math.abs(lejos) < 1) minimo = Math.max(minimo, dedo.rendija * Math.sqrt(1 - lejos * lejos));
    }
    const falta = Math.max(minimo - (punto.derecha - punto.izquierda) * abierto / 2, 0);

    return {
      y: centroY + y,
      izquierda: centroX + punto.torcido * u + punto.izquierda * abierto - falta,
      derecha: centroX + punto.torcido * u + punto.derecha * abierto + falta,
    };
  });
}

// Separa el borde en huecos: grupos de puntos seguidos que están abiertos más de "minimo" píxeles.
// Lo que está cerrado se queda fuera, porque en algunas pantallas se vería una hilera de puntitos.
function buscarHuecos(borde, minimo) {
  const huecos = [[]];

  for (const punto of borde) {
    huecos.at(-1).push(punto);
    const cerrado = punto.derecha - punto.izquierda <= minimo;
    if (cerrado) huecos.push([punto]);  // aquí termina en punta un hueco, y empieza en punta el que sigue
  }
  return huecos.filter((hueco) => hueco.length > 2);  // con dos puntos o menos no hay nada abierto
}

// Dibuja un hueco: baja por la derecha, sube por la izquierda y se cierra.
// M, L y Z son del idioma de los dibujos SVG: empieza aquí, línea hasta aquí y cierra.
function dibujarHueco(hueco) {
  const deBajada = hueco.map((punto) => `${punto.derecha.toFixed(1)} ${punto.y.toFixed(1)}`);
  const deSubida = hueco.map((punto) => `${punto.izquierda.toFixed(1)} ${punto.y.toFixed(1)}`).reverse();
  return `M${[...deBajada, ...deSubida].join('L')}Z`;
}

// Primero va la hoja completa y después los huecos. "evenodd" quita lo que está dentro de los dos.
function recortarHoja(borde) {
  const { anchoHoja, altoHoja } = medidas;
  const hoja = `M0 0L${anchoHoja} 0L${anchoHoja} ${altoHoja}L0 ${altoHoja}Z`;
  const huecos = buscarHuecos(borde, 0.3).map(dibujarHueco).join('');
  papel.style.clipPath = `path(evenodd, "${hoja}${huecos}")`;
}

// El filo y su sombra van solo donde ya está bien abierta
function dibujarFilo(borde) {
  const huecos = buscarHuecos(borde, 3).map(dibujarHueco).join('');
  for (const linea of lineasDelFilo) linea.setAttribute('d', huecos);
}


// ---------- Lo que se siente al romperla ----------

let roto = 0;  // cuántos pedazos van rotos: uno por cada dedo que sale y 24 más mientras se abre

// Por cada pedazo que se rompe salta un papelito y el celular vibra.
// Cuando subes, el número baja y no pasa nada.
function sentirLaRotura(jalado, borde) {
  const dedosAfuera = dedos.filter((dedo) => avance > dedo.sale).length;
  const ahora = dedosAfuera + Math.floor(jalado * 24);

  if (ahora > roto && avance < 1) {
    vibrar(25);
    const abiertos = buscarHuecos(borde, 3).flat();
    for (let i = roto; i < ahora; i++) soltarPapelito(abiertos);
  }
  roto = ahora;
}

// Sale de cualquier punto que ya esté abierto
function soltarPapelito(abiertos) {
  if (abiertos.length === 0) return;
  const punto = abiertos[Math.floor(Math.random() * abiertos.length)];
  const lejos = (Math.random() - 0.5) * 240;
  const esquina = () => `${Math.random() * 45}%`;

  const papelito = document.createElement('i');
  papelito.className = 'papelito';
  papelito.style.left = `${Math.random() < 0.5 ? punto.izquierda : punto.derecha}px`;
  papelito.style.top = `${punto.y}px`;
  papelito.style.scale = 0.4 + Math.random() * 0.8;
  papelito.style.clipPath = `polygon(${esquina()} 0, 100% ${esquina()}, calc(100% - ${esquina()}) 100%, 0 calc(100% - ${esquina()}))`;
  escena.append(papelito);

  const vuelo = papelito.animate([
    { translate: '0 0', easing: 'ease-out' },
    { translate: `${lejos * 0.6}px -30px`, opacity: 1, easing: 'ease-in' },
    { translate: `${lejos}px 50px`, rotate: `${lejos * 5}deg`, opacity: 0 },
  ], 600);
  vuelo.onfinish = () => papelito.remove();
}


// ---------- Arrancar ----------

// Mide al empezar, y otra vez cuando la hoja o la descripción cambian de tamaño
medir();
const medidor = new ResizeObserver(medir);
medidor.observe(papel);
medidor.observe(descripcion);

// Mientras bajas o subes se dibuja, pero solo si la hoja se ve
addEventListener('scroll', () => {
  const { top, bottom } = sobreMi.getBoundingClientRect();
  if (top < innerHeight && bottom > 0) dibujar();
});
