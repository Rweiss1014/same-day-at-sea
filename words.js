// The English in this file is my own translation (Claude, Dec 27, 2026), not the logbooks' and not the CLIWOC team's.
// Wind and sail terms follow the CLIWOC Multilingual Dictionary (2003): bramzeil = topgallant, marszeil = topsail,
// onderzeil = course (the lowest sail), bovenbramzeil = royal, gereefd = reefed.

const TABLE = `
MOOI WEER = Fine weather
MOOI = Fine
GOED WEER = Good weather
GOED = Good
SCHOON WEER = Fine, clear weather
DROOG WEER = Dry weather
WARM WEER = Warm weather
HEET WEER = Hot weather
TOT MOOI WEER = Turning to fine weather
BUIIG = Squally
BUIIG WEER = Squally weather
BUIIGE LUCHT = Squally sky
BUIIG VAN WIND = Squally with wind
MINDER BUIJIG = Less squally
BUIEN = Squalls
BUIEN VAN WIND EN WEERLICHT = Squalls of wind, and lightning
ZWARE BUI = A heavy squall
ZWARE DONDERBUIEN, DONDER, WEERLICHT = Heavy thunderstorms, thunder, lightning
DONDER EN BLIKSEM = Thunder and lightning
WEERLICHT = Lightning
WEERLIGT = Lightning
WEERLICHT IN 'T WESTEN = Lightning in the west
STORMVLAGEN = Storm gusts
MET NU EN DAN STORMBUIEN = With storm squalls now and then
HARDE TRAEVATEN MET WIND = Hard thundersqualls with wind
GEREEFDE MARSZEILSKOELTE EN AANNEMENDE TOT GEREEFDE ONDERZEILSKOELTE MET STORMBUIEN = Reefed-topsail breeze, rising to a reefed lower-sail wind, with storm squalls
TRAVATIG WEER MET BUIEN = Thundersqualls and showers
PASSAAT = Trade wind
MISTIG = Foggy
MISTIG WEER = Foggy weather
DIK WEER = Thick weather
DIKKE LUCHT = Thick sky
DIKKE VERSTOPTE LUCHT MET DONDER WEERLIGT = Thick, choked sky, with thunder and lightning
DIKKE VERSTOPTE LUCHT ZWARE ONDER EN WEERLIGT = Thick, choked sky, heavy thunder and lightning
KLARE LUCHT = Clear sky
HELDERE LUCHT = Bright, clear sky
ZEER HELDERE LUCHT = Very bright, clear sky
HELDERE LUCHT MOOI WEER = Bright, clear sky, fine weather
HELDERE LUCHT, HEIÏGE LUCHT = Bright sky, then hazy
KLARE-BUIIGE LUCHT = Clear sky, then squally
KLARE OVERDRIJVENDE BUIIGE LUCHT = Clear, with squall clouds passing over
OVERDRIJVENDE TOT OPKLARENDE LUCHT = Passing clouds, clearing up
BEWOLKTE LUCHT = Cloudy sky
BETROKKEN LUCHT = Overcast sky
AFWISSELENDE LUCHT = Changing sky
GRAUWE LUCHT = Gray sky
GRAAUW LUCHT, VERVOLGENS H00 = Gray sky
DEIZIGE LUCHT = Hazy sky
DIJSIGE LUCHT = Hazy sky
HEGE LUCHT = Hazy sky
HEIIGE LUCHT = Hazy sky
HEIJIGE LUCHT = Hazy sky
NEVELACHTIG = Misty
REGENACHTIGE LUCHT = Rainy sky
REGENACHTIG WEER = Rainy weather
REGEN = Rain
MET REGEN = With rain
EN REGEN = And rain
MOTREGEN = Drizzle
STERKE REGEN = Hard rain
ZWARE REGEN = Heavy rain
SOMS REGEN = Rain at times
AF EN TOE REGEN = Rain now and then
REGENBUIEN = Rain showers
REGEN BUIEN = Rain showers
BUIEN VAN REGEN = Showers of rain
MET REGENVLAGEN = With gusts of rain
DIK VAN REGEN = Thick with rain
'S NACHTS REGEN = Rain in the night
REGEN EN HAGEL = Rain and hail
MET CONITNUELE ZWARE REGEN EN BUIIG VAN HARDE REGENS = Unending heavy rain, and squalls of hard rain
DEINING = A swell running
HOGE DEINING = A high swell
HOGE ZEE = A high sea
ZEER HOGE ZEE = A very high sea
ZWARE ZEE = A heavy sea
HOGE, ZWARE ZEE = A high, heavy sea
MINDER ZEE = Less sea
HOGE ZEE UIT HET Z = A high sea from the south
HOGE ZEE UIT HET ZW = A high sea from the southwest
HOGE ZEE UIT NO = A high sea from the northeast
AW: RUIGE EN HOGE ZEE UIT NO = A rough, high sea from the northeast
STERKE RAVELING VAN STROOM = Strong ripples of current
STROOM NOG OM DE NW = Current still setting northwest

VROUWSLAAF OVERLEDEN. LIETEN TUSSENDEKS SCHOONMAKEN = An enslaved woman died. They had the deck below cleaned.
DE MATROOS HUYBERT VAN DER LEEUW VAN GOUDA IS OVERBOORD GEVALLEN EN VERDRONKEN. = The sailor Huybert van der Leeuw, from Gouda, fell overboard and drowned.
MATROOS ABRAHAM SPOOR VAN ZIERIKZEE OVERLEDEN = The sailor Abraham Spoor, from Zierikzee, died.
ONDER BEDREIGING VAN EEN PISTOOL MOCHT NIEMAND AAN WAL. = Under threat of a pistol, nobody was allowed ashore.
BRACHTEN EEN ZIEKE NAAR HET HOSPITAAL. = Brought a sick man to the hospital.
HIELDEN VERKOOP VAN DE PLUNJES VAN DE DESERTEURS. = Held a sale of the deserters' clothes.
BELOVEN DE BOTTELIER GENOEGDOENING IN SURINAME (?) = Promised the steward satisfaction in Suriname (?)
DOEN HET SEIN VOOR DE LOODS = Made the signal for the pilot
HAALDEN 23 VARKENS WATER AAN BOORD = Brought 23 "varkens" of water aboard (a kind of cask)
VEEL VIS BIJ HET SCHIP = Many fish around the ship
ZIEN EEN LANDVOGEL STERK LIJKEND OP EEN PLEVIER OF HOUTSNIP. = Saw a land bird, very like a plover or a woodcock.
ZIEN ENIGE MUUKEN (?) = Saw some "muuken" (perhaps mollymawks, a small albatross)
ZIEN MALMAKKE EN MALGASSE = Saw mollymawks, and gannets or boobies
ZIEN VEEL WITTE STRANDMEEUWEN EN SCHAARVOGELS. = Saw many white gulls and schaarvogels (?).
LODEN OP DIEPTE VAN 72 VAAM FIJN WIT ZAND MET ZWARTE STIPPELTJES EN ENKELE SCHELPJES. = Sounded at 72 fathoms: fine white sand with little black specks, and a few small shells.
ZAGEN EEN VUUR, PRESUMEERDEN DAT WE BEZUIDEN DE KIEKASSEN (?) WAREN = Saw a light, and guessed we were south of the "Kiekassen" (perhaps the Casquets rocks)
PASSEREN DE EQUATOR = Crossed the equator
LICHTEN ANKER, WATER IS 2,5 VM GEWASSEN. = Raised anchor. The water has risen two and a half fathoms.
LICHTEN ANKER EN GAAT ONDERZEIL. = Raised anchor and set sail.
ANKER OP. = Anchor up.
ONDER ZEIL = Under sail
KWAMEN OP 29-12-1964 TEN ANKER VOOR KAAP MUSERADE. = Came to anchor off Cape Mesurado on the 29th. (The transcriber typed the year as 1964.)
GINGEN OP HET SEIN VAN DE COMMANDANT ONDER ZEIL. VERLIETEN OP 3 JANUARI STRAAT SUNDA. = Set sail on the commander's signal. Left the Sunda Strait on January 3.
MET DE MIDDAG DE NEEDLES NOTN. = At noon the Needles bore northeast by north.
PASSEERDEN IN DE VOORMIDDAG DE BARK ANETTE VAN CALLASTE NAAR GENUA HEBBENDE 54 DAGEN REIS. = In the morning, passed the bark Anette, from "Callaste" to Genoa, 54 days out.
'S-NACHTS WEERLICHT VAN ZZO - ZO = Lightning in the night, from the south-southeast to the southeast
GINGEN ZZO AAN OM NOORWEGEN TE ZOEKEN. DEWIJL WIJ HET NIET LANGER IN ZEE KONDE HOUDEN, WANT ONS SCHIP EN ROER WIERD BIJ IEDER STROM HOE LANGER HOE ZWAKKER… = Steered south-southeast to look for Norway, because we could not hold out at sea any longer. With every storm our ship and rudder grew weaker and weaker…
MAAKTEN DE ZEILEN LOS EN LIETEN DEZE DROGEN. = Loosened the sails and let them dry.
MORGEN: VOORMARSZEIL BIJ. DE REEVEN UIT HET MARSZEIL. = Morning: set the fore topsail. Shook the reefs out of the topsail.
REPARATIE STENG EN GROOTZEIL = Repaired the topmast and the mainsail
SCHIP WERKTE ZWAAR DOOR MEER AANNEMENDE WIND EN ZEE. = The ship labored hard as wind and sea kept rising.
SLINGEREN ZWAAR = Rolling heavily
STEKEN DE TOUWEN IN ALLE DRIE DE ANKERS. = Bent the cables to all three anchors.
TEREN EN KALVATEN SCHIP. SLAAN LIJNNE. = Tarred and caulked the ship. Made line.
HET COMPAGNIESCHIP MIDDELDIJKEN EEN COMPAGNIES CHALOUP VAN HIER VERTROKKEN. = The Company ship Middeldijk and a Company sloop left here.
KONVOOI MET VAN DER WERFF, DE PRINS VAN ORANJE, DE EUREDICE EN DE HAAIJ = In convoy with the Van der Werff, the Prins van Oranje, the Euredice and the Haaij
ONTMOETING MET 16 O. I. COMPAGNIESCHEPEN EN 1 SPAANS OORLOGSCHIP = Met 16 East India Company ships and one Spanish warship
VLOOT BESTOND UIT DE SCHEPEN: BEHEMOTH, CONCORDIA, OUD HAARLEM, VREEBURG, DOLFIJN = The fleet was the Behemoth, Concordia, Oud Haarlem, Vreeburg and Dolfijn

BELLE = Fine
GROSSE = Heavy
TRÉS GROSSE = Very heavy
EXTREMEMENT GROSSE = Extremely heavy
PEU AGITÉE = A little rough
TOMBÉ = Gone down
PLUIE = Rain
DE LA PLUIE = Some rain
BEAU TEMPS = Fine weather
BRUME = Fog
CHARGÉ = Heavy sky
CHAUD = Hot
COUVERT = Overcast
COUVERT, BEAU = Overcast, fine
NUAGEUX = Cloudy
NÉBULEUX = Misty
PAR GRAINS = In squalls
PAR GRAINS ET PLUVIEUX = Squally and rainy
A 8 HS DU MATIN APAREILLÉ. MOUILLÉ A LA RADE DE ISLE D'RE A 2.5 HS A PRÉE MIDI. = Set sail at 8 in the morning. Anchored in the road of the Île de Ré at half past two.
A LAS 2 HS APREE MIDI MOUILLÉ A LA RADE DE PORT LEONIDE Á LA GRANDE TERRE DE LA GUADELOUPE = At 2 in the afternoon, anchored in the road of Port Leonide, Grande-Terre, Guadeloupe
APAREILLÉ = Set sail
DEPART DU ST. PIERRE = Left Saint-Pierre
MOUILLÉ DE LA RIVIERE = Anchored off the river
PARTANCE DE LA BASSE TERRE = Leaving Basse-Terre

EXPERIMENTAMOS ESTE DIA MUCHO FRIO = This day we felt great cold.
EXPERIMENTARON MUCHO FRIO = They felt great cold.
CONTINUARON NAVEGANDO POR ENTRE BANCAS DE NIEVE SIGUIENDO SU CAMINO CON TODA VIGILANCIA PARA ZAFARSE DE ELLAS = They sailed on between masses of ice, keeping their course, and keeping every watch to stay clear of them.
OBSERVA EL BAUPRES RENDIDO, LO ASEGURA CON 4 JIMIELGAS Y FUERTES TRINCAS = Found the bowsprit sprung, and made it safe with four splints and strong lashings.
OSCURO PERO SIN MALICIA = Dark, but without malice
HORIZONTES OFUSCADOS Y CADA VEZ MAS FIERO EL SEMBLANTE = Horizons darkened, and the face of the sky growing fiercer and fiercer
LLOVIA MUCHO A LA TARDE. PROSIGUE FUERTE EL PONIENTE CON INSTANTES DE CALMA = It rained hard in the afternoon. The west wind stays strong, with moments of calm.
A LAS 15:30 CARGO MUCHO EL VIENTO CON ESPESOS AGUACEROS. A LAS 19:00 ACLARO POR EL NO = At 3:30 the wind came on hard, with thick downpours. At 7 it cleared in the northwest.
A LAS 16:30 VINO UNA TURBONADA DE AGUA, RELAMPAGOS Y TRUENOS = At 4:30 a squall came, with rain, lightning and thunder.
ACHUBASCADOS Y CON MALA APARIENCIA FRECUENTES RELÁMPAGOS. AL AMANECER SE OBSERVA EL SOL. = Squally and ugly-looking, with constant lightning. At dawn the sun is seen.
AGUACERADOS PAMPERO = Downpours, a pampero blowing
ALGO PICADA = A little choppy
ALGO PICADA DEL VIENTO = A little choppy from the wind
ALTERADA = Unsettled
ALTIBA = High
APACIBLE = Gentle
BASTANTE PICADA = Quite choppy
BELLA = Beautiful
BONANCIBLE = Mild
BUENA = Good
CRECIDA = Grown high
DEL SE AUNQUE AMAINANDO ALGO = From the southeast, though easing a little
DEL SSE = From the south-southeast
DEL SSE FUE CALMANDO DESPUES DEL MEDIODIA = From the south-southeast, growing calm after midday
DEL VIENTO = Running with the wind
DEL VTO = Running with the wind
GRANDE = Large
GRANDE DEL NNO = Large, from the north-northwest
GRUESA Y ENCONTRADA DEL NO Y NNO = Heavy and confused, from the northwest and north-northwest
GRUESA Y ENCONTRADA DEL SO AL ONO = Heavy and confused, from the southwest round to the west-northwest
LLANA = Flat
MAREJADA DEL ENE = A swell from the east-northeast
MAREJADA DEL NNE = A swell from the north-northeast
MARETA DEL SE = A low swell from the southeast
MARETA DEL VIENTO = A low swell with the wind
MODERADA = Moderate
MÁS GRUESA = Heavier
PICADA = Choppy
PICADO = Choppy
PICADA DEL N = Choppy from the north
PICADA DEL NO = Choppy from the northwest
PICADA DEL SE = Choppy from the southeast
PICADA DEL SO = Choppy from the southwest
PICADA Y ENCONTRADA DEL S Y NO = Choppy and confused, from the south and northwest
POCA PICADA DEL S = A little choppy from the south
SORDA AL SE = A dull swell to the southeast
AGUACEROS = Downpours
CERRADO = Closed in
CHUBASCOS = Squalls
CHUVASCO = A squall
CONTINUA = Without stopping
CONTINUAS AGUACEROS = Endless downpours
RECIA = Hard
AMANECIO DESPEJADO = Dawn came clear
AMANECIO DESPEJADO POR EL 1º Y 2º CUADRANTE, ATURBONADOS EL 3º Y 4º CUADRANTES = Dawn came clear to the east, stormy to the west
ASÍ ANOCHEC. Y AMANECIÓ. = Night fell that way, and dawn came the same.
BUEN TIEMPO = Good weather
CARGADOS DE MAL SEMBLANTE = Heavy, with a bad face
CARGADOS NUBES PARDAS = Heavy with dark clouds
CERRADO EN AGUAS = Closed in with rain
CIELO NUBLADO Y HORIZONTES ATURBONADOS. CONTINUOS CHUBASCOS = Cloudy sky, stormy horizons, one squall after another
CIELO TOLDADO, HORIZONTES CARGADOS = Sky covered over, horizons heavy
CIELOS NUBLADOS = Cloudy skies
CIELOS OSCUROS Y ATURBONADOS = Dark, stormy skies
CIELOS Y HORIZONTES ABRISADOS = Breezy-looking skies and horizons
CIELOS Y HORIZONTES CARGADOS = Heavy skies and horizons
CIELOS Y HORIZONTES CARGADOS Y ATURBONADOS = Heavy, stormy skies and horizons
CIELOS Y HORIZONTES CARGADOS Y RECIAS AGUAS = Heavy skies and horizons, and hard rain
CIELOS Y HORIZONTES CLAROS = Clear skies and horizons
CIELOS Y HORIZONTES CUBIERTOS DE NUBES = Skies and horizons covered in cloud
CIELOS Y HORIZONTES DE BUEN CARIZ, NUBES PARDAS = Skies and horizons looking well, dark clouds
CIELOS Y HORIZONTES OSCUROS Y ATURBONADOS = Dark, stormy skies and horizons
CLARO = Clear
CLAROS Y LUEGO NUBLADO OSCURO Y DE MAL CARIZ = Clear, then cloudy, dark and looking bad
CON ALGUNOS CHUBASCOS DE BRISA = With some breezy squalls
CON CELAJES = With streaks of cloud
CON LLUVIAS VARIABLES = With rain on and off
HORIZ. CARGADOS = Heavy horizons
HORIZONTES ACHUBASCADOS = Squally horizons
HORIZONTES ATURBONADOS = Stormy horizons
HORIZONTES CARGADOS = Heavy horizons
HORIZONTES CARGADOS POR EL 1º Y 4º CUADRANTE = Horizons heavy to the north
HORIZONTES CLAROS = Clear horizons
HORIZONTES CLAROS, SEMBLANTE SERENO = Clear horizons, a serene face to the sky
HORIZONTES DESPEJADOS = Open, clear horizons
HORIZONTES MUY CARGADOS Y AGUACERADOS EXPERIMENTANDO VARIOS CHUBASCOS Y REPETIDOS RELAMPAGOS = Horizons very heavy and raining, with several squalls and lightning again and again
HORIZONTES MUY CLAROS = Very clear horizons
HORIZONTES NUBOSOS = Cloudy horizons
HORIZONTE SIEMPRE ATURBONADO. DE LAS 22:00 A LAS 0:00 HUBO RECIOS CHUBASCOS CON MAL CARIZ POR TODAS PARTES E IGUAL SUCEDIÓ DESDE LAS 4:00 A LAS 6:00 = The horizon always stormy. From 10 to midnight, hard squalls and a bad look on every side, and the same again from 4 to 6.
MUY OSCURO = Very dark
OSCUROS PO R TODAS PARTES ACHUBASCADO CON OCONTINUOS RELÁMPAGOS = Dark on every side, squally, with endless lightning
SOL CUBIERTO = The sun covered
TOLDADO = Covered over
TPO CLARO, HORIZ. FOSCOS. = Clear weather, dusky horizons
ESTAS 24 HORAS. VIENTO FRESCO, CIELO Y ORIZONTES CARGADOS DE CELAJERÍA CLARA = These 24 hours a fresh wind, the sky and horizons full of light cloud
ANOCHECIÓ ASEMBLANTADO, VTO. RECIO (...) AMANECIÓ EN LOS MISMOS TÉRMINOS. = Night fell looking doubtful, the wind hard. Dawn came on the same terms.
ANOCHECIÓ CIELO CLARO Y HORIZONTE CARGADO AMANECIÓ CARGADO = Night fell with a clear sky and a heavy horizon. Dawn came heavy.
ANOCHECIÓ CIELO CLARO Y HORIZONTES CARGADOS, VIENTO LSE Y MARETA DEL MISMO, AMANECIÓ CARGADO, VIENTO LSE FRESQUITO, MARETA DEL SE = Night fell with a clear sky and heavy horizons. Dawn came heavy, with a fresh little wind from the east-southeast and a low swell.
ANOCHECIÓ CON EL CIELO CLARO ORIZONTES ACELAJADOS VIENTO FRESQUITO..., AMANECIÓ EL CIELO Y ORIZONTES ACELAJADOS VIENTO VONANCIBLE MAR BUENA = Night fell with a clear sky, streaked horizons and a fresh little wind. Dawn came streaked with cloud, the wind mild, the sea good.
ANOCHECIÓ CON LOS CIELOS Y ORIZONTES BRISADOS = Night fell with breezy-looking skies and horizons.
ANOCHECIÓ CON LOS HORIZONTES NOBULOSOS AMANECIÓ ABROMADO. = Night fell with cloudy horizons. Dawn came misty.
ANOCHECIÓ CON LOS ORIZONTES ACELAJADOS AMANECIÓ CON LOS ORIZONTES OFUSCOS = Night fell with streaked horizons. Dawn came with dim ones.
ANOCHECIÓ ACELAJADO, EL VTO FRSQUITO, MAR LLANA (...). AMANECIÓ COMO ANOCHECIÓ. = Night fell streaked with cloud, a fresh little wind, the sea flat. Dawn came the way night fell.
ANOCHECIMOS CON LOS HORIZ. ACELAJADOS, LA MAR DEL VTO Y ESTE CALMOSO (...) AMANECIÓ COMO ANOCHECIÓ. = Night fell on us with streaked horizons and hardly any wind. Dawn came the way night fell.
ANOCHESIMOS CON LOS ORIZONTES AZELAJADOS, LA MAR DEL VIENTO Y ÉSTE CALMOSO..., AMANECIÓ COMO ANOCHECIÓ = Night fell on us with streaked horizons and hardly any wind. Dawn came the way night fell.
ANOCHECIMOS CON LOS HORIZ. ACELAJADOS, LA MAR DEL NO, EL VTO BONANCIBLE POR EL SSO (...) AMANECIÓ COMO ANOCHECIÓ. = Night fell on us with streaked horizons, the sea from the northwest, a mild wind. Dawn came the way night fell.
ANOCHEC. CIELO Y HORIZ. CON CELAJ. PARDA (...).AMANEC. CIELO Y HORIZ. CARGADOS DE CELAJ. Y OFUSCOS. = Night fell with dark streaks of cloud. Dawn came heavy with cloud, and dim.
ANOCHEC. HORIZ. CALIMOSOS, VTO CASI CALMA, (...). AMANEC. TOLDADO, HORIZ. CARGADOS, MAR LLANA. = Night fell with hazy horizons and almost no wind. Dawn came covered over, horizons heavy, the sea flat.
ANOCHEC. HORIZ. PARDOS, BASTANTE MAR Y VTO S FRESCO.(...) (AL AMANECER) MUCHA CERRAZÓN (...) A LAS 10 (...) VTO SSO BONANCIBLE Y MAR LO MISMO. = Night fell with dark horizons, plenty of sea and a fresh south wind. At dawn it was closed in tight. By 10 the wind was mild.
ANOCHEC. HORIZ. Y CIELO NUBLADOS, MAR LLANA, VTO SE FRESCO (...). AMANEC. HORIZ. MUY CARGADOS Y OSCUROS, MAR LLANA, VTO SE FLOJO. = Night fell cloudy, the sea flat, a fresh southeast wind. Dawn came very heavy and dark, the sea flat, the wind slack.
ANOCHEC. TODO MUY OSCURO, LLOVIENDO, VTO FRESCO Y MAR PICADA DEL S. AMANEC. LO MISMO., PERO CON LA DIF. DE HABERSE QUEDADO LA MAR DEL S.Y ESTAR PICADA = Night fell with everything very dark, raining, a fresh wind and a choppy sea from the south. Dawn came the same, except that the southern sea stayed, and was choppy.
AMANEC. HORIZ. ACELAJADOS, VTO SE, MARETA DEL VTO = Dawn came with streaked horizons, a southeast wind and a low swell.
EL TPO HA ESTADO NEBULOSO, LOS HORIZ. CON CELAJ. ESPESA, EL VTO BONANCIBLE, LA MAR DEL MISMO. = The weather has been misty, the horizons thick with cloud, the wind mild.
ELVTO ESTABA ATURBONADO Y CON FRECUENTES RÁFAGAS (...) ACLARÓ POR LA NOCHE LLAMÁNDOSE AL SO. = The wind was stormy, gust after gust. It cleared in the night and went round to the southwest.
QUEDAMOS CON(...) LOS HORIZ. CLAROS, EL VTO BONANCIBLE Y (...) ANOCHEC. ID. AMANECIÓ ID. CON LA BRISA MÁS ALEGRE. = We were left with clear horizons and a mild wind. Night fell the same. Dawn came the same, with a more cheerful breeze.
VIENTO SSE FRESCO AMANECIÓ CON LOS ORIZONTES NUBULOSOS, LA MAR LLANA, EL VIENTO POR EL SE BONANZIBLE. = A fresh wind. Dawn came with cloudy horizons, the sea flat, the wind mild from the southeast.
VTO FRESCO, MAR LLANA, TPO. CLARO, ORIZONTES FOSCOS (...) ANOCHECIÓ CON LOS HORIZONTES Y CIELO NUBLADO, MAR LLANA, VTO SE. FRESCO (...) AMANECIÓ CON L = A fresh wind, a flat sea, clear weather, dusky horizons. Night fell cloudy. (The transcription is cut off here.)
A LAS 20:00 SONDAN Y HALLAN FONDO DE ARENA MENUDA EN 44 BRAZAS. LOS DATOS SUELEN SER DEL AMANECER Y LA OBSERVACION DEL MEDIODIA = At 8 in the evening they sounded, and found fine sand at 44 fathoms.
SIGUEN FONDEADOS. BAJAN CON LA LANCHA A EXPLORAR. DESCRIBE EL AGUA DULCE QUE TOMAN DEL RIO SAN JOSÉ Y OTROS ARROYOS, LAS TIERRAS INMEDIATAS A LA PLAYA, EL ARBOL DE WINTER Y OTROS ARBOLES, EL MARISCO, PECES. MEDICION Y DATOS DEL MEDIODIA O DE LA SINGLADURA, MUCHAS VECES LOS DESCRIPTORES SON DEL AMANECER = Still at anchor. They go ashore in the launch to explore. The log describes the fresh water from the San José river, the land behind the beach, the Winter's bark tree, the shellfish and the fish.
PASÓ A LA ENSENADA DE STA. ELENA, DONDE ESTUVO 24 HORAS (...) NO SE PRODUCE SINO SAL, QUE SÓLO PUEDE EXPORTARSE POR EL GOBIERNO, ES ESCASA DE AGUA PARA BEBER Y LA QUE HAY ES BASTANTE SALOBRE. = Went over to the bay of Santa Elena and stayed 24 hours. Nothing is produced there but salt. Drinking water is scarce, and what there is tastes of salt.
A LAS 6 1/2 DE LA TARDE FONDEAMOS EN DICHO PUERTO (...) A LAS 10 1/2 (DE LA MAÑANA) DIMOS LA VELA(...) A MEDIODÍA ESTÁBAMOS TODAVÍA DENTRO DE LABAHÍA = At half past six in the evening we anchored in that port. At half past ten in the morning we set sail. At midday we were still inside the bay.
NO OBSERVÉ = I took no observation

SMALL PIECES OF LOOSE ICE = Small pieces of loose ice.
AT 8 SAW A LARGE ISLAND OF ICE, DISTANCE 5 MILES, AM THIS ISLAND OF ICE WAS SEEN LATE TOWARDS EVENING, AM ICE SEEN ALL DAY = At 8 saw a large island of ice, distance 5 miles. This island of ice was seen late towards evening. Ice seen all day.
A LITTLE OF THE GULF WEED SEEN THIS DAY = A little of the gulf weed seen this day.
SOME WHALES IN SIGHT. = Some whales in sight.
PIRATES = Pirates.
AT 8PM WAS POOPED AND THROWD OVERBOARD ALL THE SHOT BUT FOURLY (?) TO LIGHTEN THE SHIP BY THE STERN AND ALL THE HENCOOPS. AT 9 SWAYD UP THE FOREYARD AND SET FORESAIL TO KEEP THE SEA FROM BREAKING IN UPON US = At 8 p.m. was pooped, and throw'd overboard all the shot but fourly (?) to lighten the ship by the stern, and all the hencoops. At 9 sway'd up the foreyard and set foresail to keep the sea from breaking in upon us.
1 SNOW IN COMPANY = 1 snow in company (a snow is a two-masted ship)
SNOW FROM MALAGA = Met a snow from Málaga (a snow is a two-masted ship)
11 SAILS OF CONVOY = 11 sails of convoy
20 SAILS IN COMPANY = 20 sails in company
3 INDIAMEN IN COMPANY = 3 Indiamen in company
3 SAILS IN COMPANY = 3 sails in company
52 SAILS IN SIGHT = 52 sails in sight
91 SAILS IN COMPANY = 91 sails in company.
ALL THE CONVOY IN COMPANY = All the convoy in company
COMMODORE. ALL THE SQUADRON IN SIGHT = The Commodore, and all the squadron in sight
CONVOY = Sailing in convoy
CONVOY AND LION = Sailing with a convoy and the Lion
CONVOY IN COMPANY = Convoy in company
DUKE OF GRAFTON = Sailing with the Duke of Grafton
FLEET IN COMPANY = Fleet in company
FRIGATE = Met a frigate
IN COMPANY AS BEFORE = In company as before
IN COMPANY THE PRINCESS OF WALES & ISABELLA = In company, the Princess of Wales and Isabella
PHAETON, LANCASTER & 2 PRIZES = With the Phaeton, the Lancaster and 2 prizes
PRIZE IN COMPANY = Prize in company
ROYAL ADMIRAL = Sailing with the Royal Admiral
RUBY, DARRINGTON INDIAMAN, UNKNOWN = With the Ruby, the Darrington Indiaman, and one unknown
SAW A SAIL IN THE SE QUARTER = Saw a sail in the southeast
SCORPION IN COMPANY = Scorpion in company
SQUADRON IN COMPANY = Squadron in company
WARWICK AND CAERNARVON IN COMPANY = Warwick and Caernarvon in company
YORK, ADVENTURE, CONVOY IN COMPANY = York, Adventure and convoy in company
THROWD OVERBOARD = Throw'd overboard

ACHUBASCADO = Squally
STIJVE GEREEFDE MARSZEILSKOELTE, EN ONDERZILS EN WEEDER AFNEEMENDE KOELTE TOT STIL = Stiff reefed-topsail breeze, then a lower-sail wind, then falling away to calm
AMAINANDO ALGO = The wind easing a little
APACIBLE PERO MUY VARIABLE = Gentle, but very changeable
APACIBLE, LUEGO EN AUMENTO = Gentle, then rising
ATURBONADO Y CON FRECUENTES RÁFAGAS = Stormy, gust after gust
CALMA = Calm
CALMOSO = Nearly calm
CALMOSO - FRESQUITO = Nearly calm, then a fresh little wind
CONTRARIOS = Against us
CUASI CALMA EN TODO = Almost calm in everything
FLOJITO = A slack little wind
FLOJO = Slack wind
FLOXO = Slack wind
FLOJO Y VARIABLE = Slack and changeable
FRESCACHON = A hard, fresh wind
FRESCO = Fresh wind
FRESQUITO = A fresh little wind
FUERTE = Strong wind
GALENO = A soft wind
MODERADO = Moderate wind
MUI VONANCIBLES = Very mild winds
MUY BONANCIBLE = Very mild wind
MUY VARIABLES = Very changeable winds
MÁS FRESCO = Fresher
RECIO = Hard wind
VARIABLE = Changeable
BEAU FRAIS = Fine fresh wind
BON FRAIS = Good fresh wind
BON FRAIS ET GRAINS = Good fresh wind, and squalls
BONNE BRISSE = Good breeze
CALME = Calm
FORT PETITE ET CALME = Very little, then calm
FORTE BRISE = Strong breeze
FRAIS = Fresh wind
GRAND FRAIS = Great fresh wind
GRO FRAIS = Heavy fresh wind
GROS FRAIS = Heavy fresh wind
JOLI FRAIS = Pretty fresh wind
JOLIE FRAIS = Pretty fresh wind
JOLY FRAIS = Pretty fresh wind
MOYEN = Middling wind
PETITE BRISE = Little breeze
`;

export const T = new Map(TABLE.split('\n').filter(l => l.includes(' = ')).map(l => {
  const i = l.indexOf(' = ');
  return [l.slice(0, i).trim(), l.slice(i + 3).trim()];
}));
T.set('BONANCIBLE|wf', 'Mild wind'); T.set('APACIBLE|wf', 'Gentle wind');

// Dutch wind words, put together the way the Dutch did it: an adjective, then the highest sail she could still carry.
const NL = {
  BRAMZEILSKOELTE: 'topgallant breeze', BRAMZEILS: 'topgallant', BOVENBRAMZEILSKOELTE: 'royal-sail breeze',
  MARSZEILSKOELTE: 'topsail breeze', 'MARSZEILSKOELTE?': 'topsail breeze (?)', TOPZEILSKOELTE: 'topsail breeze',
  ONDERZEILSKOELTE: 'lower-sail wind', ONDERZILS: 'lower-sail wind', LEIZIJLSKOELTE: 'studding-sail breeze', LEIZEILSKOELTE: 'studding-sail breeze', '(LZK)': '',
  LABBERKOELTE: 'light breeze', KOELTE: 'breeze', KOELTJE: 'little breeze', LUCHTJE: 'light air', LUCHTJES: 'light airs',
  LABBER: 'light', LABBERE: 'light', GEMENE: 'ordinary', GEMEENE: 'ordinary', GEM: 'ordinary', ORDINAIRE: 'ordinary', STIJVE: 'stiff', "'STIFF'": 'stiff',
  FRISSE: 'fresh', SLAPPE: 'slack', FLAUWE: 'faint', FLAUW: 'faint', LICHTE: 'light', KLEINE: 'small', HELDERE: 'clear', HARDE: 'hard', ZWARE: 'heavy', SWAER: 'heavy', SWARE: 'heavy',
  ONGESTADIGE: 'unsteady', ONGESTADIG: 'unsteady', ONGELIJKE: 'uneven', GESTADIGE: 'steady', VARIABEL: 'variable', VARIABELE: 'variable', BUIIGE: 'squally', BUIIG: 'squally', TRAVATIG: 'thundersqualls',
  GEREEFDE: 'reefed', DICHT: 'close', DUBBEL: 'double', DUBBELGEREEFDE: 'double-reefed',
  AANNEMENDE: 'rising', AANNEMEND: 'rising', AFNEMENDE: 'falling', AFNEEMENDE: 'falling', AANWAKKERENDE: 'freshening', AANWAKKEREND: 'freshening',
  MINDERE: 'lesser', MINDER: 'less', MEERDER: 'more', STIL: 'calm', 'STIL?': 'calm (?)', STILTE: 'calm', STILLETJES: 'quite still', DOODSTIL: 'dead calm', DOODSTILTE: 'dead calm',
  ZUCHTJE: 'a breath of air', ZUCHTJES: 'breaths of air', ENKELE: 'a few', STORM: 'storm', STORMBUIEN: 'storm squalls', WIND: 'wind',
  MARSZEILS: 'topsail', MARSZEILSKOELE: 'topsail breeze', MARSZEILSKOETE: 'topsail breeze', MARZEILSKOELTE: 'topsail breeze', MARSZEILSKOELTEOELTE: 'topsail breeze', 'MARSZEILSKOELTE.': 'topsail breeze', MZK: 'topsail breeze', MARSZEILSBUIEN: 'topsail squalls', BRAM: 'topgallant', 'BRAMZEILSKOELTE.': 'topgallant breeze', BRAMZIJLSKOELTE: 'topgallant breeze', BRAMZEILSKOELTEOELTJE: 'topgallant breeze', ONDERZEILS: 'lower-sail', ONDERZEILSWEER: 'lower-sail weather',
  KOELTEN: 'breezes', KOELTENS: 'breezes', KOELTES: 'breezes', KOUWE: 'breeze', COUWE: 'breeze', COELTE: 'breeze', COELTJE: 'little breeze', LUCHIE: 'a light air', LUCHJE: 'a light air', LUGJE: 'a light air', LUGTJE: 'a light air', LUCHIES: 'airs', LUCHJES: 'airs', LABBERLUCHTJES: 'light airs', LABBERTJES: 'very light airs', LAB: 'light', SLAPJES: 'slack', SLAP: 'slack', SLAPPEN: 'slack', SLAPPERE: 'slacker',
  KALM: 'calm', KALMTE: 'calm', KLEIN: 'small', DOOD: 'dead', STILL: 'calm', STILLE: 'calm', BLADSTIL: 'perfectly calm', STILLEKES: 'quite still', HEEL: 'very', FLAAUW: 'faint', FLAAUWE: 'faint', STIFF: 'stiff', STIJF: 'stiff', STERKE: 'strong', FORSE: 'strong', BRAVE: 'good strong', FELLE: 'fierce', MOOIE: 'fine', MOOIJE: 'fine', AANGENAME: 'pleasant', GEMATIGDE: 'moderate', TAMELIJKE: 'fair', FRISSCHE: 'fresh', GEMFRISSE: 'fairly fresh', VLIEGENDE: 'raging', KOUDE: 'breeze',
  GEMEEN: 'ordinary', GEMEN: 'ordinary', 'GEM(ENE)': 'ordinary', GEWONE: 'ordinary', ORDENAIRE: 'ordinary', ONGEST: 'unsteady', 'ONG.': 'unsteady', ONGESTAIGE: 'unsteady', ONGETSADIGE: 'unsteady', ONEGALE: 'uneven', ONEGALEN: 'uneven', INEGALE: 'uneven', ONGELIJK: 'uneven', VERANDERLIJKE: 'changeable', OMLOPENDE: 'shifting', OMLOPEND: 'shifting', RONDLOPENDE: 'shifting', RONDLOPEND: 'shifting', RONDGAANDE: 'shifting', AFWISSELEND: 'by turns', BUIJIGE: 'squally', 'BUIÏGE': 'squally', TRAVIGE: 'thundery', TRAVADIGE: 'thundery',
  DICHTGEREEFDE: 'close-reefed', DIGTGEREEFDE: 'close-reefed', DUBBELDE: 'double', DUBBELD: 'double', DUBBELE: 'double', GEREEFD: 'reefed', GEREEFE: 'reefed', GEREEDE: 'reefed', 'GER.': 'reefed', 'GERF.': 'reefed', ONGESTGEREEFDE: 'unsteady reefed',
  AFNEMEND: 'falling', AFNEMEENDE: 'falling', AANNEMNDE: 'rising', ANNEMENDE: 'rising', AANNEEMENDE: 'rising', AANHOUDENDE: 'lasting', CONTINUERENDE: 'lasting', MINDERENDE: 'lessening', VERMINDERENDE: 'lessening', OPWAKKERENDE: 'freshening', AANNWAKKERENDE: 'freshening', MEER: 'more', MEERDERE: 'stronger',
  VLAGEN: 'gusts', WINDVLAGEN: 'gusts of wind', STORMVLAGEN: 'storm gusts', ORKAANVLAGEN: 'hurricane gusts', RUKWINDEN: 'gusts of wind', BUIEN: 'squalls', BUIJEN: 'squalls', BUIIEN: 'squalls', BUI: 'squall', WINDEN: 'winds', 'WIND.': 'wind', PASSAATWIND: 'trade wind', STORMWEER: 'stormy weather', STORMWEDER: 'stormy weather', TRAVADOS: 'thundersqualls',
  LATER: ', later', DAARNA: ', then', TOEN: ', then', DOCH: ', but', NOG: 'still', SOMTIJDS: 'sometimes', SOMTIIJDS: 'sometimes', TUSSENBEIDE: 'now and then', DOORGAANS: 'mostly', STEEDS: 'always', WEDEROM: 'again', SUBIET: 'suddenly', WAT: 'somewhat', IETS: 'somewhat', "'S": '', AVONDS: 'in the evening', MORGENS: 'in the morning', NOGAL: 'fairly',
  EN: 'and', TOT: 'to', MET: 'with', VAN: 'from', OOK: 'also', SOMS: 'sometimes', WEER: 'again', WEDER: 'again', WEEDER: 'again', EEN: 'a', WEINIG: 'little', MEEST: 'mostly', ZEER: 'very', NAAR: 'to', OF: 'or', DAN: 'then',
};
const WINDS = { // whole phrases, where word by word would go wrong
  "BRISA BONANCIBLE": "Gentle breeze",
  "STIL, LABBEREND, FRISSE BRAMZEILSKOELTE": "Calm, light airs, then a fresh topgallant breeze",
  "FRISSE BRAMZEILSKOELTE /STIJVE GEREEFDE MARSZEILSKOELTE": "Fresh topgallant breeze, stiff reefed-topsail breeze",
  "MUY FLOJOS Y CON CALMAS": "Very slack, with calms",
  "LABBER EN BRAMZEILSKOELTE, OM HALF 8 EEN ZWARE TRAVAAT WIND": "Light and topgallant breeze. At half past 7 a heavy, sudden squall of wind",
  "ONGESTADIGE KOELTE AFWISSELENDE LUCHT": "Unsteady breeze, changing sky",
  "LICHT BUIJIG": "Slightly squally",
  "MZ EN MINDER KOELTE": "Topsail breeze and less",
  "FRISSE BRAMZEILSKOELTE A MARSZEILSKOELTE": "Fresh topgallant to topsail breeze",
  "LABBER (TOT) BRAMZEILSKOELTE": "Light to topgallant breeze",
  "ONGESTADIGE BUIIGE DIGTGEREEFDE MARSZEILSKOELTE TOT ONDERZEILSKOELTE EN WEDER VORIGE KOELTE": "Unsteady, squally close-reefed-topsail breeze to lower-sail wind, and then the earlier breeze again",
  "7-8, AANNEMENDE HARDE WIND TOT DUBBELD GEREEFDE MA": "Force 7 to 8. Hard wind, rising to a double-reefed-topsail breeze",
  "HARDE WIND MET VLIEGENDE STORM BUIJEN, DAARNA AFNE": "Hard wind with raging storm squalls, then falling",
  "GENOEGZAAM DOODSTIL MET ENKELE ZUCHTJES": "As good as dead calm, with a few breaths of air",
  "VAN SLAPPEN EN HEMTIJS (SOMS?) FRISSE BRAMZEILSKOELTE": "Slack, and at times (?) a fresh topgallant breeze",
  "ONGESTADIGE KOELTE?": "Unsteady breeze (?)",
  "GEREEFDE MARSZEILSKOELTE MET STIJVE SEUGEN TOT LABBER": "Reefed-topsail breeze with stiff seugen (?), to light",
  "FRISSE BRAMZEILSKOELTE /FRISSE BRAMZEILSKOELTE": "Fresh topgallant breeze",
  "FRISSE BRAMZEILSKOELTEGEMENE DITO, SOMS SUBIET STIL, WEER AANNEMENDE TOT STIJVE GEREEFDE MARSZEILSKOELTE": "Fresh, then ordinary topgallant breeze, sometimes suddenly calm, then rising again to a stiff reefed-topsail breeze",
  "ONGESTADIGE MARSZEILSKOELTE EN BRAMZEILSKOELTE BUIJIGE AFNEMENDE EN LABBERKOELTE OOK DROOG WEDER AANNEMENDE KOELTE": "Unsteady topsail and topgallant breeze, squally, falling to a light breeze, also dry, then rising again",
  "AFNEMENDE EN WEER TOT STIJVE ONGESTADIGE GEREEFDE EN GETOPTE MARSZEILSKOELTE WEER TOT FLAUW EN LABBER": "Falling, then again a stiff, unsteady breeze for reefed and full (?) topsails, then faint and light again",
  "STIJVE BRAMZEILSKOELTE-GETOPTE MARSZEILSKOELTE": "Stiff topgallant breeze, then a breeze for full (?) topsails",
  "BRAMZEILSKOELTE TOT STIJVE GETOPTE EN GEREEFDE MARSZEILSKOELTE": "Topgallant breeze to a stiff breeze for full (?) and reefed topsails",
  "BRAMZEILSKOELTE (MARSZEILSKOELTE?)": "Topgallant breeze (or topsail breeze?)",
  "G:M:B:Z:C: (GEMENE BRAMZEILSKOELTE?)": "Ordinary topgallant breeze (?)",
  "ONGESTADIGE FRISSE BRAMZEILSKOELTE RN MARSZEILSKOELTE": "Unsteady, fresh topgallant and topsail breeze",
  "VAN FRISSE BRAMZEILSKOELTE/MARSZEILSKOELTE": "Fresh topgallant or topsail breeze",
  "LABBER, OOK AF- EN AANNEMENDE BRAMZEILSKOELTE": "Light, also a topgallant breeze that fell and rose",
  "AF- EN AANNEMENDE BRAMZEILSKOELTE": "Topgallant breeze, falling and rising",
  "EEN MK EN OOK EEN BRAMZEILSKOELTE": "A topsail breeze and also a topgallant breeze",
  "FRISSE MAK, GEREEFDE KOELTE": "Fresh topsail breeze, reefed",
  "AANNEMENDE WIND TO DICHTGEREEFDE MARSZEILSKOELTE": "Wind rising to a close-reefed-topsail breeze",
  "9-10, HARDE AANNEMENDE WIND TOT STORM": "Force 9 to 10. Hard wind, rising to a storm",
  "HARDE AANNEMENDE WIND TOT STORM 9-10": "Hard wind, rising to a storm, force 9 to 10",
  "LABBER EN SLAPPE KOELTENS, WEER ONGEMENE BRAMZEILSKOELTE": "Light and slack breezes, then again an uncommon (?) topgallant breeze",
  "VAN MARSZEILSKOELTE TOT GEREEFDE MARSZEILSKOELTE, MET DE DAG DE WIND AANNEMENDE": "Topsail breeze to reefed-topsail breeze, the wind rising with the day",
  "LABBER EB ONGESTADIGE BRAMZEILSKOELTE": "Light and unsteady topgallant breeze",
  "DOORGAANS FLAUWE KOELTE EN OMMALENDE WINDEN": "Mostly faint breeze and baffling winds",
  "AANNEMENDE KRACHT": "Rising in strength",
  "BRAMZEILSKOELTE. PV: AANNEMENDE GEREEFDE MZK": "Topgallant breeze. In the dog watch rising to a reefed-topsail breeze",
  "MARSZEILSKOELTE, STILTE, MAAL WINDEN": "Topsail breeze, calm, baffling winds",
  "STIJVE GEREEFDE MARSZEILSKOELTE, OVERHAND AFNEMENDE TOT LABBER EN STIL": "Stiff reefed-topsail breeze, falling little by little to light and calm",
  "LABBER EN SLAPPE KOELTE, BRAM EN LEIZEILEN GETOPT": "Light and slack breeze, with topgallants and studding sails",
  "DW: NOGAL FRISSE MARSZEILSKOELTE": "In the dawn watch a fairly fresh topsail breeze",
  "LABBER EN STIL, 11.00: HARDE BUI": "Light and calm. At 11:00 a hard squall",
  "GEMENE EN FRISSE TO GEMENE EN LABBER BRAMZEILSKOELTE": "Ordinary and fresh to ordinary and light topgallant breeze",
  "FLAUWE OF FRISSE ? BRAMZEILSKOELTE": "Faint or fresh (?) topgallant breeze",
  "NA DE MIDDAG GEREEFDE MARSZEILSKOELTE": "In the afternoon a reefed-topsail breeze",
  "BRAMZEIL EN MINDERE KOELTE": "Topgallant breeze and less",
  "BRAMZEILSKOELTE EN LABBER K": "Topgallant breeze and light breeze",
  "NA DE MIDDAG SLAPPE BRAMZEILSKOELTE TOT STILTE": "In the afternoon a slack topgallant breeze, to calm",
  "DUBBELGEREEFDE MARSZEILEN TOT AFNEMENDE": "Double-reefed topsails, then falling",
  "GEMENE B/MARSZEILSKOELTE": "Ordinary topgallant or topsail breeze",
  "DE KOELTE AFNEMENDE": "The breeze falling",
  "WAAIDE HART": "Blew hard",
  "VAN HANDZAAM TOT AANNEMENDE KOELTE, STIJVE GEREEFDE MARSZEILSKOELTE.": "From manageable to a rising breeze, a stiff reefed-topsail breeze",
  "BRAMZEILSKOELTE EN LIJZEILS GEBORGE": "Topgallant breeze, and studding sails taken in",
  "MARSZEILS OP BRAMZEILSKOELTE": "Topsail to topgallant breeze",
  "BRAMZEILSKOELTE EN FRISSE DITO KOELTE, OP HET LAATST LABBER EN STIL": "Topgallant breeze, and a fresh one, at the end light and calm",
  "STIJVE BBK AFNEMENDE TOT FLAUWE BRAMZEILSKOELTE": "Stiff topgallant (?) breeze, falling to a faint topgallant breeze",
  "6-7, AFWISSELEND VAN WIND": "Force 6 to 7, the wind changing by turns",
  "SAN STIL TOT LABBER EN GEMENE BRAMZEILSKOELTE TOT ONG. KOELTE": "Calm to light and ordinary topgallant breeze, to unsteady breeze",
  "DOORKOMENDE MET EEN AANGENAME KOELTE": "Coming through with a pleasant breeze",
  "KREGEN EEN KLEIN LUCHTJE UIT NW, LABBER EN STIL": "Got a light air from the northwest, light and calm",
  "NA DE MIDDAG FRISSE BRAMZEILS TOT MARSZEILSKOELTE": "In the afternoon a fresh topgallant to topsail breeze",
  "BOVEN BRAMZEILSKOELTE OVER GEREEFDE MARSZEILSKOELTE": "Royal-sail breeze, over (?) reefed topsails",
  "STIJVE DOORGAANDE KOELTE": "Stiff breeze, all through",
  "12, VOOR TOP EN TAKEL": "Force 12, under bare poles",
  "LOPENDE WINDEN": "Winds that kept moving round",
  "TOT STORM, LEGDE BIJ VOOR DICHT GEREEFD, GEREEFDE MARZEIL,GROOT GAFFELZ. EN STORMFOK": "Up to a storm. Lay to under a close-reefed topsail, the main gaff sail and the storm foresail",
  "GEMENE TOT FRISSE BRAMZEILSKOELTE AANNEMENDE GEREEFDE MARSZEILSKOELTE/ONDERZEILSKOELTE": "Ordinary to fresh topgallant breeze, rising to a reefed-topsail breeze or lower-sail wind",
  "FLAAUW, ONGESTADIG FLAAUW EN AFKLAREND": "Faint, unsteady, faint and clearing",
  "5-6, ZEER STERKE WINDVLAGEN": "Force 5 to 6, very strong gusts of wind",
  "TRAVAAT": "A sudden violent squall",
  "LABBERKOELTE?": "Light breeze (?)",
  "M-BRAMZEILSKOELTE": "Topsail (?) to topgallant breeze",
  "AFN WINT, DUMARSZEILSKOELTE TOT LAB EN ONGESTADIGE KOELTE TOT AANNEMENDE KOELTE": "Falling wind, topsail breeze to light and unsteady, then rising",
  "GEEN VERTIER": "Nothing stirring",
  "BRAMZEILSKOELTE EN OOK LAB, DES AVONDS AANN TOT ONDERZEILSKOELTE": "Topgallant breeze and also light, in the evening rising to a lower-sail wind",
  "STILTE, TEGEN DE MIDDAG VERHEFTE DE WIND ZICH ZEER": "Calm. Toward midday the wind rose strongly",
  "TIJFF TOPZEILSKOELTE": "Stiff topsail breeze",
  "ONGESTADIGE KOELTE.GEDURIGE BUIEN VAN WIND. NA MIDDAG BUI VAN WIND UIT Z.1E WACHT MEEST STIL DAARNA": "Unsteady breeze. Constant squalls of wind. In the afternoon a squall of wind from the south. First watch mostly calm",
  "AFNEMENDE EN ONGESTADIGE MARSZEILSKOELTE EN ONDERZEILSKOELTE TOT EEN ZWARE STORM UIT ZO": "Falling and unsteady topsail breeze and lower-sail wind, to a heavy storm from the southeast",
  "VARIEREND": "Changing",
  "STIL TOT IN DE EW, KREGEN TOEN EEN BRAMZEILSKOELTE AANNEMENDE TOT GEREEFDE MARSZEILSKOELTE": "Calm until the first watch, then got a topgallant breeze, rising to a reefed-topsail breeze",
  "GEREEFD ZEIL": "Reefed sail",
  "BRAMZEILSKOELTE EN TUSSENTIJDS STIL": "Topgallant breeze, and calm in between",
  "STORM MET REGEN": "Storm with rain",
  "LABBER EN GEM BRAMZEILSKOELTE-OVERDRIJVENDE OOK STILLE ONGESTADIGE KOELTES": "Light and ordinary topgallant breeze, then passing, unsteady breezes, and calm",
  "GEMENE BRAMZEILSKOELTE, OOK AANNEMENDE (OF AFNEMENDE ?) TOT FRISSE MARSZEILSKOELTE": "Ordinary topgallant breeze, also rising (or falling?) to a fresh topsail breeze",
  "LABBER ZUCHTJE TOT DOOD STILTE": "A light breath of air, to dead calm",
  "STIL EN KALM TOT LABBER": "Still and calm, to light",
  "FRISSE BRAMZEILSKOELTE, WAT MEER MINDERE KOELTE": "Fresh topgallant breeze, now more, now less",
  "FRISSE BRAMZEILSKOELTE, WAT MEER EN MINDER KOELTE": "Fresh topgallant breeze, now more, now less",
  "ONGESTADIGE BRAMZEILSKOELTE, MEER EN MINDERE KOELTE": "Unsteady topgallant breeze, now more, now less",
  "ONGESTADIG VAN KOELTE TUSSENBEIDE STIL": "An unsteady breeze, now and then calm",
  "ONGESTADIGE KOELTEN MET STILLE VLAGEN": "Unsteady breezes with calm spells",
  "STIJVE ONGESTADIGE GEREEFDE DITO": "Stiff, unsteady reefed-topsail breeze",
  "GEREEFDE MARSZEILSKOELTE AANNEMENDE TOT STIJVE GEREEFDE DITO MET ONGESTADIGE ONDERZEILSKOELTE": "Reefed-topsail breeze, rising to a stiff one, with an unsteady lower-sail wind",
  "GEREEFDE MARSZEILSKOELTE, EN ONGESTADIGE DITO": "Reefed-topsail breeze, and an unsteady one",
  "VAN STIL TOT MARSZEILSKOELTE EN GEREEFDE DITO KOELTE": "Calm to topsail breeze and reefed-topsail breeze",
  "LABBER EN GEM LABBERTJES EN STIL TOT ONGESTADIGE MARSZEILSKOELTE": "Light and ordinary, very light airs and calm, to an unsteady topsail breeze",
  VENTOLINAS: 'Light airs', VENTOLINA: 'A light air', 'VENTOLINA MUY FLOXA': 'A very slack light air', 'VENTOLINAS DEL 1º QTE..': 'Light airs from the first quadrant', 'PETITE FRAIS': 'Light breeze', 'PETIT FRAIS': 'Light breeze', 'BON PETITE FRAIS': 'Good light breeze', 'BON FRAIS, PAR RAFALES': 'Good fresh breeze, in gusts', 'CALME ET JOLY FRAIS': 'Calm, and a nice fresh breeze', 'PETITE VENT': 'Little wind', 'TRÈS-FAIBLE': 'Very weak', 'TEMS A PERR-FAIBLE': 'Topgallant weather, weak', 'TEMS A PERR-FOIBLE': 'Topgallant weather, weak',
  'DE TODA VELA': 'Wind for all sail', 'MEDIANAMENTE FRESCO': 'Moderately fresh', 'MEDIANAMENTE FRESQUITO': 'Fairly fresh', BRISA: 'Breeze', MENOS: 'Less', 'FRESQUITO COMO DE LOS GENERALES': 'Fairly fresh, like the trade winds', 'MUY RECIO': 'Very strong', 'UN POCO MENOS FUERTE': 'A little less strong', 'MUY FUERTE': 'Very strong', 'ENTRE CALMAS Y BONANZAS': 'Between calms and gentle winds', 'MUY BONANCIBLE Y A VECES CALMA': 'Very gentle, and at times calm', 'CALMA LO MAS DEL DIA CON ALGUNAS VENTOLINAS VARIABLES': 'Calm most of the day, with some light airs from different sides', "BONANCIBLE Y GALENO": "Gentle and soft", VARIABLES: 'Changeable', 'MUY FLOJO': 'Very slack', 'MUI FLOJO': 'Very slack', 'ALGO FRESCO': 'Somewhat fresh', 'FRESCO CON AGUACEROS': 'Fresh, with heavy showers', SUAVE: 'Soft', 'MUY FRESCO': 'Very fresh', DURO: 'Hard', 'VIENTO FRESCO': 'Fresh wind', "GALENITO": "A soft little wind", POCO: 'Little', TORMENTOSO: 'Stormy', 'BRISA FRESQUITO ENTABLADA': 'A steady, fairly fresh breeze', 'EN BONANZA': 'Gentle',
  'NA DE MIDDAG LABBER EN STIL': 'Light and calm in the afternoon', 'HANDZAAM WEER': 'Manageable weather', 'WIND NEEMT AF': 'The wind is falling', 'EEN KLEIN LUCHTJE': 'A light air', 'TOT EEN KLEIN LUCHTJE': 'Down to a light air', 'STIL, SOMS EEN KLEIN LUCHTJE': 'Calm, sometimes a light air', 'VARIABEL, KLEIN LUCHTJE': 'Variable light air', 'UITSCHOT VAN WIND': 'The wind shot round', "BRAMZEILSKOELTE, IN HET LAATST HEEL STIL": "Topgallant breeze, very calm at the end", 'GEMENE OVERDRIJVENDE BRAMZEILSKOELTE': 'Ordinary, passing topgallant breeze', 'STIL MET NOORDELIJKE LUCHTJES': 'Calm, with light airs from the north',
  "STIJVE GEREEFDE MARSZEILS SOMS MEERDERE BUIIGE KOELTE": "Stiff reefed-topsail breeze, sometimes stronger and squally",
  "BUIIGE ONGESTADIGE MARSZEILSKOELTE DIGTGEREEFDE TOT ONDERZEILSKOELTE DAARNA WEDER AFNEMENDE": "Squally, unsteady topsail breeze, close-reefed-topsail breeze to lower-sail wind, then falling again",
  "VAN LABBER TOT AANNEMNDE GEREEFDE MARSZEILSKOELTE": "Light, rising to a reefed-topsail breeze",
  "BRAMZEILSKOELTE EN OOK FRISSE DITO KOELTE": "Topgallant breeze, and also a fresh topgallant breeze",
  "FRISSE BRAMZEILSKOELTE EN GEMENE DITO KOELTE": "Fresh and ordinary topgallant breeze",
  "GEMENE BRAMZEILSKOELTE EN SLAPPE DITO KOELTE": "Ordinary and slack topgallant breeze",
  "SLAPPE EN GEMENE BRAMZEILSKOELTE, EN WEER LABBER DITO": "Slack and ordinary topgallant breeze, and again a light one",
  "STIJVE GEREEFDE MARSZEILSKOELTE, AFNEMENDE EN WEDER AANNEMENDE KOELTE TOT STORM, DAARNA WEDER AFNEMENDE TOT ONDERZEILSKOELTE": "Stiff reefed-topsail breeze, falling, then rising again to a storm, then falling again to lower-sail wind",
  "VLIEGENDE STORM, NOG AANNEMENDE": "Raging storm, still rising",
  "BRAMZEILSKOELTE, SUBIET GEREEFDE MARSZEILSKOELTE TOT VERMINDERENDE KOELTE EN LABBERE KOELTE": "Topgallant breeze, suddenly a reefed-topsail breeze, then lessening to a light breeze",
  "VAN STIL TOT BRAMZEILSKOELTE EN FRISSE DITO KOELTE": "Calm to topgallant breeze and fresh topgallant breeze",
  "VAN STIL TOT SLAPPEN LABBER GEMENE FRISSE BRAMZEILSKOELTE": "Calm to slack, light, ordinary and fresh topgallant breeze",
  "FLAUW RONDGAANDE TOT BLADSTIL": "Faint and shifting, to perfectly calm",
  "ONGESTADIGE GEREEFDE MARSZEILS AFNEMENDE TOT MARSZEILSKOELTE BRAMZEILSKOELTE EN MINDERE KOELTE": "Unsteady reefed-topsail breeze, falling to topsail breeze, topgallant breeze and lesser breeze",
  "ONGESTADIGE MARSZEILSKOELTE, GEREEFDE EN BRAMZEILSKOELTE, LATER AFNEMENDE KOELTE": "Unsteady topsail breeze, reefed-topsail breeze and topgallant breeze, later falling",
  "STIL EN KALM": "Still and calm",
  "BRAMZEILSKOELTE TOT LABBER DITO": "Topgallant breeze to light topgallant breeze",
  "GEREEFDE MARSZEILSKOELTE EN STIJVE ONGESTADIGE DITO": "Reefed-topsail breeze, and a stiff, unsteady one",
  "BRAMZEILSKOELTE EN SLAPPE DITO KOELTE": "Topgallant breeze and slack topgallant breeze",
  "FLAUW ZUCHTJE, MEEST DOOD STILTE": "A faint breath of air, mostly dead calm",
  "FRISSE BRAMZEILSKOELTE EN SLAPPERE DITO": "Fresh topgallant breeze, and a slacker one",
  "VAN GEMENE TOT ONGESTADIG GEREEFDE MARSZEILS TOT ONDERZEILS EN WEER AFNEMENDE GEREEFDE MARSZEILSKOELTE": "Ordinary to unsteady reefed-topsail breeze, up to lower-sail wind, then a falling reefed-topsail breeze again",
  "DUBBELGEREEFDE MARSZEILSKOELTE EN ONDERZEILSKOELTE TOT IETS AFNEMENDE": "Double-reefed-topsail breeze and lower-sail wind, then falling a little",
  "FRISSE EN GEMENE OOK ONGESTADIGE BRAMZEILS TOT MARSZEILSKOELTE, OOK GERF. EN LABBERE KOELTEN": "Fresh and ordinary, also unsteady, topgallant to topsail breeze, also reefed-topsail and light breezes",
  "HEEL ONGESTADIG": "Very unsteady",
  "VAN ONGESTADIGE TOT GEMENE MARSZEILS TOT SOMS FRISSE MARSZEILSKOELTE": "Unsteady to ordinary topsail breeze, sometimes a fresh one",
  "AFNEMENDE TOT HEEL FLAUW": "Falling to very faint",
  "VAN FRISSE GEMENE LABBER TOT FRISSE EN STIJVE GEREEFDE MARSZEILSBUIEN EN WEER AFNEMENDE KOELTE": "Fresh, ordinary and light, to fresh and stiff reefed-topsail squalls, then a falling breeze again",
  "ONGESTADIGE EN SOMS GEREEFDE MARSZEILS TOT GEMENE MARSZEILS EN FRISSE BRAMZEILS EN LABBER KOELTE": "Unsteady, sometimes reefed-topsail breeze, to ordinary topsail, fresh topgallant and light breeze",
  "VAN STIJVE GEREEFDE MARSZEILSKOELTE TOT BRAM DITO": "Stiff reefed-topsail breeze to topgallant breeze",
  "VAN ONGESTADIGE MARSZEILSKOELTE TOT STIJVE ONDERZEILS DITO": "Unsteady topsail breeze to stiff lower-sail wind",
  "LABBER EN GEMENE BRAMZEILS TOT FRISSE GEREEFDE MARSZEILS WEER GEMENE BRAMZEILSKOELTE": "Light and ordinary topgallant to fresh reefed-topsail breeze, then ordinary topgallant breeze again",
  "LUGTJE": "A light air",
  "ZWARE KOUDE": "Heavy breeze",
  "LUGJE": "A light air",
  "VAN FRISSE GEREEFDE MARSZEILSKOELTE TOT AFNEMENDE TOT GEMENE EN SLAPPE MARSZEILSKOELTE EN DITO BRAMZEILSKOELTE EN LABBERKOELTE TOT STIL": "Fresh reefed-topsail breeze, falling to ordinary and slack topsail breeze, then ordinary and slack topgallant breeze, and light breeze to calm",
  "GEREEFDE MARSZEILSKOELTE TOT STIJVE DITO KOELTE": "Reefed-topsail breeze to stiff reefed-topsail breeze",
  "BRAMZEILSKOELTE EN LABBER DITO KOELTE": "Topgallant breeze and light topgallant breeze",
  "KALM EN STIL": "Calm and still",
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const SCALE = /^\d{1,2}([ -]+\d{1,2})*$/;

// English for a wind entry, or null when I'm not sure of it.
export function windEnglish(w, lang) {
  if (!w) return null;
  if (T.has(w + '|wf')) return T.get(w + '|wf');
  if (T.has(w)) return T.get(w);
  if (SCALE.test(w)) return `Force ${w.replace(/\s*-\s*/g, ', then ')}, on the ship's own number scale`;
  if (lang === 'ENGLISH') return sentence(w);
  if (lang !== 'DUTCH') return WINDS[w] || null;
  if (WINDS[w]) return WINDS[w];
  const out = [];
  const words = w.replace(/ -|- |-(?=[A-Z])/g, ' , then ').replace(/,/g, ' , ').split(/\s+/).filter(Boolean);
  let sail = ''; // what a later DITO stands for
  for (const [i, raw] of words.entries()) {
    if (!raw) continue;
    if (raw === ',') { out.push(','); continue; }
    if (raw === 'then') { out.push('then'); continue; }
    if (raw === 'DITO') {
      const near = t => /topsail|topgallant|lower-sail/.test(NL[t] || '');
      const next = words[i + 1];
      if (sail && !near(words[i - 1]) && (!next || /^(KOELTE\w*|EN|TOT|OOK|MET|SOMS|WEER|then|,)$/.test(next))) out.push((words[i - 1] === 'GEREEFDE' ? sail.replace('reefed ', '') : sail) + (/^KOELTE/.test(words[i + 1] || '') ? '' : ' breeze'));
      continue;
    }
    if (!(raw in NL)) return null;
    const m = NL[raw].match(/topsail|topgallant|lower-sail/);
    if (m) sail = (words[i - 1] === 'GEREEFDE' ? 'reefed ' : '') + m[0];
    if (NL[raw]) out.push(NL[raw]);
  }
  let s = out.join(' ').replace(/ ,/g, ',').replace(/,+/g, ',').replace(/, then (and|to)\b/g, ' $1').replace(/^[, ]+|[, ]+$/g, '')
    .replace(/reefed (topsail|lower-sail)/g, 'reefed-$1').replace(/(close|double) reefed/g, '$1-reefed')
    .replace(/more and less topgallant breeze/, 'topgallant breeze, now more, now less').replace(/^from (.*) to /, '$1 to ')
    .replace(/a little freshening/, 'freshening a little').replace(/\ba light\b/, 'a light');
  s = s.replace(/(gusts|squalls) from wind/g, '$1 of wind').replace(/,? more and less(er)? breeze/g, ', now more, now less').replace(/breeze (topsail|topgallant|close-reefed|double-reefed|lower-sail|light|reefed)/g, 'breeze, $1')
    .replace(/(?<![,]|\band|\bto|\bwith|\bsometimes|\bmostly|\bthen|\balso|\blater) (sometimes|again|also|mostly|falling|rising|lessening)\b(?! \w+-topsail breeze$)/g, ', $1').replace(/^(falling|rising|again|also),/i, '$1').replace(/^In the (evening|morning|afternoon) (?=light|top|calm)/i, 'In the $1, ').replace(/, ,/g, ',').replace(/\bagain, (falling|rising)/g, 'again $1').replace(/\bbut, /g, 'but ').replace(/\ba little, falling/g, 'falling a little');
  s = s.replace(/\b(light|small) a light air/g, 'light air').replace(/\ba (a )?light air/g, 'a light air').replace(/\b(unsteady|slack|faint|calm) a light air/g, '$1 light air').replace(/^light air$/, 'a light air');
  return cap(s);
}

export function sentence(s) {
  s = s.toLowerCase().replace(/\s*,\s*$/, '').replace(/\bpm\b/g, 'p.m.').replace(/\bi am\b/g, 'I am').replace(/(?<!\bI )\bam\b/g, 'a.m.').replace(/\bi\b/g, 'I').replace(/,? a\.?$/, '').replace(/\b(from|the) (n|s|e|w|ne|nw|se|sw)\b/g, (m, a, b) => a + ' ' + ({ n: 'the north', s: 'the south', e: 'the east', w: 'the west', ne: 'the northeast', nw: 'the northwest', se: 'the southeast', sw: 'the southwest' })[b].replace(a === 'the' ? 'the ' : '\0', ''));
  return cap(s.replace(/(^|[^.][.!?] )(?<!\b[ap]\.m\. )([a-z])/g, (m, a, b) => a + b.toUpperCase()));
}

// Notes the modern transcribers left about method, and bare codes. Kept in the data, not shown as the ship's voice.
export const isMethod = s => /DATOS|DESCRIPTOR|MEDICION|RUMBO Y|NOTA:|EXTRACTO|SE HA|MEDIOD[IÍ]A RUMBO|POSICION Y|VIENTO MEDIO|CARTA|MERIDIANO|TERM\.:|WATCH -|VERANDERDE|MERIDIAAN|VERHEID|LENGTE|BREEDTE|BEREKENING|WAARNEMINGEN|THERMOMETER|NIVOSE|PEILING|GEGIST|BESTEK|^ZON EN MAAN/.test(s);
export const isCode = s => /^[WHZ]\d\d\b/.test(s) || /^\d+$/.test(s);
