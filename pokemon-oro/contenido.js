// Contenido escrito de la guía. Cada paso: [texto, etiquetas, zona]
// etiquetas: m = perdible, d = depende del día u hora, l = da logro
window.RUTA = [
{t:'Antes de empezar', s:[
 ['Usa la ROM inglesa «Gold Version (USA, Europe)». También vale la alemana. La española no está enlazada al set y no da logros.','',''],
 ['Núcleo Gambatte o mGBA, hardcore activado ANTES de cargar el juego. Comprueba que sale el aviso de RetroAchievements al arrancar.','m',''],
 ['OPTION → BATTLE STYLE: SET. Los 16 logros de gimnasio con nivel máximo lo exigen. Pon también TEXT SPEED: FAST.','m',''],
 ['Pon en el reloj del juego la hora y el día reales: hay eventos por día de la semana y por la noche.','d',''],
 ['Guarda siempre dentro del juego (los estados no se pueden cargar en hardcore). Guarda antes de cada líder: si alguien sube de más, reinicias.','','']
]},
{t:'Pueblo Primavera → Ciudad Malva', s:[
 ['Elige inicial. Recomendado Cyndaquil: ayuda contra Bugsy, Jasmine y Erika, y Typhlosion puede hacer en solitario la Liga y a Red.','','z01'],
 ['Ponle nombre al rival cuando te lo pregunte el policía en el laboratorio. «Be Nice»','l',''],
 ['Deja que mamá te guarde dinero: al pasar de 15 000 ahorrados te compra una Moon Stone (necesitas 4).','',''],
 ['Limpia Rutas 29, 30 y 31: entrenadores, objetos y ocultos.','','z02'],
 ['Captura un Bellsprout (Ruta 31 o 32) y cámbialo por Onix en una casa de Malva. «Rocky Balboa»','l','z03'],
 ['Torre Bellsprout: gana a los 7 sabios. El último te da Flash.','','z03'],
 ['Gimnasio: primero Abe y Rod, luego Falkner con tus activos a nv. 9 o menos. «Gale Force Winds»','ml','z03'],
 ['Recoge el huevo del ayudante de Elm en el Centro Pokémon y llévalo en el equipo hasta que nazca. «It Kept the Shell»','l',''],
 ['Cuando nazca Togepi, enséñaselo a Elm: te da la Everstone.','','z01']
]},
{t:'Ruta 32 → Pueblo Azalea', s:[
 ['Ruta 32: 8 entrenadores, Miracle Seed (tras recoger el huevo) y Old Rod en el Centro Pokémon.','','z04'],
 ['Ruinas Alfa: resuelve el puzle de Kabuto y empieza a capturar Unown de la A a la K.','','z04'],
 ['Cueva Unión 1F y B1F: 5 entrenadores, objetos y TM39 Swift.','','z05'],
 ['Pozo Slowpoke: los 4 reclutas Rocket. «Rocket Slowpoke»','ml','z06'],
 ['Gimnasio de Azalea: las gemelas y los 3 cazabichos ANTES de Bugsy. Al ganarle se dan por vencidos y los pierdes. Máximo nv. 16. «Crawling in My Skin»','ml','z06'],
 ['Kurt: dale un Apricorn (árboles de Azalea, Ruta 37 y Ruta 42) y vuelve al día siguiente. «Kurt’s Balls»','dl','z06'],
 ['Encinar: devuelve el Farfetch’d (te dan Cut y, al volver a hablar, Charcoal), TM02 Headbutt y los 3 ocultos.','','z07']
]},
{t:'Ciudad Trigal', s:[
 ['Ruta 34: 6 entrenadores. El Officer Keith solo lucha de noche. Las 3 Cooltrainer quedan para cuando tengas Surf.','d','z07'],
 ['Captura un Drowzee (Ruta 34) y cámbialo por Machop en el centro comercial, 5F. Es hembra: inmune al Attract de la Miltank. «Mr. Muscle»','l','z08'],
 ['Subterráneo: 4 entrenadores, Coin Case y los 3 ocultos. Peluqueros: mayor mar/jue/sáb, menor dom/mié/vie. «Dad Got Me That Fade»','dl','z08'],
 ['Casino: Abra por 200 fichas. Centro comercial 5F: TM de Ice, Fire y ThunderPunch para él (3000 cada una).','','z08'],
 ['Gimnasio: gana a las 4 entrenadoras ANTES de Whitney. Máximo nv. 20. «A Normal Brat»','ml','z08'],
 ['Tras ganar a Whitney se pone a llorar: habla con la chica de la puerta y vuelve a por la medalla. El logro salta con la medalla.','l','z08'],
 ['Torre Radio 1F: acierta el concurso para la tarjeta de radio. La necesitas para despertar a Snorlax.','','']
]},
{t:'Parque Nacional → Ciudad Iris', s:[
 ['Deja un hueco en el equipo: el guardia entre Trigal y la Ruta 35 te da a Kenya, el Spearow con carta. «A Little Baby Pigeon»','l','z09'],
 ['Lleva la carta de Kenya al dormilón de la Ruta 31: te da TM50 Nightmare (se queda el Spearow).','','z02'],
 ['Ruta 35: Bryan no te reta solo, háblale. El Officer Dirk solo de noche.','d','z09'],
 ['Parque Nacional: 4 entrenadores, Quick Claw y TM28 Dig. Concurso de bichos mar/jue/sáb: gana 2 veces, necesitas 2 Sun Stone.','d','z09'],
 ['Floristería de Trigal → SquirtBottle → CAPTURA a Sudowoodo en la Ruta 36. Solo hay uno y lo necesitas para los 199.','m','z10'],
 ['Rutas 36 y 37: TM08 Rock Smash, las gemelas Ann & Anne y Greg. Aquí están 3 de los Apricorn.','','z10'],
 ['Torre Quemada: Ned y Dick, y los ocultos. Al bajar a B1F liberas a Raikou, Entei y Suicune.','','z11'],
 ['Teatro de danza: las 5 Kimono Girl. Al acabar te dan Surf.','','z11'],
 ['Habla con Bill en el Centro Pokémon de Iris y luego ve a su casa de Trigal con un hueco libre: Eevee. «Wow! Thanks Bill!»','l','z11'],
 ['Gimnasio: 4 entrenadores antes de Morty. Máximo nv. 25. Un Raticate o Furret con TM28 Dig es inmune a casi todo lo suyo. «A Nightmare»','ml','z11']
]},
{t:'Vuelta atrás con Surf', s:[
 ['Ruta 34 sur: Irene, Jenn y Kate → Soft Sand. Y la Rare Candy oculta.','','z07'],
 ['Cueva Unión: norte y sur de B1F, y B2F (7 entrenadores y 2 objetos). Los viernes, Lapras en B2F.','d','z05'],
 ['Ruinas Alfa: Psychic Nathan y los otros 3 puzles (ver Trucos → Unown).','','z04'],
 ['Malva: Rare Candy y PP Up por agua, Hyper Potion oculta con Cut. Cerezo: Mystic Water.','','z03'],
 ['Ruta 32: TM05 Roar con Cut. Con Strength, Pozo Slowpoke B2F: TM18 y King’s Rock.','','z04']
]},
{t:'Ciudad Olivo y Ciudad Orquídea', s:[
 ['Rutas 38 y 39: 9 entrenadores. Granja Mu-Mu: 7 Berry a la Miltank enferma → TM13 Snore.','','z12'],
 ['Olivo: Strength en la cafetería, Good Rod, y cambia un Krabby por Voltorb. «A Shocking Swap»','l','z13'],
 ['Faro: 9 entrenadores repartidos en 4 plantas, y sus objetos. Habla con Jasmine arriba.','','z13'],
 ['Rutas 40 y 41: 14 nadadores. Rodea bien el agua, es donde más se escapan.','','z14'],
 ['Orquídea: Shuckle de regalo. «I Did It for the Easy Pokedex Entry». Ocultos en rocas con Rock Smash. Compra la SecretPotion.','l','z15'],
 ['Gimnasio: 4 Blackbelt antes de Chuck. Máximo nv. 30. Su mujer, fuera, te da Fly. «One Inch Punch»','ml','z15'],
 ['Da la medicina a Jasmine, pero deja su gimnasio para DESPUÉS de Pryce: su límite es 35 y el de Pryce, 31.','','z13']
]},
{t:'Pueblo Caoba y el Lago Furia', s:[
 ['Ruta 42 (3 entrenadores) y la parte accesible de Mt. Mortero.','','z16'],
 ['Ruta 43: 6 entrenadores. Lago Furia: Gyarados rojo (captúralo, es perfecto para las MO) y habla con Lance.','','z17'],
 ['Guarida Rocket B1F: pasa por delante de las 5 ESTATUAS. Cuentan como entrenadores y desaparecen. No pulses el interruptor secreto antes.','m','z18'],
 ['Guarida Rocket: además Jed, el recluta de arriba a la izquierda y los 3 de B2F, uno de ellos escondido. Revisa la lista antes de los Electrode.','m','z18'],
 ['Apaga los 3 Electrode con Lance. «Rocket Rage». Te da Whirlpool.','l','z18'],
 ['Gimnasio de Caoba: 5 entrenadores antes de Pryce. Máximo nv. 31. «Bone Chilling»','ml','z18'],
 ['Vuelve al Lago Furia: aparecen 4 entrenadores nuevos. Con Cut: TM43 y TM10. Guardia de la Ruta 43: TM36.','','z17'],
 ['Ahora sí, Jasmine con máximo nv. 35. «Brazen Bull»','ml','z13']
]},
{t:'El Team Rocket toma Trigal', s:[
 ['Con la 7.ª medalla empieza el evento. Torre Radio: limpia 1F, 2F, 3F y 4F ENTERAS. Varios reclutas son opcionales y desaparecen al final.','m','z19'],
 ['El falso director (5F) te da la Basement Key. Subterráneo B2F: 6 entrenadores y el rival.','m','z19'],
 ['Interruptores, contando de derecha a izquierda: 2, 3, 1, 3, 2. Así alcanzas también los 4 objetos.','','z19'],
 ['Almacén: 3 reclutas, TM35 y la Card Key del director.','m','z19'],
 ['Con la Card Key, abre la mitad cerrada de la torre. Repasa la lista de la zona y solo entonces gana al jefe de 5F. «Rocket Radio»','ml','z19'],
 ['El director te da el Rainbow Wing. 3F: TM11 Sunny Day.','','z19'],
 ['Torre Hojalata: 9 objetos y 3 ocultos. Arriba, Ho-Oh nv. 40. Guarda antes: si cae o huyes, adiós. «Sacred Ash»','ml','z20']
]},
{t:'Ruta Helada → Ciudad Endrino', s:[
 ['Ruta 44: 7 entrenadores y 2 objetos por agua. Captura un Lickitung para el abuelo de Bill.','','z21'],
 ['Ruta Helada: Waterfall y 6 objetos más. De día hay Jynx (10%): súbela al nv. 35 para cazar a los perros.','d','z21'],
 ['Gimnasio de Endrino: 5 entrenadores antes de Clair. Máximo nv. 40. El logro salta al ganarle en el gimnasio. «Mythical Beasts»','ml','z22'],
 ['Guarida Dragón: Dragon Fang, 3 ocultos y la medalla. «Training Dragon»','l','z22'],
 ['Cambia un Dragonair HEMBRA por Rhydon en una casa de Endrino. «No… I’d Rather Have the Dragonair»','l','z22'],
 ['Elm te da la Master Ball por las 8 medallas. Guárdala para Raikou.','','z01'],
 ['Rutas 45 y 46 (10 entrenadores) y las dos mitades de la Cueva Oscura: Blackglasses, TM13 y ocultos.','','z23'],
 ['Mt. Mortero completo con Waterfall. Kiyo, en B1F, te regala a Tyrogue si llevas un hueco. «The Chad Tyrogue»','l','z16'],
 ['Islas Remolino: 10 objetos y 3 ocultos.','','z24'],
 ['Los 7 hermanos de la semana, uno cada día (ver Logros → Calendar Man).','dl','']
]},
{t:'La Liga Pokémon', s:[
 ['Ruta 27 y Cataratas Tohjo: Moon Stone, TM22 con Whirlpool y TM37 si tu primer Pokémon tiene 150 de amistad.','','z25'],
 ['Rutas 27 y 26: 12 entrenadores. Megan y Jake cuentan para Johto y para Kanto.','','z25'],
 ['Calle Victoria: 5 objetos, entre ellos TM26 Earthquake, 2 ocultos y el rival.','','z25'],
 ['Alto Mando y Lance (nv. 50 como mucho). «Elite Five»','l','']
]},
{t:'S.S. Aqua', s:[
 ['Elm te da el S.S. Ticket. Sube al barco en Olivo.','','z01'],
 ['PRIMER VIAJE: gana a los 8 entrenadores antes de que llegue a puerto. No vuelven nunca.','m','z26'],
 ['Encuentra a la nieta en el camarote del capitán: Metal Coat.','','z26'],
 ['Viajes desde Olivo (lunes y viernes): otros 9. Viajes desde Carmín (miércoles y domingos): otros 10.','d','z26']
]},
{t:'Kanto, primera vuelta', s:[
 ['Orden por nivel máximo: Janine 39 → Brock 44 → Surge 46 y Erika 46 → Misty 47 → Sabrina 48 → Blaine 50 → Blue 58.','',''],
 ['Haciendo Surf en Carmín salen Tentacruel nv. 35 (10%): con Surf te resuelven a Janine y a Brock sin pasarte.','','z27'],
 ['Carmín: 3 entrenadores y Lt. Surge. Rare Candy del Club de Fans. «Danger, Danger! High Voltage!»','ml','z27'],
 ['Azafrán: 4 entrenadores y Sabrina, TM29 Psychic, Up-Grade, Focus Band en el dojo. «Uri Geller…»','ml','z28'],
 ['Azulona: 4 combates y Erika, Leftovers en la papelera del restaurante, TM03 de noche. «There’s a Boy in My Gym»','mdl','z31'],
 ['Camino de bicis → Fucsia: las 4 falsas Janine antes de la verdadera. «Toxicity»','ml','z32'],
 ['Rutas 12 a 15: 18 entrenadores. En la 13, Chansey (1%) para cambiarlo por Aerodactyl en la Ruta 14. «Wow! A Fossil!»','l','z32'],
 ['Rutas 8, 9 y 10 y Túnel Roca.','','z29']
]},
{t:'La Machine Part: el logro que más gente pierde', s:[
 ['1. Central de Energía: habla con el encargado.','','z29'],
 ['2. Gimnasio de Celeste: el recluta Rocket sale corriendo.','','z30'],
 ['3. Ruta 24: GANA AL RECLUTA primero. «Strong Very Much Be You!» pide este orden y además cuenta como entrenador de Kanto.','ml','z30'],
 ['4. Ahora coge la Machine Part, oculta en el agua del gimnasio, y devuélvela: TM07.','','z30'],
 ['Ruta 25: todos los entrenadores y Kevin → Nugget. Misty está al final con su cita; luego vuelve al gimnasio.','','z30'],
 ['Gimnasio de Celeste: 3 nadadores antes de Misty. Máximo nv. 47. «Davy Jones’ Locker»','ml','z30'],
 ['Abuelo de Bill (Ruta 25): enséñale Lickitung, Oddish, Staryu, Growlithe y Pichu. Te da 4 piedras. «Such a Sweet Old Man»','l','z30'],
 ['Lavanda: con la luz de vuelta, EXPN Card en la Torre Radio. Pon la Poké Flauta junto a Snorlax, en Carmín.','',''],
 ['Guarda y CAPTURA a Snorlax (nv. 50). Solo hay uno. Heavy Ball o Ultra Ball dormido. «Big Boy»','ml','z27']
]},
{t:'Kanto, segunda vuelta', s:[
 ['Cueva Diglett → Ruta 2 → Plateada: Jerry antes de Brock. Máximo nv. 44. «My Trusty Frying Pan…»','ml','z33'],
 ['Plateada: Silver Wing del anciano, y cambia un Gloom por Rapidash. «My Own Noble Steed»','l','z33'],
 ['Rutas 3 y 4. En Mt. Moon, último combate con el rival. «I Hope You’re Stronger Someday»','l','z33'],
 ['Plaza Mt. Moon, lunes de noche: Moon Stone. Lleva Rock Smash ya en el equipo.','d','z33'],
 ['Paleta: habla con Oak. Ruta 1 y Ciudad Verde: TM42.','','z34'],
 ['Canela: habla con Blue para que vuelva a su gimnasio. Islas Espuma (Ruta 20): Blaine, máximo nv. 50. «Might Want to Put a Burn Heal…»','ml','z34'],
 ['Rutas 19, 20 y 21: 10 nadadores y pescadores.','','z34'],
 ['Ciudad Verde: Blue, máximo nv. 58. Ojo con Lugia y tu principal. «Smell Ya Later!»','ml',''],
 ['Islas Remolino con el Silver Wing: Lugia nv. 70. Guarda antes; Heavy Ball. «Master of Whirlwind»','ml','z24']
]},
{t:'Recta final', s:[
 ['Con 16 medallas, Oak abre Mt. Plateado. Ruta 28: TM47 y Rare Candy oculta.','','z35'],
 ['Mt. Plateado: 5 objetos y 4 ocultos. Las salas laterales piden Surf + Waterfall.','','z35'],
 ['Red. El camino hasta él no necesita ninguna MO. «Battle On the Mountain»','l','z35'],
 ['Red con un solo Pokémon en el equipo. «Seeing Red»','l',''],
 ['Alto Mando y Lance con un solo Pokémon. Con Lugia nv. 70 es un paseo. «Five Chumps»','l',''],
 ['Raikou, Entei y Suicune. «Runaway Trio»','ml',''],
 ['Los 26 Unown. «All Unown»','l','z04'],
 ['Pokédex: 199 capturados. «Gotta Catch ’em All - Gold»','ml','']
]}
];

// id, título, puntos, tipo, descripción, cómo, contador
window.LOGROS = [
['Be Nice',1,'p','Ponle nombre a tu nuevo rival.','Cuando vuelves al laboratorio con el huevo, el policía te pregunta cómo se llama.'],
['Flying Monk',5,'p','Gana a Falkner y consigue la Zephyr Badge.','Salta junto con el de nivel máximo si cumples.'],
['Gale Force Winds',10,'m','Falkner en modo SET con nivel 9 o menos.','Mareep aprende ThunderShock justo al nv. 9. Onix aguanta sus golpes de volador.'],
['Rocket Slowpoke',5,'p','Derrota al nuevo Team Rocket en el Pozo Slowpoke.','Son 4 reclutas.'],
['Bug Catcher',5,'p','Gana a Bugsy y consigue la Hive Badge.',''],
['Crawling in My Skin',10,'m','Bugsy en modo SET con nivel 16 o menos.','Scyther es débil ×4 a Roca: Geodude con Rock Throw (nv. 11). También vale Quilava con Ember.'],
['Milk Maid',10,'p','Gana a Whitney y consigue la Plain Badge.','Salta al recibir la medalla, no al ganar. Espera a que deje de llorar.'],
['A Normal Brat',10,'m','Whitney en modo SET con nivel 20 o menos.','El Machop del intercambio es hembra: inmune al Attract y pega con Low Kick. Sube deprisa, no te pases de 20.'],
['Friendly Ghost',5,'p','Gana a Morty y consigue la Fog Badge.',''],
['A Nightmare',10,'m','Morty en modo SET con nivel 25 o menos.','Pokémon de tipo Normal con Dig: inmunes a Lick, Night Shade y Shadow Ball. Lleva Awakening contra Hypnosis.'],
['Karate Island',5,'p','Gana a Chuck y consigue la Storm Badge.',''],
['One Inch Punch',10,'m','Chuck en modo SET con nivel 30 o menos.','Kadabra o un volador. Flaaffy para Poliwrath.'],
['Iron Maiden',5,'p','Gana a Jasmine y consigue la Mineral Badge.',''],
['Brazen Bull',10,'m','Jasmine en modo SET con nivel 35 o menos.','Quagsire aprende Earthquake justo al nv. 35 y es inmune a Eléctrico. Quilava evoluciona al 36: déjalo en 35.'],
['Rocket Rage',5,'p','Derrota al Team Rocket en Pueblo Caoba.','Antes, pasa por las 5 estatuas.'],
['Old Man Winters',5,'p','Gana a Pryce y consigue la Glacier Badge.',''],
['Bone Chilling',10,'m','Pryce en modo SET con nivel 31 o menos.','Flaaffy evoluciona a Ampharos al 30: perfecto para Seel y Dewgong. Agua, Fuego o Lucha para Piloswine.'],
['Rocket Radio',5,'p','Derrota al Team Rocket en la Torre Radio.','Limpia toda la torre y el subterráneo antes del jefe final.'],
['Training Dragon',5,'p','Gana a Clair y consigue la Rising Badge.','La medalla te la da tras la prueba de la Guarida Dragón.'],
['Mythical Beasts',10,'m','Clair en su gimnasio, modo SET, nivel 40 o menos.','Salta al ganarle, no con la medalla. Ice Punch para los 3 Dragonair; Kingdra solo recibe daño normal.'],
['Runaway Trio',25,'m','Captura a Entei, Suicune y Raikou.','Si debilitas a uno, lo pierdes. Ver Trucos → Los tres errantes.'],
['Sacred Ash',10,'m','Captura a Ho-Oh.','Nv. 40, un solo intento por partida guardada. Duérmelo. La Heavy Ball no le suma nada.'],
['All Unown',10,'','Captura los 26 tipos de Unown.','Es el logro con más fallos del set. Si llegas a 26 y no salta, pide desbloqueo manual con tu archivo de guardado.','u'],
['Elite Five',10,'w','Gana al Alto Mando y a Lance por primera vez.','Con esto RA da el juego por superado.'],
['Five Chumps',25,'','Alto Mando y Campeón con un solo Pokémon en el equipo.','Repetible. Lugia nv. 70 o Typhlosion alto. Los objetos en combate están permitidos.'],
['A Little Baby Pigeon',5,'','Consigue un Spearow gratis.','Guardia entre Trigal y la Ruta 35.'],
['Rocky Balboa',5,'','Cambia un Bellsprout por Onix en Malva.',''],
['Mr. Muscle',5,'','Cambia un Drowzee por Machop en Trigal.','Centro comercial, 5F.'],
['It Kept the Shell',5,'','Incuba el huevo misterioso.','Nace Togepi. Camina con él; el turbo está permitido.'],
['Wow! Thanks Bill!',5,'','Consigue el Eevee de Bill.','Habla con él en el Centro Pokémon de Iris y luego ve a su casa en Trigal.'],
['A Shocking Swap',5,'','Cambia un Krabby por Voltorb en Olivo.','Krabby: cualquier caña en la costa.'],
['I Did It for the Easy Pokedex Entry',5,'','Consigue el Shuckle de Orquídea.',''],
['No... I’d Rather Have the Dragonair',5,'','Cambia un Dragonair por Rhydon en Endrino.','Tiene que ser HEMBRA. No le dejes objetos puestos.'],
['The Chad Tyrogue',5,'','Consigue un Tyrogue gratis.','Kiyo, en Mt. Mortero B1F. Necesitas Waterfall y un hueco en el equipo.'],
['Dad Got Me That Fade',4,'','Hazle un buen corte de pelo a un Pokémon.','Subterráneo de Trigal. Mayor: mar, jue y sáb. Menor: dom, mié y vie.'],
['Kurt’s Balls',5,'','Consigue una Poké Ball nueva de Kurt.','Dale un Apricorn y vuelve al día siguiente.'],
['Volt Military',5,'','Gana a Lt. Surge y consigue la Thunder Badge.',''],
['Danger, Danger! High Voltage!',10,'m','Lt. Surge en modo SET con nivel 46 o menos.','Quagsire con Earthquake: inmune a todo lo eléctrico.'],
['Twisted Spoons',5,'','Gana a Sabrina y consigue la Marsh Badge.',''],
['Uri Geller Lifted the Ban on My Pokemon',10,'m','Sabrina en modo SET con nivel 48 o menos.','Golpes físicos fuertes: sus defensas son bajas. Umbreon aguanta bien.'],
['Aromatherapists',5,'','Gana a Erika y consigue la Rainbow Badge.',''],
['There’s a Boy in My Gym',10,'m','Erika en modo SET con nivel 46 o menos.','Ho-Oh recién capturado (nv. 40) la barre. No lo subas de 46.'],
['Poisonous Ninja',5,'','Gana a Janine y consigue la Soul Badge.',''],
['Toxicity',10,'m','Janine en modo SET con nivel 39 o menos.','El límite más bajo de Kanto. Kadabra con Psychic (nv. 38 o TM29), Jynx o Tentacruel salvaje nv. 35.'],
['Watery Love',5,'','Gana a Misty y consigue la Cascade Badge.',''],
['Davy Jones’ Locker',10,'m','Misty en modo SET con nivel 47 o menos.','Ampharos para todos menos Quagsire, que solo teme a Planta.'],
['Rock Hard Defense',5,'','Gana a Brock y consigue la Boulder Badge.',''],
['My Trusty Frying Pan Into a Drying Pan!',10,'m','Brock en modo SET con nivel 44 o menos.','Surf con Tentacruel, Quagsire o Lapras.'],
['Seclusive Flame',5,'','Gana a Blaine y consigue la Volcano Badge.',''],
['Might Want to Put a Burn Heal on Cinnabar Island',10,'m','Blaine en modo SET con nivel 50 o menos.','Surf. El Snorlax recién capturado tiene justo nv. 50.'],
['One Time Champ',5,'','Gana a Blue y consigue la Earth Badge.',''],
['Smell Ya Later!',10,'m','Blue en modo SET con nivel 58 o menos.','Equipo variado a nv. 52-58. No uses ningún movimiento con Lugia (nv. 70).'],
['Master of Whirlwind',5,'m','Captura a Lugia.','Nv. 70. Heavy Ball dormido: unas 4 veces mejor que Ultra Ball.'],
['Battle On the Mountain',10,'','Gana a Red.','Mt. Plateado, tras las 16 medallas.'],
['Seeing Red',25,'','Gana a Red con un solo Pokémon en el equipo.','Repetible. Deja al resto en el PC. Ver Combates → Red.'],
['Strong Very Much Be You!',5,'m','Gana al recluta de la Ruta 24 y DESPUÉS encuentra la Machine Part.','Si coges la pieza antes, se pierde para siempre.'],
['Such a Sweet Old Man',10,'','Enseña al abuelo de Bill todos los Pokémon que pide.','Uno por visita: sal y entra de la casa.','b'],
['Big Boy',10,'m','Captura al Snorlax de la Cueva Diglett.','Un solo intento. Guarda antes.'],
['My Own Noble Steed',5,'','Cambia un Gloom por Rapidash en Plateada.',''],
['I Hope You’re Stronger Someday',5,'','Último combate con tu rival en Mt. Moon.',''],
['Calendar Man',10,'','Habla con los 7 hermanos de la semana y recibe sus objetos.','','w'],
['Wow! A Fossil!',5,'','Cambia un Chansey por Aerodactyl en la Ruta 14.','Chansey: Ruta 13, 1%. Paciencia y Repel.'],
['Gotta Learn ’em All',25,'','Todas las TM del mapa y las que regalan los personajes.','Son 40. Las de tienda y casino no cuentan.','tm'],
['Ooh, Piece of Candy - Part 1',10,'','50% de los objetos de Johto y Kanto.','','i'],
['Ooh, Piece of Candy - Part 2',25,'','100% de los objetos de Johto y Kanto.','El juego marca 142, pero 5 se suman solos al empezar: tú recoges 137.','i'],
['I’ll Need My Glasses - Part 1',10,'','50% de los objetos ocultos.','El Itemfinder te lo da un hombre en Iris.','h'],
['I’ll Need My Glasses - Part 2',25,'','100% de los objetos ocultos.','Cuentan 82. Otros 5 existen pero no suman; en la lista salen como «no cuenta».','h'],
['I’ll Become Even Stronger - Part 1',10,'m','Gana al 50% de los entrenadores de Johto.','','tj'],
['I’ll Become Even Stronger - Part 2',25,'m','Gana al 100% de los entrenadores de Johto.','Los que se pierden: gimnasios, eventos Rocket y primer viaje del S.S. Aqua.','tj'],
['I’ll Become Even Stronger - Part 3',10,'m','Gana a todos los entrenadores de Kanto.','Gimnasios antes del líder y el recluta de la Ruta 24.','tk'],
['Thanks For the Free Stuff!',10,'','Todos los regalos de la gente de Johto y Kanto.','Son 36.','g'],
['Gotta Catch ’em All - Gold',50,'m','Captura todos los Pokémon posibles.','199. No necesitas intercambiar con otra consola.','d']
];

window.SUB = {
u:{t:'Unown', items:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l=>['u'+l,l]),
   n:'A-K: puzle de Kabuto · L-R: Omanyte · S-W: Aerodactyl · X-Z: Ho-Oh. La H y la O se confunden: míralos en el modo Unown de la Pokédex.'},
b:{t:'Abuelo de Bill', items:[['bL','Lickitung → Everstone'],['bO','Oddish → Leaf Stone'],['bS','Staryu → Water Stone'],['bG','Growlithe → Fire Stone'],['bP','Pichu → Thunderstone']]},
w:{t:'Hermanos de la semana', items:[['w1','Lunes · Monica, Ruta 40 → Sharp Beak'],['w2','Martes · Tuscany, Ruta 29 → Pink Bow'],['w3','Miércoles · Wesley, Lago Furia → Blackbelt'],['w4','Jueves · Arthur, Ruta 36 → Hard Stone'],['w5','Viernes · Frieda, Ruta 32 → Poison Barb'],['w6','Sábado · Santos, Endrino → Spell Tag'],['w7','Domingo · Sunny, Ruta 37 → Magnet']]}
};

window.COMBATES = [
['Falkner','Gimnasio de Malva · Volador',9,'Mareep (Ruta 32, de día) aprende ThunderShock al nv. 9. Onix o Geodude aguantan Gust y Tackle, pero cuidado con Mud-Slap.'],
['Bugsy','Gimnasio de Azalea · Bicho',16,'Fury Cutter se dobla cada turno: mata a Scyther rápido. Geodude con Rock Throw o Quilava con Ember.'],
['Whitney','Gimnasio de Trigal · Normal',20,'El combate que más gente repite. Rollout crece cada turno. El Machop hembra del intercambio ignora Attract. Geodude y Onix resisten Rollout.'],
['Morty','Gimnasio de Iris · Fantasma',25,'Raticate, Furret o Noctowl no reciben daño de Fantasma. Con TM28 Dig pegas ×2. Cura el sueño antes de Dream Eater.'],
['Chuck','Gimnasio de Orquídea · Lucha',30,'Kadabra arrasa. Poliwrath duerme con Hypnosis y luego clava DynamicPunch con Mind Reader: no le dejes dos turnos.'],
['Pryce','Gimnasio de Caoba · Hielo',31,'Hazlo antes que Jasmine. Seel y Dewgong usan Rest: pega fuerte y seguido con Ampharos (nv. 30-31). Piloswine: Agua, Fuego o Lucha.'],
['Jasmine','Gimnasio de Olivo · Acero',35,'Quagsire nv. 35 con Earthquake lo hace solo. Los Magnemite son débiles ×4 a Tierra.'],
['Clair','Gimnasio de Endrino · Dragón',40,'Ice Punch (Kadabra o Jynx) para los Dragonair; paralizan, lleva Parlyz Heal. A Kingdra desgástala: Hyper Beam la deja un turno parada.'],
['Will','Alto Mando · Psíquico',0,'Siniestro, Fantasma y Bicho. Cuidado con Lovely Kiss de Jynx.'],
['Koga','Alto Mando · Veneno',0,'Psíquico, y Fuego para Forretress (débil ×4). Forretress explota.'],
['Bruno','Alto Mando · Lucha',0,'Psíquico o Volador. Surf para Onix.'],
['Karen','Alto Mando · Siniestro',0,'Gengar usa Destiny Bond: no lo remates con tu mejor Pokémon en el límite. Fuego para Vileplume, Agua o Tierra para Houndoom.'],
['Lance','Campeón',0,'Hielo ×4 contra los 3 Dragonite. Eléctrico ×4 contra Gyarados. Todos llevan Hyper Beam.'],
['Janine','Gimnasio de Fucsia · Veneno',39,'Los Weezing explotan: saca un Fantasma o un Pokémon sacrificable. Psychic para el resto. Venomoth lleva Psychic.'],
['Brock','Gimnasio de Plateada · Roca',44,'Surf a todo. Kabutops y Omastar son Agua: ahí Planta o Eléctrico. Horn Drill de Rhyhorn mata de un golpe si acierta.'],
['Lt. Surge','Gimnasio de Carmín · Eléctrico',46,'Quagsire inmune. Los 2 Electrode explotan.'],
['Erika','Gimnasio de Azulona · Planta',46,'Fuego, Volador o Hielo. Ho-Oh nv. 40 con Sacred Fire. Sunny Day de ella potencia tu Fuego.'],
['Misty','Gimnasio de Celeste · Agua',47,'Ampharos. Quagsire es inmune a Eléctrico: Giga Drain (TM19) o Razor Leaf.'],
['Sabrina','Gimnasio de Azafrán · Psíquico',48,'Físicos rápidos y fuertes. Murkrow, Umbreon y Houndoom son inmunes a Psychic.'],
['Blaine','Islas Espuma · Fuego',50,'Surf. Magcargo es débil ×4 a Agua y a Tierra.'],
['Blue','Gimnasio de Verde · Variado',58,'Eléctrico para Pidgeot y Gyarados, Surf para Rhydon y Arcanine, Fuego o Hielo para Exeggutor, físico para Alakazam.'],
['Red','Cima de Mt. Plateado',0,'El más duro. En solitario: Quagsire con Amnesia, Earthquake, Surf e Ice Punch; usa Guard Spec primero, luego Amnesia y X Attack mientras Pikachu no puede dañarle. También lo han hecho con Typhlosion, Nidoking y Lugia.']
];

window.EQUIPO = [
['Cyndaquil → Typhlosion','Inicial','Bugsy, Jasmine, Erika. Puede hacer en solitario la Liga y a Red si lo subes bien.'],
['Mareep → Ampharos','Ruta 32, de día','Falkner, Poliwrath, Pryce, Misty, Gyarados. Evoluciona al 15 y al 30.'],
['Abra → Kadabra','Casino, 200 fichas · Ruta 34','Con los puños de hielo, fuego y trueno nada del juego resiste su cobertura. Psychic al nv. 38.'],
['Wooper → Quagsire','Ruinas Alfa o Cueva Unión, Surf','Jasmine, Surge, Brock y Red. Earthquake al 35, Amnesia al 23.'],
['Gyarados','Magikarp al 20, o el rojo del Lago','Surf, Strength, Whirlpool y Waterfall en un solo hueco.'],
['Heracross','Headbutt en Rutas 29-33 y 42-44','Cut, Strength, Rock Smash y Headbutt en un solo hueco.'],
['Ho-Oh','Torre Hojalata, nv. 40','Fly, Flash y Sacred Fire. Déjalo en 46 o menos hasta pasar a Erika.'],
['Jynx','Ruta Helada, de día','Cazadora: Lovely Kiss, Mean Look (nv. 35), Ice Punch. No la pases de 40.']
];

window.TRUCOS = [
{id:'ocultas',t:'Mecánicas ocultas para exprimir el juego',b:`<p>Comprobadas en el código del juego (desensamblado <i>pokegold</i>). Sirven para capturar antes, gastar menos y no perder intentos.</p>
<h3>Capturar</h3>
<ul>
<li><b>Solo cuentan el sueño y la congelación.</b> Por un fallo del juego, quemar, envenenar o paralizar <b>no</b> mejora la captura. Duerme al objetivo.</li>
<li><b>Fast Ball:</b> el ×4 solo funciona con Magnemite, Grimer y Tangela. Con Entei, Raikou y Suicune no hace nada.</li>
<li><b>Moon Ball:</b> no da ningún bonus. <b>Love Ball:</b> el ×8 funciona con el mismo Pokémon del <b>mismo</b> sexo, no del contrario.</li>
<li><b>Level Ball:</b> ×2 si tu Pokémon tiene más nivel; ×4 con más del doble; ×8 con más del cuádruple. Ideal para los legendarios con un Pokémon alto delante.</li>
<li><b>Lure Ball:</b> ×3 en combates de pesca. <b>Heavy Ball:</b> buena con Snorlax, Onix, Steelix y Lapras.</li>
<li><b>Bestias errantes:</b> conservan los PS y el estado de un encuentro a otro. Duerme o debilita un poco cada vez y vuelve a buscarlas.</li>
</ul>
<h3>Encuentros</h3>
<ul>
<li><b>Truco del Repel:</b> el Repel compara con el primer Pokémon <b>no debilitado</b> del equipo. Pon delante uno del nivel justo y solo saldrán los salvajes de ese nivel o más. Sirve para buscar los de nivel alto de una ruta o evitar los demás.</li>
<li><b>Árboles con Headbutt:</b> cada árbol es «malo», «normal» o «raro» según su posición y el <b>último dígito de tu número de entrenador</b>. Si un árbol no da nada, prueba otro: no es mala suerte. Los raros son donde salen Heracross, Aipom y compañía con más frecuencia.</li>
</ul>
<h3>Amistad y cortes de pelo</h3>
<ul>
<li><b>Hermano mayor</b> (mar, jue, sáb): 20% de corte bueno (+5). <b>Hermano menor</b> (dom, mié, vie): 10% de corte muy bueno (+10). Una vez al día cada uno: para «Dad Got Me That Fade», visita los dos días alternos.</li>
<li>Subir de nivel da +5 de amistad hasta 100. Las hierbas amargas (Heal Powder, Energy Root, Revival Herb) la bajan entre 5 y 20 puntos: úsalas con Pokémon que no necesiten amistad.</li>
</ul>
<h3>Niveles máximos de los logros de gimnasio</h3>
<ul><li>La experiencia se reparte entre todos los que salen al combate. Para dejar a un Pokémon justo por debajo del límite, sácalo y cámbialo antes de que acabe el combate, o no lo saques.</li><li>El Exp. Share también reparte: quítaselo antes de los gimnasios con límite.</li></ul>
<h3>Caja del PC</h3>
<ul><li>El sorteo de la radio (Lucky Number) solo revisa el equipo y las cajas 1 a 9: guarda tus Pokémon ahí si quieres premio.</li></ul>`},
{id:'set',t:'Cómo funciona el nivel máximo', b:`
<p>Lo explicó uno de los autores del set en los comentarios: el juego mira el nivel del <b>Pokémon que está en combate</b>, y solo invalida el logro si supera el límite <b>y usa un movimiento</b>.</p>
<ul><li>Puedes llevar Pokémon pasados de nivel en el equipo.</li><li>Puedes sacarlos para aguantar un golpe mientras revives a otro, siempre que no ataquen.</li><li>Los objetos en combate (X Attack, pociones) están permitidos.</li><li>Si alguien sube de nivel a mitad del combate y se pasa, cámbialo antes de atacar.</li></ul>
<p>Reparte la experiencia entre 8 o 9 Pokémon. Depender de uno solo es lo que obliga a repetir partida.</p>`},
{id:'perros',t:'Los tres errantes: Raikou, Entei y Suicune', b:`
<p>Datos sacados del código del juego:</p>
<ul><li>Empiezan en la Ruta 42 (Raikou), 37 (Entei) y 38 (Suicune), todos a <b>nv. 40</b>.</li><li>Saltan a una ruta vecina cada vez que cambias de mapa, y alguna vez a una al azar.</li><li>Si estás en la misma ruta, cada encuentro en hierba tiene casi un <b>10%</b> de ser él. Nunca salen en el agua.</li><li>Huyen en su primer turno, salvo que estén dormidos, congelados o atrapados con Mean Look.</li><li>Guardan los PS que les quitas. El sueño no.</li></ul>
<p><b>Truco del Repel:</b> pon primero un Pokémon de nv. 39 o 40 y usa Repel. Bloquea todo lo que tenga menos nivel que él, así que en las rutas de Johto solo aparecen ellos. Si lo pones a 41 o más, también los bloqueas.</p>
<p><b>Método:</b> ponte entre Iris y la Ruta 37 o 38. Mira la zona del perro en la Pokédex y cruza el límite hasta que coincidáis. Jynx nv. 39: Lovely Kiss → Mean Look → Ice Punch con cuidado → bolas.</p>
<p>Los tres saben <b>Roar</b>: si despiertan, pueden acabar el combate aunque estén atrapados. Raikou es más rápido que Jynx: <b>Master Ball para él</b>.</p>`},
{id:'clonar',t:'Clonar Pokémon y objetos (Master Ball)', b:`
<p>RetroAchievements permite los glitches del propio juego. Varios comentarios lo recomiendan para tener Master Balls para los perros, Ho-Oh, Lugia y Snorlax.</p>
<ol><li>Pon la Master Ball a un Pokémon y <b>guarda la partida</b> con él en el equipo.</li><li>Ve al PC de Bill y deposítalo en la caja.</li><li>Elige CHANGE BOX, cambia a otra caja y acepta guardar.</li><li>Reinicia el juego (menú del emulador → Reiniciar) justo cuando desaparece el SÍ/NO y empieza a salir «SAVING…», antes de que se complete la palabra.</li><li>Al cargar, estará en el equipo y en la caja, los dos con su Master Ball.</li></ol>
<p class="al">Interrumpir un guardado puede corromper la partida. Hazlo a velocidad normal, con cajas que ya hayas usado, y prueba antes con un Pokémon cualquiera. Si aparece uno llamado «?????», no guardes.</p>
<p>Sobre la Pokédex: clonar piedras o iniciales no impide el logro de los 199, pero puede saltar con más capturas (a un jugador le saltó con 205).</p>`},
{id:'reloj',t:'Cambiar la hora y el día', b:`
<p>Varios jugadores lo han hecho sin perder logros, aunque las normas de RA no lo mencionan. Sirve para la noche, los días de la semana, las bayas, los Apricorn y los peluqueros. Tienes tres formas:</p>
<ul><li><b>Cambiar la hora de la consola</b>, si tu núcleo usa el reloj del sistema. Es lo más fácil.</li><li><b>Borrar el archivo .rtc</b> de la partida (haz copia antes).</li><li><b>Desde el juego:</b> en la pantalla del título pulsa a la vez ↓ + SELECT + B. Te pide una contraseña; calcúlala aquí.</li></ul>
<form id="pw"><label>Nombre<input id="pw-n" maxlength="7" autocomplete="off" placeholder="GOLD"></label><label>ID n.º<input id="pw-i" inputmode="numeric" maxlength="5" placeholder="12345"></label><label>Dinero<input id="pw-d" inputmode="numeric" maxlength="6" placeholder="3000"></label><output id="pw-o" for="pw-n pw-i pw-d">-----</output></form>
<p class="pq">Usa los datos de tu última partida guardada, con el dinero exacto y mayúsculas tal cual. La fórmula sale del código del juego.</p>`},
{id:'amistad',t:'Evoluciones por amistad', b:`
<p>Hacen falta 220 puntos y subir un nivel: Golbat, Togepi, Chansey, Eevee (día y noche), y los bebés Pichu, Cleffa e Igglybuff. Estos tres solo si no tienes ya su evolución.</p>
<ul><li>Llévalos a los cinco en el equipo mientras recorres zonas y limpias objetos.</li><li><b>Corte de pelo</b> diario en Trigal. El hermano menor (dom, mié, vie) puede dar hasta +10.</li><li>Pasear en bici por Trigal con el turbo.</li><li>Vitaminas del centro comercial: +5, +3 o +2 según lo contento que esté.</li><li>Capturarlos en una <b>Friend Ball</b> (Apricorn verde, Ruta 42).</li></ul>
<p>Se pierde amistad al debilitarse y con las medicinas amargas. La mujer de la casa de Trigal te dice cómo va.</p>`},
{id:'plagas',t:'Plagas: Pokémon casi imposibles', b:`
<p>Guarda el teléfono de estos entrenadores y espera su llamada:</p>
<table><thead><tr><th>Pokémon</th><th>Quién llama</th><th>Dónde sale</th></tr></thead><tbody><tr><td>Dunsparce</td><td>Anthony, Ruta 33</td><td>Cueva Oscura (Malva)</td></tr><tr><td>Yanma</td><td>Arnie, Ruta 35</td><td>Ruta 35</td></tr><tr><td>Snubbull</td><td>Chad, Ruta 38</td><td>Ruta 38</td></tr><tr><td>Marill</td><td>Parry, Ruta 45</td><td>Mt. Mortero, entrada</td></tr><tr><td>Qwilfish</td><td>Ralph, Ruta 32</td><td>Ruta 32, pescando</td></tr><tr><td>Remoraid</td><td>Wilton, Ruta 44</td><td>Ruta 44, pescando</td></tr></tbody></table>
<p><b>Para forzar llamadas:</b> deja en la agenda solo el número que quieras, pide a mamá cambiar el horario de verano y sal a caminar. Un jugador lo estima en un 50% por intento. Qwilfish y Remoraid salen también con Super Rod sin plaga.</p>`},
{id:'unown',t:'Los 26 Unown', b:`
<table><thead><tr><th>Puzle</th><th>Letras</th><th>Cómo llegar</th></tr></thead><tbody><tr><td>Kabuto</td><td>A-K</td><td>Directo, arriba a la derecha</td></tr><tr><td>Aerodactyl</td><td>S-W</td><td>Surf, abajo a la derecha</td></tr><tr><td>Ho-Oh</td><td>X-Z</td><td>Cueva Unión B1F norte, Surf</td></tr><tr><td>Omanyte</td><td>L-R</td><td>Cueva Unión B1F norte, Surf + Strength</td></tr></tbody></table>
<p>Pueden huir: empieza lanzando la bola. Conviene hacerlo en tandas, porque cada puzle añade letras al grupo.</p>
<p class="al">El contador de este logro falla a algunos: salta antes de tiempo o se queda en 26/26 sin dar el logro. No depende de ti. Guarda una captura de la Pokédex Unown completa y tu archivo de guardado, y pide desbloqueo manual en el Discord de RA. Lo han aprobado en pocos días.</p>`},
{id:'captura',t:'Capturar mejor en la 2.ª generación', b:`
<ul><li>Dormido o congelado ayuda. Paralizado, quemado o envenenado <b>no sirve de nada</b>: es un fallo del juego original.</li><li><b>Heavy Ball</b> (Apricorn negro, Ruta 37): suma 40 a Snorlax y 20 a Lugia. Contra Lugia es unas 4 veces mejor que la Ultra Ball. Con Ho-Oh y los perros no suma nada.</li><li>Kurt hace <b>una bola al día</b>: empieza pronto con los Apricorn negros.</li><li>Pokémon que huyen a menudo: Cubone, Quagsire, Teddiursa, Dratini, Dragonair, Heracross, Unown.</li></ul>`},
{id:'piedras',t:'Piedras y evoluciones especiales', b:`
<ul><li><b>4 Moon Stone:</b> Nidoqueen, Nidoking, Clefable y Wigglytuff. Una en Cataratas Tohjo, otra que compra mamá y una cada lunes de noche en la Plaza Mt. Moon.</li><li><b>2 Sun Stone:</b> Bellossom y Sunflora. Premio por ganar el concurso de bichos. Un Scyther o Pinsir con muchos PS suele bastar.</li><li><b>1 de cada</b> (Leaf, Water, Fire, Thunder): del abuelo de Bill. Elige una evolución por piedra.</li><li><b>Tyrogue</b> al nv. 20: más Ataque → Hitmonlee, más Defensa → Hitmonchan, igual → Hitmontop. Ajusta con Protein e Iron. Necesitas 3, así que críalo con Ditto.</li></ul>`},
{id:'exp',t:'Subir de nivel sin sufrir', b:`
<ul><li>Alto Mando en bucle con tu principal y <b>Exp. Share</b> en el que quieres evolucionar. Además da mucho dinero.</li><li><b>No cambies nunca un Pokémon con el Exp. Share puesto.</b> Lo lamentan tres jugadores en los comentarios. Si la pierdes, el segundo premio del Lucky Number Show (Torre Radio 1F) es otra.</li><li>Dratini y Dragonair: guardería de la Ruta 34, y sube y baja en el Subterráneo con el turbo.</li><li>Los niveles finales se alargan: lleva siempre en el equipo a alguien que evolucione mientras limpias entrenadores.</li><li>Dragonite y Tyranitar evolucionan al 55. Empieza pronto con Dratini (casino, 2100 fichas).</li></ul>`},
{id:'glitch',t:'Glitches y curiosidades', b:`
<ul><li><b>Coin Case:</b> en la versión inglesa puede ejecutar código arbitrario. No lo uses para conseguir logros: las normas prohíben modificar la memoria del juego. Y abrirlo tras oír ciertos gritos puede colgarlo.</li><li><b>Hall of Fame sin partida guardada:</b> corrompe las cajas del PC. Guarda al menos una vez antes.</li><li><b>Surf sobre personajes:</b> puedes hacer Surf hacia una casilla de agua ocupada por alguien.</li><li><b>Gimnasio de Celeste:</b> se puede pescar dentro.</li><li><b>Lucky Number Show:</b> ignora las cajas 10 a 14 si no son la activa.</li><li><b>Berserk Gene:</b> objeto único oculto donde estaba la Cueva Celeste. Cuenta para los ocultos.</li><li><b>Shiny garantizado:</b> el Gyarados rojo del Lago Furia.</li></ul>`},
{id:'extra',t:'Fuera del 100%', b:`
<ul><li><b>3 marcadores:</b> carrera de Johto, carrera de Kanto y el Magikarp más grande para el Gurú Pescador del Lago Furia.</li><li><b>Professor Oak Challenge:</b> otro set aparte, con 217 logros y 498 puntos. Pide capturar todo lo posible antes de cada medalla. Se activa con el icono de ajustes junto al selector de sets en la página del juego. Si te interesa, conviene decidirlo ANTES de empezar.</li></ul>`}
];

// [n.º en RetroAchievements, insignia, % de jugadores que lo tienen], en el mismo orden que LOGROS
window.RA=[[5086, 174728, 94.63], [5070, 174729, 73.18], [155162, 174684, 39.17], [5092, 174730, 62.79], [5071, 174731, 60.77], [155163, 174685, 36.29], [5072, 174732, 54.92], [155168, 174690, 34.55], [5073, 174733, 50.13], [155170, 174692, 32.39], [5074, 174734, 46.83], [155173, 174695, 30.86], [5075, 174735, 46.17], [155174, 174696, 30.71], [5093, 174736, 45.29], [5076, 174737, 45.44], [155175, 174697, 29.73], [5497, 174738, 43.21], [5077, 174739, 41.8], [155176, 174698, 28.64], [5087, 174740, 23.41], [5089, 174741, 33.69], [5091, 174742, 22.2], [5509, 174743, 37.79], [5511, 174744, 24.67], [155164, 174686, 34.26], [155165, 174687, 47.98], [155166, 174688, 32.33], [155167, 174689, 55.86], [155169, 174691, 33.3], [155171, 174693, 28.92], [155172, 174694, 35.97], [155177, 174699, 21.73], [155178, 174700, 23.97], [155179, 174701, 37.21], [155180, 174702, 34.02], [5080, 174747, 34.04], [155181, 174703, 24.25], [5083, 174750, 34.04], [155182, 174704, 23.91], [5081, 174748, 32.94], [155183, 174705, 23.95], [5082, 174749, 33.56], [155184, 174706, 23.41], [5079, 174746, 32.07], [155187, 174709, 23.47], [5078, 174745, 31.53], [155190, 174712, 23.16], [5084, 174751, 32.09], [155191, 174713, 23.34], [5085, 174752, 31.73], [155192, 174714, 23.38], [5088, 174753, 25.0], [5523, 174754, 27.24], [5524, 174755, 21.76], [155185, 174707, 26.91], [155186, 174708, 19.78], [155188, 174710, 27.75], [155189, 174711, 20.38], [155193, 174715, 25.92], [155194, 174716, 19.41], [155195, 174717, 20.97], [155196, 174718, 18.05], [155197, 174719, 32.49], [155198, 174720, 17.12], [155199, 174758, 19.84], [155200, 174722, 17.47], [155201, 174723, 40.51], [155202, 174724, 18.08], [155203, 174725, 18.88], [155204, 174726, 17.71], [5090, 174756, 18.97]];
// Imagen de reserva de cada logro por si no carga la insignia: p = Pokémon, t = entrenador
window.RESERVA='t:rival1 t:falkner t:falkner t:grunt_m t:bugsy t:bugsy t:whitney t:whitney t:morty t:morty t:chuck t:chuck t:jasmine t:jasmine t:grunt_m t:pryce t:pryce t:executive_m t:clair t:clair p:243 p:250 p:201 t:champion p:249 p:21 p:95 p:66 p:175 p:133 p:100 p:213 p:148 p:236 p:133 p:143 t:lt_surge t:lt_surge t:sabrina t:sabrina t:erika t:erika t:janine t:janine t:misty t:misty t:brock t:brock t:blaine t:blaine t:blue t:blue p:249 t:red t:red t:grunt_m p:108 p:143 p:78 t:rival2 p:163 p:142 p:137 p:240 p:113 p:200 p:235 t:youngster t:cooltrainer_m t:hiker p:225 p:151'.split(' ');
// Lista de logros por temas: [título, texto, [números de logro]]. Los gimnasios van aparte, por líder.
window.GIMNASIOS=[['Johto',[['Falkner',2,3],['Bugsy',5,6],['Whitney',7,8],['Morty',9,10],['Chuck',11,12],['Pryce',16,17],['Jasmine',13,14],['Clair',19,20]]],
['Kanto',[['Janine',43,44],['Brock',47,48],['Lt. Surge',37,38],['Erika',41,42],['Misty',45,46],['Sabrina',39,40],['Blaine',49,50],['Blue',51,52]]]];
window.TEMAS=[['Historia y Team Rocket','Casi todos caen solos. Cuidado con la Ruta 24.',[1,4,15,18,56,60]],
['La Liga y Red','Los dos de un solo Pokémon se pueden repetir.',[24,25,54,55]],
['Legendarios y capturas únicas','Guarda la partida antes de cada intento.',[22,21,53,58]],
['Intercambios','Cambios con personajes del juego.',[27,28,31,33,59,62]],
['Regalos y visitas','Gente que te da algo una vez, o un día concreto.',[26,29,30,32,34,35,36,57,61,71]],
['Entrenadores','Se cuentan solos según marcas en los mapas.',[68,69,70]],
['Objetos y MT','Se cuentan solos según marcas en los mapas.',[64,65,66,67,63]],
['Pokédex','Se cuentan solos según marcas en la Pokédex.',[72,23]]];
window.LIDER={'Lt. Surge':'lt_surge','Lance':'champion'};
