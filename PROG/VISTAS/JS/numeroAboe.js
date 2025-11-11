function cambiar() {

	let decimal = parseInt(document.getElementById("Decimal").value);
    

    if (document.getElementById("binario").checked) {
        document.getElementById("resultado1").textContent = "dividimos para 2 y anotamos cada residuo: ";
        document.getElementById("resultado2").textContent = "Y este es el resutado: " + decimal.toString(2);
    }
    if (document.getElementById("octal").checked) {
        document.getElementById("resultado1").textContent = "Primero pasamos a binario el numero decimal: " + decimal.toString(2);
        document.getElementById("resultado2").textContent = "Primero pasmos a binario el numero Octal: " + decimal.toString(8);
    }
    if (document.getElementById("hexadecimal").checked) {
        document.getElementById("resultado1").textContent = "Primero pasamos a binario el numero decimal: " + decimal.toString(2);
        document.getElementById("resultado2").textContent = "y despues a hexadecimal: " + decimal.toString(16).toUpperCase();
    }
}