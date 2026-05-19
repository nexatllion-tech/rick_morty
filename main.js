
const container = document.querySelector("#caja");

const bonton_pagina_siguiente = document.querySelector(".boton_siguiente");
bonton_pagina_siguiente.addEventListener('click', paginaSiguiente);

const bonton_pagina_anterior = document.querySelector(".boton_anterior");
bonton_pagina_anterior.addEventListener('click', paginaAnterior);

const texto_pagina = document.querySelector(".pagina_actual");

const inputBuscar = document.querySelector('#buscar');
inputBuscar.addEventListener('input', textoBusqueda);

let filtroSelect = document.querySelector('#estadoSelect');
filtroSelect.addEventListener('change', estatusSelect);

const boton = document.querySelector("#boton");
boton.addEventListener('click', cargarPersonajesConFiltros);

let pag_actual = 1;
let total_paginas = 1;
let texto_busqueda;
let estatus_Select;

function textoBusqueda(){
    texto_busqueda = inputBuscar.value.toLowerCase();
}
function estatusSelect(){
    estatus_Select = inputBuscar.value.toLowerCase();
}
function paginaSiguiente() {
    pag_actual < total_paginas
        ? pag_actual++
        : pag_actual
    console.log("página actual: " + pag_actual);
    cargarPersonajesConFiltros();
}

function paginaAnterior() {
    pag_actual > 1
        ? pag_actual--
        : pag_actual
    console.log("página actual: " + pag_actual);
    cargarPersonajesConFiltros();
}

function montarTarjeta2(p) {
    //creo los elementos html
    //console.log("dentro de p" + p.status)
    const tarjeta = document.createElement("div");

    const image = document.createElement("img");

    const colDiv = document.createElement("div");
    colDiv.className = "gx-3 " + "justify-content-center" + "col-sm-6 " + "col-md-4 " + "col-lg-3 ";
    // añado atributos a los elementos
    image.setAttribute("src", p.image)
    image.setAttribute("alt", p.name)
    image.classList.add("foto");
    //añado una clase a un elemento
    tarjeta.classList.add("tarjeta");

    //añado la imagen a la tarjeta
    tarjeta.prepend(image);
    //creo un párrafo
    const parrafo1 = document.createElement("p");
    parrafo1.classList.add("nombre")
    const parrafo2 = document.createElement("p");
    parrafo2.classList.add("estado")

    const claseEstado = p.status.toLowerCase();
    parrafo2.classList.add(claseEstado);
    //añado texto en el párrafo
    parrafo1.textContent = p.name;
    parrafo2.textContent = p.status;
    //añado el texto al párrafo
    tarjeta.append(parrafo1)
    tarjeta.append(parrafo2)
    //selecciono el contendor de mi página web donde voy a insertar todo

    colDiv.append(tarjeta)
    //añado la tarjeta en el contendor final de mi pagina web
    container.append(colDiv)
    //console.log(tarjeta);
}

function recorrerPersonaje(personajes) {
    personajes.forEach((personaje) => montarTarjeta2(personaje));
    console.log(personajes)
}

function cargarPersonajes() {
    container.innerHTML = "";
    console.log("cargarPersonajes");
    let url = "https://rickandmortyapi.com/api/character";
    url += `?page=${pag_actual}`
    fetch(url)
        .then(response => response.json())
        .then(data => {
            total_paginas = data.info ? data.info.pages : 1;
            recorrerPersonaje(data.results);
            console.log("Total paginas " + total_paginas);
            texto_pagina.innerHTML = `Pagina ${pag_actual} de ${total_paginas}`
        })
        .catch(error => {
            texto_pagina.innerHTML = `Pagina 0 de 0`;
            container.innerHTML = "";
            container.innerHTML = `
            <div class="text-center w-100 p-5">
                <img src="404.gif"  
                     alt="Error no encontrado" 
                     style="max-width: 500px; width: 400%; border-radius: 10px;">
                <p class="mt-3 text-muted">¡Ups! No se encontraron personajes con esos filtros.</p>
            </div>
            `;
            console.error(error)
        })
    console.log("url: " + url)
}

function cargarPersonajesConFiltros() {
    container.innerHTML = "";
    console.log("cargarPersonajesConFiltros");
    let url = "https://rickandmortyapi.com/api/character";
    const texto = inputBuscar.value.toLowerCase();
    const estado = filtroSelect.value;
    console.log("-------------------------------")
    console.log(texto, '-', estado)
    url += `?page=${pag_actual}`
    if (texto) {
        url += "&name=" + texto;
    }
    if (estado) {
        url += "&status=" + estado
    }
    console.log(url)
    fetch(url)
        .then(response => response.json())
        .then(data => {
            total_paginas = data.info ? data.info.pages : 1;
            recorrerPersonaje(data.results);
            texto_pagina.innerHTML = `Pagina ${pag_actual} de ${total_paginas}`
        })
        .catch(error => {
            texto_pagina.innerHTML = `Pagina 0 de 0`;
            container.innerHTML = "";
            container.innerHTML = `
            <div class="text-center w-100 p-5">
                <img src="404.gif" 
                     alt="Error no encontrado" 
                     style="max-width: 500px; width: 400%; border-radius: 10px;">
                <p class="mt-3 text-muted">¡Ups! No se encontraron personajes con esos filtros.</p>
            </div>
            `;
            console.error(error)
        })
    console.log("Total paginas" + total_paginas)
}


function filtrar() {
    pag_actual = 1;
    container.innerHTML = "";
    const texto = inputBuscar.value.toLowerCase();
    const valor = filtroSelect.value;
    console.log("El estado del filtroSelect es: " + valor);
    console.log("El estado del filtroSelect es: " + filtroSelect.value);
    //const estado = encontrarPersonajes.value;

    let filtros = "";
    if (texto) {
        filtros += "&name=" + texto;
    }
    if (valor) {
        filtros += "&status=" + valor;
    }

    cargarPersonajesConFiltros(filtros)
    console.log("Dentro de filtar: " + filtros);
}

cargarPersonajes();

