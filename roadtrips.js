// Zweites Buch: Legendäre Roadtrips (weltweit). Schlüssel = Startseite, Wegweiser = +3, ähnliche = +4. Texte in eigenen Worten.
// zg:1 = Reisezeit geschätzt, weil das Buch keine nennt. Reisezeiten der ähnlichen Trips sind immer geschätzt.
window.ROADTRIPS={
280:{r:'Ozeanien',t:'The Great Ocean Road',l:'Australien',km:550,m:[10,11,12,1,2,3,4,5],zeit:'Oktober bis Mai für den Strand, Mai bis September zum Wale beobachten. Die Straße ist ganzjährig offen',
tipp:'Hostel Apollo Bay Eco YHA, in Forrest Emma Ashton’s Guesthouse und eine Brauerei. Fish and Chips gibt es am Hafen von Apollo Bay.',
start:'Melbourne',ziel:'Melbourne',
sim:[
{n:'Von Melbourne nach Sydney',l:'Australien',a:'Melbourne',b:'Sydney',km:1000,m:[10,11,12,1,2,3,4],weg:[[-37.814,144.963],[-37.825,147.628],[-37.878,147.99],[-37.473,149.59],[-37.065,149.9],[-35.708,150.175],[-33.869,151.209]],k:'Statt über den Hume Highway durch die Hügel von Gippsland und an der ruhigen Sapphire Coast hinauf.'},
{n:'Von Denver nach San Francisco',l:'USA',a:'Denver',b:'San Francisco',km:1900,m:[5,6,9,10],weg:[[39.739,-104.99],[39.064,-108.55],[38.995,-110.16],[39.35,-112.577],[39.247,-114.889],[39.493,-117.07],[39.164,-119.767],[37.775,-122.419]],k:'Auf den Spuren des Kultfilms "Vanishing Point" durch Colorado, Utah und Nevada, besser abseits der Interstate 80.'},
{n:'Von Málaga nach Sevilla',l:'Spanien',a:'Málaga',b:'Sevilla',km:225,m:[3,4,5,10,11],weg:[[36.72,-4.42],[36.742,-5.167],[36.75,-5.81],[37.389,-5.984]],k:'Über Ronda auf seinem Felsplateau und das weiße Dorf Arcos de la Frontera.'}]},

286:{r:'Ozeanien',t:'Nordinsel und Bay of Islands',l:'Neuseeland',km:986,m:[2,3,4],zeit:'Februar bis April, dann ist das Wetter am wärmsten und stabilsten, und die Schulferien sind vorbei',
k:'Runde ab Auckland durch den warmen Norden: Bay of Islands, Cape Reinga und zurück über die alten Kauri-Wälder der Westküste.',
tipp:'Gut mit dem Wohnmobil machbar, Campingplätze betreibt auch das Department of Conservation. Gute Restaurants in Paihia, Russell und Kerikeri. Abstecher zu Weingut und Samstagsmarkt in Matakana.',web:'www.northlandnz.com',
stops:[['Auckland',-36.848,174.763],['Whakapara',-35.54,174.28],['Opua',-35.313,174.117],['Cape Reinga',-34.429,172.68],['Opononi',-35.51,173.39],['Dargaville',-35.94,173.87],['Auckland',-36.848,174.763]],
weg:[[-36.848,174.763],[-36.4,174.665],[-36.126,174.574],[-35.985,174.447],[-35.725,174.323],[-35.54,174.28],[-35.262,174.122],[-35.313,174.117],[-35.228,173.947],[-34.99,173.53],[-34.429,172.68],[-35.113,173.263],[-35.17,173.155],[-35.36,173.54],[-35.51,173.39],[-35.94,173.87],[-36.1,174.43],[-36.848,174.763]],
sim:[
{n:'Pacific Coast Highway',l:'Neuseeland',a:'Whakatane',b:'Napier',km:586,m:[11,12,1,2,3,4],weg:[[-37.953,176.99],[-38.005,177.287],[-37.63,178.37],[-38.663,178.018],[-39.033,177.42],[-39.49,176.918]],k:'Abgelegene Küste mit Maori-Kultur, Strände und Wein bei Gisborne, Art déco in Napier.'},
{n:'Thermalorte',l:'Neuseeland',a:'Hamilton',b:'Taupo',km:235,m:[10,11,12,1,2,3,4],weg:[[-37.787,175.283],[-37.81,175.773],[-38.137,176.25],[-38.28,176.39],[-38.627,176.1],[-38.686,176.07]],k:'Hobbiton in Matamata, Geysire und heiße Quellen um Rotorua, dann zum Kratersee Taupo.'},
{n:'Der Surf-Highway von Taranaki',l:'Neuseeland',a:'New Plymouth',b:'Hawera',km:105,m:[11,12,1,2,3,4],weg:[[-39.057,174.075],[-39.117,173.95],[-39.456,173.858],[-39.59,174.283]],k:'Auf der SH45 zwischen Surfstränden und dem Vulkan Mt Taranaki.'}]},

292:{r:'Ozeanien',t:'Ein Katzensprung von Hobart nach Queenstown',l:'Australien',km:260,m:[11,12,1,2,3,4],zg:1,zeit:'Das Buch nennt keine Reisezeit. Der Sommer auf Tasmanien ist mein Richtwert',
k:'Den Derwent River hinauf zum Lake St Clair und durch die Welterbe-Wildnis Tasmaniens in eine alte Bergbaustadt.',
tipp:'Übernachten am Lake St Clair, zum Beispiel im alten Pumpenhaus Pumphouse Point am Ende eines 250 m langen Stegs, oder in Queenstown über der Q Bank Gallery.',web:'www.pumphousepoint.com',
stops:[['Hobart',-42.882,147.327],['Hamilton',-42.558,146.834],['Lake St Clair',-42.116,146.175],['Queenstown',-42.08,145.557]],
weg:[[-42.882,147.327],[-42.782,147.06],[-42.558,146.834],[-42.486,146.71],[-42.3,146.44],[-42.137,146.23],[-42.08,145.557]],
sim:[
{n:'Westküste Tasmaniens',l:'Australien',a:'Hobart',b:'Launceston',km:500,m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-42.558,146.834],[-42.08,145.557],[-42.153,145.328],[-41.885,145.337],[-41.777,145.54],[-41.65,145.95],[-41.525,146.657],[-41.434,147.137]],k:'Verlängerung über Strahan, die Henty-Dünen und den Cradle Mountain.'},
{n:'Ostküste Tasmaniens',l:'Australien',a:'Hobart',b:'Launceston',km:410,web:'greateasterndrive.com.au',m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-42.558,147.873],[-42.123,148.075],[-41.874,148.303],[-41.32,148.248],[-41.145,147.8],[-41.434,147.137]],k:'Einsame Strände, die Halbinsel Freycinet mit der Wineglass Bay und die Bay of Fires.'},
{n:'Cockle Creek',l:'Australien',a:'Hobart',b:'Cockle Creek',km:180,web:'www.southerntrove.com.au',m:[11,12,1,2,3,4],weg:[[-42.882,147.327],[-43.127,147.247],[-43.158,147.075],[-43.03,147.048],[-43.163,146.926],[-43.4,146.87],[-43.582,146.893]],k:'Auf der südlichsten Straße Australiens durchs Huon Valley, das letzte Stück ist Schotter.'}]},

298:{r:'Ozeanien',t:'Auf der Gibb River Road durch die Kimberley',l:'Australien',km:704,m:[4,5,6,7,8,9,10],zeit:'Trockenzeit von April bis Oktober',
k:'Raue Outback-Piste durch den Nordwesten mit Schluchten, Flussdurchfahrten und Felsmalereien der Aborigines.',
hinweis:'Allradwagen nötig. Nur bei guten Straßenverhältnissen reicht ein geländegängiges Fahrzeug mit viel Bodenfreiheit. Bei Nässe können Flüsse die Strecke tagelang sperren.',
tipp:'Campingausrüstung mitnehmen. Feste Unterkünfte gibt es vereinzelt, sehr luxuriös in El Questro. Anreise über Broome (220 km bis Derby) oder Darwin (827 km bis Kununurra).',web:'www.elquestro.com.au',
stops:[['Derby',-17.303,123.628],['King Leopold Ranges',-17.148,125.462],['Kununurra',-15.773,128.738]],
weg:[[-17.303,123.628],[-17.148,125.462],[-16.717,125.928],[-15.773,128.738]],
sim:[
{n:'Die Simpsonwüste',l:'Australien',a:'Birdsville',b:'Dalhousie Springs',km:500,m:[5,6,7,8,9],piste:1,weg:[[-25.899,139.352],[-25.876,139.07],[-25.996,138.0],[-26.424,135.503]],k:'Über rund 1100 Sanddünen, die erste und größte ist Big Red. Nur mit Allrad und genug Lebensmitteln, Wasser und Treibstoff.'},
{n:'Der Gunbarrel Highway',l:'Australien',a:'Wiluna',b:'Yulara',km:1350,m:[5,6,7,8,9],piste:1,weg:[[-26.594,120.225],[-25.797,122.975],[-26.133,126.578],[-25.034,128.296],[-24.87,129.08],[-25.3,130.73],[-25.24,130.985]],k:'Historische Outback-Piste über Carnegie, Warburton und Docker River zum Uluru.'},
{n:'Die Canning Stock Route',l:'Australien',a:'Wiluna',b:'Halls Creek',km:1850,m:[5,6,7,8,9],piste:1,weg:[[-26.594,120.225],[-23.08,123.22],[-19.55,127.66],[-18.225,127.667]],k:'Alte Viehtriebroute entlang von Brunnen, zwei bis drei Wochen Fahrt mit Allrad. Der Treibstoff reicht nicht für die ganze Strecke, eine Lieferung zu Brunnen 23 muss man vorher vereinbaren.'}]},

304:{r:'Ozeanien',t:'Unterwegs auf dem Captain Cook Highway',l:'Australien',km:75,m:[6,7,8,9],zeit:'Ganzjährig befahrbar. Wer im Meer schwimmen will, meidet Oktober bis Mai',
k:'Küstenstraße im tropischen Queensland, zwischen Regenwald und Korallenmeer.',
hinweis:'Von Oktober bis Mai treiben vor der Küste teils tödlich giftige Quallen (Irukandji und Seewespe). In der Gegend leben auch Salzwasserkrokodile.',
tipp:'Kein Allrad nötig, aber eine gute Klimaanlage. Weiter nördlich geht es mit der Fähre über den Daintree River nach Cape Tribulation.',
stops:[['Cairns',-16.92,145.77],['Palm Cove',-16.745,145.67],['Mossman',-16.461,145.373]],
weg:[[-16.92,145.77],[-16.745,145.67],[-16.53,145.46],[-16.461,145.373]],
sim:[
{n:'B9 auf Mauritius',l:'Mauritius',a:'Le Morne',b:'Souillac',km:40,m:[5,6,7,8,9,10,11,12],weg:[[-20.45,57.32],[-20.49,57.372],[-20.503,57.4],[-20.517,57.517]],k:'Um den Felsen Macondé und zu den Klippen von Gris Gris. Linksverkehr.'},
{n:'Coral Coast Road',l:'Fidschi',a:'Korotogo',b:'Pacific Harbour',km:73,m:[5,6,7,8,9,10],weg:[[-18.173,177.545],[-18.25,178.07]],k:'Auf der Queens Road zwischen Regenwald und Riff an der Südküste von Viti Levu. In der Sovi Bay starke Strömungen. Linksverkehr.'},
{n:'Shek O Road',l:'Hongkong',a:'Central',b:'Shek O',km:23.5,m:[10,11,12,1,2,3],weg:[[22.281,114.158],[22.257,114.194],[22.236,114.197],[22.24,114.225],[22.23,114.252]],k:'Aus der Stadt über die Repulse Bay und den Höhenzug Dragon’s Back in ein Fischerdorf. Linksverkehr.'}]},

310:{r:'Ozeanien',t:'Die Great Alpine Road',l:'Australien',km:312,m:[3,4,5],zeit:'Im australischen Herbst, wenn sich das Laub färbt',
k:'Australiens höchstgelegene befestigte Straße: von Wangaratta durch die Alpen Victorias bis zu den Seen von Gippsland.',
hinweis:'Ab Anfang Juni sind Schneeketten Pflicht. Von und nach Melbourne kommen je rund 3 Stunden Fahrt dazu.',
tipp:'Unterkünfte in Beechworth (Armour Motor Inn), Bright (Bright on Track) und Omeo (Omeo Motel). Beechworth und Bright haben eigene Brauereien.',
stops:[['Wangaratta',-36.358,146.312],['Beechworth',-36.359,146.687],['Bright',-36.729,146.96],['Omeo',-37.098,147.593],['Bairnsdale',-37.825,147.628]],
weg:[[-36.358,146.312],[-36.359,146.687],[-36.729,146.96],[-36.985,147.13],[-37.098,147.593],[-37.708,147.83],[-37.825,147.628]],
sim:[
{n:'Die Black Spur',l:'Australien',a:'Healesville',b:'Marysville',km:30,m:[10,11,12,1,2,3,4],weg:[[-37.653,145.514],[-37.565,145.65],[-37.51,145.748]],k:'Enge Kurven durch Eukalyptuswald und Riesenfarne, am besten an einem Wochentag.'},
{n:'Am Murray River entlang',l:'Australien',a:'Albury-Wodonga',b:'Mildura',km:660,m:[9,10,11,3,4,5],weg:[[-36.08,146.916],[-36.055,146.46],[-36.13,144.75],[-35.338,143.554],[-34.185,142.162]],k:'Gemütlich den längsten Fluss Australiens hinunter, über das Weingebiet Rutherglen und die Dampferstadt Echuca.'},
{n:'Von Mansfield nach Marysville',l:'Australien',a:'Mansfield',b:'Marysville',km:175,m:[11,12,1,2,3,4],weg:[[-37.052,146.087],[-37.3,146.14],[-37.57,146.25],[-37.51,145.748]],k:'Schotterstraßen durch Wald und Gebirge über Woods Point. Tankstopps vorher planen.'}]},

316:{r:'Ozeanien',t:'The Track: Von Alice Springs nach Darwin',l:'Australien',km:1500,m:[6,7,8],zeit:'Australischer Winter von Juni bis August, Trockenzeit mit erträglicher Hitze',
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
