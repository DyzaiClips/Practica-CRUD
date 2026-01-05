import {
    obtenirToken,
    apiGet,
    apiPostProtegit,
    apiDeleteProtegit,
    apiPutProtegit,
    isValidISBN13
} from "./app.js";

// ELEMENTS
const formulari = document.getElementById("formulariLlibre");
const seccioFormulari = document.getElementById("seccioFormulari");
const llista = document.getElementById("llistaLlibres");

const inputId = document.getElementById("llibreId");
const titol = document.getElementById("titol");
const autor = document.getElementById("autor");
const genere = document.getElementById("genere");
const valoracio = document.getElementById("valoracio");
const isbn = document.getElementById("isbn");
const portada = document.getElementById("portada");
const descripcio = document.getElementById("descripcio");
const boto = document.getElementById("botoLlibre");

// CONTROL USUARI NO REGISTRAT
if (!obtenirToken()) {
    seccioFormulari.style.display = "none";
}

// CARREGAR AUTORS I GENERES
async function carregarSelects() {
    const autors = await apiGet("/authors");
    const generes = await apiGet("/genres");

    autor.innerHTML = "";
    genere.innerHTML = "";

    autors.forEach(a => {
        autor.innerHTML += `<option value="${a.id}">${a.name}</option>`;
    });

    generes.forEach(g => {
        genere.innerHTML += `<option value="${g.id}">${g.name}</option>`;
    });
}

// CARREGAR LLIBRES
async function carregarLlibres(filtre = "") {
    const llibres = await apiGet("/books");
    const autors = await apiGet("/authors");
    const generes = await apiGet("/genres");

    llista.innerHTML = "";

    llibres
        .filter(l => l.title.toLowerCase().includes(filtre.toLowerCase()))
        .forEach(l => {
            const nomAutor = autors.find(a => a.id === l.authorId)?.name || "";
            const nomGenere = generes.find(g => g.id === l.genreId)?.name || "";

            const div = document.createElement("div");

            div.innerHTML = `
                <h3>${l.title}</h3>
                <p><strong>Autor:</strong> ${nomAutor}</p>
                <p><strong>Gènere:</strong> ${nomGenere}</p>
                <p>${l.description}</p>
                ${l.cover ? `<img src="${l.cover}" width="100">` : ""}
                ${obtenirToken() ? `
                    <button class="editar">Editar</button>
                    <button class="eliminar">Eliminar</button>
                ` : ""}
            `;

            if (obtenirToken()) {
                div.querySelector(".editar").addEventListener("click", () => prepararEdicio(l));
                div.querySelector(".eliminar").addEventListener("click", () => eliminarLlibre(l.id));
            }

            llista.appendChild(div);
        });
}

// AFEGIR O EDITAR
formulari.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!isValidISBN13(isbn.value)) {
        alert("ISBN NO VALID");
        return;
    }

    const dades = {
        title: titol.value,
        authorId: Number(autor.value),
        genreId: Number(genere.value),
        valoration: Number(valoracio.value),
        isbn: isbn.value,
        cover: portada.value,
        description: descripcio.value
    };

    if (inputId.value) {
        await apiPutProtegit(`/books/${inputId.value}`, dades);
        boto.textContent = "Afegir";
        inputId.value = "";
    } else {
        await apiPostProtegit("/books", dades);
    }

    formulari.reset();
    carregarLlibres();
});

// PREPARAR EDICIO
function prepararEdicio(llibre) {
    inputId.value = llibre.id;
    titol.value = llibre.title;
    autor.value = llibre.authorId;
    genere.value = llibre.genreId;
    valoracio.value = llibre.valoration;
    isbn.value = llibre.isbn;
    portada.value = llibre.cover || "";
    descripcio.value = llibre.description;

    boto.textContent = "Guardar canvis";
}

// ELIMINAR
async function eliminarLlibre(id) {
    if (!confirm("SEGUR QUE VOLS ELIMINAR AQUEST LLIBRE")) return;
    await apiDeleteProtegit(`/books/${id}`);
    carregarLlibres();
}

// FILTRE
document.getElementById("aplicarFiltre").addEventListener("click", () => {
    const filtre = document.getElementById("filtreTitol").value;
    carregarLlibres(filtre);
});

// INICI
window.addEventListener("DOMContentLoaded", async () => {
    await carregarSelects();
    carregarLlibres();
});

