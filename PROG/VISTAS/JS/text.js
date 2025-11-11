
function mostrar() {
    const input = document.getElementById("NOMBRE");
    const textoACambiar = input ? input.value : "";
    document.getElementById("nombrepasado").innerText = textoACambiar;
    document.getElementById("invertido").innerText = textoACambiar.split('').reverse().join('');
	
}
