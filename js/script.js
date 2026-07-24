"use strict";

/* =========================
   ELEMENTOS DE LAS PANTALLAS
========================= */

const pantallas = document.querySelectorAll(".pantalla");

const pantallaInicial = document.querySelector("#pantalla-inicial");
const pantallaNegativa = document.querySelector("#pantalla-negativa");
const pantallaDos = document.querySelector("#pantalla-2");
const pantallaTres = document.querySelector("#pantalla-3");
const pantallaCuatro = document.querySelector("#pantalla-4");
const pantallaCinco = document.querySelector("#pantalla-5");

const botonNoInicial = document.querySelector("#boton-no-inicial");
const botonesVolverInicio = document.querySelectorAll(".volver-inicio");
const botonReiniciar = document.querySelector("#boton-reiniciar");
const botonesVolver = document.querySelectorAll(".boton-volver");

const opcionesPreguntaUno = document.querySelectorAll(
  ".opcion-pregunta-1"
);

const opcionesPreguntaDos = document.querySelectorAll(
  ".opcion-pregunta-2"
);

const opcionesFinales = document.querySelectorAll(".opcion-final");

const reaccionUno = document.querySelector("#reaccion-1");
const reaccionDos = document.querySelector("#reaccion-2");
const mensajeFinal = document.querySelector("#mensaje-final");

/* =========================
   TEXTOS DE LAS REACCIONES
========================= */

const reaccionesPreguntaUno = {
  1: "Wow, qué bien que conocés a tu sobrina :D",
  2: "No pasa nada, no es como que lo ande gritando a los cuatro vientos.",
  3: "No pasa nada, tampoco es como que sea el youtuber más famoso del mundo (solo llegó al top 4 en el 2017).",
};

const reaccionesPreguntaDos = {
  1: "Qué buenooo.",
  2: "Sí, ¿viste? Bueno para él y para todos sus seguidores...",
  3: "Bueno, che. A Nay no se le ocurrió otra forma de traerte hasta acá :(",
};

const mensajesFinales = {
  1: "No pasa nada. No te preocupes 💗",
  2: "Graciasss, pero ese es el problema: no sabemos cuánto cuestan porque todavía no salieron a la venta. Así que lo que estés dispuesta a darle está bien, ella se arregla 💗",
  3: "No pasa nada, tía. Yo te quiero igual 💗",
  4: "Graciasss, pero ese es el problema: no sabemos cuánto cuestan porque todavía no salieron a la venta. Así que lo que estés dispuesta a darle está bien, ella se arregla 💗",
};

/* =========================
   FUNCIONES
========================= */

/**
 * Oculta todas las pantallas y muestra solamente
 * la pantalla que recibe como argumento.
 *
 * @param {HTMLElement} pantallaAMostrar
 */
function mostrarPantalla(pantallaAMostrar) {
  pantallas.forEach((pantalla) => {
    pantalla.classList.add("hidden");
  });

  pantallaAMostrar.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

/**
 * Reinicia los textos dinámicos y vuelve al comienzo.
 */
function reiniciarPagina() {
  reaccionUno.textContent = "";
  reaccionDos.textContent = "";
  mensajeFinal.textContent = "";

  mostrarPantalla(pantallaInicial);
}

/**
 * Borra la respuesta de la primera pregunta
 * y también todas las respuestas posteriores.
 */
function borrarDesdePreguntaUno() {
  reaccionUno.textContent = "";
  reaccionDos.textContent = "";
  mensajeFinal.textContent = "";
}

/**
 * Borra la respuesta de la segunda pregunta
 * y también el mensaje final.
 */
function borrarDesdePreguntaDos() {
  reaccionDos.textContent = "";
  mensajeFinal.textContent = "";
}

/**
 * Borra solamente el mensaje final.
 */
function borrarRespuestaFinal() {
  mensajeFinal.textContent = "";
}

/* =========================
   PANTALLA INICIAL
========================= */

/*
  El botón "Sí" tiene un atributo data-destino.
  Acá buscamos ese botón y mostramos la pantalla 2.
*/

const botonSiInicial = document.querySelector(
  '[data-destino="pantalla-2"]'
);

botonSiInicial.addEventListener("click", () => {
  mostrarPantalla(pantallaDos);
});

/*
  Si toca "No", mostramos la confirmación negativa.
*/

botonNoInicial.addEventListener("click", () => {
  mostrarPantalla(pantallaNegativa);
});

/*
  Los dos botones de la confirmación negativa
  vuelven a la pantalla inicial.
*/

botonesVolverInicio.forEach((boton) => {
  boton.addEventListener("click", () => {
    mostrarPantalla(pantallaInicial);
  });
});

/* =========================
   PRIMERA PREGUNTA
========================= */

opcionesPreguntaUno.forEach((boton) => {
  boton.addEventListener("click", () => {
    const numeroRespuesta = boton.dataset.respuesta;

    reaccionUno.textContent =
      reaccionesPreguntaUno[numeroRespuesta];

    mostrarPantalla(pantallaTres);
  });
});

/* =========================
   SEGUNDA PREGUNTA
========================= */

opcionesPreguntaDos.forEach((boton) => {
  boton.addEventListener("click", () => {
    const numeroRespuesta = boton.dataset.respuesta;

    reaccionDos.textContent =
      reaccionesPreguntaDos[numeroRespuesta];

    mostrarPantalla(pantallaCuatro);
  });
});

/* =========================
   PEDIDO FINAL
========================= */

opcionesFinales.forEach((boton) => {
  boton.addEventListener("click", () => {
    const numeroRespuesta = boton.dataset.respuesta;

    mensajeFinal.textContent =
      mensajesFinales[numeroRespuesta];

    mostrarPantalla(pantallaCinco);
  });
});

/* =========================
   REINICIAR
========================= */

botonReiniciar.addEventListener("click", reiniciarPagina);

botonesVolver.forEach((boton) => {
  boton.addEventListener("click", () => {
    const pantallaDestino = boton.dataset.volver;

    if (pantallaDestino === "pantalla-inicial") {
      borrarDesdePreguntaUno();
    }

    if (pantallaDestino === "pantalla-2") {
      borrarDesdePreguntaUno();
    }

    if (pantallaDestino === "pantalla-3") {
      borrarDesdePreguntaDos();
    }

    if (pantallaDestino === "pantalla-4") {
      borrarRespuestaFinal();
    }

    const destino = document.querySelector(`#${pantallaDestino}`);

    mostrarPantalla(destino);
  });
});