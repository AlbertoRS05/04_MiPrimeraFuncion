// Función que devuelve el doble de un número con validación
function doble(numero) {
  if (isNaN(numero)) {
    return "Error: debes introducir un número válido";
  }
  return numero * 2;
}

console.log(doble(4));
console.log(doble("a")); // Error de arriba

// Función para calcular el cuadrado de un número
function cuadrado(numero) {
  if (isNaN(numero)) {
    return "Error: debes introducir un número válido";
  }
  return numero * numero;
}

console.log(cuadrado(5));
console.log(cuadrado("b")); // Error de arriba
