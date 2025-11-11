function total() {
    let costoTotal = 0;
    const iva = 0.15; 
    const precios = [2, 1.5, 1, 2.75, 2];
    
    for (let i = 1; i <= 5; i++) {
        if (document.getElementById(`Pedido${i}`).checked) {
            let cantidad = parseFloat(document.getElementById(`cantidad${i}`).value);
            costoTotal += cantidad * precios[i - 1];
        }
    }
	document.getElementById("total").textContent = costoTotal; 
	costoTotal = costoTotal * (1 + iva);
    document.getElementById("totalIVA").textContent = costoTotal; 
}