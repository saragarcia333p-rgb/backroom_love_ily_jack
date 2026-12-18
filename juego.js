/* Control de turnos, temporizador, movimiento por el pasillo y resumen final. */
(() => {
  const params = new URLSearchParams(window.location.search);
  const modo = (params.get("modo") || "archivo").toLowerCase();
  const configuracion = window.PREGUNTAS[modo] || window.PREGUNTAS.archivo;
  const duracion = 20;

  const $ = id => document.getElementById(id);
  const questionCard = $("questionCard");
  const resultCard = $("resultCard");
  const summaryCard = $("summaryCard");
  const questionText = $("questionText");
  const answerInput = $("answerInput");
  const progress = $("progress");
  const timerText = $("timerText");
  const timerBar = $("timerBar");
  const submitButton = $("submitAnswer");
  const nextButton = $("nextQuestion");
  const corridor = $("corridor");
  const depthLabel = $("depthLabel");

  let indice = 0;
  let segundos = duracion;
  let temporizador = null;
  let bloqueado = false;
  let puntuacionTotal = 0;
  let metrosTotales = 0;
  const resultados = [];
  const clavePuntuaciones = "loveBackroomScoresV1";
  const modos = ["archivo", "promesa", "backrooms", "nicho"];
  const nombresModos = { archivo: "ARCHIVO", promesa: "PROMESA", backrooms: "BACKROOMS", nicho: "NICHO" };

  function leerPuntuaciones() {
    try { return JSON.parse(localStorage.getItem(clavePuntuaciones) || "{}"); }
    catch (_) { return {}; }
  }

  function guardarPuntuacionDeEstaPuerta() {
    const guardadas = leerPuntuaciones();
    guardadas[modo] = { puntos: puntuacionTotal, maximo: configuracion.preguntas.length * 100, completada: true };
    try { localStorage.setItem(clavePuntuaciones, JSON.stringify(guardadas)); }
    catch (_) { /* El resumen de esta puerta sigue funcionando aunque el navegador bloquee el almacenamiento. */ }
    return guardadas;
  }

  document.body.classList.add(`modo-${configuracion.color}`);
  $("modeTag").textContent = `♡ ${configuracion.titulo} ♡`;
  $("cardMode").textContent = `♡ ${configuracion.titulo} ♡`;
  $("summaryMode").textContent = configuracion.titulo;

  function iniciarTemporizador() {
    clearInterval(temporizador);
    segundos = duracion;
    timerText.textContent = `${segundos} segundos`;
    timerBar.style.width = "100%";
    temporizador = setInterval(() => {
      segundos -= 1;
      timerText.textContent = `${segundos} ${segundos === 1 ? "segundo" : "segundos"}`;
      timerBar.style.width = `${Math.max(0, (segundos / duracion) * 100)}%`;
      if (segundos <= 0) resolver(true);
    }, 1000);
  }

  function cargarPregunta() {
    bloqueado = false;
    const actual = configuracion.preguntas[indice];
    questionCard.classList.remove("hidden");
    resultCard.classList.add("hidden");
    summaryCard.classList.add("hidden");
    progress.textContent = `QUESTION ${indice + 1} / ${configuracion.preguntas.length}`;
    questionText.textContent = actual.pregunta;
    answerInput.value = "";
    answerInput.placeholder = actual.tipo === "numero" ? "Escribe un número del 1 al 1000..." : "Escribe tu respuesta aquí...";
    answerInput.inputMode = actual.tipo === "numero" ? "numeric" : "text";
    submitButton.disabled = false;
    iniciarTemporizador();
    setTimeout(() => answerInput.focus(), 80);
  }

  function resolver(porTiempo = false) {
    if (bloqueado) return;
    bloqueado = true;
    clearInterval(temporizador);
    submitButton.disabled = true;

    const actual = configuracion.preguntas[indice];
    const respuesta = porTiempo && !answerInput.value.trim() ? "" : answerInput.value.trim();
    const resultado = window.Puntuacion.calcular(actual, respuesta);
    const metros = resultado.puntos;
    puntuacionTotal += resultado.puntos;
    metrosTotales += metros;
    resultados.push({ pregunta: actual.pregunta, respuesta: respuesta || "Sin respuesta", nivel: resultado.nivel, puntos: resultado.puntos, metros });

    questionCard.classList.add("hidden");
    resultCard.classList.remove("hidden");
    $("resultQuestionNo").textContent = `${indice + 1} / ${configuracion.preguntas.length}`;
    $("resultLevel").textContent = resultado.nivel;
    $("resultLevel").style.setProperty("--result-color", resultado.color);
    $("resultPoints").textContent = `+${resultado.puntos} PUNTOS · ${metros} m² RECORRIDOS`;
    $("resultAnswer").textContent = respuesta ? `Tu respuesta: “${respuesta}”` : "Se acabó el tiempo. No has escrito una respuesta.";

    // Cada respuesta empuja la perspectiva del pasillo: 0–100 m² por pregunta.
    corridor.style.setProperty("--depth", `${metrosTotales * 1.8}px`);
    depthLabel.textContent = `${metrosTotales} m² explored`;
    mostrarBanco(actual);
    nextButton.textContent = indice === configuracion.preguntas.length - 1 ? "VER RESULTADO FINAL" : "SIGUIENTE PREGUNTA";
  }

  function mostrarBanco(pregunta) {
    const contenedor = $("answerKey");
    contenedor.replaceChildren();
    const titulo = document.createElement("h3");
    titulo.textContent = "TODAS LAS RESPUESTAS POSIBLES";
    contenedor.appendChild(titulo);

    const tramos = [...pregunta.respuestas].sort((a, b) => a.puntos - b.puntos);
    tramos.forEach(tramo => {
      const fila = document.createElement("div");
      fila.className = "tier";
      const nombre = document.createElement("span");
      nombre.textContent = tramo.nivel;
      const valor = document.createElement("strong");
      valor.textContent = `+${tramo.puntos}`;
      fila.append(nombre, valor);
      contenedor.appendChild(fila);
      const respuestas = pregunta.tipo === "numero"
        ? `${tramo.min}–${tramo.max === Infinity ? "1000+" : tramo.max}`
        : (tramo.answers || []).join(" · ") || "Sin respuesta asignada";
      const detalle = document.createElement("p");
      detalle.style.cssText = "font-size:11px;line-height:1.5;margin:2px 4px 8px;overflow-wrap:anywhere";
      detalle.textContent = respuestas;
      contenedor.appendChild(detalle);
    });
  }

  function mostrarResumen() {
    questionCard.classList.add("hidden");
    resultCard.classList.add("hidden");
    summaryCard.classList.remove("hidden");
    $("totalScore").textContent = `${puntuacionTotal} / ${configuracion.preguntas.length * 100} PUNTOS`;
    $("totalDepth").textContent = `Has recorrido ${metrosTotales} m² de esta backroom.`;
    const lista = $("summaryList");
    lista.replaceChildren();
    resultados.forEach((item, i) => {
      const fila = document.createElement("div");
      fila.className = "summary-row";
      const titulo = document.createElement("b");
      titulo.textContent = `${i + 1}. ${item.pregunta}`;
      const detalle = document.createElement("span");
      detalle.textContent = `${item.respuesta} · ${item.nivel} · +${item.puntos} puntos · ${item.metros} m²`;
      fila.append(titulo, detalle);
      lista.appendChild(fila);
    });

    const guardadas = guardarPuntuacionDeEstaPuerta();
    const completadas = modos.filter(nombre => guardadas[nombre]?.completada);
    const suma = completadas.reduce((total, nombre) => total + Number(guardadas[nombre].puntos || 0), 0);
    const maximoCompletado = completadas.reduce((total, nombre) => total + Number(guardadas[nombre].maximo || 0), 0);
    $("gamesProgress").textContent = `${completadas.length} / 4 puertas completadas · ${suma} / ${maximoCompletado} puntos conseguidos hasta ahora`;

    const desglose = $("allGamesBreakdown");
    desglose.replaceChildren();
    modos.forEach(nombre => {
      const dato = guardadas[nombre];
      const fila = document.createElement("div");
      fila.className = "summary-row";
      const titulo = document.createElement("b");
      titulo.textContent = nombresModos[nombre];
      const detalle = document.createElement("span");
      detalle.textContent = dato?.completada ? `${dato.puntos} / ${dato.maximo}` : "Pendiente";
      fila.append(titulo, detalle);
      desglose.appendChild(fila);
    });

    const mensaje = $("finalLoveMessage");
    const boton = $("otherDoorButton");
    if (completadas.length === 4) {
      $("gamesProgress").textContent = `LAS CUATRO PUERTAS COMPLETADAS · ${suma} / 2900 PUNTOS`;
      mensaje.classList.remove("hidden");
      if (suma >= 2700) {
        mensaje.textContent = "Eres el mejor. Te quiero mucho. Espero que te haya gustado.";
      } else if (suma >= 2000) {
        mensaje.textContent = "Te quiero mucho, pero supongo que te ha abrumado la diversión y el amor y por eso has contestado regular.";
      } else {
        mensaje.textContent = "Sé que me quieres mucho, pero inténtalo otra vez.";
      }
      boton.textContent = "VOLVER A LAS PUERTAS";
    } else {
      mensaje.classList.add("hidden");
      boton.textContent = "OTRA PUERTA";
    }
  }

  submitButton.addEventListener("click", () => resolver(false));
  answerInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      resolver(false);
    }
  });
  nextButton.addEventListener("click", () => {
    if (indice < configuracion.preguntas.length - 1) {
      indice += 1;
      cargarPregunta();
    } else {
      mostrarResumen();
    }
  });

  cargarPregunta();
})();
