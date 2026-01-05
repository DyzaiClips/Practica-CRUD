import {
    obtenirToken,
    apiGet,
    apiPostProtegit,
    apiDeleteProtegit,
    apiPutProtegit
} from "./app.js";

// ELEMENTS DOM
const formulari = document.getElementById("formulariGenere");
const inputNom = document.getElementById("nomGenere");
const inputId = document.getElementById("genereId");
const botoGenere = document.getElementById("botoGenere");
const llista = document.getElementById("llistaGeneres");

// CONTROL USUARI NO REGISTRAT
if (!obtenirToken()) {
    formulari.style.display = "none";
}

// CARREGAR GENERES
async function carregarGeneres() {
    const generes = await apiGet("/genres");
    llista.innerHTML = "";

    generes.forEach(genere => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>${genere.name}</p>
            ${obtenirToken() ? `
                <button class="editar">Editar</button>
                <button class="eliminar">Eliminar</button>
            ` : ""}
        `;

        if (obtenirToken()) {
            div.querySelector(".editar")
                .addEventListener("click", () => prepararEdicio(genere));

            div.querySelector(".eliminar")
                .addEventListener("click", () => eliminarGenere(genere.id));
        }

        llista.appendChild(div);
    });
}

// AFEGIR O EDITAR GENERE
formulari.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nom = inputNom.value.trim();
    if (nom.length > 100) {
        alert("NOM MASSA LLARG");
        return;
    }

    // EDITAR
    if (inputId.value) {
        await apiPutProtegit(`/genres/${inputId.value}`, { name: nom });
        botoGenere.textContent = "Afegir";
        inputId.value = "";
    }
    // AFEGIR
    else {
        await apiPostProtegit("/genres", { name: nom });
    }

    inputNom.value = "";
    carregarGeneres();
});

// PREPARAR EDICIO
function prepararEdicio(genere) {
    inputNom.value = genere.name;
    inputId.value = genere.id;
    botoGenere.textContent = "Guardar canvis";
}

// COMPROVAR SI POT ELIMINAR
async function potEliminarGenere(idGenere) {
    const llibres = await apiGet("/books");
    return !llibres.some(l => l.genreId === idGenere);
}

// ELIMINAR GENERE
async function eliminarGenere(id) {
    if (!(await potEliminarGenere(id))) {
        alert("NO ES POT ELIMINAR: TE LLIBRES ASSOCIATS");
        return;
    }

    if (!confirm("SEGUR QUE VOLS ELIMINAR AQUEST GENERE")) return;

    await apiDeleteProtegit(`/genres/${id}`);
    carregarGeneres();
}

// INICI
window.addEventListener("DOMContentLoaded", carregarGeneres);

