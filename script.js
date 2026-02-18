let numerosEvaluados = [];

// Función principal
function evaluarNumero(numero) {

    if (numero < 0) {
        return { mensaje: "Número negativo", color: "red" };
    } 
    else if (numero >= 0 && numero <= 10) {
        return { mensaje: "Número pequeño", color: "blue" };
    } 
    else if (numero >= 11 && numero <= 50) {
        return { mensaje: "Número mediano", color: "orange" };
    } 
    else if (numero > 50) {
        return { mensaje: "Número grande", color: "green" };
    }
}

// Evento botón Evaluar
document.getElementById("btnEvaluar").addEventListener("click", function() {

    let input = document.getElementById("numeroInput").value.trim();
    let resultado = document.getElementById("resultado");
    let historial = document.getElementById("historial");
    let estadisticas = document.getElementById("estadisticas");

    // Validaciones
    if (input === "") {
        resultado.textContent = "Por favor ingresa un número";
        resultado.style.color = "black";
        return;
    }

    if (isNaN(input)) {
        resultado.textContent = "Entrada no válida";
        resultado.style.color = "black";
        return;
    }

    let numero = Number(input);

    if (numero > 1000) {
        resultado.textContent = "Número demasiado alto";
        resultado.style.color = "black";
        return;
    }

    // Evaluar número
    let evaluacion = evaluarNumero(numero);
    resultado.textContent = evaluacion.mensaje;
    resultado.style.color = evaluacion.color;

    // Guardar en arreglo
    numerosEvaluados.push(numero);

    // Agregar al historial
    let li = document.createElement("li");
    li.textContent = numero;
    historial.appendChild(li);

    // Mostrar estadísticas
    let cantidad = numerosEvaluados.length;
    let mayor = Math.max(...numerosEvaluados);

    estadisticas.textContent = 
        "Cantidad evaluada: " + cantidad + 
        " | Número mayor: " + mayor;
});

// Evento botón Limpiar
document.getElementById("btnLimpiar").addEventListener("click", function() {

    document.getElementById("numeroInput").value = "";
    document.getElementById("resultado").textContent = "";
    document.getElementById("historial").innerHTML = "";
    document.getElementById("estadisticas").textContent = "";

    numerosEvaluados = [];
});
