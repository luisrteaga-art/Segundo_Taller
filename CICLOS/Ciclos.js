function ejercicio1() {
    alert("EJERCICIO 1: Suma de los N primeros números naturales");

    let n = parseInt(prompt("Ingrese el número límite N:"));
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        suma = suma + i;
    }

    alert("La suma de los primeros " + n + " números naturales es: " + suma);
}

function ejercicio2() {
    alert("EJERCICIO 2: Promedio de notas de un estudiante");

    let nombre = prompt("Ingrese el nombre del estudiante:");
    let n = parseInt(prompt("Ingrese la cantidad de notas que va a ingresar:"));

    let sumaNotas = 0;
    for (let i = 1; i <= n; i++) {
        let nota = parseFloat(prompt("Ingrese la nota número " + i + ":"));
        sumaNotas = sumaNotas + nota;
    }

    let promedio = sumaNotas / n;
    let mensaje = "El promedio de " + nombre + " es: " + promedio + "\n";

    if (promedio >= 3) {
        mensaje = mensaje + nombre + " Aprobó la materia.";
    } else {
        mensaje = mensaje + nombre + " Reprobó la materia.";
    }

    alert(mensaje);
}

function ejercicio3() {
    alert("EJERCICIO 3: Ingresar números hasta escribir FIN");

    let cantidad = 0;
    let suma = 0;
    let texto;

    while (true) {
        texto = prompt("Ingrese un número entero (o escriba FIN para terminar):");

        if (texto === "FIN" || texto === "fin") {
            break;
        }

        let numero = parseInt(texto);
        suma = suma + numero;
        cantidad = cantidad + 1;
    }

    alert("Cantidad de números ingresados: " + cantidad + "\nSuma de los números: " + suma);
}

function ejercicio4() {
    alert("EJERCICIO 4: Tabla de multiplicar hasta el 30");

    let numero = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar:"));
    let resultadoTexto = "";

    for (let i = 1; i <= 30; i++) {
        let resultado = numero * i;
        resultadoTexto = resultadoTexto + numero + " x " + i + " = " + resultado + "\n";
        console.log(numero + " x " + i + " = " + resultado);
    }

    alert(resultadoTexto);
}

function ejercicio5() {
    alert("EJERCICIO 5: Tabla de multiplicar de forma descendente");

    let numero = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar (descendente):"));
    let resultadoTexto = "";

    for (let i = 30; i >= 1; i--) {
        let resultado = numero * i;
        resultadoTexto = resultadoTexto + numero + " x " + i + " = " + resultado + "\n";
        console.log(numero + " x " + i + " = " + resultado);
    }

    alert(resultadoTexto);
}

function ejercicio6() {
    alert("EJERCICIO 6: Contar del 1 al 30 en intervalos");

    let salto = parseInt(prompt("Ingrese el intervalo (salto) para contar:"));
    let resultadoTexto = "";

    for (let i = 1; i <= 30; i = i + salto) {
        resultadoTexto = resultadoTexto + i + "\n";
        console.log(i);
    }

    alert(resultadoTexto);
}

function ejercicio7() {
    alert("EJERCICIO 7: Contar del 30 al 1 en intervalos (regresivo)");

    let salto = parseInt(prompt("Ingrese el intervalo (salto) para contar en reversa:"));
    let resultadoTexto = "";

    for (let i = 30; i >= 1; i = i - salto) {
        resultadoTexto = resultadoTexto + i + "\n";
        console.log(i);
    }

    alert(resultadoTexto);
}

function ejercicio8() {
    alert("EJERCICIO 8: Edad de 10 estudiantes");

    let menores = 0;
    let mayores = 0;

    for (let i = 1; i <= 10; i++) {
        let edad = parseInt(prompt("Ingrese la edad del estudiante " + i + ":"));

        if (edad < 18) {
            menores = menores + 1;
        } else {
            mayores = mayores + 1;
        }
    }

    alert("Cantidad de estudiantes menores de edad: " + menores +
          "\nCantidad de estudiantes mayores de edad: " + mayores);
}

function ejercicio9() {
    alert("EJERCICIO 9: Adivina el número (1 al 10) - Tienes 3 intentos");

    let numeroSecreto = Math.floor(Math.random() * 10) + 1;

    let intentos = 0;
    let acerto = false;

    while (intentos < 3 && acerto === false) {
        let numeroUsuario = parseInt(prompt("Adivina el número (entre 1 y 10):"));
        intentos = intentos + 1;

        if (numeroUsuario === numeroSecreto) {
            acerto = true;
            alert("¡Felicidades! Acertaste el número.");
        } else {
            alert("Incorrecto. Te quedan " + (3 - intentos) + " intentos.");
        }
    }

    if (acerto === false) {
        alert("Se acabaron los intentos. El número era: " + numeroSecreto);
    }
}

ejercicio1();
ejercicio2();
ejercicio3();
ejercicio4();
ejercicio5();
ejercicio6();
ejercicio7();
ejercicio8();
ejercicio9();