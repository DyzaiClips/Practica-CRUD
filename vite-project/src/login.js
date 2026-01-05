import { login } from "./app.js";

// FUNCIO LOGIN FORMULARI
document.addEventListener("DOMContentLoaded", () => {
    const formulari = document.getElementById("formulariLogin");

    if (!formulari) return;

    formulari.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            alert("HAS D'INTRODUIR EMAIL I CONTRASENYA");
            return;
        }

        login(email, password);
    });
});
