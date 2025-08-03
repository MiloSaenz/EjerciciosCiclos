
// Ejercicio 1: Verificar número de cifras
function verificarCifras() {
  const numero = document.getElementById("numeroInput").value;
  const resultado = document.getElementById("resultadoCifras");

  if (numero === "" || isNaN(numero) || numero < 0) {
    resultado.textContent = "Por favor, ingrese un número entero positivo.";
    return;
  }

  const cifra = numero.toString().length;

  if (cifra === 1) resultado.textContent = "Tiene 1 cifra.";
  else if (cifra === 2) resultado.textContent = "Tiene 2 cifras.";
  else if (cifra === 3) resultado.textContent = "Tiene 3 cifras.";
  else resultado.textContent = "Error: El número tiene más de 3 cifras.";
}

// Ejercicio 2: Promedio de 4 calificaciones
function calcularPromedio() {
  let suma = 0;
  for (let i = 1; i <= 4; i++) {
    const nota = parseFloat(prompt(`Ingrese la calificación ${i}:`));
    if (isNaN(nota)) {
      alert("Debe ingresar solo números válidos.");
      return;
    }
    suma += nota;
  }
  const promedio = suma / 4;
  alert(`Promedio: ${promedio.toFixed(2)} - ${promedio >= 60 ? 'Aprobado' : 'Reprobado'}`);
}
// Para ejecutar este ejercicio desde consola:
// calcularPromedio();


// Ejercicio 3: Pseudocódigo suma de impares y promedio de pares
function sumaImparesPromedioPares() {
  let sumaImpares = 0, sumaPares = 0, conteoPares = 0;
  let numero;

  do {
    numero = parseInt(prompt("Ingrese un número (0 para terminar):"));
    if (isNaN(numero)) {
      alert("Entrada inválida.");
      continue;
    }

    if (numero === 0) break;

    if (numero % 2 === 0) {
      sumaPares += numero;
      conteoPares++;
    } else {
      sumaImpares += numero;
    }
  } while (numero !== 0);

  const promedioPares = conteoPares ? (sumaPares / conteoPares).toFixed(2) : 0;
  alert(`Suma de impares: ${sumaImpares}\nPromedio de pares: ${promedioPares}`);
}
// Para ejecutar desde consola:
// sumaImparesPromedioPares();


// Ejercicio 4: Aumento de sueldos
function procesarSueldos() {
  let totalActual = 0;
  let totalNuevo = 0;
  let sueldo;

  do {
    sueldo = parseFloat(prompt("Ingrese sueldo del empleado (-1 para terminar):"));

    if (sueldo === -1) break;
    if (isNaN(sueldo) || sueldo < 0) {
      alert("Debe ingresar un número válido.");
      continue;
    }

    let aumento, nuevoSueldo;

    if (sueldo < 1000) {
      aumento = sueldo * 0.15;
    } else {
      aumento = sueldo * 0.12;
    }

    nuevoSueldo = sueldo + aumento;

    alert(`Sueldo actual: Q${sueldo.toFixed(2)}\nAumento: Q${aumento.toFixed(2)}\nNuevo sueldo: Q${nuevoSueldo.toFixed(2)}`);

    totalActual += sueldo;
    totalNuevo += nuevoSueldo;

  } while (sueldo !== -1);

  document.getElementById("sueldosTotales").innerHTML =
    `Total sueldos actuales: Q${totalActual.toFixed(2)}<br>
     Total sueldos nuevos: Q${totalNuevo.toFixed(2)}`;
}
