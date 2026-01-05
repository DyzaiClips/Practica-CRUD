import { registre } from "./app.js";

// FORMULARI REGISTRE
document.addEventListener("DOMContentLoaded", () => {
    const formulari = document.getElementById("formulariRegistre");

    if (!formulari) return;

    formulari.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            alert("HAS D'INTRODUIR EMAIL I CONTRASENYA");
            return;
        }

        if (password.length < 6) {
            alert("LA CONTRASENYA HA DE TENIR ALMENYS 6 CARACTERS");
            return;
        }

        registre(email, password);
    });
});
