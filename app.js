// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Inicio de actividad

let amigos = [];

function limpiarBox(){
    document.querySelector("#amigo").value = "";
}

function agregarAmigo() { 
    let nombre = document.getElementById('amigo').value;
    if (nombre !== "") {
        amigos.push(nombre);    
        limpiarBox();
        document.getElementById('amigo').focus(); // vuelve el cursor al input
        console.log(amigos);
    } else {
        alert("El nombre no puede estar vacío");
    }
}


function sortearAmigo() {
    let numeroMaximo = amigos.length;

    if (numeroMaximo === 0) {
        alert("No hay amigos en la lista");
        return;
    }

    let numeroGenerado = Math.floor(Math.random()*numeroMaximo);
    let ganador = amigos[numeroGenerado];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>El amigo secreto es: ${ganador}</li>`;
}





