# Portfolio de Omar Polanco

Mi página personal, en blanco y negro. Está hecha con HTML, CSS y JavaScript, sin librerías.

**[Ver la página](https://portfolio-web7qek.vercel.app)**

![Recorrido por la página: el cambio de color, los proyectos, la hoja que se rompe, el libro de certificados y el celular del contacto](capturas/recorrido.webp)

## Qué tiene

- **La O del nombre es un botón.** Al tocarla, la página pasa de blanco a negro, y así la encuentras la próxima vez.
- **Proyectos** que se abren y se cierran, con su captura, sus tecnologías y sus enlaces.
- **Sobre mí**, detrás de una hoja de papel que unos dedos rompen mientras bajas.
- **Certificados** en un libro que se hojea. Cada hoja trae el enlace donde se comprueba.
- **Contacto** en un celular que dos manos traen y encienden.

![La página en una laptop, una tablet y un celular](capturas/pantallas.webp)

Se adapta a celular, tablet y laptop, se puede usar con el teclado y respeta a quien pidió menos movimiento en su equipo.

## Verla en tu computadora

1. Descarga el código: **Code > Download ZIP**.
2. Haz doble clic en `frontend/index.html`.

No hay nada que instalar.

## Cómo está organizada

```
frontend/
├── index.html           la página: los textos y el orden en que van
│
├── datos/               lo que se cambia más seguido
│   ├── proyectos.js
│   └── certificados.js
│
├── estilos/             cómo se ve
│   ├── base.css         los colores, la letra y lo que comparte toda la página
│   ├── iconos.css       los círculos que ruedan
│   ├── menu.css
│   ├── inicio.css
│   ├── color.css        la O que gira y el cambio de blanco a negro
│   ├── proyectos.css
│   ├── sobre-mi.css
│   ├── certificados.css
│   └── contacto.css
│
├── scripts/             cómo se mueve
│   ├── utilidades.js    funciones pequeñas que usan los demás
│   ├── color.js
│   ├── menu.js
│   ├── proyectos.js
│   ├── sobre-mi.js
│   ├── certificados.js
│   └── contacto.js
│
├── imagenes/
└── fuentes/
```

Cada parte de la página se llama igual en todas las carpetas. Si quieres cambiar los certificados, están en `datos/certificados.js`, `estilos/certificados.css` y `scripts/certificados.js`.

Todas las rutas que siguen son dentro de `frontend`.

## Agregar un proyecto

1. Guarda la captura en `imagenes/proyectos`. Puede ser de cualquier tamaño.
2. Abre `datos/proyectos.js`, copia un bloque completo y pégalo arriba de todos.
3. Cambia los textos, guarda y recarga la página.

```js
{
  nombre: 'Mi proyecto',
  resumen: 'App para celular',
  descripcion: 'Qué hace, en una o dos frases.',
  tecnologias: ['React', 'C#'],
  imagen: 'mi-proyecto.jpg',
  demo: '',
  codigo: 'https://github.com/OmarP-J/mi-proyecto',
},
```

Lo que no tengas se deja vacío: `''`. La página no lo muestra.

También se puede hacer desde GitHub, sin descargar nada: **Add file > Upload files** para la captura y el lápiz para editar `datos/proyectos.js`.

### Los logos de las tecnologías

Salen solos: la página busca en `imagenes/logos` un archivo que se llame como la tecnología, en minúsculas y solo con letras.

| Escribes | Busca |
| --- | --- |
| `Spring Boot` | `springboot.svg` |
| `Three.js` | `threejs.svg` |
| `C#` | `csharp.svg` |

Ya hay algunos de más, para los próximos proyectos. Si no encuentra el logo, pone un dibujo de código. Para agregar uno, baja el SVG de [simpleicons.org](https://simpleicons.org) y guárdalo con ese nombre. Tiene que ser negro: la página lo pone blanco cuando hace falta.

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Los proyectos | `datos/proyectos.js` |
| Los certificados | `datos/certificados.js`. Cada bloque es una hoja del libro |
| Los textos, el trabajo y los enlaces de contacto | `index.html` |
| Los colores y la letra | `estilos/base.css` |
| Lo que tarda en cambiar de color | `estilos/color.css`, busca `translate 0.9s` |
| La velocidad a la que gira la O | `estilos/color.css`, busca `girar 4s` |
| Lo que tarda la O en llegar al menú | `estilos/menu.css`, busca `--viaje 1.2s` |
| Cuánto hay que bajar para que la hoja se rompa | `estilos/sobre-mi.css`, busca `--recorrido: 220vh` |
| La forma de la apertura y cuándo sale cada dedo | `scripts/sobre-mi.js`, la parte que dice "Lo que puedes cambiar" |
| Lo que tarda el celular en llegar y encender | `estilos/contacto.css`, busca `--entrada 2.2s` |
| Lo que vibra el celular | `vibrar(25)` en `scripts/sobre-mi.js` y `vibrar([25, 80, 70])` en `scripts/contacto.js` |

Si los proyectos o los certificados no aparecen, casi siempre falta una coma o una comilla. Presiona F12 en la página y abre **Consola**: ahí dice el archivo y la línea. Mira esa y la de arriba.

## Para quien programa

- **Sin compilar.** Lo que está en el repositorio es lo que llega al navegador. Los scripts no son módulos para que la página también abra con doble clic.
- **Las animaciones no se rompen a mitad de camino.** Cada una sale de un solo número: cuánto has bajado, o una variable de CSS registrada con `@property`. Si te detienes, se detiene; si te devuelves, se devuelve desde donde va.
- **El cambio de color no congela la página.** Es una capa blanca con `mix-blend-mode: difference` que pasa por encima. Al terminar se cambian las variables de color y nadie nota el relevo.
- **La hoja se rompe distinto cada vez.** El borde se calcula al azar cuando abres la página y se recorta con `clip-path`.
- **Liviana.** La primera carga pesa menos de 400 KB. Lighthouse le da entre 98 y 100 en rendimiento, y 100 en accesibilidad, buenas prácticas y SEO, en celular y en laptop (prueba local, diciembre de 2026).
- **La vibración** solo funciona en Android, y después de que la persona toca algo en la página. En iPhone el navegador no lo permite.

## Publicarla

Vercel publica cada cambio que llega a `main`. En el proyecto de Vercel, la carpeta raíz es `frontend`. El archivo `vercel.json` le avisa tres cosas: que no hay nada que compilar, que la letra va primero y a dónde mandar los enlaces de la versión anterior, como `/projects`.

Si cambia la dirección de la página, hay que cambiarla también en `og:image`, al principio de `index.html`. Es la imagen que sale al compartir el enlace.

## Créditos

- Letra [SUSE](https://github.com/SUSE/suse-font), licencia SIL Open Font.
- Logos de [Simple Icons](https://simpleicons.org) (CC0) y [Devicon](https://devicon.dev) (MIT). Cada logo es una marca de su dueño.
- Manos hechas con el modelo 3D de [MakeHuman](http://www.makehumancommunity.org), licencia CC0.
