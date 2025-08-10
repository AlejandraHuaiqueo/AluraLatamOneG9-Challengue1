// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Función para agregar amigos//

const inputAmigo = document.getElementById("amigo");
const listaAmigos = [];

const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");

function agregarAmigo() {
    if (inputAmigo.value ) {
        alert("Por favor ingresa un nombre");
        
    }
    ListaAmigos.push(inputAmigo.value);
    ulListaAmigos.innerHTML += `<li>${inputAmigo.value}</li>`;
};
function sortearAmigo() {
    const randon = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[randon];
    ulResultado.innerHTML = `<li>${amigoSecreto}</li>`;
