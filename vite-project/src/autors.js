import {
    obtenirToken,
    apiGet,
    apiPostProtegit,
    apiDeleteProtegit,
    apiPutProtegit
} from "./app.js";

// VARIABLES
const formulari = document.getElementById("formulariAutor");
const inputNom = document.getElementById("nomAutor");
const inputId = document.getElementById("autorId");
const botoAutor = document.getElementById("botoAutor");
const llista = document.getElementById("llistaAutors");

// CONTROL USUARI NO REGISTRAT
if (!obtenirToken()) {
    formulari.style.display = "none";
}

// CARREGAR AUTORS
async function carregarAutors() {
    const autors = await apiGet("/authors");
    llista.innerHTML = "";

    autors.forEach(autor => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>${autor.name}</p>
            ${obtenirToken() ? `
                <button class="editar">Editar</button>
                <button class="eliminar">Eliminar</button>
            ` : ""}
        `;

        if (obtenirToken()) {
            div.querySelector(".editar")
                .addEventListener("click", () => prepararEdicio(autor));

            div.querySelector(".eliminar")
                .addEventListener("click", () => eliminarAutor(autor.id));
        }

        llista.appendChild(div);
    });
}

// AFEGIR O EDITAR AUTOR
formulari.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nom = inputNom.value.trim();
    if (nom.length > 100) {
        alert("NOM MASSA LLARG");
        return;
    }

    // EDITAR
    if (inputId.value) {
        await apiPutProtegit(`/authors/${inputId.value}`, { name: nom });
        botoAutor.textContent = "Afegir";
        inputId.value = "";
    }
    // AFEGIR
    else {
        await apiPostProtegit("/authors", { name: nom });
    }

    inputNom.value = "";
    carregarAutors();
});

// PREPARAR EDICIO
function prepararEdicio(autor) {
    inputNom.value = autor.name;
    inputId.value = autor.id;
    botoAutor.textContent = "Guardar canvis";
}

// COMPROVAR SI POT ELIMINAR
async function potEliminarAutor(idAutor) {
    const llibres = await apiGet("/books");
    return !llibres.some(l => l.authorId === idAutor);
}

// ELIMINAR AUTOR
async function eliminarAutor(id) {
    if (!(await potEliminarAutor(id))) {
        alert("NO ES POT ELIMINAR: TE LLIBRES ASSOCIATS");
        return;
    }

    if (!confirm("SEGUR QUE VOLS ELIMINAR AQUEST AUTOR")) return;

    await apiDeleteProtegit(`/authors/${id}`);
    carregarAutors();
}

// INICI
window.addEventListener("DOMContentLoaded", carregarAutors);
