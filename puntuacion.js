/* Normalización y cálculo de puntos. Se permiten tildes, mayúsculas y erratas leves. */
(function () {
  const niveles = [
    { nombre: "Común (me odias)", puntos: 0, color: "#d8d8d8" },
    { nombre: "Curioso", puntos: 20, color: "#8ed8ef" },
    { nombre: "Especial", puntos: 40, color: "#1764a5" },
    { nombre: "Raro", puntos: 60, color: "#c6a0ec" },
    { nombre: "Secreto", puntos: 80, color: "#e34d59" },
    { nombre: "Imposible (true love)", puntos: 100, color: "#f5d64e" }
  ];

  function normalizar(texto) {
    return String(texto ?? "")
      .toLocaleLowerCase("es")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim().replace(/\s+/g, " ");
  }

  function distancia(a, b) {
    const matriz = Array.from({ length: b.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= a.length; j++) matriz[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        matriz[i][j] = b[i - 1] === a[j - 1]
          ? matriz[i - 1][j - 1]
          : Math.min(matriz[i - 1][j - 1] + 1, matriz[i][j - 1] + 1, matriz[i - 1][j] + 1);
      }
    }
    return matriz[b.length][a.length];
  }

  function coincide(respuesta, alias) {
    const r = normalizar(respuesta);
    const a = normalizar(alias);
    if (!r || !a) return false;
    if (r === a || r.split(" ").includes(a)) return true;
    if (a.length >= 4 && r.includes(a)) return true;
    // Permite que una palabra clave larga aparezca dentro de una respuesta más larga.
    if (a.length >= 4 && a.split(" ").some(p => p.length >= 4 && r.split(" ").includes(p))) return true;
    // Tolerancia moderada a una errata en respuestas cortas de una sola palabra.
    if (a.length >= 5 && r.length >= 5 && Math.abs(a.length - r.length) <= 1 && distancia(r, a) <= 1) return true;
    return false;
  }

  function calcular(pregunta, respuesta) {
    const texto = String(respuesta ?? "").trim();
    if (!texto) return { nivel: "Sin respuesta", puntos: 0, color: "#d8d8d8", reconocida: false };

    if (pregunta.tipo === "numero") {
      const numero = Number(texto.replace(",", "."));
      if (!Number.isFinite(numero) || numero < 0) return { nivel: "Respuesta no válida", puntos: 0, color: "#d8d8d8", reconocida: false };
      const tramo = pregunta.respuestas.find(x => numero >= x.min && numero <= x.max);
      return tramo
        ? { nivel: tramo.nivel, puntos: tramo.puntos, color: niveles.find(n => n.puntos === tramo.puntos).color, reconocida: true }
        : { nivel: "Respuesta no válida", puntos: 0, color: "#d8d8d8", reconocida: false };
    }

    // Se recorren primero las categorías altas para que «Callao» no quede en otra variante.
    const tramos = [...pregunta.respuestas].sort((a, b) => b.puntos - a.puntos);
    for (const tramo of tramos) {
      if ((tramo.answers || []).some(alias => coincide(texto, alias))) {
        return { nivel: tramo.nivel, puntos: tramo.puntos, color: niveles.find(n => n.puntos === tramo.puntos).color, reconocida: true };
      }
    }
    return { nivel: "Respuesta no reconocida", puntos: 0, color: "#d8d8d8", reconocida: false };
  }

  function listarRespuestas(pregunta) {
    return pregunta.respuestas.map(tramo => ({
      nivel: tramo.nivel,
      puntos: tramo.puntos,
      answers: tramo.tipo === "numero" ? [`${tramo.min}–${tramo.max === Infinity ? "en adelante" : tramo.max}`] : (tramo.answers || [])
    }));
  }

  window.Puntuacion = { calcular, normalizar, listarRespuestas, niveles };
})();
