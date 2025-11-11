function Guardar() {
  const input = document.getElementById("correo");
  const email = input.value.trim().toLowerCase();

  if (!email.includes('@') || email.split('@').length !== 2) {
    return;
  }
  const partes = email.split('@');
  const dominio = partes[1];

if (['hotmail.com', 'outlook.com', 'live.com', 'gmail.com','yahoo.com', 'yahoo.es', 'ymail.com', 'ist17dejulio.edu.ec' ].includes(dominio)) {
    alert("Es un correo valido");
  } 
  else {
    alert("Es un correo no valido.");
  }
}