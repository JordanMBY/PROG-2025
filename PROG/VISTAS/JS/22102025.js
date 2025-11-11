function mostrar() {
    for (let i = 1; i <= 6; i++) {
        let vector1 = document.getElementById(`vector1-${i}`).value;
        let vector2 = document.getElementById(`vector2-${i}`).value;
        
        let num1 = parseFloat(vector1);
        let num2 = parseFloat(vector2);
        
        if (!isNaN(num1) && !isNaN(num2)) {
            let suma = num1 + num2;
            let resta = num1 - num2;
            
            document.getElementById(`REsuma1-${i}`).textContent = suma;
            document.getElementById(`REresta1-${i}`).textContent = resta;
        } else {
            document.getElementById(`REsuma1-${i}`).textContent = '!~Error~!';
            document.getElementById(`REresta1-${i}`).textContent = '!~Error~!';
        }
    }
}

	
function dividir(){
    let texto = document.getElementById("oracion").value;
    let longitud = texto.length;
    let mitad = Math.floor(longitud / 2);

    let primeraMitad = texto.slice(0, mitad);
    let segundaMitad = texto.slice(mitad);
    
    document.getElementById("parte1").textContent = primeraMitad;
    document.getElementById("parte2").textContent = segundaMitad;

}