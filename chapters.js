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
     },
     {
      "f": "portugal/cascais-boats.jpg",
      "c": "Colourful fishing boats, a sea wall and a big blue Portuguese sky.",
      "fr": "Des bateaux de pêche colorés, un muret en bord de mer et un grand ciel bleu portugais.",
      "de": "Bunte Fischerboote, eine Ufermauer und ein weiter blauer portugiesischer Himmel.",
      "es": "Coloridos barcos de pesca, un muro junto al mar y un gran cielo azul portugués.",
      "it": "Barche da pesca colorate, un muretto sul mare e un grande cielo azzurro portoghese.",
      "pt": "Barcos de pesca coloridos, um muro à beira-mar e um grande céu azul português."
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
    "t": "🇪🇸 Madrid",
    "s": "Plazas, markets and autumn colours",
    "t_fr": "🇪🇸 Madrid",
    "s_fr": "Places, marchés et couleurs d'automne",
    "t_de": "🇪🇸 Madrid",
    "s_de": "Plätze, Märkte und Herbstfarben",
    "t_es": "🇪🇸 Madrid",
    "s_es": "Plazas, mercados y colores de otoño",
    "t_it": "🇪🇸 Madrid",
    "s_it": "Piazze, mercati e colori autunnali",
    "t_pt": "🇪🇸 Madrid",
    "s_pt": "Praças, mercados e cores de outono",
    "photos": [
     {
      "f": "spain/plaza-mayor.jpg",
      "c": "Red scarf, grey coat and the painted facade of Plaza Mayor.",
      "fr": "Écharpe rouge, manteau gris et la façade peinte de la Plaza Mayor.",
      "de": "Roter Schal, grauer Mantel und die bemalte Fassade der Plaza Mayor.",
      "es": "Bufanda roja, abrigo gris y la fachada pintada de la Plaza Mayor.",
      "it": "Sciarpa rossa, cappotto grigio e la facciata dipinta di Plaza Mayor.",
      "pt": "Cachecol vermelho, casaco cinzento e a fachada pintada da Plaza Mayor."
     },
     {
      "f": "spain/christmas-market.jpg",
      "c": "Among the wreaths and mistletoe of the Christmas market.",
      "fr": "Au milieu des couronnes et du gui du marché de Noël.",
      "de": "Zwischen Kränzen und Misteln auf dem Weihnachtsmarkt.",
      "es": "Entre coronas y muérdago en el mercado de Navidad.",
      "it": "Tra ghirlande e vischio al mercatino di Natale.",
      "pt": "Entre coroas e visco no mercado de Natal."
     },
     {
      "f": "spain/brick-wall-sofa.jpg",
      "c": "A cosy brick-wall corner with a chandelier and a collage that deserves its own paper.",
      "fr": "Un coin cosy en briques, avec lustre et un collage qui mériterait sa propre publication.",
      "de": "Eine gemütliche Backsteinecke mit Kronleuchter und einer Collage, die ein eigenes Paper verdient.",
      "es": "Un rincón acogedor de ladrillo con lámpara de araña y un collage que merece su propio artículo.",
      "it": "Un angolo accogliente di mattoni con lampadario e un collage che meriterebbe un suo articolo.",
      "pt": "Um cantinho acolhedor de tijolo com candelabro e uma colagem que merecia o seu próprio artigo."
     },
     {
      "f": "spain/puerta-de-alcala.jpg",
      "c": "Leopard-print coat in front of the Puerta de Alcalá.",
      "fr": "Manteau léopard devant la Puerta de Alcalá.",
      "de": "Leopardenmantel vor dem Puerta de Alcalá.",
      "es": "Abrigo de leopardo frente a la Puerta de Alcalá.",
      "it": "Cappotto leopardato davanti alla Puerta de Alcalá.",
      "pt": "Casaco de leopardo em frente à Puerta de Alcalá."
     },
     {
      "f": "spain/autumn-leaf.jpg",
      "c": "Hiding behind an autumn leaf, because why not.",
      "fr": "Cachée derrière une feuille d'automne, pourquoi pas.",
      "de": "Hinter einem Herbstblatt versteckt, warum nicht.",
      "es": "Escondida tras una hoja de otoño, ¿por qué no?",
      "it": "Nascosta dietro una foglia d’autunno, perché no.",
      "pt": "Escondida atrás de uma folha de outono, porque não."
     }
    ]
   }
  ],
  "title_de": "Spanien: neue Stadt, neue Geschichten",
  "title_es": "España: nueva ciudad, nuevas historias",
  "title_it": "Spagna: nuova città, nuove storie",
  "title_pt": "Espanha: nova cidade, novas histórias",
  "nav_de": "Spanien",
  "nav_es": "España",
  "nav_it": "Spagna",
  "nav_pt": "Espanha",
  "kicker_de": "Kapitel 2",
  "kicker_es": "Capítulo 2",
  "kicker_it": "Capitolo 2",
  "kicker_pt": "Capítulo 2",
  "intro_de": "Mein spanisches Kapitel, in Fotos erzählt.",
  "intro_es": "Mi capítulo español, contado en fotos.",
  "intro_it": "Il mio capitolo spagnolo, raccontato in foto.",
  "intro_pt": "O meu capítulo espanhol, contado em fotografias."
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
    "t": "🏛️ Model European Union Strasbourg",
    "s": "On the organization team",
    "t_fr": "🏛️ Model European Union Strasbourg",
    "s_fr": "Dans l'équipe d'organisation",
    "t_de": "🏛️ Model European Union Straßburg",
    "s_de": "Im Organisationsteam",
    "t_es": "🏛️ Model European Union Estrasburgo",
    "s_es": "En el equipo de organización",
    "t_it": "🏛️ Model European Union Strasburgo",
    "s_it": "Nel team organizzativo",
    "t_pt": "🏛️ Model European Union Estrasburgo",
    "s_pt": "Na equipa de organização",
    "photos": [
     {
      "f": "france/meus-team-parliament.jpg",
      "c": "The whole Model European Union Strasbourg crowd in the European Parliament hemicycle.",
      "fr": "Toute l'équipe du Model European Union Strasbourg dans l'hémicycle du Parlement européen.",
      "de": "Die ganze Model-European-Union-Straßburg-Runde im Plenarsaal des Europäischen Parlaments.",
      "es": "Todo el grupo del Model European Union Estrasburgo en el hemiciclo del Parlamento Europeo.",
      "it": "Tutto il gruppo del Model European Union Strasburgo nell'emiciclo del Parlamento europeo.",
      "pt": "Todo o grupo do Model European Union Estrasburgo no hemiciclo do Parlamento Europeu.",
      "wide": 1
     },
     {
      "f": "france/meus-panel-coordinator.jpg",
      "c": "My seat in the European Parliament: Logistics / Panel Coordinator for Model European Union Strasbourg.",
      "fr": "Ma place au Parlement européen : logistique / coordinatrice de panel pour le Model European Union Strasbourg.",
      "de": "Mein Platz im Europäischen Parlament: Logistik / Panel-Koordinatorin beim Model European Union Straßburg.",
      "es": "Mi sitio en el Parlamento Europeo: logística / coordinadora de panel en el Model European Union Estrasburgo.",
      "it": "Il mio posto al Parlamento europeo: logistica / coordinatrice di panel al Model European Union Strasburgo.",
      "pt": "O meu lugar no Parlamento Europeu: logística / coordenadora de painel no Model European Union Estrasburgo."
     },
     {
      "f": "france/european-parliament-flags.jpg",
      "c": "Under the EU flag and the flags of the member states, inside the European Parliament.",
      "fr": "Sous le drapeau de l'UE et ceux des États membres, au Parlement européen.",
      "de": "Unter der EU-Flagge und den Flaggen der Mitgliedstaaten im Europäischen Parlament.",
      "es": "Bajo la bandera de la UE y las de los Estados miembros, en el Parlamento Europeo.",
      "it": "Sotto la bandiera dell’UE e quelle degli Stati membri, dentro il Parlamento europeo.",
      "pt": "Debaixo da bandeira da UE e das bandeiras dos Estados-Membros, no Parlamento Europeu."
     },
     {
      "f": "france/meus-team-six.jpg",
      "c": "With part of the Model European Union Strasbourg team, in front of the hemicycle stage.",
      "fr": "Avec une partie de l'équipe du Model European Union Strasbourg, devant la scène de l'hémicycle.",
      "de": "Mit einem Teil des Teams des Model European Union Straßburg vor der Bühne des Plenarsaals.",
      "es": "Con parte del equipo del Model European Union Estrasburgo, frente al escenario del hemiciclo.",
      "it": "Con una parte del team del Model European Union Strasburgo, davanti al palco dell’emiciclo.",
      "pt": "Com parte da equipa do Model European Union Estrasburgo, em frente ao palco do hemiciclo.",
      "wide": 1
     },
     {
      "f": "france/meus-session-salon.jpg",
      "c": "Behind the scenes of a Model European Union Strasbourg session, in a gilded salon.",
      "fr": "Dans les coulisses d'une session du Model European Union Strasbourg, dans un salon doré.",
      "de": "Hinter den Kulissen einer Sitzung des Model European Union Straßburg, in einem vergoldeten Salon.",
      "es": "Entre bastidores de una sesión del Model European Union Estrasburgo, en un salón dorado.",
      "it": "Dietro le quinte di una sessione del Model European Union Strasburgo, in un salone dorato.",
      "pt": "Nos bastidores de uma sessão do Model European Union Estrasburgo, num salão dourado.",
      "wide": 1
     }
    ]
   },
   {
    "id": "summer-school",
    "t": "🎓 Strasbourg Summer School on Chemoinformatics",
    "s": "Posters, new friends and a very good dinner",
    "t_fr": "🎓 École d'été de chémoinformatique de Strasbourg",
    "s_fr": "Posters, nouveaux amis et un très bon dîner",
    "t_de": "🎓 Straßburger Sommerschule für Chemoinformatik",
    "s_de": "Poster, neue Freunde und ein sehr gutes Abendessen",
    "t_es": "🎓 Escuela de verano de quimioinformática de Estrasburgo",
    "s_es": "Pósteres, nuevos amigos y una cena buenísima",
    "t_it": "🎓 Scuola estiva di chemioinformatica di Strasburgo",
    "s_it": "Poster, nuovi amici e una cena ottima",
    "t_pt": "🎓 Escola de verão de quimioinformática de Estrasburgo",
    "s_pt": "Pósteres, novos amigos e um jantar muito bom",
    "photos": [
     {
      "f": "france/summer-school-faculte-chimie.jpg",
      "c": "The whole summer school group in front of the Faculté de Chimie.",
      "fr": "Tout le groupe de l'école d'été devant la Faculté de chimie.",
      "de": "Die ganze Sommerschul-Gruppe vor der Faculté de Chimie.",
      "es": "Todo el grupo de la escuela de verano frente a la Faculté de Chimie.",
      "it": "Tutto il gruppo della scuola estiva davanti alla Faculté de Chimie.",
      "pt": "Todo o grupo da escola de verão em frente à Faculté de Chimie.",
      "wide": 1
     },
     {
      "f": "france/summer-school-dinner.jpg",
      "c": "Summer school dinner in a vaulted cellar, with great people and good bread.",
      "fr": "Dîner de l'école d'été dans une cave voûtée, avec de belles personnes et du bon pain.",
      "de": "Sommerschul-Abendessen in einem Gewölbekeller, mit tollen Leuten und gutem Brot.",
      "es": "Cena de la escuela de verano en una bodega abovedada, con gente genial y buen pan.",
      "it": "Cena della scuola estiva in una cantina a volta, con persone fantastiche e del buon pane.",
      "pt": "Jantar da escola de verão numa cave abobadada, com pessoas fantásticas e bom pão."
     }
    ]
   },
   {
    "t": "🥨 Strasbourg strolls",
    "s": "Cathedral, canals, Christmas and a good book",
    "t_fr": "🥨 Balades strasbourgeoises",
    "s_fr": "Cathédrale, canaux, Noël et un bon livre",
    "t_de": "🥨 Straßburger Spaziergänge",
    "s_de": "Kathedrale, Kanäle, Weihnachten und ein gutes Buch",
    "t_es": "🥨 Paseos por Estrasburgo",
    "s_es": "Catedral, canales, Navidad y un buen libro",
    "t_it": "🥨 Passeggiate a Strasburgo",
    "s_it": "Cattedrale, canali, Natale e un bel libro",
    "t_pt": "🥨 Passeios por Estrasburgo",
    "s_pt": "Catedral, canais, Natal e um bom livro",
    "photos": [
     {
      "f": "france/strasbourg-cathedral.jpg",
      "c": "Strasbourg Cathedral glowing pink in the evening light, with a vin chaud stand to match.",
      "fr": "La cathédrale de Strasbourg rosée dans la lumière du soir, avec son stand de vin chaud.",
      "de": "Das Straßburger Münster glüht im Abendlicht rosa, dazu ein Glühweinstand.",
      "es": "La catedral de Estrasburgo teñida de rosa por la luz del atardecer, con su puesto de vino caliente.",
      "it": "La cattedrale di Strasburgo rosata nella luce della sera, con la sua bancarella di vin brûlé.",
      "pt": "A catedral de Estrasburgo rosada na luz do fim da tarde, com a sua banca de vinho quente."
     },
     {
      "f": "france/petite-france-canal.jpg",
      "c": "Arms wide open in La Petite France, with love-padlocks on the canal railing.",
      "fr": "Les bras grands ouverts à la Petite France, avec des cadenas d'amour sur la rambarde du canal.",
      "de": "Mit weit ausgebreiteten Armen in La Petite France, Liebesschlösser am Kanalgeländer.",
      "es": "Con los brazos abiertos en La Petite France, con candados de amor en la barandilla del canal.",
      "it": "A braccia aperte nella Petite France, con i lucchetti dell’amore sulla ringhiera del canale.",
      "pt": "De braços abertos em La Petite France, com cadeados de amor no gradeamento do canal."
     },
     {
      "f": "france/camus-on-the-train.jpg",
      "c": "Camus, “La mort heureuse”, and a blurry French landscape rushing past the train window.",
      "fr": "Camus, « La mort heureuse », et un paysage français flou qui défile derrière la vitre du train.",
      "de": "Camus, „Der glückliche Tod“, und eine verschwommene französische Landschaft hinter dem Zugfenster.",
      "es": "Camus, «La muerte feliz», y un paisaje francés borroso que pasa tras la ventana del tren.",
      "it": "Camus, «La morte felice», e un paesaggio francese sfocato che scorre dal finestrino del treno.",
      "pt": "Camus, «A Morte Feliz», e uma paisagem francesa desfocada a passar na janela do comboio.",
      "wide": 1
     },
     {
      "f": "france/strasbourg-park-boats.jpg",
      "c": "Rowing boats and a little waterfall on a sunny Strasbourg day.",
      "fr": "Barques et petite cascade par une journée ensoleillée à Strasbourg.",
      "de": "Ruderboote und ein kleiner Wasserfall an einem sonnigen Tag in Straßburg.",
      "es": "Barcas de remo y una pequeña cascada en un día soleado en Estrasburgo.",
      "it": "Barche a remi e una piccola cascata in una giornata di sole a Strasburgo.",
      "pt": "Barcos a remos e uma pequena cascata num dia de sol em Estrasburgo."
     },
     {
      "f": "france/strasbourg-flowers-sunset.jpg",
      "c": "Flowers on the bridge and a pastel sunset over the river.",
      "fr": "Des fleurs sur le pont et un coucher de soleil pastel sur la rivière.",
      "de": "Blumen auf der Brücke und ein pastellfarbener Sonnenuntergang über dem Fluss.",
      "es": "Flores en el puente y un atardecer pastel sobre el río.",
      "it": "Fiori sul ponte e un tramonto pastello sul fiume.",
      "pt": "Flores na ponte e um pôr do sol pastel sobre o rio."
     },
     {
      "f": "france/strasbourg-swans.jpg",
      "c": "Swan family going for a swim, with a canal boat on standby.",
      "fr": "Une famille de cygnes en balade, avec un bateau de canal en attente.",
      "de": "Schwanenfamilie beim Schwimmen, ein Kanalboot wartet im Hintergrund.",
      "es": "Una familia de cisnes dando un paseo, con un barco del canal esperando.",
      "it": "Una famiglia di cigni a nuoto, con un battello del canale in attesa.",
      "pt": "Uma família de cisnes a nadar, com um barco do canal à espera."
     },
     {
      "f": "france/cathedral-blue-sky.jpg",
      "c": "Strasbourg Cathedral in the sun: pink sandstone against a deep blue sky.",
      "fr": "La cathédrale de Strasbourg au soleil : grès rose contre un ciel bleu profond.",
      "de": "Das Straßburger Münster in der Sonne: rosa Sandstein vor tiefblauem Himmel.",
      "es": "La catedral de Estrasburgo al sol: arenisca rosa contra un cielo azul intenso.",
      "it": "La cattedrale di Strasburgo al sole: arenaria rosa contro un cielo blu intenso.",
      "pt": "A catedral de Estrasburgo ao sol: arenito rosa contra um céu azul intenso."
     },
     {
      "f": "france/strasbourg-canal-evening.jpg",
      "c": "Blue hour along the canal, with golden lights reflected in the water.",
      "fr": "Heure bleue le long du canal, avec des lumières dorées reflétées dans l'eau.",
      "de": "Blaue Stunde am Kanal, goldene Lichter spiegeln sich im Wasser.",
      "es": "Hora azul junto al canal, con luces doradas reflejadas en el agua.",
      "it": "Ora blu lungo il canale, con luci dorate riflesse nell’acqua.",
      "pt": "Hora azul junto ao canal, com luzes douradas refletidas na água."
     },
     {
      "f": "france/christmas-market-stall.jpg",
      "c": "Strasbourg, the capital of Christmas: a market stall packed with baubles.",
      "fr": "Strasbourg, capitale de Noël : un stand du marché rempli de boules de Noël.",
      "de": "Straßburg, die Hauptstadt der Weihnacht: ein Marktstand voller Christbaumkugeln.",
      "es": "Estrasburgo, la capital de la Navidad: un puesto del mercado lleno de bolas navideñas.",
      "it": "Strasburgo, la capitale del Natale: una bancarella piena di palline natalizie.",
      "pt": "Estrasburgo, a capital do Natal: uma banca do mercado cheia de bolas de Natal."
     },
     {
      "f": "france/university-orchestra-concert.jpg",
      "c": "Brahms and Tchaikovsky’s Nutcracker with the University Orchestra of Strasbourg: an ex-musician in her element.",
      "fr": "Brahms et Casse-Noisette de Tchaïkovski avec l'Orchestre universitaire de Strasbourg : une ex-musicienne dans son élément.",
      "de": "Brahms und Tschaikowskis Nussknacker mit dem Universitätsorchester Straßburg: eine Ex-Musikerin in ihrem Element.",
      "es": "Brahms y el Cascanueces de Chaikovski con la Orquesta Universitaria de Estrasburgo: una ex músico en su elemento.",
      "it": "Brahms e lo Schiaccianoci di Čajkovskij con l’Orchestra Universitaria di Strasburgo: un’ex musicista nel suo elemento.",
      "pt": "Brahms e o Quebra-Nozes de Tchaikovski com a Orquestra Universitária de Estrasburgo: uma ex-música no seu elemento."
     }
    ]
   },
   {
    "t": "🗼 Paris",
    "s": "A night walk by the Seine",
    "t_fr": "🗼 Paris",
    "s_fr": "Une balade nocturne au bord de la Seine",
    "t_de": "🗼 Paris",
    "s_de": "Ein Abendspaziergang an der Seine",
    "t_es": "🗼 París",
    "s_es": "Un paseo nocturno junto al Sena",
    "t_it": "🗼 Parigi",
    "s_it": "Una passeggiata notturna lungo la Senna",
    "t_pt": "🗼 Paris",
    "s_pt": "Um passeio noturno junto ao Sena",
    "photos": [
     {
      "f": "france/paris-eiffel-tower.jpg",
      "c": "Arms wide open, with the Eiffel Tower sparkling over the Seine.",
      "fr": "Les bras grands ouverts, avec la tour Eiffel qui scintille sur la Seine.",
      "de": "Mit weit ausgebreiteten Armen, der Eiffelturm funkelt über der Seine.",
      "es": "Con los brazos abiertos y la torre Eiffel brillando sobre el Sena.",
      "it": "A braccia aperte, con la Torre Eiffel che brilla sulla Senna.",
      "pt": "De braços abertos, com a Torre Eiffel a brilhar sobre o Sena."
     },
     {
      "f": "france/paris-assemblee-nationale.jpg",
      "c": "The Assemblée nationale lit up in blue, white and red.",
      "fr": "L'Assemblée nationale illuminée en bleu, blanc et rouge.",
      "de": "Die Assemblée nationale in Blau, Weiß und Rot beleuchtet.",
      "es": "La Asamblea Nacional iluminada de azul, blanco y rojo.",
      "it": "L’Assemblea nazionale illuminata di blu, bianco e rosso.",
      "pt": "A Assembleia Nacional iluminada de azul, branco e vermelho."
     }
    ]
   }
  ],
  "title_de": "Frankreich: Straßburger Geschichten",
  "title_es": "Francia: historias de Estrasburgo",
  "title_it": "Francia: storie di Strasburgo",
  "title_pt": "França: histórias de Estrasburgo",
  "nav_de": "Frankreich",
  "nav_es": "Francia",
  "nav_it": "Francia",
  "nav_pt": "França",
  "kicker_de": "Kapitel 3",
  "kicker_es": "Capítulo 3",
  "kicker_it": "Capitolo 3",
  "kicker_pt": "Capítulo 3",
  "intro_de": "Mein französisches Kapitel, in Fotos erzählt.",
  "intro_es": "Mi capítulo francés, contado en fotos.",
  "intro_it": "Il mio capitolo francese, raccontato in foto.",
  "intro_pt": "O meu capítulo francês, contado em fotografias."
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
     {
      "f": "paintings/ariel-flounder.jpg",
      "c": "Ariel and Flounder · Acrylic on canvas",
      "fr": "Ariel et Polochon · Acrylique sur toile",
      "de": "Arielle und Fabius · Acryl auf Leinwand",
      "es": "Ariel y Flounder · Acrílico sobre lienzo",
      "it": "Ariel e Flounder · Acrilico su tela",
      "pt": "Ariel e Linguado · Acrílico sobre tela"
     },
     {
      "f": "paintings/spongebob.jpg",
      "c": "SpongeBob, Krusty Krab mood · Acrylic on canvas",
      "fr": "Bob l'éponge, ambiance Crabe Croustillant · Acrylique sur toile",
      "de": "SpongeBob in Krosse-Krabbe-Stimmung · Acryl auf Leinwand",
      "es": "Bob Esponja, ambiente Crustáceo Crujiente · Acrílico sobre lienzo",
      "it": "SpongeBob, atmosfera Krusty Krab · Acrilico su tela",
      "pt": "Bob Esponja, ambiente Krusty Krab · Acrílico sobre tela"
     },
     {
      "f": "paintings/nihao-kokeshi.jpg",
      "c": "Nǐ hǎo (你好), a little kokeshi doll · Acrylic on wood",
      "fr": "Nǐ hǎo (你好), une petite poupée kokeshi · Acrylique sur bois",
      "de": "Nǐ hǎo (你好), eine kleine Kokeshi-Puppe · Acryl auf Holz",
      "es": "Nǐ hǎo (你好), una muñequita kokeshi · Acrílico sobre madera",
      "it": "Nǐ hǎo (你好), una piccola bambola kokeshi · Acrilico su legno",
      "pt": "Nǐ hǎo (你好), uma pequena boneca kokeshi · Acrílico sobre madeira"
     },
     {
      "f": "paintings/squidward.jpg",
      "c": "Squidward, Monday morning · Acrylic on canvas",
      "fr": "Carlo, lundi matin · Acrylique sur toile",
      "de": "Thaddäus, Montagmorgen · Acryl auf Leinwand",
      "es": "Calamardo, lunes por la mañana · Acrílico sobre lienzo",
      "it": "Squidward, lunedì mattina · Acrilico su tela",
      "pt": "Lula Molusco, manhã de segunda-feira · Acrílico sobre tela"
     },
     {
      "f": "paintings/toucan.jpg",
      "c": "Toucan in bloom · Acrylic on canvas",
      "fr": "Toucan en fleurs · Acrylique sur toile",
      "de": "Tukan in voller Blüte · Acryl auf Leinwand",
      "es": "Tucán en flor · Acrílico sobre lienzo",
      "it": "Tucano in fiore · Acrilico su tela",
      "pt": "Tucano em flor · Acrílico sobre tela"
     },
     {
      "f": "paintings/gary.jpg",
      "c": "Gary in love · Acrylic on canvas",
      "fr": "Gary amoureux · Acrylique sur toile",
      "de": "Gary verliebt · Acryl auf Leinwand",
      "es": "Gary enamorado · Acrílico sobre lienzo",
      "it": "Gary innamorato · Acrilico su tela",
      "pt": "Gary apaixonado · Acrílico sobre tela"
     },
     {
      "f": "paintings/pencil-boy.jpg",
      "c": "A little portrait · Pencil on paper",
      "fr": "Un petit portrait · Crayon sur papier",
      "de": "Ein kleines Porträt · Bleistift auf Papier",
      "es": "Un pequeño retrato · Lápiz sobre papel",
      "it": "Un piccolo ritratto · Matita su carta",
      "pt": "Um pequeno retrato · Lápis sobre papel"
     },
     {
      "f": "paintings/joker-sketch.jpg",
      "c": "The Joker · Graphite on paper",
      "fr": "Le Joker · Graphite sur papier",
      "de": "Der Joker · Graphit auf Papier",
      "es": "El Joker · Grafito sobre papel",
      "it": "Il Joker · Grafite su carta",
      "pt": "O Joker · Grafite sobre papel"
     },
     {
      "f": "paintings/shadow-sketch.jpg",
      "c": "Sketch behind bars of shadow · Pencil and ink on paper",
      "fr": "Croquis derrière des barreaux d'ombre · Crayon et encre sur papier",
      "de": "Skizze hinter Schattengittern · Bleistift und Tinte auf Papier",
      "es": "Boceto tras barrotes de sombra · Lápiz y tinta sobre papel",
      "it": "Schizzo dietro sbarre d'ombra · Matita e inchiostro su carta",
      "pt": "Esboço atrás de grades de sombra · Lápis e tinta sobre papel"
     },
     {
      "f": "paintings/patrick-meditating.jpg",
      "c": "Patrick, meditating on a Krabby Patty · Acrylic on canvas",
      "fr": "Patrick, méditant sur un Pâté de Crabe · Acrylique sur toile",
      "de": "Patrick meditiert über einen Krabbenburger · Acryl auf Leinwand",
      "es": "Patricio meditando sobre una Cangreburger · Acrílico sobre lienzo",
      "it": "Patrick, in meditazione su un Krabby Burger · Acrilico su tela",
      "pt": "Patrick a meditar num Hambúrguer de Caranguejo · Acrílico sobre tela"
     }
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
    "photos": [
     {
      "f": "hobbies/harry-potter-polymer-clay.jpg",
      "c": "Harry Potter, handmade in polymer clay: scarf, glasses and lightning scar included.",
      "fr": "Harry Potter, fait main en pâte polymère : écharpe, lunettes et cicatrice en éclair inclus.",
      "de": "Harry Potter, handgemacht aus Polymer-Ton: mit Schal, Brille und Blitznarbe.",
      "es": "Harry Potter, hecho a mano en arcilla polimérica: con bufanda, gafas y cicatriz de rayo.",
      "it": "Harry Potter, fatto a mano in pasta polimerica: sciarpa, occhiali e cicatrice a forma di fulmine inclusi.",
      "pt": "Harry Potter, feito à mão em argila polimérica: com cachecol, óculos e cicatriz em forma de raio."
     }
    ],
    "t_de": "🌟 Meine Lieblingsdinge",
    "s_de": "Die Nicht-Chemie-Seite",
    "t_es": "🌟 Mis cosas favoritas",
    "s_es": "El lado no químico",
    "t_it": "🌟 Le mie cose preferite",
    "s_it": "Il lato non chimico",
    "t_pt": "🌟 As minhas coisas favoritas",
    "s_pt": "O lado não químico"
   }
  ],
  "nav_de": "Hobbys",
  "nav_es": "Aficiones",
  "nav_it": "Hobby",
  "nav_pt": "Passatempos",
  "kicker_de": "Kapitel 6",
  "kicker_es": "Capítulo 6",
  "kicker_it": "Capitolo 6",
  "kicker_pt": "Capítulo 6",
  "title_de": "🌟 Hobbys: das Leben außerhalb des Labors",
  "title_es": "🌟 Aficiones: la vida fuera del laboratorio",
  "title_it": "🌟 Hobby: la vita fuori dal laboratorio",
  "title_pt": "🌟 Passatempos: a vida fora do laboratório",
  "intro_de": "Was ich tue, wenn die Kolben gespült und der Code committet ist.",
  "intro_es": "Lo que hago cuando el material de vidrio está limpio y el código subido.",
  "intro_it": "Cosa faccio quando la vetreria è lavata e il codice è inviato.",
  "intro_pt": "O que faço quando o material de vidro está lavado e o código enviado."
 }
];
