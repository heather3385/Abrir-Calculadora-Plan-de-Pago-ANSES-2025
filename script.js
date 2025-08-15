function calcular() {
    const years = parseInt(document.getElementById('years').value);
    const valor = parseFloat(document.getElementById('valor').value);
    const cuotas = parseInt(document.getElementById('cuotas').value);
    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(years) || isNaN(valor) || isNaN(cuotas) || years <= 0 || valor <= 0 || cuotas <= 0) {
        resultadoDiv.innerHTML = "⚠️ Por favor ingrese valores válidos en todos los campos.";
        resultadoDiv.style.color = "red";
        return;
    }

    const total = years * valor;
    const mensual = total / cuotas;

    resultadoDiv.style.color = "#000";
    resultadoDiv.innerHTML = `💰 Monto total estimado: ARS ${total.toLocaleString()}<br>📆 Pago mensual estimado: ARS ${mensual.toLocaleString()}`;
}
