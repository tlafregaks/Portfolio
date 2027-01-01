# Portfolio

Allt innehåll styrs från **innehall.js**. Öppna den på GitHub, klicka på pennan, ändra och välj Commit changes. Sidan uppdateras efter någon minut.

## Lägg till en bild
1. Ladda upp bilden i mappen `bilder` (Add file > Upload files).
2. Lägg till en rad under `galleri` i `innehall.js`:
   `{ fil: "bilder/min-bild.jpg", titel: "Titel", text: "Kort beskrivning" },`

## Lägg till en film
- Kort film: ladda upp en `.mp4` i `filmer` och skriv `fil: "filmer/min-film.mp4"`. Webbuppladdning på GitHub tar högst 25 MB per fil.
- Längre film: lägg den på YouTube eller Vimeo och skriv länken i `fil`, med en bild i `omslag`.

## Lägg till ett testprogram
Lägg programmet i en egen mapp, till exempel `tester/mitt-test/`, med en `index.html` i. Lägg till en rad under `tester` i `innehall.js`. Program som går att köra i webbläsaren (HTML och JavaScript) fungerar.

## Lägg till en sida
Kopiera `mall.html`, döp om kopian, skriv innehållet och lägg till sidan under `meny` i `innehall.js`.

Använd filnamn utan å, ä, ö och mellanslag.
