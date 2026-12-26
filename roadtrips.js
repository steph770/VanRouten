// Zweites Buch: Legendäre Roadtrips (weltweit). Schlüssel = Startseite, Wegweiser = +3, ähnliche = +4 (Ausnahmen: ww, sp). Texte in eigenen Worten.
// sg = Schwierigkeit laut Inhaltsverzeichnis: 0 leicht, 1 mittel, 2 legendär. kw = Länge der gezeichneten Linie, wenn sie von km abweicht.
// zg:1 = Reisezeit geschätzt, weil das Buch keine nennt. Reisezeiten der ähnlichen Trips sind geschätzt, außer bei mb:1 (aus dem Buch).
window.ROADTRIPS={
10:{sg:1,r:'Afrika & Naher Osten',ww:15,sp:16,t:'Die Selbstfahrersafari',l:'Sambia',km:1400,kw:700,kmt:'rund 700 je Richtung',ca:1,m:[5,6,7,8,9,10],zg:1,zeit:'Das Buch nennt keine Reisezeit. Die Trockenzeit von Mai bis Oktober ist mein Richtwert',
k:'Von Lusaka über die Great East Road in den Südluangwa-Nationalpark: tagsüber zwischen Elefanten und Löwen, nachts im Zelt.',
tipp:'Kleidung in Grün und hellem Braun: Weiß erkennen die Tiere leicht, dunkle Farben ziehen Tsetsefliegen an. Fernglas, Hut und Taschenlampe einpacken.',
stops:[['Lusaka',-15.41,28.28],['Chipata',-13.64,32.645],['Mfuwe Gate, Südluangwa',-13.1,31.79]],
weg:[[-15.41,28.28],[-14.97,30.21],[-13.64,32.645],[-13.1,31.79]],
sim:[
{n:'Gippsland und Wilsons Promontory',l:'Australien',a:'Phillip Island',b:'Walhalla',km:495,m:[10,11,12,1,2,3,4],weg:[[-38.48,145.23],[-38.633,145.73],[-39.03,146.32],[-38.673,146.69],[-38.376,147.19],[-38.11,147.07],[-37.944,146.45]],k:'Pinguinparade und Koalas auf Phillip Island, Wildnis am südlichsten Zipfel und der Ninety Mile Beach.'},
{n:'Kaikoura Coast',l:'Neuseeland',a:'Picton',b:'Christchurch',km:352,m:[10,11,12,1,2,3,4],weg:[[-41.29,174.005],[-41.514,173.96],[-42.4,173.68],[-43.532,172.636]],k:'Pottwale, Delfine, Seebären und Albatrosse an der Ostküste der Südinsel.'},
{n:'Vom Grand Teton zum Yellowstone',l:'USA',a:'Jackson',b:'Mammoth',km:402,m:[5,6,7,8,9,10],weg:[[43.48,-110.762],[43.865,-110.55],[44.555,-110.4],[44.735,-110.49],[44.9,-110.2],[44.977,-110.7]],k:'Bisons, Bären, Elche und Wölfe zwischen Geysiren, besonders im Lamar Valley.'}]},

18:{sg:0,r:'Afrika & Naher Osten',t:'Cruisen auf dem Clarence Drive',l:'Südafrika',km:60,m:[1,2,3,4,5,6,7,8,9,10,11,12],zeit:'Ganzjährig schön, am besten an einem Wochentag. Wale sieht man von Juni bis November',
k:'Kurvige Küstenstraße östlich von Kapstadt, zwischen steilen Bergen und der False Bay.',
tipp:'Picknick im Harold Porter Botanical Garden oder Fisch in Betty’s Bay. Übernachten in den Öko-Hütten im Kogelberg Nature Reserve. Weiter nach Hermanus zum Walebeobachten.',web:'www.kleinmondtourism.co.za',
stops:[['Gordon’s Bay',-34.16,18.87],['Pringle Bay',-34.345,18.83],['Kleinmond',-34.34,19.03],['R43 bei Bot River',-34.28,19.17]],
weg:[[-34.16,18.87],[-34.3,18.82],[-34.345,18.83],[-34.355,18.91],[-34.34,19.03],[-34.28,19.17]],
sim:[
{n:'Sanipass',l:'Südafrika, Lesotho',a:'Himeville',b:'Sani Top',km:38,m:[4,5,9,10,11],piste:1,weg:[[-29.748,29.513],[-29.585,29.287]],k:'Steile Schotterserpentinen auf 2876 m, ab der Grenzstation nur mit Allrad erlaubt. Oben wartet Afrikas höchstgelegener Pub, zum Fahren gehört aber ein klarer Kopf.'},
{n:'Namaqualand Flower Route',l:'Südafrika',a:'Nieuwoudtville',b:'Springbok',km:310,m:[8,9],mb:1,weg:[[-31.377,19.112],[-31.61,18.74],[-30.2,17.93],[-30.16,17.8],[-30.2,17.93],[-29.664,17.886]],k:'Im August verwandelt sich die karge Landschaft für kurze Zeit in einen Blumenteppich.'},
{n:'Route 62',l:'Südafrika',a:'Ashton',b:'Oudtshoorn',km:250,m:[9,10,11,3,4,5],weg:[[-33.83,20.05],[-33.787,20.12],[-33.906,20.72],[-33.493,21.265],[-33.53,21.686],[-33.59,22.2]],k:'Weinstraße durch die Kleine Karoo mit Pässen, Obstgärten und Künstlerorten.'}]},

24:{sg:2,r:'Afrika & Naher Osten',t:'Trip durch die Kalahari von Botswana',l:'Botswana',km:1200,m:[4,5,6,7,8,9],zg:1,piste:1,zeit:'Das Buch nennt keine Reisezeit. Die Trockenzeit von April bis September ist mein Richtwert',
k:'Auf Sandpisten durch das riesige Central Kalahari Game Reserve, eine der einsamsten Gegenden der Welt.',
hinweis:'Allradwagen mit Campingausrüstung nötig. Tanken kann man nur in Rakops und Lethlakeng: drei Ersatzkanister mitnehmen, im Sand ist der Verbrauch hoch. Satellitentelefon mieten.',
tipp:'Fahrzeug, Campingplätze und Satellitentelefon organisiert ein Anbieter vor Ort.',web:'www.drivebotswana.com',
stops:[['Rakops',-21.02,24.4],['Deception Valley',-21.4,23.77],['Xade',-22.34,23.0],['Lethlakeng',-24.095,25.02]],
weg:[[-21.02,24.4],[-21.155,24.0],[-21.4,23.77],[-21.25,23.3],[-21.77,23.2],[-22.34,23.0],[-22.36,23.7],[-22.75,24.05],[-23.35,24.6],[-24.095,25.02]],
sim:[
{n:'Tanami Track',l:'Australien',a:'Alice Springs',b:'Halls Creek',km:1035,m:[6,7,8,9],mb:1,piste:1,weg:[[-23.698,133.88],[-22.25,131.8],[-20.18,130.0],[-18.225,127.667]],k:'Nur die ersten 315 km sind befestigt, danach Schotter und Rinderfarmen. Mit Allrad fahren, nach Regen manchmal unpassierbar.'},
{n:'Namib',l:'Namibia',a:'Lüderitz',b:'Walvis Bay',km:750,dauer:'6 Tage',m:[4,5,6,7,8,9,10],piste:1,web:'www.coastways.com.na',weg:[[-26.648,15.153],[-25.7,15.0],[-24.7,14.95],[-23.7,14.6],[-22.957,14.505]],k:'Durch die Dünen der ältesten Wüste der Welt bis dorthin, wo Sand auf Atlantik trifft. Nur als geführte Tour.'},
{n:'Rallye Dakar in Südamerika',l:'Argentinien, Chile, Bolivien',a:'Buenos Aires',b:'Buenos Aires',km:9295,m:[3,4,5,9,10,11],unsicher:'Die Strecke wechselte jedes Jahr, die Linie ist nur ein Beispiel',weg:[[-34.6,-58.38],[-32.89,-68.84],[-33.45,-70.667],[-27.366,-70.33],[-22.456,-68.93],[-20.46,-66.825],[-24.782,-65.423],[-31.42,-64.18],[-34.6,-58.38]],k:'Auf den Spuren der Wüstenrallye durch Pampa, Atacama und Salzpfannen. Seit 2020 findet das Rennen in Saudi-Arabien statt.'}]},

30:{sg:0,r:'Afrika & Naher Osten',t:'Eines Königs würdig: Jebel Hafeet',l:'Vereinigte Arabische Emirate',km:187,kmt:'187 (175 bis Green Mubazzarah, 12 zum Gipfel)',m:[12,1,2],zeit:'Winter, dann liegen die Temperaturen meist unter 30 Grad',
k:'Von Abu Dhabi durch die Wüste nach al-Ain und auf perfektem Asphalt in vielen Kurven auf den Berg des Emirs.',
tipp:'Übernachten im Mercure Grand am Berg. Ab Dubai ist die Strecke mit rund 150 km kürzer, dort lassen sich Fahrzeuge auch leichter mieten.',
stops:[['Abu Dhabi',24.454,54.377],['Al-Ain',24.2,55.74],['Jebel Hafeet',24.058,55.777]],
weg:[[24.454,54.377],[24.2,55.74],[24.1,55.75],[24.058,55.777]],
sim:[
{n:'Col de Turini',l:'Frankreich',a:'Sospel',b:'Col de Turini',km:25,m:[5,6,7,8,9,10],weg:[[43.878,7.447],[43.978,7.392]],k:'34 Haarnadelkurven auf 1604 m, bekannt von der Rallye Monte Carlo. Im Winter kann die Straße gesperrt sein.'},
{n:'Death Valley',l:'USA',a:'Baker',b:'Scotty’s Castle',km:610,m:[11,12,1,2,3],weg:[[35.265,-116.07],[35.973,-116.271],[36.23,-116.767],[36.457,-116.866],[36.606,-117.146],[37.032,-117.34]],k:'Salzpfannen, Dünen und Geisterstädte. Viel Wasser und eine gute Klimaanlage sind Pflicht. Scotty’s Castle war bei Drucklegung geschlossen, vorher prüfen.'},
{n:'Schweizer Alpen',l:'Schweiz',a:'Arosa',b:'Zermatt',km:612,m:[6,7,8,9],weg:[[46.783,9.68],[46.85,9.53],[46.636,8.594],[46.73,8.447],[46.686,7.863],[46.561,8.338],[46.4,8.133],[46.067,7.777]],k:'Pässe, Seen und Gipfelblicke vom Schilthorn und auf den Aletschgletscher. Zermatt ist autofrei, das letzte Stück geht es ab Täsch mit dem Zug.'}]},

36:{sg:0,r:'Afrika & Naher Osten',t:'Auf der Panoramaroute',l:'Südafrika',km:209,m:[4,5,6,7,8,9],zg:1,zeit:'Das Buch nennt keine Reisezeit. Die Trockenzeit von April bis September ist mein Richtwert',
k:'Durch die Drakensberge am Blyde River Canyon entlang, zu Wasserfällen, Aussichtspunkten und dem Goldgräberort Pilgrim’s Rest.',
tipp:'Unterwegs die Pancakes im Harrie’s in Graskop probieren. Übernachten am Canyon oder im Pilgrim’s Rest Royal Hotel. Der Krüger-Nationalpark liegt gleich nebenan.',web:'www.southafrica.net',
stops:[['Hoedspruit',-24.35,30.95],['Three Rondavels',-24.575,30.8],['Graskop',-24.935,30.84],['Pilgrim’s Rest',-24.908,30.757]],
weg:[[-24.35,30.95],[-24.54,31.03],[-24.46,30.6],[-24.575,30.8],[-24.675,30.81],[-24.935,30.84],[-24.908,30.757]],
sim:[
{n:'Grande Strada delle Dolomiti',l:'Italien',a:'Bozen',b:'Seiser Alm',km:195,m:[6,7,8,9],weg:[[46.498,11.354],[46.427,11.685],[46.487,11.813],[46.537,12.136],[46.55,11.87],[46.574,11.67],[46.54,11.62]],k:'Prachtstraße durch die Dolomiten mit Blick auf Felszacken, zurück über St. Ulrich.'},
{n:'Sea to Sky Highway',l:'Kanada',a:'Horseshoe Bay',b:'Whistler',km:132,m:[5,6,7,8,9,10],weg:[[49.376,-123.27],[49.7,-123.155],[50.116,-122.957]],k:'Vom Meer bei Vancouver in die Berge, vorbei am Granitfelsen Stawamus Chief und den Brandywine Falls.'},
{n:'Großartige Natur in Spanien',l:'Spanien',a:'Capileira',b:'Tarifa',km:792,m:[3,4,5,9,10,11],weg:[[36.96,-3.359],[36.953,-4.545],[37.389,-5.984],[37.131,-6.485],[37.389,-5.984],[36.25,-5.96],[36.013,-5.606]],k:'Von der Sierra Nevada über die Felsen von El Torcal und den Nationalpark Doñana zu den Surfstränden von Tarifa.'}]},

42:{sg:1,r:'Afrika & Naher Osten',t:'Von Marrakesch nach Taroudannt',l:'Marokko',km:227,m:[4,5,6,9,10],zeit:'Mitte April bis Mitte Juni sowie September und Oktober. Im Sommer drückend heiß, im Winter kann der Pass gesperrt sein',
k:'Über den schmalen, ausgesetzten Pass Tizi n’Test quer durch den Hohen Atlas in die Souss-Ebene.',
hinweis:'Nur bei Tageslicht fahren. Mit Wetterumschwüngen, Erdrutschen, riskanten Überholern und Tieren auf der Straße rechnen. Das Erdbeben von 2023 hat die Region stark getroffen, den Straßenzustand vorher prüfen.',
tipp:'Wer die Aussicht genießen will, lässt besser jemand anderen fahren. Voller Tank und viel Wasser.',
stops:[['Marrakesch',31.63,-7.99],['Tin Mal',30.985,-8.228],['Tizi n’Test',30.868,-8.379],['Taroudannt',30.47,-8.877]],
weg:[[31.63,-7.99],[31.25,-7.98],[30.985,-8.228],[30.868,-8.379],[30.47,-8.877]],
sim:[
{n:'Susten-Furka-Grimsel',l:'Schweiz',a:'Andermatt',b:'Andermatt',km:121,m:[6,7,8,9],mb:1,weg:[[46.636,8.594],[46.707,8.6],[46.73,8.447],[46.707,8.226],[46.561,8.338],[46.562,8.361],[46.572,8.415],[46.636,8.594]],k:'Drei Alpenpässe an einem Tag. Von Oktober bis Mai gesperrt.'},
{n:'Combe Laval',l:'Frankreich',a:'Vassieux-en-Vercors',b:'Pont-en-Royans',km:45,m:[5,6,7,8,9,10],weg:[[44.895,5.37],[44.972,5.352],[45.02,5.29],[45.063,5.343]],k:'In die Felswand gehauene Straße im Vercors, mit niedrigen Überhängen und wenig Platz zum Ausweichen. Nur für Schwindelfreie.'},
{n:'Serra do Rio do Rastro',l:'Brasilien',a:'Tubarão',b:'São Joaquim',km:134,m:[4,5,6,7,8,9],weg:[[-28.47,-49.0],[-28.39,-49.397],[-28.39,-49.55],[-28.337,-49.637],[-28.294,-49.932]],k:'Nachts beleuchtete Serpentinen durch Schluchten. Busse und Lkw brauchen in den Kurven die ganze Breite.'}]},

50:{sg:0,r:'Amerika',t:'Der Highway nach Hana auf Hawaii',l:'USA',km:52,dauer:'1 bis 2 Tage',m:[4,5,6,7,8,9,10],zg:1,zeit:'Ganzjährig befahrbar. Die trockeneren Monate April bis Oktober sind mein Richtwert',
k:'Über 600 Kurven und 54 meist einspurige Brücken entlang der Regenwaldküste von Maui.',
hinweis:'Starker Regen kann Schlammlawinen auslösen. Höchstens 40 km/h, Einheimische vorbeilassen.',
tipp:'Um 8 Uhr losfahren, vorher in Kahului oder Paia volltanken. Wer in Hana übernachtet, kann auf dem Rückweg die restlichen Wasserfälle besuchen.',
stops:[['Twin Falls',20.912,-156.243],['Hana',20.758,-155.985]],
weg:[[20.912,-156.243],[20.86,-156.145],[20.758,-155.985]],
sim:[
{n:'Waimea Canyon Drive',l:'USA',a:'Waimea',b:'Pu’u o Kila Lookout',km:31,m:[4,5,6,7,8,9,10],weg:[[21.957,-159.67],[22.07,-159.66],[22.147,-159.63]],k:'Auf Kauai am "Grand Canyon des Pazifiks" entlang bis zum Aussichtspunkt.'},
{n:'Oahus Windward Coast',l:'USA',a:'Honolulu',b:'Kahuku',km:61,m:[4,5,6,7,8,9,10],weg:[[21.307,-157.858],[21.4,-157.74],[21.52,-157.837],[21.68,-157.95]],k:'Über den Pali Highway an die grüne Küste, vorbei an der Kualoa Ranch zu den Shrimp-Imbisswagen in Kahuku.'},
{n:'Chain of Craters Road',l:'USA',a:'Crater Rim Road',b:'Holei Sea Arch',km:64,kmt:'64 hin und zurück',m:[4,5,6,7,8,9,10],weg:[[19.43,-155.26],[19.295,-155.098],[19.43,-155.26]],k:'Durch erstarrte Lava am Kilauea hinunter zum Meer. Lavaströme können die Straße jederzeit verändern.'}]},

56:{sg:1,r:'Amerika',t:'Just for Kicks: Route 66',l:'USA',km:3940,m:[5,6,7,8,9],zeit:'Später Frühling, Sommer und früher Herbst. Im Sommer Unterkünfte vorab buchen',
k:'Die Mutter aller Straßen: von Chicago durch acht Bundesstaaten bis Los Angeles, mit Neonreklamen, Diners und Kuriositäten.',
tipp:'Navis leiten gern auf die Interstate um, besser hilft der EZ66 Guide for Travelers. Ab halbem Tank die nächste Tankstelle suchen.',
unsicher:'Die Linie zeigt den heutigen Straßenverlauf und folgt nicht überall der alten Route 66',
stops:[['Chicago',41.879,-87.624],['St. Louis',38.627,-90.199],['Tulsa',36.154,-95.99],['Amarillo',35.2,-101.83],['Albuquerque',35.084,-106.65],['Seligman',35.326,-112.877],['Los Angeles',34.01,-118.496]],
weg:[[41.879,-87.624],[39.8,-89.65],[38.627,-90.199],[37.209,-93.29],[36.154,-95.99],[35.468,-97.516],[35.2,-101.83],[35.687,-105.938],[35.084,-106.65],[35.198,-111.651],[35.326,-112.877],[35.19,-114.053],[34.9,-117.02],[34.01,-118.496]],
sim:[
{n:'Overseas Highway',l:'USA',a:'Key Largo',b:'Key West',km:182,m:[12,1,2,3,4,5],weg:[[25.087,-80.447],[24.714,-81.09],[24.555,-81.78]],k:'Über 42 Brücken durch die Florida Keys, darunter die Seven Mile Bridge. In der Hurrikansaison bedenken: Es gibt nur diese eine Straße.'},
{n:'Kancamagus Highway',l:'USA',a:'Conway',b:'Lincoln',km:56,m:[6,7,8,9,10],weg:[[43.979,-71.12],[44.046,-71.67]],k:'Panoramastraße durch die White Mountains, am schönsten zur Laubfärbung.'},
{n:'Route 6 in Massachusetts',l:'USA',a:'Provincetown',b:'Providence',km:192,m:[5,6,9,10],weg:[[42.058,-70.179],[41.776,-70.543],[41.64,-70.93],[41.824,-71.413]],k:'Über Cape Cod Richtung Rhode Island. Im Sommer oft Stau durch den Strandverkehr.'}]},

62:{sg:1,r:'Amerika',t:'Cool Runnings: Icefields Parkway',l:'Kanada',km:230,m:[9,10,11],zeit:'Das Buch empfiehlt den Spätherbst',
k:'Durch die Nationalparks Banff und Jasper, vorbei an Gletschern, türkisen Seen und Wasserfällen der Rocky Mountains.',
hinweis:'Bären und Elche an der Straße: Abstand halten und im Auto bleiben. Im Spätherbst mit Schnee und Winterverhältnissen rechnen.',
tipp:'Fernglas, Wanderschuhe und Picknick einpacken. Mit dem Snowcoach geht es aufs Columbia Icefield.',web:'www.icefieldsparkway.com',
stops:[['Lake Louise',51.425,-116.177],['Columbia Icefield',52.22,-117.22],['Jasper',52.873,-118.08]],
weg:[[51.425,-116.177],[51.67,-116.46],[51.97,-116.72],[52.22,-117.22],[52.664,-117.88],[52.873,-118.08]],
sim:[
{n:'Trollstigen',l:'Norwegen',a:'Åndalsnes',b:'Valldal',km:89,m:[6,7,8,9],mb:1,weg:[[62.567,7.687],[62.457,7.671],[62.298,7.262]],k:'Elf Haarnadelkurven zwischen Wasserfällen. Von Oktober bis Mitte Mai gesperrt.'},
{n:'Great Glen',l:'Schottland',a:'Glasgow',b:'Inverness',km:280,m:[4,5,6,7,8,9,10],weg:[[55.861,-4.25],[56.204,-4.71],[56.393,-4.619],[56.663,-5.0],[56.82,-5.105],[57.324,-4.442],[57.477,-4.224]],k:'Auf der A82 vorbei an Loch Lomond, Glen Coe, Ben Nevis und Loch Ness.'},
{n:'Alaska Highway',l:'Kanada, USA',a:'Dawson Creek',b:'Delta Junction',km:2232,m:[6,7,8,9],weg:[[55.76,-120.235],[58.805,-122.7],[60.063,-128.71],[60.72,-135.06],[60.753,-137.51],[63.336,-142.985],[64.038,-145.73]],k:'Heute durchgehend asphaltiert, aber mit wenigen, weit verstreuten Tankstellen. Wildnis und Wildtiere satt.'}]},

68:{sg:1,r:'Amerika',t:'Der Salar de Uyuni',l:'Bolivien, Chile',km:500,dauer:'3 bis 4 Tage',m:[5,6,7,8,9,10,11],zeit:'Mai bis November. Von Dezember bis April stehen Teile unter Wasser: schöner Spiegeleffekt, aber nicht überall befahrbar',piste:1,
k:'Über die größte Salzpfanne der Welt und durch das Hochland mit seinen Lagunen bis in die Atacamawüste.',
hinweis:'Selbst fahren geht nur mit eigenem Geländewagen, Mietwagenfirmen verbieten den Salar. Lebensmittel, Benzin, Wasser und mehrere Ersatzreifen mitnehmen.',
tipp:'Meist als geführte Tour. Erfahrung des Fahrers und Zustand des Fahrzeugs prüfen. Ab Uyuni sind Touren deutlich günstiger.',
stops:[['Uyuni',-20.46,-66.825],['Chiguana',-21.05,-67.95],['Reserva Eduardo Avaroa',-22.2,-67.78],['San Pedro de Atacama',-22.911,-68.2]],
weg:[[-20.46,-66.825],[-20.3,-66.94],[-20.243,-67.627],[-21.05,-67.95],[-22.2,-67.78],[-22.88,-67.8],[-22.911,-68.2]],
sim:[
{n:'Bonneville Flats',l:'USA',a:'Wendover',b:'Wendover',km:40,m:[7,8,9,10],piste:1,weg:[[40.737,-114.037],[40.762,-113.896],[40.82,-113.85],[40.762,-113.896],[40.737,-114.037]],k:'Salzwüste der Geschwindigkeitsrekorde. Vorhandenen Spuren folgen, Wasser und schlammige Ränder meiden, danach das Auto waschen.'},
{n:'Etosha-Pfanne',l:'Namibia',a:'Nehale lya Mpingana Gate',b:'Anderson Gate',km:193,m:[5,6,7,8,9,10],weg:[[-18.5,16.73],[-18.807,16.94],[-19.036,16.47],[-19.18,15.918],[-19.33,15.94]],k:'Am Südrand der Salzpfanne von Wasserloch zu Wasserloch, mit Löwen, Elefanten und Nashörnern. Die Pfanne selbst darf man nicht befahren.'},
{n:'Makgadikgadi Pans',l:'Botswana',a:'Maun',b:'Maun',km:483,m:[5,6,7,8,9,10],piste:1,weg:[[-19.983,23.417],[-20.206,25.24],[-20.47,24.51],[-19.983,23.417]],k:'Mit dem Geländewagen zu Salzpfannen und riesigen Baobabs. In der Regenzeit von November bis März kommen Zebraherden.'}]},

74:{sg:0,r:'Amerika',t:'An der brasilianischen Costa Verde',l:'Brasilien',km:555,m:[4,5,6,7,8,9,10],zg:1,zeit:'Das Buch nennt keine Reisezeit, warnt aber vor Schlammlawinen in den Regenmonaten. April bis Oktober ist mein Richtwert',
k:'Auf der BR-101 von Rio de Janeiro nach Santos, zwischen Regenwald und Traumstränden, mit dem Kolonialort Paraty.',
hinweis:'Viele Radarfallen: Das Schild "Fiscalização Eletrônica" kündigt sie an.',
tipp:'Übernachten in Paraty oder Picinguaba. Fischküche im Banana da Terra. Abstecher mit der Fähre auf die autofreie Ilha Grande.',web:'www.picinguaba.com',
stops:[['Rio de Janeiro',-22.907,-43.2],['Angra dos Reis',-23.007,-44.318],['Paraty',-23.22,-44.713],['Ubatuba',-23.434,-45.07],['São Sebastião',-23.8,-45.4],['Santos',-23.96,-46.33]],
weg:[[-22.907,-43.2],[-22.86,-43.78],[-23.007,-44.318],[-23.22,-44.713],[-23.434,-45.07],[-23.8,-45.4],[-23.85,-46.14],[-23.96,-46.33]],
sim:[
{n:'Eine venezianische Reise',l:'Italien',a:'Venedig',b:'Treviso',km:186,m:[4,5,6,9,10],weg:[[45.438,12.32],[45.407,11.876],[45.547,11.546],[45.8,11.914],[45.667,12.243]],k:'Villen am Brenta-Kanal, Giotto in Padua, Palladio in Vicenza und das Hügelstädtchen Asolo.'},
{n:'Haida Gwaii',l:'Kanada',a:'Skidegate',b:'Rose Spit',km:137,m:[6,7,8,9],weg:[[53.27,-132.0],[53.57,-131.94],[53.69,-132.18],[54.01,-132.14],[54.07,-131.79]],k:'Abgelegene Inseln mit Kultur der Haida, Wald und langem Sandstrand. Anreise mit der Fähre ab Prince Rupert, Mietwagen vorab buchen.'},
{n:'Die norditalienischen Seen',l:'Italien',a:'Stresa',b:'Bergamo',km:206,m:[4,5,6,9,10],weg:[[45.885,8.53],[46.06,8.697],[45.92,8.55],[45.91,8.617],[45.81,9.085],[45.987,9.262],[45.856,9.39],[45.695,9.67]],k:'Lago Maggiore und Comer See mit Fähre von Verbania nach Laveno, Bellagio und Como.'}]},

80:{sg:0,r:'Amerika',t:'Rund um Gaspésie in Québec',l:'Kanada',km:885,m:[5,6,7,8,9,10],zeit:'Frühling und Herbst für Vögel, Sommer für Livemusik und Kajakfahren mit Walen, Herbst zum Lachsfischen, Winter für Wintersport',
k:'Die Route 132 rund um die Halbinsel: Klippen, Fischerdörfer, der Forillon-Nationalpark und der Felsen Rocher Percé.',
hinweis:'Elche auf der Straße, vor allem im Herbst in der Dämmerung. Beim Campen Lebensmittel wegen Schwarzbären weit weg vom Zelt lagern.',
tipp:'Abstecher auf der Route 299 durch die Chic-Choc-Berge.',web:'www.tourisme-gaspesie.com',
stops:[['Sainte-Flavie',48.61,-68.23],['Amqui',48.465,-67.43],['New Richmond',48.16,-65.86],['Percé',48.524,-64.213],['Gaspé',48.83,-64.48],['Sainte-Flavie',48.61,-68.23]],
weg:[[48.61,-68.23],[48.465,-67.43],[47.97,-66.94],[48.16,-65.86],[48.524,-64.213],[48.83,-64.48],[48.99,-64.39],[49.124,-66.49],[48.85,-67.53],[48.61,-68.23]],
sim:[
{n:'Klondike Highway',l:'USA, Kanada',a:'Skagway',b:'Dawson City',km:715,m:[6,7,8,9],weg:[[59.458,-135.31],[60.166,-134.71],[60.72,-135.06],[62.09,-136.29],[64.06,-139.43]],k:'Auf den Spuren des Goldrauschs über den White Pass und Whitehorse in die Goldgräberstadt Dawson.'},
{n:'Viking Trail',l:'Kanada',a:'Deer Lake',b:'St. Anthony',km:489,m:[6,7,8,9],weg:[[49.17,-57.43],[49.59,-57.92],[50.71,-57.35],[51.595,-55.53],[51.37,-55.595]],k:'Neufundlands Westküste mit Fjorden, Eisbergen und einer Wikingersiedlung ganz im Norden.'},
{n:'Stewart-Cassiar Highway',l:'Kanada',a:'Kitwanga Junction',b:'Watson Lake',km:740,m:[6,7,8,9],weg:[[55.1,-128.08],[58.44,-130.02],[60.063,-128.71]],k:'Durch eine der einsamsten Gegenden British Columbias, mit Bären, Elchen und Geisterstädten.'}]},

86:{sg:2,r:'Amerika',t:'Auf der Carretera Austral',l:'Chile',km:1240,m:[10,11,12,1,2,3,4],zeit:'Oktober bis April',
k:'Von Puerto Montt durch Patagonien nach Villa O’Higgins, vorbei an Fjorden, Gletschern und Urwald.',
hinweis:'Es gibt oft Erdrutsche, also Zeitpuffer einplanen. Ersatzreifen, Wagenheber, Schlafsack, Lebensmittel und Wasser für eine Panne mitnehmen.',
tipp:'Ein Geländewagen ist nicht nötig, viel Bodenfreiheit schon. Drei Fähren am Anfang, in der Hochsaison vorab buchen. Wer Zeit sparen will, fliegt nach Balmaceda und startet in Coyhaique.',
stops:[['Puerto Montt',-41.47,-72.94],['Villa Santa Lucía',-43.41,-72.37],['Coyhaique',-45.571,-72.068],['Tortel',-47.8,-73.53],['Villa O’Higgins',-48.467,-72.56]],
weg:[[-41.47,-72.94],[-41.96,-72.43],[-42.56,-72.6],[-42.917,-72.71],[-43.41,-72.37],[-45.571,-72.068],[-46.62,-72.67],[-47.254,-72.573],[-47.8,-73.53],[-48.467,-72.56]],
sim:[
{n:'Dempster Highway',l:'Kanada',a:'Dawson City',b:'Inuvik',km:736,m:[6,7,8,9],piste:1,weg:[[64.06,-139.43],[66.37,-136.72],[67.437,-134.88],[68.36,-133.72]],k:'Schotterstraße über den Polarkreis. Geländewagen, zwei Ersatzreifen, voller Tank und Lebensmittel, unterwegs gibt es praktisch kein Telefonnetz.'},
{n:'Highway 500',l:'Malaysia',a:'Kota Kinabalu',b:'Tambunan',km:75,m:[1,2,3,4],weg:[[5.98,116.073],[5.775,116.34],[5.67,116.36]],k:'Steile Serpentinen durch den Dschungel Borneos auf 1800 m, unterwegs das Zentrum für die Riesenblume Rafflesia.'},
{n:'Uluru und Red Centre',l:'Australien',a:'Uluru',b:'Tyler Pass Lookout',km:1224,m:[4,5,6,7,8],mb:1,weg:[[-25.24,130.985],[-25.3,130.73],[-25.24,130.985],[-24.25,131.51],[-23.698,133.88],[-23.78,133.07],[-23.63,132.73],[-23.67,132.35]],k:'Uluru, Kata Tjuta, Kings Canyon und die Schluchten der West MacDonnell Ranges. Nur April bis August, sonst ist es unerträglich heiß.'}]},

92:{sg:1,r:'Amerika',t:'Durch die Calchaquí-Täler',l:'Argentinien',km:523,m:[6,7,8],zeit:'Juni bis August ist es trocken, nachts aber nahe dem Gefrierpunkt. Von Dezember bis März können schwere Regen Straßen unpassierbar machen',
k:'Rundtour ab Salta: über Cachi und eine skurrile Felslandschaft zu den Hochlagen-Weinbergen von Cafayate.',
tipp:'Übernachten in der Lehmziegel-Estancia La Merced del Alto bei Cachi oder zwischen Reben in Cafayate. Weißwein Torrontés probieren. Abstecher: Museum von James Turrell im Weingut Colomé.',
stops:[['Salta',-24.782,-65.423],['Cachi',-25.12,-66.165],['Cafayate',-26.073,-65.976],['Salta',-24.782,-65.423]],
weg:[[-24.782,-65.423],[-25.1,-65.53],[-25.12,-66.165],[-25.44,-66.31],[-25.68,-66.17],[-26.073,-65.976],[-25.46,-65.57],[-24.782,-65.423]],
sim:[
{n:'Central Otago',l:'Neuseeland',a:'Queenstown',b:'Wanaka',km:128,m:[11,12,1,2,3,4],weg:[[-45.031,168.662],[-45.038,169.2],[-45.09,169.16],[-44.84,169.41],[-44.7,169.13]],k:'Durch das Gibbston Valley und Bannockburn zu Pinot noir und Riesling aus sehr südlicher Lage.'},
{n:'Val d’Orcia',l:'Italien',a:'Montepulciano',b:'Radicofani',km:90,m:[4,5,6,9,10],weg:[[43.1,11.787],[43.078,11.679],[43.058,11.49],[43.004,11.617],[42.897,11.768]],k:'Toskanische Bilderbuchhügel mit Pienza, Brunello aus Montalcino und einer Burg zum Abschluss.'},
{n:'Willamette Valley',l:'USA',a:'Portland (Oregon)',b:'Eugene',km:180,m:[5,6,7,8,9,10],weg:[[45.515,-122.68],[45.21,-123.195],[44.565,-123.262],[44.052,-123.087]],k:'Oregons Pinot-noir-Tal zwischen Küste und Kaskadengebirge, mit vielen Farmen und Weingütern.'}]},

98:{sg:1,r:'Amerika',t:'Southern Utah National Park Rundweg',l:'USA',km:764,m:[10,11,12,1,2,3],zeit:'Nebensaison von Oktober bis März. Milde Tage, nachts empfindlich kalt',
k:'Vom Dead Horse Point quer durch Utahs Canyons: Canyonlands, Capitol Reef, Escalante, Bryce Canyon und Zion.',
hinweis:'Im Winter kann in den Höhenlagen Schnee liegen.',
tipp:'Zion Lodge Monate im Voraus reservieren. Einige Ziele erreicht man nur über unbefestigte Straßen, dafür einen Geländewagen mieten.',web:'www.zionlodge.com',
stops:[['Dead Horse Point',38.47,-109.74],['Capitol Reef (Torrey)',38.3,-111.42],['Escalante',37.77,-111.6],['Bryce Canyon',37.64,-112.17],['Zion',37.2,-112.987]],
weg:[[38.47,-109.74],[38.573,-109.55],[37.871,-109.343],[37.624,-109.478],[37.6,-109.98],[38.373,-110.714],[38.3,-111.42],[37.77,-111.6],[37.64,-112.17],[37.222,-112.684],[37.2,-112.987]],
sim:[
{n:'John Muir: Sierra Nevada',l:'USA',a:'Yosemite',b:'Sequoia National Park',km:418,m:[6,7,8,9,10],weg:[[37.745,-119.59],[37.328,-119.65],[36.74,-119.78],[36.74,-118.96],[36.79,-118.67],[36.74,-118.96],[36.565,-118.77]],k:'Drei Nationalparks mit Mammutbäumen und der Abfahrt in den Kings Canyon. In der kalten Jahreszeit viele Sperren und Schneekettenpflicht.'},
{n:'Stephen King: Maine',l:'USA',a:'Portland (Maine)',b:'Bangor',km:482,m:[6,7,8,9,10],weg:[[43.66,-70.256],[43.838,-69.506],[44.104,-69.109],[44.573,-68.795],[44.543,-68.42],[44.388,-68.204],[44.801,-68.778]],k:'Küstenstraße mit Leuchttürmen und Häfen bis in die Stadt des Horrorautors.'},
{n:'Jimmy Buffett: Florida Keys',l:'USA',a:'Key Largo',b:'Key West',km:177,m:[12,1,2,3,4,5],weg:[[25.087,-80.447],[24.714,-81.09],[24.555,-81.78]],k:'Inselhüpfen auf den Spuren von Buffett und Hemingway. Von Juli bis November drohen Hurrikane.'}]},

104:{sg:0,r:'Amerika',t:'In den White Mountains',l:'USA',km:148,m:[6,7,8,9,10],zeit:'Ende September bis Mitte Oktober für die Laubfärbung (Hauptsaison), Sommer zum Wandern. Im Frühling ist es ruhig, aber vieles geschlossen',
k:'Durch New Hampshire über den Kancamagus Highway, vorbei an Schluchten, Wasserfällen und dem Mount Washington.',
tipp:'Kleidung in Schichten und feste Schuhe für Wanderungen. An manchen Parkplätzen braucht man einen Parkpass.',web:'www.visitwhitemountains.com',
stops:[['Conway',43.979,-71.12],['Lincoln',44.046,-71.67],['Bretton Woods',44.258,-71.44],['North Conway',44.054,-71.128]],
weg:[[43.979,-71.12],[44.046,-71.67],[44.14,-71.68],[44.27,-71.54],[44.258,-71.44],[44.218,-71.41],[44.078,-71.283],[44.054,-71.128]],
sim:[
{n:'Crooked Road',l:'USA',a:'Rocky Mount',b:'Breaks Interstate Park',km:531,m:[4,5,6,7,8,9,10],web:'www.myswva.org/tcr',weg:[[36.997,-79.892],[36.911,-80.32],[36.661,-80.924],[36.596,-82.188],[36.65,-82.43],[36.933,-82.629],[37.286,-82.296]],k:'Musikstraße durch Virginia mit Bluegrass, Jamsessions und dem Carter Family Fold.'},
{n:'Cajun Country',l:'USA',a:'New Orleans',b:'Lafayette',km:274,m:[3,4,5,10,11],weg:[[29.951,-90.072],[29.796,-90.823],[29.699,-91.207],[29.91,-91.9],[30.273,-91.9],[30.224,-92.02]],k:'Sümpfe, Alligatoren, die Tabasco-Fabrik auf Avery Island und Cajun-Musik in Lafayette.'},
{n:'Wilder Westen',l:'USA',a:'Wickenburg',b:'Flagstaff',km:241,m:[3,4,5,9,10,11],weg:[[33.968,-112.73],[34.54,-112.468],[34.749,-112.114],[34.87,-111.761],[35.198,-111.651]],k:'Cowboymuseen, die alte Bergbaustadt Jerome und die roten Felsen von Sedona.'}]},

110:{sg:0,r:'Amerika',t:'Der Pacific Coast Highway',l:'USA',km:1690,m:[7,8,9],zeit:'Juli bis September ist es trocken und sonnig, aber voller. Grauwale ziehen März bis Juni nach Norden und November bis Februar nach Süden',
k:'Von Seattle die Pazifikküste hinunter: wilde Strände, Oregons Klippen, Mammutbäume und zum Schluss die Golden Gate Bridge.',
tipp:'Fish and Chips beim Bowpicker in Astoria, einem umgebauten Trawler. Rustikal übernachten im Wildspring Guest Habitat in Port Orford.',web:'www.wildspring.com',
stops:[['Seattle',47.606,-122.332],['Forks',47.95,-124.385],['Astoria',46.188,-123.831],['Port Orford',42.746,-124.497],['Mendocino',39.307,-123.799],['San Francisco',37.775,-122.419]],
weg:[[47.606,-122.332],[48.118,-123.43],[47.95,-124.385],[46.976,-123.815],[46.188,-123.831],[44.637,-124.053],[42.746,-124.497],[40.802,-124.163],[39.307,-123.799],[38.333,-123.048],[37.775,-122.419]],
sim:[
{n:'Moderne Kunst',l:'Frankreich',a:'Menton',b:'Saint-Rémy-de-Provence',km:340,m:[4,5,6,9,10],weg:[[43.775,7.497],[43.7,7.266],[43.58,7.125],[43.529,5.447],[43.677,4.628],[43.789,4.832]],k:'Auf den Spuren von Cocteau, Matisse, Picasso, Cézanne und van Gogh durch Südfrankreich.'},
{n:'Okanagan Valley Tour',l:'Kanada',a:'Mission Hill',b:'Carmelis',km:35,m:[6,7,8,9],weg:[[49.84,-119.565],[49.88,-119.51],[49.835,-119.485],[49.78,-119.52]],k:'Genussroute am Okanagan Lake mit Weingütern, Lavendelfarm und Ziegenkäse.'},
{n:'Antike Wunder auf Sizilien',l:'Italien',a:'Palermo',b:'Taormina',km:592,m:[4,5,6,9,10],weg:[[38.116,13.361],[37.941,12.836],[37.311,13.577],[37.075,15.287],[37.502,15.087],[37.852,15.288]],k:'Griechische Tempel in Segesta und Agrigent, barockes Syrakus und das Theater von Taormina mit Blick zum Ätna.'}]},

116:{sg:1,r:'Amerika',ww:121,sp:122,t:'Von Havanna nach Viñales',l:'Kuba',km:180,m:[1,2,3,4,5],zeit:'Januar bis Mai, dann ist es warm und nicht so voll. Juli und August sind sehr heiß',
k:'Im Oldtimer vom Malecón an der Nordküste entlang zu den Tabakfeldern und Kalkfelsen des Valle de Viñales.',
tipp:'Mietwagen sind teuer und müssen lange vorab gebucht werden. In Havanna kann man auch einen Privatwagen mit Fahrer mieten. Abstecher: mit dem Schiff ab Palma Rubia zur Strandinsel Cayo Levisa.',
stops:[['Havanna',23.136,-82.359],['Bahía Honda',22.906,-83.16],['Palma Rubia',22.86,-83.45],['Viñales',22.616,-83.707]],
weg:[[23.136,-82.359],[22.99,-82.75],[22.906,-83.16],[22.83,-83.45],[22.616,-83.707]],
sim:[
{n:'Die Loireschlösser',l:'Frankreich',a:'Chinon',b:'Chambord',km:225,m:[4,5,6,9,10],weg:[[47.167,0.24],[47.259,0.466],[47.326,0.406],[47.34,0.514],[47.325,1.07],[47.413,0.984],[47.5,1.458],[47.586,1.331],[47.616,1.517]],k:'Neun der bekanntesten Schlösser, darunter Azay-le-Rideau, Villandry, Chenonceau und Amboise.'},
{n:'Weinregion La Rioja',l:'Spanien',a:'Logroño',b:'Logroño',km:160,m:[5,6,9,10],weg:[[42.466,-2.445],[42.554,-2.584],[42.516,-2.618],[42.544,-2.786],[42.576,-2.848],[42.44,-2.953],[42.326,-2.865],[42.417,-2.733],[42.466,-2.445]],k:'Rundtour zu Bodegas, dem Weinmuseum in Briones, Laguardia und Frank Gehrys Hotel in Elciego.'},
{n:'Römische Provence',l:'Frankreich',a:'Nîmes',b:'Vaison-la-Romaine',km:205,m:[4,5,6,9,10],weg:[[43.838,4.36],[43.677,4.628],[43.774,4.832],[43.947,4.535],[44.138,4.808],[44.242,5.075]],k:'Arenen, Theater und Aquädukte: Nîmes, Arles, Glanum, der Pont du Gard und Orange.'}]},

124:{sg:0,r:'Amerika',t:'In den Appalachen',l:'USA',km:924,m:[9,10,11],zeit:'Herbst, die Laubfärbung beginnt gegen Ende September',
k:'Über Skyline Drive und Blue Ridge Parkway durch die Wälder von Virginia und North Carolina bis zu den Great Smoky Mountains.',
tipp:'Gemütliches Tempo einplanen. Am Ende lohnt der Abstecher nach Asheville mit seiner Musik- und Kunstszene. Architektonisch besonders ist das Linn Cove Viaduct am Grandfather Mountain.',web:'www.blueridgeparkway.org',
stops:[['Front Royal',38.904,-78.198],['Rockfish Gap',38.033,-78.859],['Linn Cove Viaduct',36.09,-81.814],['Cherokee',35.5,-83.3]],
weg:[[38.904,-78.198],[38.66,-78.32],[38.52,-78.437],[38.033,-78.859],[37.55,-79.37],[37.22,-79.87],[36.75,-80.41],[36.44,-81.0],[36.09,-81.814],[35.73,-82.28],[35.36,-82.79],[35.5,-83.3]],
sim:[
{n:'Caves Road',l:'Australien',a:'Cape Naturaliste',b:'Cape Leeuwin',km:111,m:[9,10,11,12,1,2,3,4],weg:[[-33.538,115.02],[-33.645,115.03],[-33.86,115.02],[-33.96,115.03],[-34.23,115.06],[-34.374,115.136]],k:'Zwischen zwei Leuchttürmen durch Eukalyptuswälder, vorbei an Höhlen und Stränden in Westaustralien.'},
{n:'Natchez Trace Parkway',l:'USA',a:'Natchez',b:'Nashville',km:715,m:[4,5,6,9,10,11],weg:[[31.56,-91.403],[32.34,-90.32],[33.33,-89.25],[34.32,-88.71],[34.84,-87.95],[35.53,-87.47],[35.97,-87.07],[36.163,-86.781]],k:'Langer, schmaler Nationalpark auf einem alten Bisonpfad. Tempolimit 80 km/h, vor Beginn tanken.'},
{n:'Deutsche Alleenstraße',l:'Deutschland',a:'Dessau-Roßlau',b:'Dessau-Roßlau',km:868,m:[4,5,6,7,8,9,10],weg:[[51.836,12.246],[51.789,11.141],[51.906,10.43],[51.209,10.458],[50.978,11.029],[50.98,11.329],[51.05,13.74],[51.34,12.373],[51.836,12.246]],k:'Rundkurs über Quedlinburg, Goslar, Erfurt, Weimar, Dresden und Leipzig, meist unter Alleebäumen.'}]},

130:{sg:0,r:'Amerika',t:'Cabot Trail auf der Kap-Breton-Insel',l:'Kanada',km:297,m:[6,7,8,9,10],zeit:'Juni bis Oktober. Im Herbst bunte Wälder und das Festival Celtic Colours',
k:'Rundkurs in Nova Scotia zwischen Klippen, Hochland und Fischerdörfern, mit Walen, Elchen und gälischer Musik.',
tipp:'Fischfrikadellen im Rusty Anchor probieren, Übernachten in der Keltic Lodge bei Ingonish. Wanderung zum Sonnenuntergang: Skyline Trail.',web:'kelticlodge.ca',
stops:[['Baddeck',46.1,-60.754],['Ingonish Beach',46.64,-60.41],['Cape North',46.88,-60.52],['Pleasant Bay',46.83,-60.8],['Chéticamp',46.63,-61.01],['Margaree Forks',46.335,-61.095],['Baddeck',46.1,-60.754]],
weg:[[46.1,-60.754],[46.21,-60.6],[46.64,-60.41],[46.88,-60.52],[46.83,-60.8],[46.63,-61.01],[46.335,-61.095],[46.1,-60.754]],
sim:[
{n:'Pilgrim Trail',l:'USA',a:'Provincetown',b:'Salem',km:217,m:[5,6,7,8,9,10],weg:[[42.058,-70.179],[41.759,-70.494],[41.958,-70.667],[42.36,-71.058],[42.519,-70.896]],k:'Auf den Spuren der Pilgerväter von Cape Cod über Plymouth und Boston in die Hexenstadt Salem.'},
{n:'Im Schatten des Vesuvs',l:'Italien',a:'Neapel',b:'Sorrent',km:90,m:[4,5,6,9,10],weg:[[40.852,14.268],[40.806,14.348],[40.828,14.428],[40.749,14.485],[40.626,14.376]],k:'Herculaneum, Auffahrt zum Vulkan, Pompeji und die Küstenstraße nach Sorrent.'},
{n:'Deutsche Burgenstraße',l:'Deutschland',a:'Mannheim',b:'Bayreuth',km:600,m:[4,5,6,7,8,9,10],weg:[[49.487,8.466],[49.41,8.71],[49.28,9.13],[49.142,9.21],[49.377,10.179],[49.452,11.077],[49.892,10.887],[50.259,10.964],[49.945,11.571]],k:'Eine Burg nach der anderen: Heidelberg, Guttenberg, Rothenburg, Nürnberg, Bamberg und Coburg.'}]},

136:{sg:1,r:'Amerika',t:'Going to the Sun im Glacier National Park',l:'USA',km:80.5,dauer:'1 Tag',m:[7,8,9,10],zeit:'Nur von Ende Juni oder Anfang Juli bis Mitte Oktober geöffnet, je nach Schnee',
k:'Schmale Panoramastraße in Montana, die sich an Felswänden entlang durch ein Gletschertal zum Pass hinaufzieht.',
hinweis:'Vorher auf nps.gov/glac prüfen, ob die Straße offen ist. Unterwegs gibt es keine Tankstelle. Viel Verkehr und fast immer Baustellen.',
tipp:'Reine Fahrzeit 2 Stunden, mit Pausen und kurzen Wanderungen 4. Von Westen nach Osten fahren, so wirkt die Landschaft am besten. Übernachten in der historischen Lake McDonald Lodge.',web:'www.nps.gov/glac',
stops:[['West Glacier',48.496,-113.981],['Logan Pass',48.696,-113.718],['St. Mary',48.744,-113.428]],
weg:[[48.496,-113.981],[48.617,-113.878],[48.742,-113.8],[48.696,-113.718],[48.744,-113.428]],
sim:[
{n:'Four Corners Cruise',l:'USA',a:'Las Vegas',b:'Red Rock Canyon',km:2980,m:[4,5,9,10],weg:[[36.17,-115.14],[36.45,-114.52],[37.2,-112.99],[36.91,-111.46],[36.98,-110.1],[37.23,-108.49],[37.275,-107.88],[35.687,-105.938],[35.084,-106.65],[35.198,-111.651],[36.06,-112.14],[35.19,-114.053],[36.135,-115.427]],k:'Große Südwestrunde durch fünf Staaten: Zion, Horseshoe Bend, Monument Valley und Grand Canyon.'},
{n:'The Hogback',l:'USA',a:'Torrey',b:'Escalante',km:112,m:[5,6,9,10],weg:[[38.3,-111.42],[38.02,-111.33],[37.908,-111.424],[37.77,-111.6]],k:'Utahs Route 12 über einen 2750 m hohen Pass und einen schmalen Felskamm ohne viele Haltebuchten. Am Pass liegt oft Schnee.'},
{n:'Fantastic Canyon Voyage',l:'USA',a:'Wickenburg',b:'Grand Canyon Village',km:459,m:[3,4,5,9,10,11],mb:1,weg:[[33.968,-112.73],[34.54,-112.468],[34.749,-112.114],[34.739,-112.01],[34.87,-111.761],[35.198,-111.651],[36.055,-112.14]],k:'Wildwestorte Prescott und Jerome, Wein in Cottonwood und rote Felsen bis zum Grand Canyon.'}]},

142:{sg:0,r:'Amerika',t:'Auf leisen Sohlen durch das Napa Valley',l:'USA',km:251,m:[4,5,6,9,10],zg:1,zeit:'Das Buch nennt keine Reisezeit. Frühling und Herbst sind mein Richtwert',
k:'Mit dem Elektroauto von San Francisco durch die Weinberge bis nach Calistoga und zurück, geplant nach Ladestationen.',
tipp:'Ladestopps vorab planen, zum Beispiel mit PlugShare. Die Angaben im Buch zu Preisen, Reichweiten und Steckern sind von früher.',
stops:[['San Francisco',37.775,-122.419],['Napa',38.297,-122.286],['Calistoga',38.579,-122.58],['San Francisco',37.775,-122.419]],
weg:[[37.775,-122.419],[37.87,-122.3],[38.104,-122.236],[38.297,-122.286],[38.44,-122.36],[38.579,-122.58],[38.505,-122.47],[38.297,-122.286],[38.104,-122.236],[37.775,-122.419]],
sim:[
{n:'Von Boston nach New York',l:'USA',a:'Boston',b:'New York',km:345,m:[5,6,7,8,9,10],weg:[[42.36,-71.058],[41.49,-71.313],[41.764,-72.685],[40.754,-73.98]],k:'Über die Schindelhäuser von Newport und das Haus von Mark Twain in Hartford, gut mit dem Elektroauto machbar.'},
{n:'Wein und Wale in Westaustralien',l:'Australien',a:'Perth',b:'Augusta',km:320,m:[6,7,8],mb:1,weg:[[-31.95,115.86],[-32.53,115.72],[-33.327,115.64],[-33.645,115.345],[-33.955,115.075],[-34.316,115.16]],k:'Elektro-Küstenroute südlich von Perth durch die Weinregion Margaret River. Wale vor Augusta von Juni bis August.'},
{n:'Rundtour auf Mallorca',l:'Spanien',a:'Palma',b:'Palma',km:300,m:[4,5,6,9,10],weg:[[39.57,2.65],[39.51,2.5],[39.58,2.42],[39.71,2.622],[39.766,2.715],[39.77,3.02],[39.57,3.21],[39.43,3.02],[39.57,2.65]],k:'Durch die Serra de Tramuntana über Sóller, dann durch die Weinebene zu den Stränden im Osten.'}]},

148:{sg:0,r:'Amerika',t:'Highway 61',l:'USA',km:689,m:[3,4,5,9,10],zeit:'Von Frühjahr bis Herbst ist am meisten los, Juni bis August kann es extrem heiß und schwül sein',
k:'Der Blues Highway von Memphis durchs Mississippi-Delta nach New Orleans, vorbei an den Geburtsorten von Blues, Soul und Rock ’n’ Roll.',
tipp:'Livemusik gibt es meist am Wochenende, in New Orleans täglich. Hotels in Memphis und New Orleans früh buchen. Abstecher: Elvis’ Geburtsort Tupelo oder Lafayette für Cajun- und Zydeco-Musik.',
stops:[['Memphis',35.15,-90.049],['Clarksdale',34.2,-90.571],['Tupelo (Abstecher)',34.258,-88.703,0],['Natchez',31.56,-91.403],['New Orleans',29.951,-90.072]],
weg:[[35.15,-90.049],[34.2,-90.571],[33.41,-91.06],[32.353,-90.878],[31.56,-91.403],[30.451,-91.187],[29.951,-90.072]],
sim:[
{n:'Guča-Festival',l:'Serbien',a:'Belgrad',b:'Guča',km:158,m:[8],mb:1,weg:[[44.787,20.457],[44.27,19.89],[43.891,20.35],[43.777,20.226]],k:'Von Belgrad zum kostenlosen Trompetenfestival, das jeden August stattfindet.'},
{n:'Beatlestour',l:'England',a:'Liverpool',b:'Liverpool',km:50,ca:1,dauer:'1 Tag',m:[4,5,6,7,8,9,10],unsicher:'Länge teils verdeckt, "50 Kilometer" lesbar',weg:[[53.4,-2.992],[53.407,-2.987],[53.386,-2.919],[53.38,-2.884],[53.377,-2.881],[53.353,-2.88],[53.4,-2.992]],k:'Penny Lane, Strawberry Field, Cavern Club und die Elternhäuser der Band.'},
{n:'Flamencoroute',l:'Spanien',a:'Sevilla',b:'Granada',km:353,m:[3,4,5,9,10,11],weg:[[37.389,-5.984],[37.888,-4.779],[37.177,-3.599]],k:'Flamenco live in Sevilla, Córdoba und den Höhlen von Granada.'}]},

156:{sg:1,r:'Asien',t:'Von Thimphu nach Gangtey',l:'Bhutan',km:130,dauer:'1 Tag',m:[3,4,5,10,11],zg:1,zeit:'Das Buch nennt keine Reisezeit, beschreibt aber Erdrutsche nach dem Monsunregen. Frühling und Herbst sind mein Richtwert',
k:'Über die wichtigste Fernstraße Bhutans ins Hochtal Phobjikha. Klingt kurz, kann aber bis zu acht Stunden dauern.',
hinweis:'Erdrutsche können die Straße sperren. Laut Buch bekommt jeder Besucher Fahrer und Reiseführer zugeteilt, dazu kommt eine tägliche Abgabe. Aktuelle Einreiseregeln vorher prüfen.',
tipp:'Die Gangtey Lodge bietet einen Panoramablick aufs Tal.',web:'www.tourism.gov.bt',
stops:[['Thimphu',27.472,89.639],['Wangdue Phodrang',27.487,89.899],['Gangtey',27.476,90.18]],
weg:[[27.472,89.639],[27.49,89.75],[27.487,89.899],[27.476,90.18]],
sim:[
{n:'Milford Sound',l:'Neuseeland',a:'Te Anau',b:'Milford Sound',km:120,m:[11,12,1,2,3,4],weg:[[-45.415,167.718],[-44.826,168.117],[-44.672,167.926]],k:'Am See entlang, durch das Eglinton Valley und den Homer-Tunnel hinunter zum Fjord.'},
{n:'Katalanische Pyrenäen',l:'Spanien, Frankreich',a:'Olot',b:'Les Angles',km:138,m:[5,6,7,8,9,10],weg:[[42.181,2.489],[42.22,2.551],[42.2,2.19],[42.305,2.168],[42.432,1.928],[42.464,1.981],[42.577,2.075]],k:'Vom Vulkangebiet Garrotxa über enge Bergstraßen, mit der spanischen Enklave Llívia mitten in Frankreich.'},
{n:'Route des Grandes Alpes',l:'Frankreich',a:'Thonon-les-Bains',b:'Menton',km:684,m:[6,7,8,9,10],mb:1,weg:[[46.371,6.479],[46.06,6.58],[45.618,6.77],[45.448,6.98],[45.2,6.67],[45.064,6.408],[44.899,6.643],[44.387,6.653],[43.878,7.447],[43.775,7.497]],k:'Sechzehn Alpenpässe vom Genfer See bis ans Mittelmeer, darunter der Galibier. Meist von Juni bis Oktober offen.'}]},

162:{sg:2,r:'Asien',t:'Von Srinagar nach Manali',l:'Indien',km:910,ca:1,m:[6,7,8,9],zeit:'Der Pass Zoji La ist meist von März bis November offen, die Strecke Leh - Manali aber von Oktober bis Mai meist gesperrt. Bleiben Juni bis September',
unsicher:'Länge aus unscharfem Foto (rund 434 + 470 bis 480 km)',
k:'Über einige der höchsten befahrbaren Pässe der Welt durch Kaschmir und Ladakh.',
hinweis:'Große Höhe und wenige Tankstellen (Srinagar, Sonamarg, Kargil, Mulbekh, Leh, Karu, Tandi, Manali). Genug Wasser oder Wasserreinigungstabletten mitnehmen. Vorher die Sicherheitslage in Kaschmir prüfen.',
tipp:'Hotels in Kargil, Zeltlager in Sarchu, unterwegs einfache Lokale.',
stops:[['Srinagar',34.084,74.797],['Kargil',34.557,76.126],['Leh',34.164,77.585],['Sarchu',32.91,77.58],['Manali',32.24,77.19]],
weg:[[34.084,74.797],[34.28,75.47],[34.557,76.126],[34.164,77.585],[33.83,77.81],[32.91,77.58],[32.571,77.03],[32.24,77.19]],
sim:[
{n:'The Old Telegraph Track',l:'Australien',a:'Cairns',b:'The Tip, Cape York',km:1000,ca:1,m:[5,6,7,8,9,10,11],mb:1,piste:1,weg:[[-16.92,145.77],[-15.47,145.25],[-15.56,144.45],[-13.94,143.2],[-12.14,142.62],[-10.89,142.39],[-10.69,142.53]],k:'Harte Piste zum nördlichsten Punkt des Kontinents, nur in der Trockenzeit befahrbar. Flussdurchfahrten mit Salzwasserkrokodilen. Nur mit echtem Geländewagen, Reservekanister und Wasser.'},
{n:'Ruta 40',l:'Argentinien',a:'Punta Loyola',b:'La Quiaca',km:5000,ca:1,m:[10,11,12,1,2,3],weg:[[-51.6,-69.02],[-50.34,-72.26],[-46.59,-70.93],[-42.91,-71.32],[-41.133,-71.31],[-38.9,-70.07],[-32.89,-68.84],[-29.16,-67.5],[-26.07,-65.98],[-24.22,-66.32],[-22.1,-65.59]],k:'Die Anden entlang durch das ganze Land. Im Süden oft Schotter und Hunderte Kilometer ohne Ort.'},
{n:'White Rim Road',l:'USA',a:'Potash Road / Shafer Trail',b:'Mineral Bottom Road',km:161,m:[4,5,9,10],piste:1,weg:[[38.452,-109.795],[38.38,-109.79],[38.31,-109.83],[38.27,-109.92],[38.34,-110.0],[38.44,-110.01],[38.526,-109.995]],k:'Schotterpiste am Klippenrand im Canyonlands National Park, nur für Geländewagen und Mountainbikes. Zeltplätze ja, Trinkwasser nein.'}]},

168:{sg:2,r:'Asien',t:'Auf den Spuren Ho Chi Minhs',l:'Vietnam',km:1887,m:[3,4,5,6,7,8,9],zeit:'März bis September',
k:'Auf der wenig befahrenen Ho-Chi-Minh-Straße durchs gebirgige Hinterland von Süd nach Nord. Im Buch mit dem Motorrad gefahren.',
hinweis:'Das Truong-Son-Gebirge hat sein eigenes Wetter: Regenkleidung und gute Landkarte mitnehmen, auf dem Motorrad auch Helm und Schutzkleidung. Vorab klären, ob der eigene Führerschein in Vietnam gilt.',
tipp:'Einfache, saubere Hotels in fast allen Städten und Dörfern. Lohnender Halt: die Höhlen von Phong Nha.',web:'www.offroadvietnam.com',
stops:[['Ho-Chi-Minh-Stadt',10.776,106.7],['Pleiku',13.98,108.0],['Hue',16.463,107.59],['Phong Nha',17.59,106.28],['Vinh',18.68,105.68],['Hanoi',21.028,105.834]],
weg:[[10.776,106.7],[12.667,108.04],[13.98,108.0],[15.44,107.79],[16.05,108.2],[16.463,107.59],[17.59,106.28],[18.68,105.68],[21.028,105.834]],
sim:[
{n:'Che Guevara in Argentinien',l:'Argentinien, Chile',a:'Rosario',b:'Santiago',km:2446,m:[10,11,12,1,2,3],weg:[[-32.95,-60.64],[-36.62,-64.29],[-38.95,-68.06],[-41.133,-71.31],[-40.574,-73.134],[-33.45,-70.667]],k:'Der Motorradteil von Ches Reise von 1952: durch Weideland nach Bariloche und über die Anden nach Santiago.'},
{n:'Lee gegen Grant',l:'USA',a:'Fredericksburg',b:'Petersburg',km:300,m:[4,5,6,9,10],weg:[[38.303,-77.461],[38.318,-77.73],[38.2,-77.589],[37.59,-77.287],[37.228,-77.402]],k:'Schlachtfelder der Offensive von 1864 im Amerikanischen Bürgerkrieg, quer durch Virginia.'},
{n:'Von Dili nach Balibo',l:'Osttimor',a:'Dili',b:'Balibo',km:270,m:[5,6,7,8,9,10],piste:1,weg:[[-8.556,125.56],[-8.752,125.397],[-8.99,125.22],[-8.97,125.042]],k:'Raue Bergstraße, nur mit Enduro oder Geländewagen. Vorher den Rat von Einheimischen einholen. Am Ziel ein altes portugiesisches Fort.'}]},

174:{sg:2,r:'Asien',t:'Die Kathmandu-Schleife',l:'Nepal',km:700,ca:1,dauer:'4 Tage',m:[10,11,3,4],zeit:'Oktober bis November und März bis April',
k:'Von Kathmandu über das Bergdorf Bandipur und Pokhara ins Tiefland zu den Nashörnern von Chitwan und über alte Passstraßen zurück.',
hinweis:'Der Prithvi Highway gilt als stark befahren und gefährlich. Mit Straßensperren und Staus rechnen.',
tipp:'Dorfhotels in Bandipur und Tansen, Safarihotels in Sauraha. Gegessen wird in einfachen Dhabas am Straßenrand. Werkstätten flicken unterwegs platte Reifen.',
stops:[['Kathmandu',27.709,85.32],['Bandipur',27.938,84.407],['Begnastal',28.165,84.1],['Tansen',27.867,83.547],['Sauraha',27.585,84.495],['Kathmandu',27.709,85.32]],
weg:[[27.709,85.32],[27.855,84.558],[27.938,84.407],[28.165,84.1],[28.21,83.985],[27.867,83.547],[27.7,83.45],[27.7,84.43],[27.585,84.495],[27.428,85.03],[27.605,85.09],[27.73,85.12],[27.709,85.32]],
sim:[
{n:'Von Guwahati nach Tawang',l:'Indien',a:'Guwahati',b:'Tawang',km:488,dauer:'2 Tage',m:[4,5,10],weg:[[26.145,91.736],[27.013,92.645],[27.265,92.424],[27.503,92.105],[27.586,91.866]],k:'Vom Brahmaputra über den 4170 m hohen Sela-Pass zu einem riesigen buddhistischen Kloster. Genehmigung nötig, von November bis März oft abgeschnitten.'},
{n:'Über den Khardung La',l:'Indien',a:'Leh',b:'Hunder',km:127,m:[6,7,8,9],weg:[[34.164,77.585],[34.279,77.604],[34.51,77.7],[34.585,77.48]],k:'Über einen der höchsten befahrbaren Pässe der Welt (laut Buch 5359 m) ins Nubra-Tal mit Klöstern und Kamelen. Genehmigung nötig, Reisebüros in Leh besorgen sie.'},
{n:'Karakorum Highway',l:'Pakistan, China',a:'Gilgit',b:'Kashgar',km:933,m:[5,6,7,8,9,10,11,12],mb:1,weg:[[35.92,74.308],[36.32,74.66],[36.85,75.43],[37.775,75.23],[39.47,75.99]],k:'Alter Seidenstraßenabschnitt über den 4693 m hohen Khunjerab-Pass, offen Mai bis Dezember. In China ist eine Fahrerlaubnis schwer zu bekommen, viele reisen mit Bus oder Rad. Sicherheitslage vorher prüfen.'}]},

180:{sg:0,r:'Asien',t:'Südkorea: Von Norden nach Süden',l:'Südkorea',km:459,m:[5,9],zeit:'Mai und September. November bis März meiden, dann ist es kalt und es schneit',
k:'Von Seoul an die Ostküste und dann immer am Japanischen Meer entlang bis zur Hafenstadt Busan, über das historische Gyeongju.',
tipp:'In Seoul in einem traditionellen Hanok-Gasthaus übernachten. Unterwegs Meeresfrüchte und Strände, zum Beispiel Gyeongpo bei Gangneung.',web:'www.visitkorea.or.kr',
stops:[['Seoul',37.566,126.978],['Gangneung',37.752,128.876],['Gyeongju',35.856,129.225],['Busan',35.106,129.032]],
weg:[[37.566,126.978],[37.752,128.876],[36.993,129.4],[36.415,129.365],[36.019,129.343],[35.856,129.225],[35.106,129.032]],
sim:[
{n:'Rundfahrt auf Jeju',l:'Südkorea',a:'Jeju-si',b:'Jeju-si',km:181,dauer:'2 bis 3 Tage',m:[4,5,6,9,10],weg:[[33.499,126.531],[33.458,126.93],[33.253,126.56],[33.25,126.41],[33.41,126.265],[33.499,126.531]],k:'Küstenring um die Vulkaninsel, bekannt für Strände und die Taucherinnen Haenyeo.'},
{n:'Von Busan nach Gwangju',l:'Südkorea',a:'Busan',b:'Gwangju',km:203,m:[4,5,6,9,10],weg:[[35.18,129.075],[35.197,128.57],[35.18,128.108],[34.95,127.487],[35.16,126.852]],k:'Durch den Süden des Landes, mit Abstechern zu Stränden, von der Hafenstadt in die Kunststadt.'},
{n:'Küstenstraße Baeksu',l:'Südkorea',a:'Giryong-ri',b:'Sukgumi-maeul',km:17,m:[4,5,6,9,10],unsicher:'Lage ungefähr',weg:[[35.265,126.335],[35.31,126.355],[35.345,126.395]],k:'Kurze Panoramastraße (Nr. 77) im Südwesten mit Klippen, Stränden und vielen vorgelagerten Inseln.'}]},

188:{sg:1,r:'Europa',t:'Der windige, wilde Weg am Atlantik',l:'Irland',km:2600,m:[4,5,6,7,8,9,10],zeit:'April bis Oktober, dann regnet es etwas weniger',
k:'Der Wild Atlantic Way: die ganze irische Westküste von Donegal bis Kinsale, jede Halbinsel inklusive.',
tipp:'Regenjacke, Gummistiefel und Wanderschuhe einpacken. Frische Meeresfrüchte gibt es in Pubs und an Imbisswagen.',web:'www.thewildatlanticway.com',
stops:[['Inishowen (Malin Head)',55.38,-7.37],['Céide Fields',54.308,-9.456],['Galway',53.27,-9.05],['Cliffs of Moher',52.972,-9.426],['Dingle',52.14,-10.27],['Kinsale',51.706,-8.522]],
weg:[[55.38,-7.37],[55.03,-7.65],[55.276,-7.635],[55.183,-7.97],[54.95,-8.36],[54.709,-8.727],[54.654,-8.11],[54.27,-8.476],[54.308,-9.456],[54.225,-9.99],[53.975,-10.085],[53.8,-9.52],[53.489,-10.02],[53.27,-9.05],[52.972,-9.426],[52.561,-9.93],[52.614,-9.385],[52.27,-9.7],[52.098,-10.45],[52.14,-10.27],[51.948,-10.22],[51.88,-9.583],[51.64,-10.045],[51.68,-9.45],[51.45,-9.81],[51.706,-8.522]],
sim:[
{n:'Pan-American Highway',l:'Peru',a:'Lima',b:'Tacna',km:1234,m:[4,5,6,7,8,9,10,11],weg:[[-12.046,-77.043],[-13.834,-76.25],[-14.829,-74.944],[-15.866,-74.247],[-17.194,-70.935],[-18.014,-70.253]],k:'Durch die Küstenwüste mit Nazca-Linien, Weingütern und den Islas Ballestas. Nur bei Tag fahren und bei jeder Gelegenheit volltanken.'},
{n:'Chapman’s Peak Drive',l:'Südafrika',a:'Hout Bay',b:'Noordhoek',km:9,m:[10,11,12,1,2,3,4],weg:[[-34.043,18.36],[-34.087,18.358],[-34.1,18.377]],k:'Mautstraße mit 114 Kurven in der Klippe über dem Atlantik. Bei sehr schlechtem Wetter gesperrt.'},
{n:'D-Day-Strände',l:'Frankreich',a:'Caen',b:'Utah Beach',km:142,m:[4,5,6,7,8,9,10],weg:[[49.183,-0.371],[49.335,-0.457],[49.34,-0.622],[49.276,-0.703],[49.37,-0.88],[49.415,-1.175]],k:'Landungsstrände, Museen und Soldatenfriedhöfe an der normannischen Küste.'}]},

194:{sg:1,r:'Europa',t:'Der Zauberring',l:'Island',km:1336,dauer:'10 bis 14 Tage',m:[5,6,7,8,9],zeit:'Mai und September sind ruhiger und günstiger, Juni bis August ist Hochsaison mit langen, hellen Tagen',
k:'Die Ringstraße einmal um Island, vorbei an Gletschern, Wasserfällen, schwarzem Sand und heißen Quellen.',
tipp:'Im Sommer lange im Voraus buchen. Bei nur einer Woche besser eine oder zwei Regionen aussuchen. Das eigene Auto kommt mit der Fähre ab Norddänemark mit. Die Buchkarte zeigt zusätzlich die Halbinsel Snæfellsnes.',
stops:[['Reykjavík',64.146,-21.942],['Akureyri',65.684,-18.1],['Egilsstaðir',65.267,-14.395],['Höfn',64.254,-15.208],['Vík',63.419,-19.006],['Reykjavík',64.146,-21.942]],
weg:[[64.146,-21.942],[64.538,-21.92],[65.66,-20.28],[65.684,-18.1],[65.64,-16.91],[65.267,-14.395],[64.254,-15.208],[63.79,-18.05],[63.419,-19.006],[63.933,-21.0],[64.146,-21.942]],
sim:[
{n:'Long Island',l:'USA',a:'Central Park',b:'Coney Island',km:429,dauer:'4 Tage',m:[5,6,7,8,9,10],weg:[[40.78,-73.96],[40.946,-73.07],[40.917,-72.662],[41.035,-71.945],[40.884,-72.39],[40.575,-73.98]],k:'Rundfahrt mit Stränden, Weinbergen und Villen bis Montauk und durch die Hamptons zurück.'},
{n:'Waiheke Island',l:'Neuseeland',a:'Auckland',b:'Te Whau Point',km:62,m:[11,12,1,2,3,4],weg:[[-36.848,174.763],[-36.81,175.025],[-36.783,175.01],[-36.79,175.09],[-36.79,175.155],[-36.83,175.06]],k:'Insel mit Weingütern und Stränden vor Auckland, erreichbar mit der Fähre.'},
{n:'Der lange Weg rundum',l:'Irland',a:'Dublin',b:'Ardmore',km:1300,dauer:'2 Wochen',m:[5,6,7,8,9],weg:[[53.35,-6.26],[54.597,-5.93],[54.997,-7.31],[54.27,-8.476],[53.489,-10.02],[53.27,-9.05],[51.898,-8.473],[51.952,-7.725]],k:'Gegen den Uhrzeigersinn um die Insel: Belfast, Sligo, Connemara, Galway und Cork.'}]},

200:{sg:0,r:'Europa',t:'Durch die Weinberge: Route des Vins d’Alsace',l:'Frankreich',km:170,m:[6,7,8,9,10,12],zeit:'Ganzjährig befahrbar. Das Buch hebt sommerliche Weinfeste, den Herbst und die Weihnachtsmärkte hervor',
k:'Elsässer Weinstraße durch Fachwerkdörfer, unter Burgen vorbei und mit vielen Weinkellern.',
tipp:'Zimmer in Chambres d’hôtes (Privatpensionen) vermitteln die Touristeninformationen. Besonders hübsch sind Ribeauvillé und Riquewihr, dazu die Hohkönigsburg.',web:'www.alsace-wine-route.com',
stops:[['Marlenheim',48.622,7.492],['Kintzheim',48.254,7.396],['Riquewihr',48.167,7.298],['Thann',47.809,7.102]],
weg:[[48.622,7.492],[48.463,7.482],[48.409,7.451],[48.325,7.427],[48.254,7.396],[48.195,7.319],[48.167,7.298],[48.042,7.306],[47.907,7.212],[47.809,7.102]],
sim:[
{n:'Dourotal',l:'Portugal',a:'Porto',b:'Miranda do Douro',km:358,dauer:'5 bis 7 Tage',m:[4,5,6,9,10],weg:[[41.15,-8.61],[41.163,-7.789],[41.19,-7.545],[41.25,-7.3],[41.09,-6.81],[41.496,-6.273]],k:'Terrassierte Weinberge über dem Fluss, Portweinkeller und der Aussichtspunkt Casal de Loivos.'},
{n:'Chiantiroute',l:'Italien',a:'Florenz',b:'Siena',km:71,m:[5,6],mb:1,weg:[[43.77,11.256],[43.584,11.317],[43.468,11.283],[43.318,11.331]],k:'Auf der SR222 durch Zypressen, Olivenhaine und Weinberge. Am schönsten im späten Frühling, wenn der Mohn blüht.'},
{n:'Lavaux-Weinberge',l:'Schweiz',a:'Lausanne',b:'Château de Chillon',km:40,m:[5,6,7,8,9,10],weg:[[46.52,6.633],[46.476,6.777],[46.46,6.843],[46.433,6.911],[46.414,6.927]],k:'Steile Weinterrassen über dem Genfer See, UNESCO-Welterbe.'}]},

206:{sg:1,r:'Europa',t:'Die drei Corniches an der Côte d’Azur',l:'Frankreich, Monaco',km:76,kmt:'72 bis 80',m:[5,6,9],zeit:'Mai, Juni und September, im Sommer ist viel Verkehr',
k:'Drei Panoramastraßen übereinander zwischen Nizza und Menton, vorbei an Monaco.',
tipp:'Badesachen einpacken. Schöner Abschluss ist ein Drink über dem Meer in Èze.',web:'www.frenchriviera-tourism.com',
stops:[['Nizza',43.7,7.266],['La Turbie',43.746,7.401],['Menton',43.775,7.497],['Monaco',43.738,7.424],['Èze',43.728,7.362]],
weg:[[43.7,7.266],[43.737,7.355],[43.746,7.401],[43.775,7.497],[43.752,7.478],[43.738,7.424],[43.728,7.362]],
sim:[
{n:'Mont-Blanc-Tunnel',l:'Schweiz, Frankreich, Italien',a:'Genf',b:'Aosta',km:135,m:[5,6,7,8,9,10],weg:[[46.204,6.143],[46.06,6.55],[45.923,6.87],[45.797,6.969],[45.737,7.315]],k:'Drei Länder und 11,6 km mautpflichtiger Tunnel unter dem höchsten Berg der Alpen.'},
{n:'Die Cevennen',l:'Frankreich',a:'St-Jean-du-Gard',b:'Viadukt von Millau',km:142,m:[4,5,6,9,10],mb:1,weg:[[44.105,3.885],[44.324,3.594],[44.363,3.41],[44.193,3.206],[44.098,3.078],[44.085,3.022]],k:'Auf den Spuren von R. L. Stevenson nach Florac und durch die Tarnschlucht. Im Juli und August drohen Staus.'},
{n:'Verdonschlucht',l:'Frankreich',a:'Moustiers-Ste-Marie',b:'Castellane',km:87,dauer:'1 Tag',m:[4,5,6,9,10],weg:[[43.847,6.222],[43.777,6.213],[43.768,6.3],[43.778,6.343],[43.745,6.35],[43.768,6.377],[43.847,6.513]],k:'Am Rand einer fast 1 km tiefen Schlucht entlang, mit der Aussichtsrunde Route des Crêtes.'}]},

212:{sg:0,r:'Europa',t:'Durchs Baltikum: Von Estland nach Litauen',l:'Estland, Lettland, Litauen',km:948,m:[6,7,8,9],zeit:'Am besten im Juni zur Sonnenwende, bis September ist an der Küste viel los',
k:'Von Tallinn über Riga und das einsame Kap Kolka bis zu den Dünen der Kurischen Nehrung.',
tipp:'Viel Natur zum Zelten, Campingausrüstung mitnehmen. Abstecher ab Tallinn in den Lahemaa-Nationalpark.',
stops:[['Tallinn',59.437,24.754],['Pärnu',58.385,24.497],['Riga',56.949,24.105],['Kolka',57.747,22.59],['Klaipėda',55.71,21.13],['Nida',55.303,21.006]],
weg:[[59.437,24.754],[58.385,24.497],[57.313,25.275],[57.153,24.853],[56.949,24.105],[57.747,22.59],[57.39,21.56],[56.89,21.18],[56.505,21.01],[55.71,21.13],[55.303,21.006]],
sim:[
{n:'Normandie und Bretagne',l:'Frankreich',a:'Caen',b:'Saint-Malo',km:293,m:[5,6,7,8,9],weg:[[49.183,-0.371],[49.34,-0.622],[49.37,-0.88],[49.409,-1.317],[48.838,-1.597],[48.636,-1.511],[48.649,-2.026]],k:'Orte und Friedhöfe des Zweiten Weltkriegs, der Mont-Saint-Michel und die alte Hafenstadt Saint-Malo.'},
{n:'Der amerikanische Süden',l:'USA',a:'Charleston',b:'Gettysburg',km:1062,m:[4,5,6,9,10],weg:[[32.777,-79.931],[37.541,-77.436],[39.475,-77.745],[39.831,-77.231]],k:'Schauplätze des Bürgerkriegs von Fort Sumter über Richmond bis Gettysburg.'},
{n:'Schottland',l:'Schottland',a:'Stirling',b:'Inverness',km:377,m:[5,6,7,8,9],weg:[[56.117,-3.937],[56.393,-4.619],[56.663,-5.0],[56.82,-5.105],[57.478,-4.092],[57.477,-4.224]],k:'Schlachtfelder und Highlands: Wallace Monument, Glencoe und Culloden.'}]},

218:{sg:0,r:'Europa',t:'Auf der Adria-Magistrale in Kroatien',l:'Kroatien',km:593,m:[5,6,9,10],zeit:'Mai und Juni sowie September und Oktober, also in der Nebensaison',
k:'Die ganze kroatische Küste hinunter, zwischen Dinarischen Alpen und Inseln, über Zadar bis Dubrovnik.',
tipp:'Von Norden nach Süden fahren, dann liegt das Meer mit der Abendsonne rechts. Privatzimmer erkennt man an Schildern mit "Sobe". Wein, Olivenöl und Honig direkt an der Straße kaufen.',web:'www.hak.hr',
stops:[['Rijeka',45.327,14.442],['Zadar',44.119,15.231],['Trogir',43.517,16.25],['Dubrovnik',42.65,18.094]],
weg:[[45.327,14.442],[44.99,14.903],[44.526,15.07],[44.29,15.45],[44.119,15.231],[43.735,15.895],[43.517,16.25],[43.297,17.018],[42.65,18.094]],
sim:[
{n:'Strände im Alentejo und an der Algarve',l:'Portugal',a:'Vila Nova de Milfontes',b:'Cacela Velha',km:360,m:[5,6,9,10],weg:[[37.724,-8.783],[37.319,-8.803],[37.008,-8.94],[37.102,-8.673],[37.019,-7.93],[37.157,-7.546]],k:'Wilde Atlantikstrände, Surforte und die Altstädte Aljezur, Lagos und Faro.'},
{n:'Mediterrane Mäander',l:'Spanien',a:'Málaga',b:'Barcelona',km:1095,m:[4,5,6,9,10],weg:[[36.72,-4.42],[36.838,-2.46],[36.765,-2.1],[37.606,-0.986],[39.47,-0.376],[41.119,1.245],[41.237,1.806],[41.385,2.173]],k:'Die Mittelmeerküste hinauf: Cabo de Gata, Valencia, römisches Tarragona und Sitges.'},
{n:'Highway 1 in Florida',l:'USA',a:'Amelia Island',b:'Miami Beach',km:764,m:[11,12,1,2,3,4],weg:[[30.67,-81.462],[30.44,-81.438],[29.895,-81.314],[28.573,-80.8],[26.705,-80.036],[25.79,-80.13]],k:'Küstenfahrt über St. Augustine und das Kennedy Space Center bis Miami.'}]},

224:{sg:0,r:'Europa',t:'Schwarzwälder Höhen',l:'Deutschland',km:121,kmt:'121 (davon 60 Schwarzwaldhochstraße)',m:[4,5,6,7,8,9,10],zg:1,zeit:'Ganzjährig befahrbar. April bis Oktober ist mein Richtwert ohne Schnee, der Autor des Buchs fuhr im Winter',
k:'Auf der Schwarzwaldhochstraße von Baden-Baden nach Freudenstadt und durchs Kinzigtal zu den Wasserfällen von Triberg.',
hinweis:'Im Winter mit Schneeverwehungen rechnen: Winterreifen und Schneeketten mitnehmen und vorher das Wetter prüfen.',
tipp:'Schwarzwälder Kirschtorte im Café Schäfer in Triberg. Baiersbronn ist für seine Sterneküche bekannt.',web:'www.schwarzwaldhochstrasse.de',
stops:[['Baden-Baden',48.761,8.24],['Freudenstadt',48.464,8.411],['Schiltach',48.29,8.342],['Triberg',48.131,8.232]],
weg:[[48.761,8.24],[48.665,8.225],[48.56,8.222],[48.464,8.411],[48.357,8.408],[48.29,8.342],[48.293,8.222],[48.21,8.232],[48.131,8.232]],
sim:[
{n:'Großglockner-Hochalpenstraße',l:'Österreich',a:'Bruck',b:'Bruck',km:96,m:[5,6,7,8,9,10],mb:1,weg:[[47.284,12.823],[47.122,12.827],[47.082,12.842],[47.075,12.752],[47.04,12.842],[47.082,12.842],[47.284,12.823]],k:'Serpentinen zur Edelweißspitze und zur Kaiser-Franz-Josefs-Höhe. Je nach Wetter von Anfang Mai bis Anfang November offen.'},
{n:'Furkapass',l:'Schweiz',a:'Gletsch',b:'Realp',km:31,m:[7,8],mb:1,weg:[[46.562,8.361],[46.572,8.415],[46.598,8.503]],k:'Passstraße aus dem Film "Goldfinger" auf 2431 m, mit Blick zum Rhonegletscher. Im Winter gesperrt.'},
{n:'Geiranger-Trollstigen',l:'Norwegen',a:'Langevatn',b:'Sogge bru',km:104,m:[5,6,7,8,9,10],mb:1,weg:[[62.01,7.4],[62.101,7.206],[62.31,7.26],[62.457,7.671],[62.5,7.7]],k:'Provinzstraße 63 mit Haarnadelkurven über dem Geirangerfjord. Normalerweise Mai bis Oktober offen, bei Schnee oder Nässe auch mal gesperrt.'}]},

230:{sg:1,r:'Europa',t:'Auf den Spuren der Targa Florio',l:'Italien',km:72,m:[4,5,6,9,10],zeit:'Das Buch rät, den Sommertrubel zu meiden oder ganz früh am Morgen zu fahren. Die Monate sind mein Richtwert',
k:'Runde auf der alten Rennstrecke durch die Madonie-Berge auf Sizilien, mit Hunderten Kurven und einem Stück Küste.',
tipp:'In Collesano gibt es ein Targa-Florio-Museum. Viele kleine Hotels an der Küste und in den Bergdörfern, Palermo ist rund 50 km entfernt.',
stops:[['Cerda',37.903,13.817],['Campofelice di Roccella',37.99,13.877],['Collesano',37.92,13.937],['Scillato',37.858,13.906],['Caltavuturo',37.82,13.891],['Cerda',37.903,13.817]],
weg:[[37.903,13.817],[37.968,13.78],[37.99,13.877],[37.92,13.937],[37.858,13.906],[37.82,13.891],[37.903,13.817]],
sim:[
{n:'Cannonball Run',l:'USA',a:'Manhattan',b:'Redondo Beach',km:4608,m:[4,5,6,9,10],weg:[[40.754,-73.98],[39.961,-82.999],[39.768,-86.158],[38.627,-90.199],[35.468,-97.516],[35.084,-106.65],[35.198,-111.651],[33.84,-118.39]],k:'Quer durch die USA, auf den Spuren eines illegalen Rennens der 1970er. Heute besser mit Pausen und Tempolimit.'},
{n:'Snaefell Mountain Course',l:'Isle of Man',a:'Douglas',b:'Douglas',km:61,m:[4,5,6,7,8,9],weg:[[54.167,-4.478],[54.186,-4.56],[54.222,-4.69],[54.305,-4.585],[54.322,-4.385],[54.253,-4.462],[54.167,-4.478]],k:'Rundkurs des Motorradrennens Tourist Trophy. Von Ende Mai bis Anfang Juni für das Rennen gesperrt, schnell und sehr gefährlich.'},
{n:'Mille Miglia',l:'Italien',a:'Brescia',b:'Brescia',km:1609,m:[4,5,6,9,10],weg:[[45.54,10.22],[45.438,10.992],[44.838,11.62],[44.418,12.2],[43.91,12.913],[42.464,14.214],[42.35,13.4],[41.9,12.496],[43.318,11.331],[43.77,11.256],[44.494,11.343],[44.801,10.328],[45.133,10.023],[45.54,10.22]],k:'Tausend Meilen von Brescia nach Rom und zurück, einst Straßenrennen, heute jährliche Oldtimer-Rallye.'}]},

236:{sg:0,r:'Europa',t:'Ein Tag auf dem Belfast-Loop',l:'Nordirland',km:230,dauer:'1 Tag',m:[6,7,8],zeit:'Sommermonate, dann ist die Chance auf klares Wetter am größten',
k:'Runde ab Belfast: Küstenstraße von Antrim, Giant’s Causeway und weite Strände bis Castlerock.',
tipp:'Frischer Fisch im Harry’s Shack in Portstewart, danach Honigeis bei Morelli’s. Kleidung zum Schichten einpacken.',
stops:[['Belfast',54.597,-5.93],['Larne',54.852,-5.815],['Cushendall',55.08,-6.058],['Ballycastle',55.204,-6.245],['Giant’s Causeway',55.233,-6.518],['Castlerock',55.165,-6.785],['Ballymena',54.865,-6.28],['Belfast',54.597,-5.93]],
weg:[[54.597,-5.93],[54.852,-5.815],[54.966,-5.955],[55.08,-6.058],[55.204,-6.245],[55.233,-6.518],[55.186,-6.72],[55.165,-6.785],[55.132,-6.668],[54.865,-6.28],[54.597,-5.93]],
sim:[
{n:'Von Portland nach Bar Harbor',l:'USA',a:'Portland (Maine)',b:'Bar Harbor',km:251,m:[6,7,8],mb:1,weg:[[43.66,-70.256],[43.914,-69.965],[43.911,-69.82],[44.188,-69.076],[44.21,-69.065],[44.388,-68.204]],k:'Fischerdörfer, Leuchttürme und Hummerbrötchen, am Ende der Acadia National Park. Laut Buch am besten im Sommer.'},
{n:'Von Dublin nach Portlaoise',l:'Irland',a:'Dublin',b:'Portlaoise',km:137,m:[5,6,7,8,9],weg:[[53.35,-6.26],[53.138,-6.31],[53.01,-6.327],[53.053,-6.48],[53.035,-7.3]],k:'Durch die Wicklow Mountains über den Pass Sally Gap und das Klostertal Glendalough.'},
{n:'Von Sydney nach Nelson Bay',l:'Australien',a:'Sydney',b:'Nelson Bay',km:215,m:[10,11,12,1,2,3,4],weg:[[-33.869,151.209],[-32.79,152.08],[-32.72,152.145]],k:'Nordwärts zu Dünen, Palmen und kleinen Badeorten rund um Port Stephens. Dort kann man auch Wale beobachten.'}]},

242:{sg:0,r:'Europa',t:'Serpentinenfahrt an der Westküste Norwegens',l:'Norwegen',km:650,ca:1,m:[6,7,8],zeit:'Juni bis August, wenn der Trollstigen geöffnet ist',
k:'Von Bergen durchs Fjordland: Geiranger, Adlerstraße, die elf Kehren des Trollstigen und zum Schluss die Atlantikstraße.',
hinweis:'Unterwegs gibt es Fähren. Vor der Abfahrt prüfen, ob der Trollstigen offen ist.',
tipp:'Am besten mit dem eigenen Fahrzeug, Mieten ist teuer. Viele Campingplätze. Alkohol ist teuer, für die Einfuhr gelten Freimengen.',web:'www.toll.no',
stops:[['Bergen',60.392,5.324],['Flåm',60.863,7.114],['Grotli',62.018,7.65],['Trollstigen',62.457,7.671],['Kristiansund',63.11,7.728]],
weg:[[60.392,5.324],[60.629,6.415],[60.835,6.68],[60.863,7.114],[60.905,7.187],[61.099,7.48],[61.229,7.1],[61.564,7.997],[61.838,8.568],[62.018,7.65],[62.101,7.206],[62.457,7.671],[62.567,7.687],[62.738,7.16],[63.017,7.354],[63.11,7.728]],
fehlt:'S. 246 (ähnliche Touren)',sim:[]},

248:{sg:0,r:'Europa',t:'Historische Route 59',l:'Slowakei',km:90,m:[5,6,7,8,9],zeit:'Mai bis September',dauer:'1 bis 2 Tage',
k:'Von Banská Bystrica zwischen Großer Fatra und Niederer Tatra bis zur Arwaburg, dem Drehort des Vampirfilms Nosferatu.',
tipp:'Ein Tag ist knapp, wer die Burg vor der Schließung sehen will, plant Zwischenstopps ein. Übernachten in Ružomberok, zum Beispiel in der Penzión Andrej. Schafskäse gibt es an Ständen entlang der Straße.',
stops:[['Banská Bystrica',48.736,19.146],['Ružomberok',49.075,19.304],['Dolný Kubín',49.21,19.297],['Arwaburg (Oravský Podzámok)',49.262,19.358]],
weg:[[48.736,19.146],[48.877,19.223],[49.075,19.304],[49.21,19.297],[49.262,19.358]],
sim:[
{n:'Branpass',l:'Rumänien',a:'Brașov',b:'Rucăr',km:65,m:[5,6,7,8,9,10],mb:1,weg:[[45.643,25.588],[45.59,25.46],[45.515,25.367],[45.397,25.17]],k:'Bauernburg von Râșnov, Schloss Bran und Serpentinen mit Blick aufs Bucegi-Gebirge. Im Winter kann die Strecke gefährlich sein.'},
{n:'Holzkirchenroute',l:'Polen',a:'Krakau',b:'Blizne',km:225,m:[5,6,7,8,9],mb:1,weg:[[50.062,19.938],[49.873,20.55],[49.76,21.228],[49.63,21.19],[49.67,21.89],[49.752,21.965]],k:'Mittelalterliche Holzkirchen im Süden Polens, mehrere davon UNESCO-Welterbe.'},
{n:'Livradois-Forez',l:'Frankreich',a:'Vichy',b:'Le Puy-en-Velay',km:161,m:[5,6,7,8,9,10],weg:[[46.127,3.426],[45.856,3.548],[45.55,3.742],[45.321,3.696],[45.043,3.885]],k:'Messer aus Thiers, Blauschimmelkäse aus Ambert und Kirchen auf Vulkankegeln.'}]},

254:{sg:1,r:'Europa',t:'Durch die Picos de Europa',l:'Spanien',km:1000,m:[6,7,8],zeit:'Sommer, die Meeresbrise hält die Hitze in Grenzen',
k:'Quer durch Nordspanien vom Baskenland über die Berge bis ans "Ende der Welt" in Finisterre, mit viel gutem Essen.',
tipp:'Übernachten in Paradores: Burgen, Paläste und Klöster, die heute Hotels sind.',web:'www.parador.es/de',
stops:[['Bilbao',43.263,-2.935],['San Sebastián',43.318,-1.981],['Vitoria-Gasteiz',42.847,-2.673],['Oviedo',43.362,-5.845],['Monforte de Lemos',42.522,-7.514],['Finisterre',42.905,-9.264]],
weg:[[43.263,-2.935],[43.318,-1.981],[42.847,-2.673],[42.87,-4.5],[43.155,-4.624],[43.362,-5.845],[42.96,-6.07],[42.55,-6.598],[42.522,-7.514],[42.88,-8.545],[42.905,-9.264]],
sim:[
{n:'Emilia-Romagna',l:'Italien',a:'Parma',b:'Ravenna',km:245,m:[4,5,6,9,10],weg:[[44.801,10.328],[44.647,10.925],[44.494,11.343],[44.838,11.62],[44.418,12.2]],k:'Schinken und Käse in Parma, Balsamico in Modena, Ragù in Bologna und Mosaike in Ravenna.'},
{n:'Cape Ann',l:'USA',a:'Newburyport',b:'Gloucester',km:86,m:[6,7,8,9],weg:[[42.812,-70.877],[42.632,-70.783],[42.656,-70.62],[42.616,-70.662]],k:'Küste von Massachusetts mit Stränden, Vogelschutzgebiet und frittierten Muscheln in Essex.'},
{n:'Tirol und Vorarlberg',l:'Österreich',a:'Bregenz',b:'Salzburg',km:383,m:[5,6,7,8,9,10],weg:[[47.503,9.747],[47.311,10.017],[47.209,10.142],[47.14,10.565],[47.276,10.984],[47.269,11.404],[47.809,13.055]],k:'Bregenzerwälder Käsestraße, Schnaps aus Stanz, Stift Stams und Innsbruck.'}]},

260:{sg:0,r:'Europa',t:'Die Isle of Skye',l:'Schottland',km:119,m:[5,6,7,8,9],zg:1,zeit:'Das Buch nennt keine Reisezeit, der Bealach na Bà ist im Winter aber oft gesperrt. Mai bis September ist mein Richtwert',
k:'Von Portree vorbei an den Cuillins und über den steilen Pass Bealach na Bà nach Applecross.',
hinweis:'Steile, enge Passstraße mit Haarnadelkurven. Vorher auf travelscotland.org prüfen, ob sie offen ist.',
tipp:'Essen im Applecross Inn, Zimmer dort vorab reservieren. Bootsausflüge zu Walen und Robben starten in Portree, Elgol und Shieldaig.',web:'www.applecross.uk.com/inn',
stops:[['Portree',57.413,-6.194],['Sligachan',57.29,-6.17],['Applecross',57.433,-5.81]],
weg:[[57.413,-6.194],[57.29,-6.17],[57.242,-5.91],[57.282,-5.715],[57.334,-5.65],[57.4,-5.5],[57.403,-5.64],[57.419,-5.706],[57.433,-5.81]],
sim:[
{n:'Von Alnwick nach Lindisfarne',l:'England',a:'Alnwick Castle',b:'Kloster Lindisfarne',km:56,m:[4,5,6,7,8,9,10],weg:[[55.415,-1.706],[55.609,-1.71],[55.67,-1.8],[55.669,-1.8]],k:'Drei Burgen an der Küste Northumberlands. Lindisfarne ist nur bei Ebbe mit dem Auto erreichbar, für Hin- und Rückfahrt den Gezeitenkalender prüfen. Das Kloster ist von November bis Ende Januar geschlossen.'},
{n:'Abergwesyn Mountain Pass',l:'Wales',a:'Tregaron',b:'Abergwesyn',km:29,m:[4,5,6,7,8],mb:1,weg:[[52.219,-3.933],[52.175,-3.76],[52.158,-3.68]],k:'Einsame Bergstraße mit den steilen Serpentinen Devil’s Staircase. Uneben und voller Schlaglöcher.'},
{n:'Von Glasgow nach Fort William',l:'Schottland',a:'Glasgow',b:'Fort William',km:174,m:[4,5,6,7,8,9,10],weg:[[55.861,-4.25],[56.204,-4.71],[56.393,-4.619],[56.663,-5.0],[56.82,-5.105]],k:'Am Loch Lomond entlang und durch das Tal Glen Coe zum Fuß des Ben Nevis.'}]},

266:{sg:1,r:'Europa',t:'Die wilden Abruzzen',l:'Italien',km:260,m:[5,6,7,8,9],zeit:'Mai bis September',
k:'Kurvige Bergstraßen durch zwei Nationalparks, vorbei an Scanno und der Burgruine Rocca Calascio bis zum Gran Sasso.',
tipp:'Trattoria Hostaria dell’Arco in Sulmona, Zimmer in Santo Stefano di Sessanio bei Sextantio. Wanderschuhe und bei Bedarf etwas gegen Reisekrankheit einpacken.',web:'www.sextantio.it',
stops:[['Sulmona',42.048,13.926],['Scanno',41.903,13.881],['Pescasseroli',41.807,13.789],['Pescocostanzo',41.888,14.066],['Sulmona',42.048,13.926],['Rocca Calascio',42.329,13.688],['Fonte Cerreto',42.426,13.522]],
weg:[[42.048,13.926],[41.903,13.881],[41.815,13.86],[41.807,13.789],[41.76,13.95],[41.768,14.03],[41.888,14.066],[42.048,13.926],[42.326,13.697],[42.343,13.645],[42.426,13.522]],
sim:[
{n:'Die Dolomiten',l:'Italien',a:'Bozen',b:'Cortina d’Ampezzo',km:118,m:[6,7,8,9],weg:[[46.498,11.354],[46.427,11.685],[46.487,11.813],[46.489,11.88],[46.519,12.01],[46.537,12.136]],k:'Große Dolomitenstraße durchs Fassatal und am Sella-Massiv vorbei, mit hohen Pässen und vielen Kehren.'},
{n:'Der Südosten Siziliens',l:'Italien',a:'Noto',b:'Chiaramonte Gulfi',km:71,m:[4,5,6,9,10],weg:[[36.892,15.07],[36.785,14.907],[36.859,14.761],[36.926,14.725],[37.031,14.702]],k:'Barockstädte Noto, Modica und Ragusa zwischen Schluchten und Trockenmauern.'},
{n:'Salento',l:'Italien',a:'Otranto',b:'Gallipoli',km:117,m:[5,6,9,10],weg:[[40.146,18.491],[40.0,18.43],[39.797,18.358],[39.9,18.08],[40.056,17.99]],k:'Küstenstraße um die Spitze des Stiefelabsatzes mit felsigen Buchten und klarem Wasser.'}]},

274:{sg:1,r:'Ozeanien',t:'Entdeckertouren in den Alpen des Südens',l:'Neuseeland',km:997,m:[2,3,4],zeit:'Ganzjährig lohnend, am wärmsten von Februar bis April',
k:'Quer über die Südinsel: Arthur’s Pass, Goldgräberstadt Hokitika, die wilde Westküste, Queenstown und am Ende der höchste Berg des Landes.',
tipp:'Schöne Campingplätze des Department of Conservation. Winzer-Restaurants um Queenstown und Cromwell, Tageswanderungen bei Wanaka und Mt Cook, Sternführungen am Lake Tekapo.',web:'www.mackenzienz.com',
stops:[['Christchurch',-43.532,172.636],['Hokitika',-42.717,170.965],['Queenstown',-45.031,168.662],['Aoraki/Mt Cook',-43.735,170.096]],
weg:[[-43.532,172.636],[-42.94,171.564],[-42.717,170.965],[-43.389,170.183],[-43.881,169.042],[-44.7,169.13],[-44.89,169.0],[-45.031,168.662],[-45.038,169.2],[-44.49,169.97],[-44.263,170.1],[-43.735,170.096]],
sim:[
{n:'Southern Scenic Route',l:'Neuseeland',a:'Dunedin',b:'Te Anau',km:606,m:[11,12,1,2,3,4],weg:[[-45.874,170.504],[-46.235,169.74],[-46.448,169.815],[-46.56,169.47],[-46.413,168.354],[-46.36,168.016],[-46.0,167.7],[-45.415,167.718]],k:'Durch die verschlafenen Catlins zum Nugget Point, über Invercargill bis ins Fiordland.'},
{n:'Zwei Pässe',l:'Neuseeland',a:'Christchurch',b:'Christchurch',km:592,dauer:'4 Tage',m:[11,12,1,2,3,4],weg:[[-43.532,172.636],[-42.522,172.83],[-42.378,172.4],[-42.45,171.21],[-42.63,171.18],[-42.94,171.564],[-43.532,172.636]],k:'Rundfahrt über Lewis Pass und Arthur’s Pass, mit Thermalbecken in Hanmer Springs und Goldgräberort Kumara.'},
{n:'Quer durch Nelson und Marlborough',l:'Neuseeland',a:'Nelson',b:'Blenheim',km:293,m:[11,12,1,2,3,4],weg:[[-41.271,173.284],[-41.25,173.09],[-41.005,173.007],[-41.11,173.01],[-41.803,172.847],[-41.514,173.96]],k:'Weingüter, Craft Beer und ein Abstecher zum Abel Tasman National Park.'}]},

280:{sg:0,r:'Ozeanien',t:'Great Ocean Road',l:'Australien',km:550,m:[10,11,12,1,2,3,4,5],zeit:'Oktober bis Mai für den Strand, Mai bis September zum Wale beobachten. Die Straße ist ganzjährig offen',
tipp:'Hostel Apollo Bay Eco YHA, in Forrest Emma Ashton’s Guesthouse und eine Brauerei. Fish and Chips gibt es am Hafen von Apollo Bay.',
k:'Australiens berühmteste Küstenstraße: Surfstrände, Regenwald und die Kalksteinsäulen der Zwölf Apostel.',
stops:[['Melbourne',-37.814,144.963],['Torquay',-38.332,144.326],['Apollo Bay',-38.757,143.669],['Zwölf Apostel',-38.663,143.105],['Forrest',-38.518,143.713],['Melbourne',-37.814,144.963]],
weg:[[-37.814,144.963],[-38.332,144.326],[-38.541,143.975],[-38.757,143.669],[-38.663,143.105],[-38.757,143.669],[-38.518,143.713],[-38.24,143.99],[-37.814,144.963]],
sim:[
{n:'Von Melbourne nach Sydney',l:'Australien',a:'Melbourne',b:'Sydney',km:1000,m:[10,11,12,1,2,3,4],weg:[[-37.814,144.963],[-37.825,147.628],[-37.878,147.99],[-37.473,149.59],[-37.065,149.9],[-35.708,150.175],[-33.869,151.209]],k:'Statt über den Hume Highway durch die Hügel von Gippsland und an der ruhigen Sapphire Coast hinauf.'},
{n:'Von Denver nach San Francisco',l:'USA',a:'Denver',b:'San Francisco',km:1900,m:[5,6,9,10],weg:[[39.739,-104.99],[39.064,-108.55],[38.995,-110.16],[39.35,-112.577],[39.247,-114.889],[39.493,-117.07],[39.164,-119.767],[37.775,-122.419]],k:'Auf den Spuren des Kultfilms "Vanishing Point" durch Colorado, Utah und Nevada, besser abseits der Interstate 80.'},
{n:'Von Málaga nach Sevilla',l:'Spanien',a:'Málaga',b:'Sevilla',km:225,m:[3,4,5,10,11],weg:[[36.72,-4.42],[36.742,-5.167],[36.75,-5.81],[37.389,-5.984]],k:'Über Ronda auf seinem Felsplateau und das weiße Dorf Arcos de la Frontera.'}]},

286:{sg:0,r:'Ozeanien',t:'Nordinsel und Bay of Islands',l:'Neuseeland',km:986,m:[2,3,4],zeit:'Februar bis April, dann ist das Wetter am wärmsten und stabilsten, und die Schulferien sind vorbei',
k:'Runde ab Auckland durch den warmen Norden: Bay of Islands, Cape Reinga und zurück über die alten Kauri-Wälder der Westküste.',
tipp:'Gut mit dem Wohnmobil machbar, Campingplätze betreibt auch das Department of Conservation. Gute Restaurants in Paihia, Russell und Kerikeri. Abstecher zu Weingut und Samstagsmarkt in Matakana.',web:'www.northlandnz.com',
stops:[['Auckland',-36.848,174.763],['Whakapara',-35.54,174.28],['Opua',-35.313,174.117],['Cape Reinga',-34.429,172.68],['Opononi',-35.51,173.39],['Dargaville',-35.94,173.87],['Auckland',-36.848,174.763]],
weg:[[-36.848,174.763],[-36.4,174.665],[-36.126,174.574],[-35.985,174.447],[-35.725,174.323],[-35.54,174.28],[-35.262,174.122],[-35.313,174.117],[-35.228,173.947],[-34.99,173.53],[-34.429,172.68],[-35.113,173.263],[-35.17,173.155],[-35.36,173.54],[-35.51,173.39],[-35.94,173.87],[-36.1,174.43],[-36.848,174.763]],
sim:[
{n:'Pacific Coast Highway',l:'Neuseeland',a:'Whakatane',b:'Napier',km:586,m:[11,12,1,2,3,4],weg:[[-37.953,176.99],[-38.005,177.287],[-37.63,178.37],[-38.663,178.018],[-39.033,177.42],[-39.49,176.918]],k:'Abgelegene Küste mit Maori-Kultur, Strände und Wein bei Gisborne, Art déco in Napier.'},
{n:'Thermalorte',l:'Neuseeland',a:'Hamilton',b:'Taupo',km:235,m:[10,11,12,1,2,3,4],weg:[[-37.787,175.283],[-37.81,175.773],[-38.137,176.25],[-38.28,176.39],[-38.627,176.1],[-38.686,176.07]],k:'Hobbiton in Matamata, Geysire und heiße Quellen um Rotorua, dann zum Kratersee Taupo.'},
{n:'Der Surf-Highway von Taranaki',l:'Neuseeland',a:'New Plymouth',b:'Hawera',km:105,m:[11,12,1,2,3,4],weg:[[-39.057,174.075],[-39.117,173.95],[-39.456,173.858],[-39.59,174.283]],k:'Auf der SH45 zwischen Surfstränden und dem Vulkan Mt Taranaki.'}]},

292:{sg:0,r:'Ozeanien',t:'Ein Katzensprung von Hobart nach Queenstown',l:'Australien',km:260,m:[11,12,1,2,3,4],zg:1,zeit:'Das Buch nennt keine Reisezeit. Der Sommer auf Tasmanien ist mein Richtwert',
k:'Den Derwent River hinauf zum Lake St Clair und durch die Welterbe-Wildnis Tasmaniens in eine alte Bergbaustadt.',
tipp:'Übernachten am Lake St Clair, zum Beispiel im alten Pumpenhaus Pumphouse Point am Ende eines 250 m langen Stegs, oder in Queenstown über der Q Bank Gallery.',web:'www.pumphousepoint.com',
stops:[['Hobart',-42.882,147.327],['Hamilton',-42.558,146.834],['Lake St Clair',-42.116,146.175],['Queenstown',-42.08,145.557]],
weg:[[-42.882,147.327],[-42.782,147.06],[-42.558,146.834],[-42.486,146.71],[-42.3,146.44],[-42.137,146.23],[-42.08,145.557]],
sim:[
{n:'Westküste Tasmaniens',l:'Australien',a:'Hobart',b:'Launceston',km:500,m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-42.558,146.834],[-42.08,145.557],[-42.153,145.328],[-41.885,145.337],[-41.777,145.54],[-41.65,145.95],[-41.525,146.657],[-41.434,147.137]],k:'Verlängerung über Strahan, die Henty-Dünen und den Cradle Mountain.'},
{n:'Ostküste Tasmaniens',l:'Australien',a:'Hobart',b:'Launceston',km:410,web:'greateasterndrive.com.au',m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-42.558,147.873],[-42.123,148.075],[-41.874,148.303],[-41.32,148.248],[-41.145,147.8],[-41.434,147.137]],k:'Einsame Strände, die Halbinsel Freycinet mit der Wineglass Bay und die Bay of Fires.'},
{n:'Cockle Creek',l:'Australien',a:'Hobart',b:'Cockle Creek',km:180,web:'www.southerntrove.com.au',m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-43.127,147.247],[-43.158,147.075],[-43.03,147.048],[-43.163,146.926],[-43.4,146.87],[-43.582,146.893]],k:'Auf der südlichsten Straße Australiens durchs Huon Valley, das letzte Stück ist Schotter.'}]},

298:{sg:2,r:'Ozeanien',t:'Auf der Gibb River Road durch die Kimberley',l:'Australien',km:704,m:[4,5,6,7,8,9,10],zeit:'Trockenzeit von April bis Oktober',
k:'Raue Outback-Piste durch den Nordwesten mit Schluchten, Flussdurchfahrten und Felsmalereien der Aborigines.',
hinweis:'Allradwagen nötig. Nur bei guten Straßenverhältnissen reicht ein geländegängiges Fahrzeug mit viel Bodenfreiheit. Bei Nässe können Flüsse die Strecke tagelang sperren.',
tipp:'Campingausrüstung mitnehmen. Feste Unterkünfte gibt es vereinzelt, sehr luxuriös in El Questro. Anreise über Broome (220 km bis Derby) oder Darwin (827 km bis Kununurra).',web:'www.elquestro.com.au',
stops:[['Derby',-17.303,123.628],['King Leopold Ranges',-17.148,125.462],['Kununurra',-15.773,128.738]],
weg:[[-17.303,123.628],[-17.148,125.462],[-16.717,125.928],[-15.773,128.738]],
sim:[
{n:'Die Simpsonwüste',l:'Australien',a:'Birdsville',b:'Dalhousie Springs',km:500,m:[5,6,7,8,9],piste:1,weg:[[-25.899,139.352],[-25.876,139.07],[-25.996,138.0],[-26.424,135.503]],k:'Über rund 1100 Sanddünen, die erste und größte ist Big Red. Nur mit Allrad und genug Lebensmitteln, Wasser und Treibstoff.'},
{n:'Der Gunbarrel Highway',l:'Australien',a:'Wiluna',b:'Yulara',km:1350,m:[5,6,7,8,9],piste:1,weg:[[-26.594,120.225],[-25.797,122.975],[-26.133,126.578],[-25.034,128.296],[-24.87,129.08],[-25.3,130.73],[-25.24,130.985]],k:'Historische Outback-Piste über Carnegie, Warburton und Docker River zum Uluru.'},
{n:'Die Canning Stock Route',l:'Australien',a:'Wiluna',b:'Halls Creek',km:1850,m:[5,6,7,8,9],piste:1,weg:[[-26.594,120.225],[-23.08,123.22],[-19.55,127.66],[-18.225,127.667]],k:'Alte Viehtriebroute entlang von Brunnen, zwei bis drei Wochen Fahrt mit Allrad. Der Treibstoff reicht nicht für die ganze Strecke, eine Lieferung zu Brunnen 23 muss man vorher vereinbaren.'}]},

304:{sg:1,r:'Ozeanien',t:'Unterwegs auf dem Captain Cook Highway',l:'Australien',km:75,m:[6,7,8,9],zeit:'Ganzjährig befahrbar. Wer im Meer schwimmen will, meidet Oktober bis Mai',
k:'Küstenstraße im tropischen Queensland, zwischen Regenwald und Korallenmeer.',
hinweis:'Von Oktober bis Mai treiben vor der Küste teils tödlich giftige Quallen (Irukandji und Seewespe). In der Gegend leben auch Salzwasserkrokodile.',
tipp:'Kein Allrad nötig, aber eine gute Klimaanlage. Weiter nördlich geht es mit der Fähre über den Daintree River nach Cape Tribulation.',
stops:[['Cairns',-16.92,145.77],['Palm Cove',-16.745,145.67],['Mossman',-16.461,145.373]],
weg:[[-16.92,145.77],[-16.745,145.67],[-16.53,145.46],[-16.461,145.373]],
sim:[
{n:'B9 auf Mauritius',l:'Mauritius',a:'Le Morne',b:'Souillac',km:40,m:[5,6,7,8,9,10,11,12],weg:[[-20.45,57.32],[-20.49,57.372],[-20.503,57.4],[-20.517,57.517]],k:'Um den Felsen Macondé und zu den Klippen von Gris Gris. Linksverkehr.'},
{n:'Coral Coast Road',l:'Fidschi',a:'Korotogo',b:'Pacific Harbour',km:73,m:[5,6,7,8,9,10],weg:[[-18.173,177.545],[-18.25,178.07]],k:'Auf der Queens Road zwischen Regenwald und Riff an der Südküste von Viti Levu. In der Sovi Bay starke Strömungen. Linksverkehr.'},
{n:'Shek O Road',l:'Hongkong',a:'Central',b:'Shek O',km:23.5,m:[10,11,12,1,2,3],weg:[[22.281,114.158],[22.257,114.194],[22.236,114.197],[22.24,114.225],[22.23,114.252]],k:'Aus der Stadt über die Repulse Bay und den Höhenzug Dragon’s Back in ein Fischerdorf. Linksverkehr.'}]},

310:{sg:0,r:'Ozeanien',t:'Die Great Alpine Road',l:'Australien',km:312,m:[3,4,5],zeit:'Im australischen Herbst, wenn sich das Laub färbt',
k:'Australiens höchstgelegene befestigte Straße: von Wangaratta durch die Alpen Victorias bis zu den Seen von Gippsland.',
hinweis:'Ab Anfang Juni sind Schneeketten Pflicht. Von und nach Melbourne kommen je rund 3 Stunden Fahrt dazu.',
tipp:'Unterkünfte in Beechworth (Armour Motor Inn), Bright (Bright on Track) und Omeo (Omeo Motel). Beechworth und Bright haben eigene Brauereien.',
stops:[['Wangaratta',-36.358,146.312],['Beechworth',-36.359,146.687],['Bright',-36.729,146.96],['Omeo',-37.098,147.593],['Bairnsdale',-37.825,147.628]],
weg:[[-36.358,146.312],[-36.359,146.687],[-36.729,146.96],[-36.985,147.13],[-37.098,147.593],[-37.708,147.83],[-37.825,147.628]],
sim:[
{n:'Die Black Spur',l:'Australien',a:'Healesville',b:'Marysville',km:30,m:[10,11,12,1,2,3,4],weg:[[-37.653,145.514],[-37.565,145.65],[-37.51,145.748]],k:'Enge Kurven durch Eukalyptuswald und Riesenfarne, am besten an einem Wochentag.'},
{n:'Am Murray River entlang',l:'Australien',a:'Albury-Wodonga',b:'Mildura',km:660,m:[9,10,11,3,4,5],weg:[[-36.08,146.916],[-36.055,146.46],[-36.13,144.75],[-35.338,143.554],[-34.185,142.162]],k:'Gemütlich den längsten Fluss Australiens hinunter, über das Weingebiet Rutherglen und die Dampferstadt Echuca.'},
{n:'Von Mansfield nach Marysville',l:'Australien',a:'Mansfield',b:'Marysville',km:175,m:[11,12,1,2,3,4],weg:[[-37.052,146.087],[-37.3,146.14],[-37.57,146.25],[-37.51,145.748]],k:'Schotterstraßen durch Wald und Gebirge über Woods Point. Tankstopps vorher planen.'}]},

316:{sg:2,r:'Ozeanien',t:'The Track: Von Alice Springs nach Darwin',l:'Australien',km:1500,m:[6,7,8],zeit:'Australischer Winter von Juni bis August, Trockenzeit mit erträglicher Hitze',
k:'Auf dem Stuart Highway durchs rote Zentrum in den tropischen Norden, vorbei an Granitkugeln, Badestellen und Schluchten.',
hinweis:'Riesige Entfernungen: Ersatzreifen und reichlich Wasser mitnehmen. Nur an als sicher ausgewiesenen Stellen baden, im Norden leben Krokodile. Fürs Arnhemland braucht man vorab eine Genehmigung.',
tipp:'Der Highway ist durchgehend befestigt und für fast jedes Fahrzeug geeignet. Abseits davon empfiehlt sich Allrad.',
stops:[['Alice Springs',-23.698,133.88],['Wycliffe Well',-20.795,134.237],['Kakadu National Park (Abstecher)',-13.24,132.0,0],['Darwin',-12.463,130.841]],
weg:[[-23.698,133.88],[-20.795,134.237],[-19.648,134.19],[-14.465,132.264],[-12.463,130.841]],
sim:[
{n:'Von Maskat nach Salala',l:'Oman',a:'Maskat',b:'Salala',km:1040,m:[11,12,1,2,3],weg:[[23.588,58.383],[22.933,57.533],[22.38,57.53],[19.96,56.28],[17.63,54.03],[17.015,54.092]],k:'Durch das Hochland und am Leeren Viertel entlang ans Arabische Meer. Der Highway 31 ist für schwere Unfälle berüchtigt. Im Monsun von Juni bis September wird Dhofar grün.'},
{n:'Skelettküste',l:'Namibia',a:'Swakopmund',b:'Terrace Bay',km:363,m:[4,5,6,7,8,9,10,11],weg:[[-22.678,14.527],[-22.116,14.283],[-21.77,13.96],[-19.99,13.04]],k:'Auf der Sand- und Salzpiste C34 zu Robben und Schiffswracks. Motorräder sind nicht zugelassen.'},
{n:'Von Santiago nach San Pedro de Atacama',l:'Chile',a:'Santiago',b:'San Pedro de Atacama',km:1705,m:[9,10,11,3,4,5],weg:[[-33.45,-70.667],[-33.046,-71.62],[-29.905,-71.25],[-27.366,-70.33],[-23.65,-70.4],[-22.456,-68.93],[-22.911,-68.2]],k:'Die Pazifikküste hinauf in die trockenste Wüste der Erde, mit Salzsee, Mondtal und den Geysiren El Tatio.'}]}
};
// Kontinent aus dem Startpunkt, denn ähnliche Touren liegen oft ganz woanders. Mit dem Auto ab Wien: Europa und Marokko.
window.KONT=(a,o)=>o<-30?'Amerika':a<-10&&o>110?'Ozeanien':a>36&&o<35?'Europa':o<60?'Afrika & Naher Osten':'Asien';
window.AUTO=x=>window.KONT(...x.weg[0])==='Europa'||x.l==='Marokko';
