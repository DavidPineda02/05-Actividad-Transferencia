// Crea un programa que reciba un número entero y determine:
// • Si es par o impar.
// • Si es positivo o negativo.
// • Si es primo.
// Cada validación debe estar contenida en una función diferente, y el resultado final
// debe mostrarse mediante una función principal.

// Importamos las funciones par_impar, positivo_negativo y es_primo desde el archivo par_impar_postivo_negativo_primo.js ubicado en la carpeta modulos
import { par_impar, positivo_negativo, es_primo } from "../modules/numerosPares.js";

export const numeros = function(){
    // Pedimos al usuario que digite un numero y lo convertimos a tipo numerico con Number()
    let num = Number(prompt("Digite su numero:"));

    // Mostramos en consola si el numero es par o impar
    console.log(par_impar(num));

    // Mostramos en consola si el numero es positivo, negativo o cero
    console.log(positivo_negativo(num));

    // Mostramos en consola si el numero es primo o no
    console.log(es_primo(num));
}