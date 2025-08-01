// Variable para almacenar el ID del Pokémon que se está mostrando
let idActual = null;


// Función que toma lo que el usuario introduce en la barra de búsqueda
async function buscarPokemon(id = null) {
    const input = document.getElementById("barraBusqueda").value.trim().toLowerCase();


// Si se introduce un ID en la barra de búsqueda 
    const buscar = id !== null ? id : input;

// Constante con el URL que toma los datos de la PokeAPI    
    const url = `https://pokeapi.co/api/v2/pokemon/${buscar}`;

// Elementos que se muestran u ocultan    
    const cajaInformacion = document.getElementById("pokeInfo");

    const textoError = document.getElementById("error");

    const botones = document.getElementById("botones");

    const mensajeCarga = document.getElementById("carga");
    const textoCarga = document.getElementById("mensajeCarga");

// Si el usuario no introdujo nada, se muestra un mensaje
    if (!input) {
        textoError.textContent = "Please, enter a Pokémon or ID.";
        cajaInformacion.classList.add("ocultar");
        botones.classList.add("ocultar");
        mensajeCarga.classList.add("ocultar");
        textoCarga.classList.add("ocultar");
        return;
    }

// Se quita el mensaje de error y se muestra el mensaje de carga
    textoError.textContent = "";
    mensajeCarga.classList.remove("ocultar");
    textoCarga.classList.remove("ocultar");

try {
    // Se solicita a la PokeAPI
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new
        Error("Pokémon not found!");
    
    // Constante que nos guarda los datos que nos da la PokeAPI
    const data = await respuesta.json();

    // Valor para la variable del ID
    idActual = data.id;
    
    // Datos del Pokémon
    document.getElementById("pokeImg").src = data.sprites.front_default;

    document.getElementById("pokeId").textContent = "#" + data.id;

    document.getElementById("pokeNombre").textContent = data.name.toUpperCase();

    document.getElementById("pokeTipo").textContent = data.types.map(t => t.type.name).join(", ");

    document.getElementById("pokeAltura").textContent = (data.height / 10) + " m";

    document.getElementById("pokePeso").textContent = (data.weight / 10) + " kg";

    document.getElementById("pokeHabilidades").textContent = data.abilities.map(h => h.ability.name).join(", ");

    /* Si hay algún mensaje de error se quita y se muestra
    la caja de información y los botones */ 
    textoError.textContent = "";
    cajaInformacion.classList.remove("ocultar");
    botones.classList.remove("ocultar");

// Si algo sale mal se muestra el mensaje de error
} catch (error) {
    textoError.textContent = error.message;
    cajaInformacion.classList.add("ocultar");
    botones.classList.add("ocultar");  

   } finally {
    // Tiempo de espera para quitar el mensaje de carga
        setTimeout(() => {
            mensajeCarga.classList.add("ocultar");
            textoCarga.classList.add("ocultar");    
        }, 220); // Este tiempo ayuda a que la ventana no pestañee
       

    }
}

// Se busca el Pokémon anterior
document.getElementById("botonAnterior").addEventListener("click", () => {
    if (idActual && idActual > 1) {
        buscarPokemon(idActual - 1);
    }
});

// Se buscar el Pokémon siguiente
document.getElementById("botonSiguiente").addEventListener("click", () => {
    if (idActual) {
    buscarPokemon(idActual + 1)
    }
});


// Botón para el modo oscuro

const botonOscuro = document.getElementById("botonOscuro");
const principal = document.querySelector(".principal");

botonOscuro.addEventListener("click", () => {
    principal.classList.toggle("dark");

    if (principal.classList.contains("dark")) {
        botonOscuro.textContent = "Light Mode";
    } else {
        botonOscuro.textContent = "Dark Mode";
    }
});