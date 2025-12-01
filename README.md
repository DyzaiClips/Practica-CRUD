[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/4vNGOu98)
# Activitat de Manteniment de Llibres

## Objectiu
Gestionar un catàleg de llibres amb registre i autenticació d’usuaris, implementant operacions de consulta i manteniment segons el rol de l’usuari.

## 1. Gestió d’usuaris
- Registrar-se amb **email** i **contrassenya**.  
- Modificar la contrassenya quan estiguin autenticats.  
- Control d’errors: no es pot registrar un usuari amb un email prèviamemnt existent (no hi poden haver 2 usuaris amb el mateix email).

## 2. Consultes i llistats
- **Usuaris no registrats:** només poden consultar llibres, autors i gèneres.  
- Informació mínima per als llibres: títol, autor, gènere, descripció i imatge de la portada.  
- S'han d'utilitzar filtres per personalitzar els llistats. 
- Alguns dels llistats poden ser
    - Llistat d'autors
    - Llistat de gèneres
    - Llistat de llibres. De cada llibre ha de mostrar les dades relacionades (autor i gènere)
    - En el llistat s'han de mostrar les principals dades i hi ha d'haver una opció per mostrar el detall.

## 3. Operacions de manteniment (CRUD) només per usuaris registrats
- **Crear:** llibres, autors i gèneres (POST).  
- **Llegir:** tota la informació (GET).  
- **Modificar:** qualsevol dada (PUT/PATCH).  
- **Eliminar:** només si no hi ha **dades relacionades**.  
  - No es pot eliminar un autor amb llibres associats, ni un gènere amb llibres associats.  
- **Confirmació prèvia:** abans d’eliminar qualsevol registre, demanar confirmació a l’usuari.

## 4. Validacions i restriccions
- **noms i descripcions:** màxim 100 caràcters.  
- **Valoració dels llibres:** entre 0 i 10 amb 2 decimals màxim.  
- **Imatge del llibre:** si es proporciona, ha de ser una **URL vàlida** i comprovar que existeixi.  
- **ISBN:** format correcte (ISBN-13).  
- **Integritat:** les referències externes han d'existir
  - Si un llibre és d'un autor, aquest ha d'existir.
  - No es pot assignar un llibre a un gènere si el gènere prèviament no existeix.
- **Unitat:**  
  - No hi pot haver dos llibres amb el mateix ISBN.  
  - No hi pot haver gèneres repetits.  
  - No hi pot haver dos autors amb el mateix nom.

## 5. Detalls tècnics
- Cada llibre ha de contenir: títol, autor, gènere, valoració, ISBN, descripció curta i URL de portada. La URL de portada és opcional, però si es proporciona s'ha de validar (i mostrar en el lloc corresponent)
- Gestió correcta dels **tokens JWT** per operacions protegides.  
- Control d’errors per operacions no permeses segons el rol de l’usuari (registrat/no registrat).

## 6. Instruccions d’entorn i organització del projecte
- L’activitat s’ha de realitzar en **JavaScript** i **Html** 
- Es valorarà la interfície gràfica
- L'entorn ha de ser `responsive` i que es vegi correctament en les diferents resolucions de pantalla
- El **backend** amb **json-server** es proporciona ja configurat a la carpeta **`server`**  
- Per iniciar el servidor:  
  ```bash
  cd server
  npm update
  npm start
  ```
- Tot el codi s'ha de realitzar en la carpeta **`client`**
- Es valorarà que la URL de la API `http://localhost:3000`, o la corresponent, es guardi en una variable, de manera que sigui fàcil de modificar si cal canviar l'adreça del servidor.
- Els fitxers han d'estar ben estructurats i les funcions documentades.

## 7. Defensa de l'activitat
Al final de l'exercici haureu de **defensar i explicar el funcionament de la vostra proposta davant de l'equip docent**. Si s'escau, es podran demanar **modificacions en directe** per comprovar que s'ha entès els conceptes i que la solució funciona correctament.

## 8. Rúbrica
| Criteri                | Insuficient (0)                                                                 | Suficient (1)                                                                                  | Notable (2)                                                                                           | Excel·lent (3)                                                                                                         | Pes |
|------------------------|----------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|-----|
| Organització del codi  | Codi desordenat, no modular, sense documentació.                                | Estructura funcional però poc organitzada; funcions llargues o poc descrites.                  | Bona estructura general; alguns punts millorables; documentació parcial.                              | Estructura modular, clara, amb fitxers ben separats, noms semàntics i documentació completa.                            | 5   |
| DOM i interfície       | UI poc usable o no responsive; manipulacions incorrectes del DOM.               | UI funcional però poc amigable; DOM simple o just.                                              | DOM ben utilitzat amb detalls millorables; UI quasi tota responsive.                                  | Manipulació eficient del DOM; UI responsive, clara i intuïtiva.                                                          | 10  |
| Fetch i asincronia     | Peticions incorrectes o asincronia mal aplicada; aplicació no funcional.        | Comunicació funcional però amb manca de control d’errors o repetició de codi.                  | Ús correcte amb alguns errors menors o repeticions.                                                   | Fetch + async/await ben estructurat; control d’errors robust; reutilització.                                             | 15  |
| Autenticació i JWT     | Autenticació incorrecta o permisos sense control.                                | Token utilitzat parcialment o inconsistències en permisos.                                      | Bona gestió del token amb algun cas no controlat.                                                     | Gestió impecable del token; permisos correctes.                                                                           | 10  |
| CRUD i restriccions    | CRUD amb errors greus o sense respectar restriccions.                           | CRUD funcional però incomplet o amb validació mínima.                                            | CRUD correcte però amb validacions o restriccions incompletes.                                       | CRUD complet; validacions, integritat, unicitat i confirmacions implementades.                                           | 10  |
| Validacions            | Validacions inexistents o incorrectes.                                          | Validacions bàsiques; errors poc útils.                                                          | Validacions correctes però incompletes.                                                               | ISBN, URL, longituds i valors validats; errors clars i útils.                                                             | 10  |
| Llistats i filtres     | Llistats incorrectes o poc funcionals.                                          | Llistats bàsics sense filtres rellevants.                                                       | Llistats bons però filtres o detalls millorables.                                                     | Llistats complets, filtrables i amb detall correcte d'autor/gènere.                                                      | 5   |
| Explicació oral        | No sap explicar el funcionament ni les decisions.                               | Explicació superficial però entén el funcionament.                                               | Explicació bona però amb punts poc justificats.                                                       | Explicació clara i profunda; domina les decisions tècniques i l’arquitectura.                                            | 10  |
| Modificació en directe | No pot fer canvis ni depurar.                                                   | Modifica però amb errors o dubtes constants.                                                     | Modifica amb alguna dificultat.                                                                       | Modifica ràpid i amb seguretat; depura bé.                                                                               | 15  |
| Preguntes tècniques    | No pot justificar decisions tècniques.                                          | Respostes superficials o memorístiques.                                                          | Respostes correctes amb alguns dubtes.                                                                | Respostes precises, fonamentades i demostrant domini real.                                                                | 10  |
