// CONFIGURACIO API
const API = "http://localhost:3000";

// FUNCIO OBTENIR TOKEN
function obtenirToken() {
    return sessionStorage.getItem("token");
}

// ACTUALITZAR MENU LOGIN/LOGOUT
function actualitzarMenu() {
    const enllacLogin = document.getElementById("enllacLogin");
    const botoLogout = document.getElementById("botoLogout");

    if (!enllacLogin || !botoLogout) return;

    if (obtenirToken()) {
        enllacLogin.style.display = "none";
        botoLogout.style.display = "inline-block";
    } else {
        enllacLogin.style.display = "inline-block";
        botoLogout.style.display = "none";
    }
}

// LOGOUT
function tancarSessio() {
    sessionStorage.removeItem("token");
    window.location.href = "index.html";
}

// LOGIN
async function login(email, password) {
    try {
        const resposta = await fetch(API + "/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        if (!resposta.ok) throw new Error("Error login");
        const dades = await resposta.json();
        sessionStorage.setItem("token", dades.accessToken);
        actualitzarMenu();
        window.location.href = "index.html";
    } catch (error) {
    console.error(error);
    alert(error.toString());
}
}

// REGISTRE
async function registre(email, password) {
    try {
        const resposta = await fetch(API + "/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await resposta.json(); 

        if (!resposta.ok) {
            throw new Error(data.message || "Error en el registre");
        }

        alert("Usuari registrat correctament");
        window.location.href = "login.html";

    } catch (error) {
        alert(error.message); 
    }
}


// FUNCIO GET GENERICA
async function apiGet(ruta) {
    const resposta = await fetch(API + ruta);
    return resposta.json();
}

// FUNCIO GET AMB TOKEN
async function apiGetProtegit(ruta) {
    const resposta = await fetch(API + ruta, {
        headers: { "Authorization": "Bearer " + obtenirToken() }
    });
    return resposta.json();
}

// FUNCIO POST GENERICA
async function apiPost(ruta, dades) {
    const resposta = await fetch(API + ruta, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dades)
    });
    return resposta.json();
}

// FUNCIO POST AMB TOKEN
async function apiPostProtegit(ruta, dades) {
    const resposta = await fetch(API + ruta, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + obtenirToken()
        },
        body: JSON.stringify(dades)
    });
    return resposta.json();
}

// FUNCIO DELETE AMB TOKEN
async function apiDeleteProtegit(ruta) {
    const resposta = await fetch(API + ruta, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + obtenirToken() }
    });
    return resposta.json();
}

// FUNCIO PUT PROTEGIT
async function apiPutProtegit(ruta, dades) {
    const resposta = await fetch(API + ruta, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + obtenirToken()
        },
        body: JSON.stringify(dades)
    });
    return resposta.json();
}


// VALIDACIO ISBN13
function isValidISBN13(isbn) {
    const cleanIsbn = isbn.replace(/[-\s]/g, "");
    if (!/^\d{13}$/.test(cleanIsbn)) return false;
    let sum = 0;
    for (let i = 0; i < 12; i++) {
        const digit = parseInt(cleanIsbn[i], 10);
        sum += (i % 2 === 0) ? digit : digit * 3;
    }
    const checkDigit = (10 - (sum % 10)) % 10;
    return checkDigit === parseInt(cleanIsbn[12], 10);
}

// CARREGAR ELEMENTS COMUNS AL INICI
window.addEventListener("DOMContentLoaded", () => {
    actualitzarMenu();
    const botoLogout = document.getElementById("botoLogout");
    if (botoLogout) botoLogout.addEventListener("click", tancarSessio);
});

export {
    obtenirToken,
    actualitzarMenu,
    tancarSessio,
    login,
    registre,
    apiGet,
    apiGetProtegit,
    apiPost,
    apiPostProtegit,
    apiDeleteProtegit,
    apiPutProtegit,
    isValidISBN13
};
