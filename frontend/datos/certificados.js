/*
  TUS CERTIFICADOS

  Cada bloque es una hoja del libro. Para agregar uno:
    1. Copia un bloque completo, desde la { hasta la },
    2. Pégalo arriba de todos y cambia los textos

  En "datos" escribe lo que quieras que diga la hoja: a la izquierda
  el nombre del dato y a la derecha lo que va en la línea.
  El enlace es la página donde se comprueba el certificado.
*/

const certificados = [
  {
    nombre: 'DevOps con GitLab CI/CD, AWS y Docker',
    lugar: 'Udemy',
    datos: {
      Fecha: '29 de diciembre de 2025',
      Duración: '9 horas',
      Instructor: 'Tareq Tech',
    },
    enlace: 'https://ude.my/UC-7e2a6fc7-2e4a-48ba-bff2-0a34cba4d54f',
  },
  {
    nombre: 'App Android con Java',
    lugar: 'Udemy',
    datos: {
      Fecha: '27 de diciembre de 2025',
      Duración: '3 horas',
      Instructor: 'Arbaz Khan',
    },
    enlace: 'https://ude.my/UC-a4aa15b6-4866-46c4-9c32-2e5fa4b9e5f0',
  },
  {
    nombre: 'MySQL, de cero a experto',
    lugar: 'Udemy',
    datos: {
      Fecha: '23 de diciembre de 2025',
      Duración: '3 horas',
      Instructor: 'lubutech dev',
    },
    enlace: 'https://ude.my/UC-3e9d9c94-31e5-4bda-8979-462346da98e4',
  },
  {
    nombre: 'App full-stack con Django y Angular',
    lugar: 'Udemy',
    datos: {
      Fecha: '22 de diciembre de 2025',
      Duración: '4 horas',
      Instructores: 'Ubaldo Acosta y Marcela Gamiño',
    },
    enlace: 'https://ude.my/UC-4a22497f-3147-4a55-baec-49d2679d29ed',
  },
  {
    nombre: 'Python con proyectos',
    lugar: 'Udemy',
    datos: {
      Fecha: '22 de diciembre de 2025',
      Duración: '18.5 horas',
      Instructores: 'Walter Coto y Alvaro Chirou',
    },
    enlace: 'https://ude.my/UC-445f2d8d-9427-4d39-9ed3-dc4d0e43999c',
  },
  {
    nombre: 'Inglés A2 para desarrolladores',
    lugar: 'freeCodeCamp',
    datos: {
      Fecha: '22 de diciembre de 2025',
      Examen: 'Gramática, escucha y lectura',
    },
    enlace: 'https://freecodecamp.org/certification/fcceac0e569-a6e0-4a35-bc06-dc17187af095/a2-english-for-developers',
  },
  {
    nombre: 'Asistente web',
    lugar: 'Fundación Carlos Slim',
    datos: {
      Fecha: '4 de diciembre de 2023',
      Duración: '59 horas',
      Puntaje: '8.78',
    },
    enlace: 'https://capacitateparaelempleo.org/verifica/0c148a1d-4770-4ee4-ba4d-2c5cbe9d49c1/11c02f37-f2bf-4e81-b7f5-2c8ee7c742e6',
  },
  {
    nombre: 'Gestor de imagen web',
    lugar: 'Fundación Carlos Slim',
    datos: {
      Fecha: '28 de noviembre de 2023',
      Duración: '65 horas',
      Puntaje: '8.56',
    },
    enlace: 'https://capacitateparaelempleo.org/verifica/0c148a1d-4770-4ee4-ba4d-2c5cbe9d49c1/7aff148a-0b77-4d78-bcc5-060a56c5882c',
  },
  {
    nombre: 'Sitios web responsivos',
    lugar: 'Fundación Carlos Slim',
    datos: {
      Inscripción: '24 de noviembre de 2023',
      Avance: '80%',
      Puntaje: '8.25',
    },
    enlace: 'https://capacitateparaelempleo.org/verifica/0c148a1d-4770-4ee4-ba4d-2c5cbe9d49c1/c605b76d-2865-45fd-a56c-9d502dcaeaab',
  },
  {
    nombre: 'Programador orientado a objetos',
    lugar: 'Fundación Carlos Slim',
    datos: {
      Fecha: '31 de julio de 2023',
      Duración: '82 horas',
      Puntaje: '8.62',
    },
    enlace: 'https://capacitateparaelempleo.org/verifica/0c148a1d-4770-4ee4-ba4d-2c5cbe9d49c1/66d6182d-040d-456d-826e-bd67384721d1',
  },
  {
    nombre: 'Paradigma de programación orientado a objetos',
    lugar: 'Fundación Carlos Slim',
    datos: {
      Fecha: '25 de mayo de 2023',
      Duración: '40 horas',
      Puntaje: '9.4',
    },
    enlace: 'https://capacitateparaelempleo.org/verifica/0c148a1d-4770-4ee4-ba4d-2c5cbe9d49c1/1c7c7f65-eb0d-44e9-b707-8e5797825dfe',
  },
  {
    nombre: 'Diseño web responsivo',
    lugar: 'freeCodeCamp',
    datos: {
      Fecha: '22 de febrero de 2023',
      Duración: 'unas 300 horas',
    },
    enlace: 'https://freecodecamp.org/certification/fcceac0e569-a6e0-4a35-bc06-dc17187af095/responsive-web-design',
  },
  {
    nombre: 'Algoritmos y estructuras de datos en JavaScript',
    lugar: 'freeCodeCamp',
    datos: {
      Fecha: '9 de febrero de 2023',
      Duración: 'unas 300 horas',
    },
    enlace: 'https://freecodecamp.org/certification/fcceac0e569-a6e0-4a35-bc06-dc17187af095/javascript-algorithms-and-data-structures',
  },
  {
    nombre: 'Diseño de páginas web, CSS y JavaScript',
    lugar: 'INFOTEP',
    datos: {
      Fecha: '28 de septiembre de 2022',
      Duración: '130 horas',
      Centro: 'Instituto Tecnológico Hermanas Mirabal',
      Registro: 'libro 8, folio 34, número 18',
    },
    enlace: 'https://www.infotep.gob.do',
  },
  {
    nombre: 'Programas de oficina y presentaciones',
    lugar: 'INFOTEP',
    datos: {
      Fecha: '13 de agosto de 2022',
      Duración: '140 horas',
      Centro: 'Centro Educativo PSEISS Salcedo',
      Registro: 'libro 4, folio 456, número 17',
    },
    enlace: 'https://www.infotep.gob.do',
  },
];
