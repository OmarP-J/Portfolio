/*
  PROYECTOS
  Arma la lista con lo que hay en datos/proyectos.js.
*/

// Recibe un proyecto y devuelve su HTML
function crearProyecto(proyecto) {
  return `
    <details>
      <summary class="fila">
        <h3>${proyecto.nombre}</h3>
        <span>${proyecto.resumen}</span>
      </summary>

      <div class="detalle columnas">
        <div>
          ${crearImagen(proyecto)}
          <ul class="iconos">
            ${proyecto.tecnologias.map(crearTecnologia).join('')}
          </ul>
        </div>
        <div>
          <p>${proyecto.descripcion}</p>
          <div class="iconos">
            ${crearEnlace('Ver la página', 'mundo.svg', proyecto.demo)}
            ${crearEnlace('Ver el código', 'codigo.svg', proyecto.codigo)}
          </div>
        </div>
      </div>
    </details>
  `;
}

// Si el dato está vacío, devuelve vacío y no se ve nada
function crearImagen(proyecto) {
  if (!proyecto.imagen) return '';
  return `
    <div class="foto">
      <img src="imagenes/proyectos/${proyecto.imagen}" alt="Captura de ${proyecto.nombre}" loading="lazy">
    </div>
  `;
}

function crearEnlace(texto, dibujo, direccion) {
  if (!direccion) return '';
  return `<a class="icono" href="${direccion}"><img src="imagenes/iconos/${dibujo}" alt=""><span>${texto}</span></a>`;
}

// Recibe "Spring Boot" y busca el logo imagenes/logos/springboot.svg
// El nombre del archivo va en minúsculas y solo con letras. C# es csharp.svg
// Si el logo no existe, pone el dibujo de código
function crearTecnologia(nombre) {
  const archivo = nombre.toLowerCase().replace('#', 'sharp').replace(/[^a-z]/g, '');

  return `
    <li class="icono">
      <img src="imagenes/logos/${archivo}.svg" alt=""
        onerror="this.onerror = null; this.src = 'imagenes/iconos/codigo.svg'">
      <span>${nombre}</span>
    </li>
  `;
}

// Junta todos los proyectos y los pone en la página
const listaProyectos = document.querySelector('#lista-proyectos');
listaProyectos.innerHTML = proyectos.map(crearProyecto).join('');

// El primero empieza abierto
listaProyectos.querySelector('details').open = true;
