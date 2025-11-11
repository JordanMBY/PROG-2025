// JS/28102025.js
function Guardar() {
    const numElementosInput = document.getElementById("Elementos").value;
    const numVectoresInput = document.getElementById("Vectores").value;

    localStorage.setItem("numElementos", numElementosInput);
    localStorage.setItem("numVectores", numVectoresInput);
	localStorage.setItem("vectoresGuardados", JSON.stringify([])); 
	
  window.location.href = "2281025.html";
}

function guardarVectores(){
	
const str = document.getElementById("inputVector").value;

const vector = str.split(',');
	
}

 	