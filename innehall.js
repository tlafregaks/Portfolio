/* ============================================================
   HÄR ÄNDRAR DU INNEHÅLLET. Resten av filerna kan du låta vara.

   Tänk på:
   - Varje rad { ... } ska sluta med ett kommatecken.
   - Text står inom "citattecken".
   - Stora och små bokstäver räknas i filnamn: Bild.JPG är inte bild.jpg.
   ============================================================ */

const INNEHALL = {

  namn: "Robin Skagerfält",
  presentation: "Designer och 3D-grafiker med fokus på visualisering och rendering.",
  epost: "",   // Fyll i om du vill visa en mejladress längst ner. Tomt = visas inte.

  /* MENYN. Ny sida: kopiera mall.html, döp om kopian och lägg till en rad här. */
  meny: [
    { namn: "Portfolio", sida: "index.html" },
    { namn: "Tester",    sida: "tester.html" },
    { namn: "Skills",    sida: "skills.html" },
  ],

  /* STARTFILMEN högst upp, med reglaget mellan trådmodell och rendering.
     Filmen har trådmodellen i övre halvan och renderingen i den nedre.
     Ta bort hela raden om du inte vill visa någon startfilm. */
  startfilm: { fil: "filmer/rollerskates-jamforelse.mp4", omslag: "bilder/rollerskates-jamforelse.jpg", titel: "Rollerskates" },

  /* GALLERIET. Visas i samma ordning som här.
     Bild:    { fil: "bilder/namn.jpg", titel: "...", text: "..." },
     Film:    { fil: "filmer/namn.mp4", omslag: "bilder/namn.jpg", titel: "...", text: "..." },
     YouTube: { fil: "https://www.youtube.com/watch?v=...", omslag: "bilder/namn.jpg", titel: "..." },
     Vimeo:   { fil: "https://vimeo.com/123456789", omslag: "bilder/namn.jpg", titel: "..." },
     text och omslag är valfria. */
  galleri: [
    { fil: "bilder/exempel-1.jpg", titel: "Exempelbild 1", text: "Byt ut mot en egen rendering." },
    { fil: "filmer/exempel.mp4", omslag: "bilder/exempel-film.jpg", titel: "Exempelfilm", text: "Byt ut mot en egen animation." },
    { fil: "bilder/exempel-2.jpg", titel: "Exempelbild 2", text: "Stående bilder fungerar också." },
    { fil: "bilder/exempel-3.jpg", titel: "Exempelbild 3", text: "Byt ut mot en egen rendering." },
  ],

  /* TESTPROGRAM. Lägg varje program i en egen mapp under tester/
     med en index.html i, och lägg till en rad här. */
  tester: [
    { mapp: "tester/ljustest", titel: "Ljustest", text: "Flytta ljuset runt en sfär med musen eller fingret." },
  ],

  /* FÄRDIGHETER. Lägg till, ta bort eller skriv om som du vill. */
  skills: [
    { grupp: "Fokus", lista: [
      { namn: "Visualisering", text: "Ljus, material och kamera som visar en idé tydligt." },
      { namn: "Rendering",     text: "Från färdig scen till färdig bild." },
    ]},
    { grupp: "Kan också", lista: [
      { namn: "Modellering", text: "Objekt och miljöer." },
      { namn: "Skulptering", text: "Organiska former." },
      { namn: "Animation",   text: "Rörelse för objekt och kamera." },
    ]},
    { grupp: "Program", lista: [
      { namn: "Blender", text: "" },
    ]},
  ],
};
