// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

// Esta función se ejecuta al hacer click en el botón "Agregar amigo"
function agregarAmigo() {
  let nombreAmigo = document.getElementById("amigo").value;
  console.log(nombreAmigo);

  if (validarNombre(nombreAmigo)) {
    if (!valiadarAmigosRepetidos(nombreAmigo)) {
      amigos.push(nombreAmigo);
    }
    console.log("Los amigos son: " + amigos);
    actualizarListaAmigos();
  }
  limpiarInput();
}

// Validar que el nombre no esté vacío

function validarNombre(nombreAmigo) {
  if (nombreAmigo === "") {
    alert("El nombre no puede estar vacío");
    return false;
  } else {
    return true;
  }
}

// Validar que el amigo no esté repetido

function valiadarAmigosRepetidos(nombreAmigo) {
  if (amigos.includes(nombreAmigo)) {
    alert("El amigo ya fue agregado");
    return true;
  } else {
    return false;
  }
}

function limpiarInput() {
  document.getElementById("amigo").value = "";
  document.getElementById("amigo").focus();
}

// Actualizar la lista de amigos en el HTML

function actualizarListaAmigos() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let index = 0; index < amigos.length; index++) {
    // let amigo = amigos[index];
    // let li = document.createElement("li");
    // li.innerText = amigo;
    // lista.appendChild(li);
    lista.innerHTML += `<li>${amigos[index]}</li>`;
  }
}

// Ejecutar al hacer click en el botón "Sortear Amigo"

function sortearAmigo() {
  if (validarAmigosDisponibles()) {
    let resultados = document.getElementById("resultado");
    resultados.innerHTML = "";

    let amigoSorteado = Math.floor(Math.random() * amigos.length);
    let li = document.createElement("li");
    li.innerText = "EL amigo secreto sorteado es: " + amigos[amigoSorteado];
    resultados.appendChild(li);
    reiniciarLista();
  }
}

function validarAmigosDisponibles() {
  if (amigos.length >= 2) {
    return true;
  } else {
    alert("Debe haber al menos 2 amigos para realizar el sorteo");
    return false;
  }
}

function reiniciarLista() {
  amigos = [];
  actualizarListaAmigos();
}
