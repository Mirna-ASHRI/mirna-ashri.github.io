// =====================================================================
//  CHAPTERS OF THE PERSONAL SIDE  (edit this file to add photos)
//
//  HOW TO ADD A PHOTO:
//   1. Copy the image into the matching folder:
//        photos/portugal/   photos/spain/   photos/france/   photos/music/   photos/hobbies/
//   2. Add one line inside the "photos" list of the chapter / scene, like:
//        { f: "spain/my-photo.jpg", c: "English caption", fr: "Légende en français", de: "Deutsche Bildunterschrift", es: "Pie de foto en español", it: "Didascalia italiana", pt: "Legenda em português" },
//      (fr / de / es / it / pt are optional: if one is missing, the English caption is shown)
//      (add  wide: 1  to show a landscape photo twice as wide)
//   (PAINTINGS: use the "paintings" chapter, folder photos/paintings/, and write the plaque as
//    "Title · medium · year", e.g. "Sunset over the sea · Acrylic on canvas · 2024")
//   3. Save. A chapter with no photos stays a "coming next" teaser card;
//      as soon as it has one photo it becomes a full chapter automatically.
//
//  You can rename scene titles ("t", "s") and chapter titles freely;
//  the "_fr", "_de", "_es", "_it" and "_pt" fields are their French, German, Spanish, Italian and Portuguese versions (optional).
// =====================================================================
window.CHAPTERS = [
 {
  "id": "portugal",
  "nav": "Portugal",
  "nav_fr": "Portugal",
  "kicker": "Chapter 1",
  "kicker_fr": "Chapitre 1",
  "flag": "pt",
  "title": "Portugal: pastéis, cobblestones and a lot of chemistry",
  "title_fr": "Portugal : pastéis, pavés et beaucoup de chimie",
  "intro": "My Portuguese chapter, told in photos (with captions, because every photo deserves a lab report).",
  "intro_fr": "Mon chapitre portugais, raconté en photos (avec légendes, car chaque photo mérite son compte rendu de labo).",
  "soon": "Chapter 1 · Portugal",
  "soon_fr": "Chapitre 1 · Portugal",
  "soonText": "Done!",
  "soonText_fr": "Terminé !",
  "scenes": [
   {
    "t": "🏫 Campus life",
    "s": "Where the science happens",
    "t_fr": "🏫 Vie de campus",
    "s_fr": "Là où la science se passe",
    "photos": [
     {
      "f": "portugal/nova-fct-sign.jpg",
      "c": "Reporting for duty at NOVA FCT, the School of Science and Technology.",
      "fr": "Au rapport à NOVA FCT, la Faculté des sciences et technologies."
     },
     {
      "f": "portugal/nova-logo.jpg",
      "c": "Matching the NOVA logo (tote bag included, naturally).",
      "fr": "En accord avec le logo NOVA (tote bag inclus, évidemment)."
     },
     {
      "f": "portugal/campus-caparica.jpg",
      "c": "Campus de Caparica, where NOVA's science side lives.",
      "fr": "Le campus de Caparica, là où vit le côté scientifique de NOVA."
     },
     {
      "f": "portugal/lab-coat.jpg",
      "c": "Lab coat on, with volumetric flasks and pipettes standing guard behind me.",
      "fr": "Blouse enfilée, avec fioles jaugées et pipettes qui montent la garde derrière moi.",
      "wide": 1
     },
     {
      "f": "portugal/blackboard-mechanism.jpg",
      "c": "Curly arrows on the blackboard: my favourite kind of drawing.",
      "fr": "Des flèches courbes au tableau : mon genre de dessin préféré."
     }
    ]
   },
   {
    "t": "🏙️ Lisbon, up close",
    "s": "Cobblestones, viewpoints and pastries",
    "t_fr": "🏙️ Lisbonne de près",
    "s_fr": "Pavés, belvédères et pâtisseries",
    "photos": [
     {
      "f": "portugal/carmo-convent.jpg",
      "c": "Gothic arches, golden light and a very Lisbon doorway: the Carmo Convent ruins.",
      "fr": "Arcs gothiques, lumière dorée et une porte très lisboète : les ruines du couvent du Carmo."
     },
     {
      "f": "portugal/ginkgo-leaves.jpg",
      "c": "Lisbon cobblestones in autumn, plus one very green leaf for contrast.",
      "fr": "Les pavés de Lisbonne en automne, avec une feuille très verte pour le contraste."
     },
     {
      "f": "portugal/lisbon-viewpoint.jpg",
      "c": "A Lisbon viewpoint: red rooftops, the river and a lot of sky.",
      "fr": "Un belvédère de Lisbonne : toits rouges, le fleuve et beaucoup de ciel."
     },
     {
      "f": "portugal/lisboa-tree.jpg",
      "c": "Lisboa lit up under a giant tree of stars.",
      "fr": "Lisboa illuminée sous un sapin géant d'étoiles."
     },
     {
      "f": "portugal/christmas-door.jpg",
      "c": "Christmas garlands on a shopfront founded in 1868.",
      "fr": "Guirlandes de Noël sur une devanture fondée en 1868."
     },
     {
      "f": "portugal/pastel-de-nata.jpg",
      "c": "Quality control of a pastel de nata. One bite taken, purely for analysis. Verdict: 10/10.",
      "fr": "Contrôle qualité d'un pastel de nata. Une bouchée prélevée, uniquement pour l'analyse. Verdict : 10/10."
     }
    ]
   },
   {
    "t": "🌊 Atlantic days",
    "s": "Cliffs, caves and golden hours",
    "t_fr": "🌊 Journées atlantiques",
    "s_fr": "Falaises, grottes et heures dorées",
    "photos": [
     {
      "f": "portugal/atlantic-sunset.jpg",
      "c": "Atlantic sunset: waves in motion, no simulation needed.",
      "fr": "Coucher de soleil sur l'Atlantique : des vagues en mouvement, aucune simulation nécessaire."
     },
     {
      "f": "portugal/crab-wall.jpg",
      "c": "A seafront wall with a painted crab and fish, and a bay full of clouds.",
      "fr": "Un muret en bord de mer orné d'un crabe et d'un poisson peints, et une baie pleine de nuages."
     },
     {
      "f": "portugal/seafront.jpg",
      "c": "Sea breeze, headphones and a very good mood.",
      "fr": "Brise marine, casque audio et excellente humeur."
     },
     {
      "f": "portugal/rainy-red-house.jpg",
      "c": "A rainy stroll with a pink umbrella past a Christmas-ready red house.",
      "fr": "Une balade sous la pluie, parapluie rose, devant une maison rouge prête pour Noël."
     },
     {
      "f": "portugal/cliffs-golden-hour.jpg",
      "c": "Atlantic cliffs at golden hour, backlit by the sun.",
      "fr": "Falaises de l'Atlantique à l'heure dorée, en contre-jour."
     },
     {
      "f": "portugal/sea-cave.jpg",
      "c": "Inside a sea cave on the beach: nature's own archway.",
      "fr": "Dans une grotte marine sur la plage : l'arche naturelle."
     },
     {
      "f": "portugal/golden-hour-water.jpg",
      "c": "Golden hour by the water, with the scarf caught by the wind.",
      "fr": "Heure dorée au bord de l'eau, l'écharpe emportée par le vent."
     }
    ]
   }
  ]
 },
 {
  "id": "spain",
  "nav": "Spain",
  "nav_fr": "Espagne",
  "kicker": "Chapter 2",
  "kicker_fr": "Chapitre 2",
  "flag": "es",
  "title": "Spain: new city, new stories",
  "title_fr": "Espagne : nouvelle ville, nouvelles histoires",
  "intro": "My Spanish chapter, told in photos.",
  "intro_fr": "Mon chapitre espagnol, raconté en photos.",
  "soon": "Chapter 2 · Spain",
  "soon_fr": "Chapitre 2 · Espagne",
  "soonText": "Photos on their way. The paella is being peer-reviewed.",
  "soonText_fr": "Les photos arrivent. La paella est en cours de relecture par les pairs.",
  "scenes": [
   {
    "t": "📸 Highlights",
    "s": "The best moments",
    "t_fr": "📸 Temps forts",
    "s_fr": "Les meilleurs moments",
    "photos": []
   }
  ]
 },
 {
  "id": "france",
  "nav": "France",
  "nav_fr": "France",
  "kicker": "Chapter 3",
  "kicker_fr": "Chapitre 3",
  "flag": "fr",
  "title": "France: Strasbourg stories",
  "title_fr": "France : histoires de Strasbourg",
  "intro": "My French chapter, told in photos.",
  "intro_fr": "Mon chapitre français, raconté en photos.",
  "soon": "Chapter 3 · France",
  "soon_fr": "Chapitre 3 · France",
  "soonText": "Strasbourg stories loading… croissants under analysis.",
  "soonText_fr": "Histoires de Strasbourg en chargement… croissants en cours d'analyse.",
  "scenes": [
   {
    "t": "📸 Highlights",
    "s": "The best moments",
    "t_fr": "📸 Temps forts",
    "s_fr": "Les meilleurs moments",
    "photos": []
   }
  ]
 },
 {
  "id": "music",
  "nav": "Music",
  "nav_fr": "Musique",
  "kicker": "Chapter 4",
  "kicker_fr": "Chapitre 4",
  "flag": "",
  "title": "🎵 Music: the soundtrack of my days",
  "title_fr": "🎵 Musique : la bande originale de mes journées",
  "intro": "The songs, the concerts and the headphones.",
  "intro_fr": "Les chansons, les concerts et le casque audio.",
  "soon": "🎵 Chapter 4 · Music",
  "soon_fr": "🎵 Chapitre 4 · Musique",
  "soonText": "The playlist is being calibrated.",
  "soonText_fr": "La playlist est en cours d'étalonnage.",
  "scenes": [
   {
    "t": "🎶 On repeat",
    "s": "What I keep coming back to",
    "t_fr": "🎶 En boucle",
    "s_fr": "Ce à quoi je reviens toujours",
    "photos": []
   }
  ]
 },
 {
  "id": "paintings",
  "nav": "Paintings",
  "nav_fr": "Peintures",
  "kicker": "Chapter 5",
  "kicker_fr": "Chapitre 5",
  "flag": "",
  "frame": 1,
  "title": "🎨 Paintings: the gallery",
  "title_fr": "🎨 Peintures : la galerie",
  "intro": "Molecules on weekdays, colours on weekends. Every painting has a small museum plaque.",
  "intro_fr": "Des molécules en semaine, des couleurs le week-end. Chaque peinture a sa petite plaque de musée.",
  "soon": "🎨 Chapter 5 · Paintings",
  "soon_fr": "🎨 Chapitre 5 · Peintures",
  "soonText": "The gallery is being hung. Brushes are drying.",
  "soonText_fr": "La galerie est en cours d'accrochage. Les pinceaux sèchent.",
  "scenes": [
   {
    "t": "🖼️ On the wall",
    "s": "Paintings, in frames",
    "t_fr": "🖼️ Au mur",
    "s_fr": "Des peintures, dans leurs cadres",
    "photos": [
     {"f": "paintings/ariel-flounder.jpg", "c": "Ariel and Flounder · Acrylic on canvas", "fr": "Ariel et Polochon · Acrylique sur toile", "de": "Arielle und Fabius · Acryl auf Leinwand", "es": "Ariel y Flounder · Acrílico sobre lienzo", "it": "Ariel e Flounder · Acrilico su tela", "pt": "Ariel e Linguado · Acrílico sobre tela"},
     {"f": "paintings/spongebob.jpg", "c": "SpongeBob, Krusty Krab mood · Acrylic on canvas", "fr": "Bob l'éponge, ambiance Crabe Croustillant · Acrylique sur toile", "de": "SpongeBob in Krosse-Krabbe-Stimmung · Acryl auf Leinwand", "es": "Bob Esponja, ambiente Crustáceo Crujiente · Acrílico sobre lienzo", "it": "SpongeBob, atmosfera Krusty Krab · Acrilico su tela", "pt": "Bob Esponja, ambiente Krusty Krab · Acrílico sobre tela"},
     {"f": "paintings/nihao-kokeshi.jpg", "c": "Nǐ hǎo (你好), a little kokeshi doll · Acrylic on wood", "fr": "Nǐ hǎo (你好), une petite poupée kokeshi · Acrylique sur bois", "de": "Nǐ hǎo (你好), eine kleine Kokeshi-Puppe · Acryl auf Holz", "es": "Nǐ hǎo (你好), una muñequita kokeshi · Acrílico sobre madera", "it": "Nǐ hǎo (你好), una piccola bambola kokeshi · Acrilico su legno", "pt": "Nǐ hǎo (你好), uma pequena boneca kokeshi · Acrílico sobre madeira"},
     {"f": "paintings/squidward.jpg", "c": "Squidward, Monday morning · Acrylic on canvas", "fr": "Carlo, lundi matin · Acrylique sur toile", "de": "Thaddäus, Montagmorgen · Acryl auf Leinwand", "es": "Calamardo, lunes por la mañana · Acrílico sobre lienzo", "it": "Squidward, lunedì mattina · Acrilico su tela", "pt": "Lula Molusco, manhã de segunda-feira · Acrílico sobre tela"},
     {"f": "paintings/toucan.jpg", "c": "Toucan in bloom · Acrylic on canvas", "fr": "Toucan en fleurs · Acrylique sur toile", "de": "Tukan in voller Blüte · Acryl auf Leinwand", "es": "Tucán en flor · Acrílico sobre lienzo", "it": "Tucano in fiore · Acrilico su tela", "pt": "Tucano em flor · Acrílico sobre tela"},
     {"f": "paintings/gary.jpg", "c": "Gary in love · Acrylic on canvas", "fr": "Gary amoureux · Acrylique sur toile", "de": "Gary verliebt · Acryl auf Leinwand", "es": "Gary enamorado · Acrílico sobre lienzo", "it": "Gary innamorato · Acrilico su tela", "pt": "Gary apaixonado · Acrílico sobre tela"},
     {"f": "paintings/pencil-boy.jpg", "c": "A little portrait · Pencil on paper", "fr": "Un petit portrait · Crayon sur papier", "de": "Ein kleines Porträt · Bleistift auf Papier", "es": "Un pequeño retrato · Lápiz sobre papel", "it": "Un piccolo ritratto · Matita su carta", "pt": "Um pequeno retrato · Lápis sobre papel"},
     {"f": "paintings/joker-sketch.jpg", "c": "The Joker · Graphite on paper", "fr": "Le Joker · Graphite sur papier", "de": "Der Joker · Graphit auf Papier", "es": "El Joker · Grafito sobre papel", "it": "Il Joker · Grafite su carta", "pt": "O Joker · Grafite sobre papel"},
     {"f": "paintings/shadow-sketch.jpg", "c": "Sketch behind bars of shadow · Pencil and ink on paper", "fr": "Croquis derrière des barreaux d'ombre · Crayon et encre sur papier", "de": "Skizze hinter Schattengittern · Bleistift und Tinte auf Papier", "es": "Boceto tras barrotes de sombra · Lápiz y tinta sobre papel", "it": "Schizzo dietro sbarre d'ombra · Matita e inchiostro su carta", "pt": "Esboço atrás de grades de sombra · Lápis e tinta sobre papel"},
     {"f": "paintings/patrick-meditating.jpg", "c": "Patrick, meditating on a Krabby Patty · Acrylic on canvas", "fr": "Patrick, méditant sur un Pâté de Crabe · Acrylique sur toile", "de": "Patrick meditiert über einen Krabbenburger · Acryl auf Leinwand", "es": "Patricio meditando sobre una Cangreburger · Acrílico sobre lienzo", "it": "Patrick, in meditazione su un Krabby Burger · Acrilico su tela", "pt": "Patrick a meditar num Hambúrguer de Caranguejo · Acrílico sobre tela"}
    ]
   }
  ]
 },
 {
  "id": "embroidery",
  "nav": "Embroidery",
  "nav_fr": "Broderie",
  "nav_de": "Sticken",
  "nav_es": "Bordado",
  "nav_it": "Ricamo",
  "nav_pt": "Bordado",
  "kicker": "Handmade",
  "kicker_fr": "Fait main",
  "kicker_de": "Handgemacht",
  "kicker_es": "Hecho a mano",
  "kicker_it": "Fatto a mano",
  "kicker_pt": "Feito à mão",
  "flag": "",
  "frame": 1,
  "title": "🧵 Embroidery: stitch by stitch",
  "title_fr": "🧵 Broderie : point par point",
  "title_de": "🧵 Sticken: Stich für Stich",
  "title_es": "🧵 Bordado: puntada a puntada",
  "title_it": "🧵 Ricamo: punto dopo punto",
  "title_pt": "🧵 Bordado: ponto a ponto",
  "intro": "Needle, thread and patience: the same calm as waiting for a reflux, with prettier results.",
  "intro_fr": "Aiguille, fil et patience : le même calme qu'une attente de reflux, avec des résultats plus jolis.",
  "intro_de": "Nadel, Faden und Geduld: dieselbe Ruhe wie beim Warten auf einen Rückfluss, nur mit hübscheren Ergebnissen.",
  "intro_es": "Aguja, hilo y paciencia: la misma calma que esperar un reflujo, pero con resultados más bonitos.",
  "intro_it": "Ago, filo e pazienza: la stessa calma di quando si aspetta un riflusso, ma con risultati più belli.",
  "intro_pt": "Agulha, linha e paciência: a mesma calma de esperar por um refluxo, mas com resultados mais bonitos.",
  "soon": "🧵 Embroidery",
  "soonText": "Stitching in progress.",
  "scenes": [
   {
    "t": "🪡 On the hoop",
    "s": "Cross-stitch and hand embroidery",
    "t_fr": "🪡 Sur le tambour",
    "s_fr": "Point de croix et broderie main",
    "t_de": "🪡 Im Stickrahmen",
    "s_de": "Kreuzstich und Handstickerei",
    "t_es": "🪡 En el bastidor",
    "s_es": "Punto de cruz y bordado a mano",
    "t_it": "🪡 Sul telaio",
    "s_it": "Punto croce e ricamo a mano",
    "t_pt": "🪡 No bastidor",
    "s_pt": "Ponto cruz e bordado à mão",
    "photos": [
     {
      "f": "embroidery/mermaid-embroidery.jpg",
      "c": "Mermaid, hand embroidery · Embroidery floss on canvas",
      "fr": "Sirène, broderie main · Fil à broder sur toile",
      "de": "Meerjungfrau, Handstickerei · Stickgarn auf Leinen",
      "es": "Sirena, bordado a mano · Hilo de bordar sobre lienzo",
      "it": "Sirena, ricamo a mano · Filo da ricamo su tela",
      "pt": "Sereia, bordado à mão · Linha de bordar sobre tela"
     },
     {
      "f": "embroidery/horse-sunset.jpg",
      "c": "Horse at sunset · Cross-stitch",
      "fr": "Cheval au coucher du soleil · Point de croix",
      "de": "Pferd im Sonnenuntergang · Kreuzstich",
      "es": "Caballo al atardecer · Punto de cruz",
      "it": "Cavallo al tramonto · Punto croce",
      "pt": "Cavalo ao pôr do sol · Ponto cruz"
     },
     {
      "f": "embroidery/minnie.jpg",
      "c": "Minnie Mouse · Cross-stitch",
      "fr": "Minnie Mouse · Point de croix",
      "de": "Minnie Maus · Kreuzstich",
      "es": "Minnie Mouse · Punto de cruz",
      "it": "Minnie Mouse · Punto croce",
      "pt": "Minnie Mouse · Ponto cruz"
     },
     {
      "f": "embroidery/giraffe-cloud.jpg",
      "c": "Giraffe in the clouds · Hoop embroidery",
      "fr": "Girafe dans les nuages · Broderie sur tambour",
      "de": "Giraffe in den Wolken · Stickrahmen-Stickerei",
      "es": "Jirafa en las nubes · Bordado en bastidor",
      "it": "Giraffa tra le nuvole · Ricamo su telaio",
      "pt": "Girafa nas nuvens · Bordado em bastidor"
     },
     {
      "f": "embroidery/best-grandma.jpg",
      "c": "Best Grandma Ever · Cross-stitch, framed",
      "fr": "Meilleure grand-mère du monde · Point de croix, encadré",
      "de": "Beste Oma der Welt · Kreuzstich, gerahmt",
      "es": "La mejor abuela del mundo · Punto de cruz, enmarcado",
      "it": "La nonna migliore del mondo · Punto croce, incorniciato",
      "pt": "A melhor avó do mundo · Ponto cruz, emoldurado"
     }
    ]
   }
  ]
 },
 {
  "id": "hobbies",
  "nav": "Hobbies",
  "nav_fr": "Loisirs",
  "kicker": "Chapter 6",
  "kicker_fr": "Chapitre 6",
  "flag": "",
  "title": "🌟 Hobbies: life outside the lab",
  "title_fr": "🌟 Loisirs : la vie hors du labo",
  "intro": "What I do when the flasks are cleaned and the code is committed.",
  "intro_fr": "Ce que je fais quand la verrerie est lavée et le code envoyé.",
  "soon": "🌟 Chapter 6 · Hobbies",
  "soon_fr": "🌟 Chapitre 6 · Loisirs",
  "soonText": "Experiments in progress.",
  "soonText_fr": "Expériences en cours.",
  "scenes": [
   {
    "t": "🌟 Favourite things",
    "s": "The non-chemistry side",
    "t_fr": "🌟 Mes passions",
    "s_fr": "Le côté hors chimie",
    "photos": []
   }
  ]
 }
];
