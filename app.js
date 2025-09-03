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
    console.log(amigos);
} else {
    alert("El nombre no puede estar vacío");
}
}


function sortearAmigo() {}