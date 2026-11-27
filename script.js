const form = document.getElementById("formIMC");
const resultado = document.getElementById("resultado");
const botonSalir = document.getElementById("botonSalir");

form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (!Number.isFinite(peso) || !Number.isFinite(altura) || peso <= 0 || altura <= 0) {
        mostrarResultado("Ingresa valores válidos para peso y altura.", true);
        return;
    }

    const imc = peso / (altura * altura);
    let categoria;

    if (imc < 18.5) {
        categoria = "Peso bajo";
    } else if (imc < 25) {
        categoria = "Peso normal";
    } else if (imc < 30) {
        categoria = "Sobrepeso";
    } else {
        categoria = "Obesidad";
    }

    mostrarResultado(`Tu IMC es ${imc.toFixed(1)}: ${categoria}.`);
});

botonSalir.addEventListener("click", function () {
    form.reset();
    document.getElementById("peso").focus();
    mostrarResultado("");
});

function mostrarResultado(texto, esError = false) {
    resultado.textContent = texto;
    resultado.className = esError ? "error" : "";
}
