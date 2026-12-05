/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

import * as bootstrap from 'bootstrap';
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/uncial-antiqua/400.css";
import { PageFlip } from 'page-flip';

/**
 * Write any other JavaScript below
 */

+(function () {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
})();

/* INICIALIZACIÓN DEL LIBRO INTERACTIVO */

const libro = document.getElementById("libro-interactivo");

if (libro) {

  const pageFlip = new PageFlip(libro, {
    width: 400,
    height: 600,
    size: "stretch",
    minWidth: 240,
    maxWidth: 400,
    minHeight: 360,
    maxHeight: 600,
    showCover: true,
    drawShadow: true,
    maxShadowOpacity: 0.5,
    flippingTime: 1200,
    usePortrait: true,
    mobileScrollSupport: false
  });

  pageFlip.loadFromHTML(libro.querySelectorAll(".libro__pagina"));

  /* CONTROLES DE NAVEGACIÓN */

  const botonAnterior = document.getElementById("libro-anterior");
  const botonSiguiente = document.getElementById("libro-siguiente");
  const contador = document.getElementById("libro-contador");

  botonAnterior.addEventListener("click", function () {
    pageFlip.flipPrev();
  });

  botonSiguiente.addEventListener("click", function () {
    pageFlip.flipNext();
  });

  /* CONTADOR DINÁMICO DE PÁGINAS */

  function actualizarContador() {

    const paginaActual = pageFlip.getCurrentPageIndex();
    const totalPaginas = pageFlip.getPageCount();

    if (paginaActual === 0) {

      contador.textContent = "Portada";

    } else if (paginaActual === totalPaginas - 1) {

      contador.textContent = "Contraportada";

    } else {

      contador.textContent = "Página " + paginaActual + " de " + (totalPaginas - 2);

    }

    botonAnterior.disabled = paginaActual === 0;
    botonSiguiente.disabled = paginaActual === totalPaginas - 1;

  }

  pageFlip.on("flip", function () {
    actualizarContador();
  });

  actualizarContador();

}

/* IDENTIFICACIÓN DE LA PÁGINA ACTIVA */

const enlaces = document.querySelectorAll(".cabecera__enlace");
const paginaActual = window.location.pathname;

enlaces.forEach(function (enlace) {

  if (enlace.pathname === paginaActual ||
      (paginaActual === "/" && enlace.pathname === "/index.html")) {

    enlace.setAttribute("aria-current", "page");

  }

});