function resolverEcuacion() {
  const entrada = document.getElementById('ecuacion').value.replace(/\s+/g, '');
  const resultado = document.getElementById('resultado');

  if (!entrada.includes('=')) {
    resultado.textContent = "La ecuación debe contener un signo igual (=).";
    return;
  }

  const partes = entrada.split('=');
  const izquierda = partes[0];
  const derecha = partes[1];

  const esCuadratica = entrada.includes('x^2');

  if (esCuadratica) {
    resolverCuadratica(izquierda, derecha, resultado);
  } else {
    resolverLineal(izquierda, derecha, resultado);
  }
}

function extraerCoeficientes(expresion) {
  let coefX2 = 0, coefX = 0, constante = 0;
  const tokens = expresion.replace(/-/g, '+-').split('+');

  tokens.forEach(t => {
    if (t.includes('x^2')) {
      let coef = t.replace('x^2', '');
      if (coef === '' || coef === '+') coef = 1;
      else if (coef === '-') coef = -1;
      coefX2 += parseFloat(coef);
    } else if (t.includes('x')) {
      let coef = t.replace('x', '');
      if (coef === '' || coef === '+') coef = 1;
      else if (coef === '-') coef = -1;
      coefX += parseFloat(coef);
    } else if (t !== '') {
      constante += parseFloat(t);
    }
  });

  return { coefX2, coefX, constante };
}

function resolverCuadratica(izqExp, derExp, resultado) {
  const izq = extraerCoeficientes(izqExp);
  const der = extraerCoeficientes(derExp);

  const a = izq.coefX2 - der.coefX2;
  const b = izq.coefX - der.coefX;
  const c = izq.constante - der.constante;

  if (a === 0) {
    resultado.textContent = "No es una ecuación cuadrática válida.";
    return;
  }

  const discriminante = b * b - 4 * a * c;

  if (discriminante > 0) {
    const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
    const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
    resultado.textContent = `Dos soluciones reales: x₁ = ${x1}, x₂ = ${x2}`;
  } else if (discriminante === 0) {
    const x = -b / (2 * a);
    resultado.textContent = `Una solución real: x = ${x}`;
  } else {
    resultado.textContent = "No hay soluciones reales (discriminante negativo).";
  }
}

function resolverLineal(izqExp, derExp, resultado) {
  const izq = extraerCoeficientes(izqExp);
  const der = extraerCoeficientes(derExp);

  const a = izq.coefX - der.coefX;
  const b = der.constante - izq.constante;

  if (a === 0) {
    if (b === 0) {
      resultado.textContent = "La ecuación tiene infinitas soluciones.";
    } else {
      resultado.textContent = "La ecuación no tiene solución.";
    }
  } else {
    const x = b / a;
    resultado.textContent = `Solución: x = ${x}`;
  }
}
