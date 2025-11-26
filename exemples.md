# Exemples d'implementació de codi

## Registrar un usuari
``` javascript
const API_URL = "http://localhost:3000";

// Objecte amb les dades de registre
const newUser = {
  email: "nousuari@example.com",
  password: "12345678"
};

async function registerUser(userObj) {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userObj)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Error registrant l'usuari");
    }

    const data = await response.json();

    // Guardem el JWT
    const jwtToken = data.accessToken;
    console.log("Usuari registrat correctament:", data.user);
    console.log("Token JWT:", jwtToken);

    // Guardar-lo localment per reutilitzar-lo després
    localStorage.setItem("jwtToken", jwtToken);

  } catch (error) {
    console.error("Error al registrar l'usuari:", error.message);
  }
}

// Cridem la funció amb l'objecte
registerUser(newUser);
```

## LOGIN
```javascript
const API_URL = "http://localhost:3000";

// Objecte amb les credencials de login
const credentials = {
  email: "nousuari@example.com",
  password: "12345678"
};

async function loginUser(creds) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Error en fer login");
    }

    const data = await response.json();

    // Capturem el JWT
    const jwtToken = data.accessToken;
    console.log("Usuari autenticat correctament:", data.user);
    console.log("Token JWT:", jwtToken);

    // Guardar-lo localment per reutilitzar-lo després
    localStorage.setItem("jwtToken", jwtToken);

  } catch (error) {
    console.error("Error al fer login:", error.message);
  }
}

// Cridem la funció amb les credencials
loginUser(credentials);
```
## Fer POST amb JWT
```javascript
const API_URL = "http://localhost:3000";

// Exemple de nou llibre
const newBook = {
  title: "JavaScript Avançat",
  autorId: 11,
  genereId: 10,
  valoration: 9.5,
  isbn: "9781234567890",
  description: "Guia avançada de JavaScript",
  cover: "https://example.com/js-advanced.jpg"
};

// Obtenim el token JWT guardat al localStorage
const jwtToken = localStorage.getItem("jwtToken");

async function addBook(book) {
  try {
    const response = await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${jwtToken}` // Aquí afegim el JWT
      },
      body: JSON.stringify(book)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Error afegint el llibre");
    }

    const data = await response.json();
    console.log("Llibre afegit correctament:", data);

  } catch (error) {
    console.error("Error al afegir el llibre:", error.message);
  }
}

// Cridem la funció amb el nou llibre
addBook(newBook);
```

## DELETE
```javascript
const API_URL = "http://localhost:3000";

// Id del llibre que volem eliminar
const bookIdToDelete = 1;

// Obtenim el token JWT guardat al localStorage
const jwtToken = localStorage.getItem("jwtToken");

async function deleteBook(bookId) {
  try {
    const response = await fetch(`${API_URL}/books/${bookId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${jwtToken}` // Afegim el JWT
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Error eliminant el llibre");
    }

    console.log(`Llibre amb id ${bookId} eliminat correctament`);

  } catch (error) {
    console.error("Error al eliminar el llibre:", error.message);
  }
}

// Cridem la funció amb l'id del llibre
deleteBook(bookIdToDelete);
```

## Intent de fer POST però el JWT és incorrecte o expirat
```javascript
const API_URL = "http://localhost:3000";

// Exemple de nou llibre
const newBook = {
  title: "JavaScript Avançat",
  autorId: 11,
  genereId: 10,
  valoration: 9.5,
  isbn: "9781234567890",
  description: "Guia avançada de JavaScript",
  cover: "https://example.com/js-advanced.jpg"
};

// Obtenim el token JWT guardat al localStorage
const jwtToken = localStorage.getItem("jwtToken");

async function addBook(book) {
  try {
    const response = await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${jwtToken}` // Afegim el JWT
      },
      body: JSON.stringify(book)
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token invàlid o expirat
        alert("La sessió ha caducat o el token no és vàlid. Torna a fer login.");
        // Redirigim a la pàgina de login
        window.location.href = "/login.html"; 
        return;
      }

      // Altres errors
      const errorData = await response.json();
      throw new Error(errorData.message || "Error afegint el llibre");
    }

    const data = await response.json();
    console.log("Llibre afegit correctament:", data);

  } catch (error) {
    console.error("Error al afegir el llibre:", error.message);
  }
}

// Cridem la funció
addBook(newBook);
```
## LOGOUT
json-server no permet fer un logout directament. El que s'ha de fer és borrar el token JWT guardat

```javascript
// Borrem el token
localStorage.removeItem('token');
// Redireccionem a la pagina de login
window.location.href = "/login.html";
```

## Validar ISBN
```javascript
function isValidISBN13(isbn) {
  // Eliminem possibles guions i espais
  const cleanIsbn = isbn.replace(/[-\s]/g, "");

  // Ha de tenir exactament 13 dígits
  if (!/^\d{13}$/.test(cleanIsbn)) return false;

  let sum = 0;

  for (let i = 0; i < 12; i++) {
    const digit = parseInt(cleanIsbn[i], 10);
    sum += (i % 2 === 0) ? digit : digit * 3;
  }

  // Calculem el dígit de control
  const checkDigit = (10 - (sum % 10)) % 10;

  // Comprovem que coincideixi amb l'últim dígit
  return checkDigit === parseInt(cleanIsbn[12], 10);
}

// Exemples d'ús
console.log(isValidISBN13("9780132350884")); // true
console.log(isValidISBN13("9781234567890")); // false

```