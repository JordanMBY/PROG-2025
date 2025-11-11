
function mostrar(){
	document.getElementById("resultado").value="hola mundo";
}

function pantalla(numero) {
	document.getElementById("resultado").value=document.getElementById("resultado").value+numero;
}

function borrar() {
    let largo = document.getElementById("resultado").value.length;
    let cadena = document.getElementById("resultado").value.slice(0, largo - 1);
    document.getElementById("resultado").value = cadena;
}

function operar(op) {

    if (document.getElementById("opaux").value) {
        if (document.getElementById("opaux").value === 's') {
            document.getElementById("aux").value = parseFloat(document.getElementById("aux").value) + parseFloat(document.getElementById("resultado").value);
			
        } else if (document.getElementById("opaux").value === 'r') {
            document.getElementById("aux").value = parseFloat(document.getElementById("aux").value) - parseFloat(document.getElementById("resultado").value);
			
        } else if (document.getElementById("opaux").value === 'm') {
            document.getElementById("aux").value = parseFloat(document.getElementById("aux").value) * parseFloat(document.getElementById("resultado").value);
			
        } else if (document.getElementById("opaux").value === 'd') {
            if (parseFloat(document.getElementById("resultado").value) === 0) {
                alert("Error: No se puede dividir por cero");
                return;
            }
            document.getElementById("aux").value = parseFloat(document.getElementById("aux").value) / parseFloat(document.getElementById("resultado").value);
        }
    } else {
        document.getElementById("aux").value = parseFloat(document.getElementById("resultado").value);
    }

    document.getElementById("opaux").value = op;
    document.getElementById("resultado").value = "";
}

function resultado() {

    if (document.getElementById("opaux").value === 's') {
        document.getElementById("resultado").value = parseFloat(document.getElementById("aux").value) + parseFloat(document.getElementById("resultado").value);
		
    } else if (document.getElementById("opaux").value === 'r') {
        document.getElementById("resultado").value = parseFloat(document.getElementById("aux").value) - parseFloat(document.getElementById("resultado").value);
		
    } else if (document.getElementById("opaux").value === 'm') {
        document.getElementById("resultado").value = parseFloat(document.getElementById("aux").value) * parseFloat(document.getElementById("resultado").value);
		
    } else if (document.getElementById("opaux").value === 'd') {
        if (parseFloat(document.getElementById("resultado").value) === 0) {
            alert("Error: No se puede dividir por cero");
            return;
        }
        document.getElementById("resultado").value = parseFloat(document.getElementById("aux").value) / parseFloat(document.getElementById("resultado").value);
    }

    document.getElementById("aux").value = 0;
    document.getElementById("opaux").value = "";
}