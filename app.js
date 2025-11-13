//Importaciones de los modulos 

import { promedio } from "./js/app1.js";
import { cajero } from "./js/app2.js";
import { factura } from "./js/app3.js";
import { numeros } from "./js/app4.js";
import { calculadora } from "./js/app5.js";

const continuar = true

while (continuar){
    let opcion = Number(prompt(`Digite la opcion del ejercicio que deseas: 
        1. Reto 1 – Sistema de cálculo académico.
        2. Reto 2 – Módulo de operaciones bancarias.
        3. Reto 3 – Sistema de facturación.
        4. Reto 4 – Análisis de números.
        5. Reto 5 – Reto creativo.
        0. Salir.`));

    switch (opcion) {
        case 1:
            promedio();
            break;

        case 2:
            cajero();
            break;

        case 3:
            factura();
            break;

        case 4:
            numeros();
            break;

        case 5:
            calculadora();
            break;

        case 0:
            alert("Gracias...");
            continuar = false;
            break;
            
        default:
            alert("Opcion no valida. ingresa un numero entre 1 o 0");
    }
}