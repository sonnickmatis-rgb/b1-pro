/* B1 Pro — cours de grammaire, dans l'ordre du programme.
   Blocs : rule (règles), conj (tableau généré), table, ex (exemples es/fr), tip (astuce), trap (piège francophone).
   quiz : q (question), a (réponses, la bonne en premier), why (explication). */
const LESSONS = [
// ---------------- Mois 1 ----------------
{ id: 'pres-reg', m: 1, icon: '🌱', title: 'Le présent des verbes réguliers', es: 'El presente regular', min: 5,
  intro: 'Le présent sert à parler de ce que tu fais d\'habitude et de ce qui se passe maintenant. Bonne nouvelle : la plupart des verbes sont réguliers.',
  blocks: [
    { t: 'rule', items: ['On enlève -ar, -er ou -ir et on ajoute la terminaison de la personne.', '-ar : o, as, a, amos, an', '-er : o, es, e, emos, en', '-ir : o, es, e, imos, en (seul « nosotros » diffère de -er)', 'En Amérique latine, « ustedes » remplace « vosotros » (vous) : même forme que « ellos ».'] },
    { t: 'conj', verbs: ['hablar', 'comer', 'vivir'], tense: 'presente' },
    { t: 'ex', items: [['Trabajo en Metz.', 'Je travaille à Metz.'], ['¿Hablas inglés?', 'Tu parles anglais ?'], ['Vivimos en el centro.', 'Nous habitons dans le centre.'], ['Mis colegas comen a las doce.', 'Mes collègues mangent à midi.']] },
    { t: 'tip', text: 'Le pronom sujet est presque toujours omis : la terminaison suffit. « Trabajo » = je travaille. On le garde pour insister ou opposer : « Yo trabajo, tú descansas ».' },
    { t: 'trap', text: 'Le « on » français (= nous) se traduit par « nosotros » : « on va au stade » → « vamos al estadio ».' }
  ],
  quiz: [
    { q: 'Nosotros ___ en Metz. (vivir)', a: ['vivimos', 'vivemos', 'viven'], why: '-ir → -imos à nosotros.' },
    { q: '¿Tú ___ español? (hablar)', a: ['hablas', 'habla', 'hablos'], why: 'tú → -as pour les verbes en -ar.' },
    { q: 'Ellos ___ mucho. (trabajar)', a: ['trabajan', 'trabajen', 'trabajamos'], why: 'ellos → -an pour les verbes en -ar.' },
    { q: '« On mange à midi » se dit…', a: ['Comemos al mediodía.', 'Se come yo al mediodía.', 'Comen al mediodía.'], why: '« On » (= nous) → nosotros.' }
  ], practice: { tense: 'presente' } },

{ id: 'pres-irr', m: 1, icon: '🥾', title: 'Le présent : verbes irréguliers et « verbes botte »', es: 'El presente irregular', min: 7,
  intro: 'Les verbes les plus fréquents sont irréguliers. Heureusement, ils suivent quelques familles faciles à repérer.',
  blocks: [
    { t: 'rule', items: ['Diphtongue (« verbes botte ») : la voyelle du radical change partout SAUF à « nosotros ».', 'e → ie : querer → quiero, pensar → pienso, empezar → empiezo', 'o → ue : poder → puedo, encontrar → encuentro, dormir → duermo', 'e → i (verbes en -ir) : pedir → pido, seguir → sigo', '« yo » en -go : tener → tengo, hacer → hago, poner → pongo, salir → salgo, venir → vengo, decir → digo', 'Autres : conocer → conozco, saber → sé, ver → veo, dar → doy', 'Totalement irréguliers : ser (soy), estar (estoy), ir (voy).'] },
    { t: 'conj', verbs: ['querer', 'poder', 'tener'], tense: 'presente' },
    { t: 'conj', verbs: ['ser', 'estar', 'ir'], tense: 'presente' },
    { t: 'ex', items: [['Quiero viajar a Perú.', 'Je veux voyager au Pérou.'], ['No puedo, tengo una reunión.', 'Je ne peux pas, j\'ai une réunion.'], ['Salgo del trabajo a las seis.', 'Je sors du travail à six heures.'], ['¿Vienes al partido?', 'Tu viens au match ?']] },
    { t: 'tip', text: 'Astuce de la botte : dans le tableau, entoure yo, tú, él et ellos d\'une forme de botte. Ce sont eux qui changent ; « nosotros » reste en dehors.' },
    { t: 'trap', text: '« Tener que » + infinitif = devoir : « Tengo que trabajar » (je dois travailler). Et « tener » sert aussi pour l\'âge : « Tengo 25 años ».' }
  ],
  quiz: [
    { q: 'Yo ___ de casa a las siete. (salir)', a: ['salgo', 'salo', 'sale'], why: 'salir fait partie des verbes en -go : salgo.' },
    { q: 'Nosotros ___ ir mañana. (poder)', a: ['podemos', 'puedemos', 'pueden'], why: 'nosotros ne diphtongue pas : podemos.' },
    { q: '¿Tú ___ venir? (querer)', a: ['quieres', 'queres', 'quiere'], why: 'e → ie : quieres.' },
    { q: 'Yo no ___ la respuesta. (saber)', a: ['sé', 'sabo', 'se'], why: 'saber → sé, avec un accent (se sans accent est un pronom).' }
  ], practice: { tense: 'presente' } },

{ id: 'ser-estar', m: 1, icon: '⚖️', title: 'Ser ou estar', es: 'Ser o estar', min: 7,
  intro: 'Les deux veulent dire « être ». SER dit ce que la chose EST ; ESTAR dit comment ou où elle se trouve.',
  blocks: [
    { t: 'table', head: ['SER : identité', 'ESTAR : état, lieu'], rows: [['Soy francés. (origine)', 'Estoy cansado. (état)'], ['Es simpático. (caractère)', 'Está contento. (émotion)'], ['Es fotógrafo. (profession)', 'Está en Metz. (lieu)'], ['Son las ocho. (heure)', 'La tienda está cerrada. (résultat)'], ['La fiesta es en mi casa. (événement)', 'Estoy trabajando. (action en cours)']] },
    { t: 'rule', items: ['Avec SER : identité, nationalité, profession, caractère, matière (es de oro), possession, heure, date, et le lieu d\'un ÉVÉNEMENT.', 'Avec ESTAR : état passager, émotion, santé, localisation d\'une personne ou d\'un lieu, estar + gérondif.'] },
    { t: 'table', head: ['Avec ser', 'Avec estar'], rows: [['ser aburrido = être ennuyeux', 'estar aburrido = s\'ennuyer'], ['ser listo = être malin', 'estar listo = être prêt'], ['ser rico = être riche', 'estar rico = être délicieux'], ['ser malo = être méchant', 'estar malo = être malade']] },
    { t: 'tip', text: 'Test rapide : si tu peux dire en français « il se trouve » ou « il se sent », c\'est ESTAR.' },
    { t: 'trap', text: 'Lieu d\'un objet ou d\'une ville → estar (El estadio está cerca). Lieu d\'un événement → ser (El concierto es en el estadio).' }
  ],
  quiz: [
    { q: 'Hoy ___ muy cansado.', a: ['estoy', 'soy'], why: 'État passager → estar.' },
    { q: 'Mi hermano ___ fotógrafo.', a: ['es', 'está'], why: 'Profession → ser.' },
    { q: 'Bogotá ___ en Colombia.', a: ['está', 'es'], why: 'Localisation → estar.' },
    { q: 'La reunión ___ en la sala dos.', a: ['es', 'está'], why: 'Un événement « a lieu » → ser.' }
  ], practice: { game: 'serestar' } },

{ id: 'gustar', m: 1, icon: '❤️', title: 'Gustar et ses cousins', es: 'Gustar y verbos similares', min: 5,
  intro: 'Gustar fonctionne « à l\'envers » : la chose qui plaît est le sujet. Mot à mot, « me gusta el fútbol » = « le foot me plaît ».',
  blocks: [
    { t: 'rule', items: ['Pronoms : me, te, le, nos, les (à qui ça plaît).', 'Une chose ou un verbe → gusta ; plusieurs choses → gustan.', 'Pour préciser ou insister : a mí me gusta, a ti te gusta, a él / a Matis le gusta.', 'Même construction : encantar (adorer), interesar, molestar (déranger), doler (avoir mal), faltar (manquer), quedar (rester).', 'Moi aussi / moi non plus : a mí también / a mí tampoco.'] },
    { t: 'ex', items: [['Me gusta el fútbol.', 'J\'aime le foot.'], ['Me gustan los tacos.', 'J\'aime les tacos.'], ['Me gusta viajar.', 'J\'aime voyager.'], ['Nos encanta Colombia.', 'On adore la Colombie.'], ['Me duele la cabeza.', 'J\'ai mal à la tête.'], ['Me faltan dos días.', 'Il me manque deux jours.']] },
    { t: 'trap', text: 'Ne dis jamais « Yo gusto el fútbol » ✗. Et pour une personne qui manque : « extrañar » → « Extraño a mi familia » (ma famille me manque).' }
  ],
  quiz: [
    { q: 'Me ___ los partidos de la Libertadores.', a: ['gustan', 'gusta', 'gusto'], why: 'Plusieurs choses (los partidos) → gustan.' },
    { q: 'A mi hermano ___ gusta la fotografía.', a: ['le', 'lo', 'se'], why: 'À lui → le.' },
    { q: 'J\'ai mal au dos → ___ duele la espalda.', a: ['Me', 'Yo', 'Mi'], why: 'Doler se construit comme gustar : me duele.' },
    { q: '« Moi non plus » se dit…', a: ['A mí tampoco.', 'A mí también.', 'Yo no también.'], why: 'tampoco = non plus.' }
  ], practice: null },

{ id: 'ir-a', m: 1, icon: '➡️', title: 'Le futur proche : ir a + infinitif', es: 'Ir a + infinitivo', min: 4,
  intro: 'C\'est LA façon de parler du futur à l\'oral en Amérique latine, bien plus que le futur simple.',
  blocks: [
    { t: 'rule', items: ['ir (voy, vas, va, vamos, van) + a + infinitif.', 'Négation : No voy a salir.', 'Pronom avant ou collé : Lo voy a hacer = Voy a hacerlo.', '« Vamos a + infinitif » sert aussi à proposer : « Vamos a comer » = allons manger.'] },
    { t: 'conj', verbs: ['ir'], tense: 'presente' },
    { t: 'ex', items: [['Voy a postular a un VIA.', 'Je vais postuler à un VIA.'], ['¿Qué vas a hacer este fin de semana?', 'Qu\'est-ce que tu vas faire ce week-end ?'], ['Va a llover.', 'Il va pleuvoir.'], ['No voy a salir esta noche.', 'Je ne vais pas sortir ce soir.']] },
    { t: 'trap', text: 'N\'oublie pas le « a » : « Voy a trabajar » ✓ / « Voy trabajar » ✗.' }
  ],
  quiz: [
    { q: 'Mañana ___ a visitar a mis papás.', a: ['voy', 'vo', 'iré a'], why: 'ir au présent : voy + a + infinitif.' },
    { q: 'Nosotros vamos ___ cenar.', a: ['a', 'de', '—'], why: 'Toujours « a » entre ir et l\'infinitif.' },
    { q: '« Je vais le faire » se dit…', a: ['Lo voy a hacer.', 'Voy a lo hacer.', 'Voy hacerlo.'], why: 'Le pronom va avant ir, ou collé à l\'infinitif (voy a hacerlo).' }
  ], practice: { tense: 'proximo' } },

// ---------------- Mois 2 ----------------
{ id: 'indef-reg', m: 2, icon: '📸', title: 'Le passé : pretérito indefinido (réguliers)', es: 'El pretérito indefinido', min: 6,
  intro: 'C\'est le temps des actions terminées, ponctuelles et datées : « hier j\'ai travaillé », « l\'an dernier je suis allé ». En Amérique latine, on l\'utilise beaucoup plus que le passé composé.',
  blocks: [
    { t: 'rule', items: ['Avec : ayer, anoche, la semana pasada, el año pasado, en 2024, hace dos años…', '-ar : é, aste, ó, amos, aron', '-er / -ir : í, iste, ió, imos, ieron', 'Accent écrit à yo et él : trabajé, trabajó.', 'nosotros en -ar et -ir = même forme qu\'au présent (trabajamos, vivimos) : le contexte tranche.', 'Orthographe à yo : -car → -qué (busqué), -gar → -gué (llegué), -zar → -cé (empecé).'] },
    { t: 'conj', verbs: ['hablar', 'comer', 'vivir'], tense: 'indefinido' },
    { t: 'ex', items: [['Ayer trabajé hasta las ocho.', 'Hier j\'ai travaillé jusqu\'à huit heures.'], ['Anoche cenamos en un restaurante.', 'Hier soir on a dîné au restaurant.'], ['¿Hablaste con el cliente?', 'Tu as parlé au client ?'], ['Mi equipo ganó dos a cero.', 'Mon équipe a gagné deux à zéro.']] },
    { t: 'trap', text: 'L\'accent change tout : « trabajo » = je travaille ; « trabajó » = il a travaillé.' }
  ],
  quiz: [
    { q: 'Ayer yo ___ al cliente. (llamar)', a: ['llamé', 'llamo', 'llamó'], why: 'yo à l\'indefinido : -é avec accent.' },
    { q: 'El año pasado ellos ___ en Lima. (vivir)', a: ['vivieron', 'vivían', 'vivaron'], why: '-ir → -ieron à ellos.' },
    { q: 'Yo ___ tarde. (llegar)', a: ['llegué', 'llegé', 'llegó'], why: '-gar → -gué à yo pour garder le son « g ».' }
  ], practice: { tense: 'indefinido' } },

{ id: 'indef-irr', m: 2, icon: '🧩', title: 'Indefinido : les irréguliers', es: 'Indefinido irregular', min: 7,
  intro: 'Les verbes les plus utilisés ont un passé irrégulier. Ils se rangent en quelques groupes.',
  blocks: [
    { t: 'rule', items: ['Groupe « u » : tener → tuve, estar → estuve, poder → pude, poner → puse, saber → supe', 'Groupe « i » : hacer → hice (él hizo), querer → quise, venir → vine', 'decir → dije… mais dijeron (pas de i)', 'ser et ir sont identiques : fui, fuiste, fue, fuimos, fueron', 'dar → di, diste, dio ; ver → vi, viste, vio', 'Verbes -ir à diphtongue : changement à él et ellos seulement → pedir : pidió, pidieron ; dormir : durmió ; seguir : siguió'] },
    { t: 'conj', verbs: ['tener', 'hacer', 'ir'], tense: 'indefinido' },
    { t: 'ex', items: [['Fui a Vietnam hace dos años.', 'Je suis allé au Vietnam il y a deux ans.'], ['Tuve una entrevista.', 'J\'ai eu un entretien.'], ['Hice muchas fotos del partido.', 'J\'ai pris beaucoup de photos du match.'], ['No pude venir.', 'Je n\'ai pas pu venir.'], ['¿Qué dijo el jefe?', 'Qu\'a dit le chef ?']] },
    { t: 'tip', text: 'Ces formes irrégulières ne portent jamais d\'accent écrit : tuve, hizo, pude, dijo.' }
  ],
  quiz: [
    { q: 'Ayer ___ una reunión importante. (tener, yo)', a: ['tuve', 'tení', 'tenié'], why: 'tener → tuve.' },
    { q: '¿Dónde ___ el sábado? (estar, tú)', a: ['estuviste', 'estaste', 'estabas'], why: 'estar → estuve, estuviste…' },
    { q: 'El partido ___ increíble. (ser)', a: ['fue', 'fui', 'era'], why: 'ser → fue à él. Bilan d\'un événement terminé.' },
    { q: 'Él ___ la verdad. (decir)', a: ['dijo', 'dició', 'decía'], why: 'decir → dije, dijo.' }
  ], practice: { tense: 'indefinido' } },

{ id: 'pasado-marcadores', m: 2, icon: '🗓️', title: 'Raconter : les marqueurs du passé', es: 'Marcadores temporales', min: 4,
  intro: 'Pour raconter un match ou un voyage, il faut situer et enchaîner les actions. Ces mots sont tes meilleurs amis.',
  blocks: [
    { t: 'table', head: ['Espagnol', 'Français'], rows: [['ayer / anteayer', 'hier / avant-hier'], ['anoche', 'hier soir'], ['la semana pasada / el mes pasado', 'la semaine dernière / le mois dernier'], ['hace dos años', 'il y a deux ans'], ['el lunes / en 2024', 'lundi (dernier) / en 2024'], ['primero, luego, después', 'd\'abord, ensuite, après'], ['al final / por fin', 'à la fin / enfin'], ['de repente', 'tout à coup']] },
    { t: 'ex', items: [['Primero fui al hotel, luego visité el centro.', 'D\'abord je suis allé à l\'hôtel, ensuite j\'ai visité le centre.'], ['Hace un año empecé el MBA.', 'Il y a un an, j\'ai commencé le MBA.'], ['Al final ganamos.', 'À la fin, on a gagné.']] },
    { t: 'tip', text: 'En Amérique latine, « Hoy fui al gimnasio » est tout à fait normal, même si l\'action est d\'aujourd\'hui. Le passé composé (he ido) existe, mais s\'utilise beaucoup moins qu\'en Espagne.' },
    { t: 'trap', text: '« Il y a deux ans » = « hace dos años » (et non « hay dos años »).' }
  ],
  quiz: [
    { q: '« Il y a trois jours » se dit…', a: ['hace tres días', 'hay tres días', 'desde tres días'], why: 'hace + durée = il y a.' },
    { q: '« Hier soir » se dit…', a: ['anoche', 'ayer noche', 'antenoche'], why: 'Un seul mot : anoche.' },
    { q: '« Tout à coup, il a plu » → ___, llovió.', a: ['De repente', 'Al final', 'Hace'], why: 'de repente = tout à coup.' }
  ], practice: { game: 'pasado' } },

// ---------------- Mois 3 ----------------
{ id: 'imperfecto', m: 3, icon: '🎞️', title: 'L\'imperfecto', es: 'El pretérito imperfecto', min: 5,
  intro: 'L\'imperfecto sert à DÉCRIRE le passé : les habitudes, le décor, les personnes, ce qui était en cours. C\'est l\'équivalent de notre imparfait.',
  blocks: [
    { t: 'rule', items: ['-ar : aba, abas, aba, ábamos, aban', '-er / -ir : ía, ías, ía, íamos, ían', 'Seulement 3 irréguliers : ser (era), ir (iba), ver (veía)', 'yo et él ont la même forme : précise le sujet si besoin.', 'Mots déclencheurs : antes, siempre, cada día, normalmente, cuando era niño, mientras.'] },
    { t: 'conj', verbs: ['trabajar', 'tener', 'ser'], tense: 'imperfecto' },
    { t: 'ex', items: [['Cuando era niño, jugaba al fútbol.', 'Quand j\'étais petit, je jouais au foot.'], ['El hotel era grande y tenía piscina.', 'L\'hôtel était grand et avait une piscine.'], ['Hacía mucho calor.', 'Il faisait très chaud.'], ['Antes vivía en Nancy.', 'Avant, j\'habitais à Nancy.']] },
    { t: 'tip', text: 'Si en français tu dirais « je faisais », « c\'était », « il y avait », c\'est presque toujours l\'imperfecto. « Il y avait » = había.' }
  ],
  quiz: [
    { q: 'Antes yo ___ en Nancy. (vivir)', a: ['vivía', 'viví', 'vivaba'], why: 'Situation passée (antes) → imperfecto, -ía.' },
    { q: 'La ciudad ___ muy bonita. (ser)', a: ['era', 'fue', 'seía'], why: 'Description → imperfecto ; ser → era.' },
    { q: 'Todos los sábados ___ al estadio. (ir, nosotros)', a: ['íbamos', 'fuimos', 'ibamos'], why: 'Habitude → imperfecto ; ir → íbamos (avec accent).' }
  ], practice: { tense: 'imperfecto' } },

{ id: 'indef-vs-imp', m: 3, icon: '🎬', title: 'Indefinido ou imperfecto : le cœur du B1', es: '¿Indefinido o imperfecto?', min: 8,
  intro: 'Imagine un film : l\'imperfecto installe le décor et les figurants ; l\'indefinido raconte l\'action qui fait avancer l\'histoire.',
  blocks: [
    { t: 'table', head: ['Imperfecto (décor)', 'Indefinido (action)'], rows: [['Description : hacía sol, era tarde', 'Action terminée : llegué, comí'], ['Habitude : siempre, cada día', 'Fait unique : ayer, una vez'], ['Action en cours : mientras dormía…', '…qui est interrompue : sonó el teléfono'], ['Durée sans limite : vivía en Lyon', 'Durée fermée : viví dos años en Lyon'], ['État mental : sabía, quería', 'Changement : supe (j\'ai appris), quise (j\'ai essayé)']] },
    { t: 'ex', items: [['Era sábado y hacía sol.', 'C\'était samedi et il faisait beau.'], ['Estaba en el estadio con mi cámara.', 'J\'étais au stade avec mon appareil.'], ['De repente, el delantero metió un gol…', 'Tout à coup, l\'attaquant a marqué un but…'], ['…y tomé la mejor foto de mi vida.', '…et j\'ai pris la meilleure photo de ma vie.']] },
    { t: 'tip', text: 'Pose-toi la question : est-ce que l\'histoire AVANCE (indefinido) ou est-ce que je DÉCRIS (imperfecto) ?' },
    { t: 'trap', text: 'Le passé composé français (« j\'ai mangé ») se traduit presque toujours par l\'indefinido, et l\'imparfait (« je mangeais ») par l\'imperfecto.' }
  ],
  quiz: [
    { q: 'Mientras ___, sonó el teléfono. (dormir, yo)', a: ['dormía', 'dormí', 'durmió'], why: 'Action en cours (mientras) → imperfecto.' },
    { q: 'Cuando llegué a Hanói, ___ mucho calor.', a: ['hacía', 'hizo', 'hace'], why: 'Le décor → imperfecto.' },
    { q: '___ en Lyon dos años, de 2020 a 2022.', a: ['Viví', 'Vivía', 'Vivo'], why: 'Période fermée (début et fin) → indefinido.' },
    { q: 'De repente, ___ a llover.', a: ['empezó', 'empezaba', 'empieza'], why: 'Événement soudain → indefinido.' }
  ], practice: { game: 'pasado' } },

{ id: 'pronombres', m: 3, icon: '🎯', title: 'Les pronoms compléments (lo, la, le, se)', es: 'Pronombres de complemento', min: 6,
  intro: 'Pour ne pas répéter « el informe », « las fotos » ou « al cliente », on utilise des pronoms.',
  blocks: [
    { t: 'table', head: ['Complément direct (COD)', 'Complément indirect (COI)'], rows: [['me, te, nos', 'me, te, nos'], ['lo (le, masc.) / la (la, fém.)', 'le (lui)'], ['los / las (les)', 'les (leur)']] },
    { t: 'rule', items: ['COD : ¿El informe? Lo termino hoy. ¿Las fotos? Las mando mañana.', 'COI : Le mandé un mensaje (je lui ai envoyé un message).', 'Les deux ensemble : le / les devient SE → Se lo di (je le lui ai donné).', 'Place : AVANT le verbe conjugué ; COLLÉ à l\'infinitif, au gérondif et à l\'impératif affirmatif → Lo voy a hacer = Voy a hacerlo ; Dímelo.'] },
    { t: 'ex', items: [['¿Viste mi cámara? Sí, la vi en la mesa.', 'Tu as vu mon appareil ? Oui, je l\'ai vu sur la table.'], ['Te lo mando ahorita.', 'Je te l\'envoie tout de suite.'], ['Les expliqué el proyecto.', 'Je leur ai expliqué le projet.']] },
    { t: 'trap', text: 'En Amérique latine, pour un homme en COD on dit « lo » : « Lo conocí en Bogotá » (je l\'ai rencontré). « Le » dans ce cas est surtout espagnol.' }
  ],
  quiz: [
    { q: '¿El informe? ___ termino hoy.', a: ['Lo', 'Le', 'La'], why: 'COD masculin → lo.' },
    { q: '___ mandé un mensaje a Ana.', a: ['Le', 'La', 'Lo'], why: 'COI (à Ana) → le.' },
    { q: '« Je le lui ai donné » se dit…', a: ['Se lo di.', 'Le lo di.', 'Lo le di.'], why: 'le + lo → se lo.' }
  ], practice: null },

// ---------------- Mois 4 ----------------
{ id: 'futuro', m: 4, icon: '🔮', title: 'Le futur simple', es: 'El futuro simple', min: 5,
  intro: 'À l\'oral, on préfère « ir a + infinitif ». Le futur simple sert surtout à l\'écrit, pour les projets plus lointains, et pour faire une supposition.',
  blocks: [
    { t: 'rule', items: ['Infinitif + é, ás, á, emos, án (mêmes terminaisons pour tous les verbes).', 'Radicaux irréguliers : tener → tendr-, poder → podr-, salir → saldr-, venir → vendr-, poner → pondr-, querer → querr-, saber → sabr-, hacer → har-, decir → dir-.', 'Supposition au présent : « Serán las ocho » = il doit être huit heures.'] },
    { t: 'conj', verbs: ['trabajar', 'tener', 'hacer'], tense: 'futuro' },
    { t: 'ex', items: [['El próximo año viviré en América Latina.', 'L\'année prochaine, je vivrai en Amérique latine.'], ['Te diré cuando tenga una respuesta.', 'Je te dirai quand j\'aurai une réponse.'], ['¿Dónde estará Ana? Estará en una reunión.', 'Où peut bien être Ana ? Elle doit être en réunion.']] },
    { t: 'tip', text: 'Ce sont les mêmes radicaux irréguliers qu\'au conditionnel : apprends-les une fois, tu gagnes deux temps.' }
  ],
  quiz: [
    { q: 'El año que viene ___ un VIA. (hacer, yo)', a: ['haré', 'haceré', 'hiceré'], why: 'hacer → har- + é.' },
    { q: 'Mañana ___ temprano. (salir, nosotros)', a: ['saldremos', 'saliremos', 'salimos'], why: 'salir → saldr- + emos.' },
    { q: '« Il doit être chez lui » (supposition) →', a: ['Estará en su casa.', 'Está en su casa.', 'Estaba en su casa.'], why: 'Le futur exprime la probabilité.' }
  ], practice: { tense: 'futuro' } },

{ id: 'condicional', m: 4, icon: '🙏', title: 'Le conditionnel : politesse et hypothèses', es: 'El condicional', min: 5,
  intro: 'Indispensable en entretien et avec les clients : il rend tes demandes polies et te permet de parler de tes souhaits.',
  blocks: [
    { t: 'rule', items: ['Infinitif (ou radical irrégulier du futur) + ía, ías, ía, íamos, ían.', 'Politesse : ¿Podría…? Me gustaría… Quisiera… (forme figée très polie).', 'Conseil : Deberías… / Yo que tú… (à ta place).', 'Hypothèse, souhait : Sería genial trabajar en Bogotá.'] },
    { t: 'conj', verbs: ['gustar', 'poder', 'tener'], tense: 'condicional' },
    { t: 'ex', items: [['Me gustaría trabajar en el turismo.', 'J\'aimerais travailler dans le tourisme.'], ['¿Podría enviarme más información?', 'Pourriez-vous m\'envoyer plus d\'informations ?'], ['Yo que tú, postularía ya.', 'À ta place, je postulerais tout de suite.'], ['Aportaría mi experiencia en comunicación.', 'J\'apporterais mon expérience en communication.']] },
    { t: 'trap', text: '« Si j\'avais… je ferais » : en espagnol, après « si » on n\'utilise JAMAIS le conditionnel. Pour l\'instant, retiens les phrases toutes faites : « Si tuviera tiempo, viajaría más ».' }
  ],
  quiz: [
    { q: '___ trabajar en una agencia. (gustar, a mí)', a: ['Me gustaría', 'Me gustaré', 'Yo gustaría'], why: 'Souhait poli → me gustaría.' },
    { q: '¿___ ayudarme, por favor? (poder, usted)', a: ['Podría', 'Podería', 'Puedería'], why: 'poder → podr- + ía.' },
    { q: '« Tu devrais parler plus » →', a: ['Deberías hablar más.', 'Debes hablar más.', 'Deberás hablar más.'], why: 'Conseil → conditionnel.' }
  ], practice: { tense: 'condicional' } },

{ id: 'opinion', m: 4, icon: '💬', title: 'Donner son avis et argumenter', es: 'Dar su opinión', min: 5,
  intro: 'Pour un débat, un entretien ou une réunion, il te faut quelques formules et des connecteurs logiques.',
  blocks: [
    { t: 'table', head: ['Pour…', 'Formules'], rows: [['Donner ton avis', 'Creo que… / Pienso que… / Me parece que… / En mi opinión… / Para mí…'], ['Être d\'accord', 'Estoy de acuerdo / Tienes razón / Exacto'], ['Ne pas être d\'accord', 'No estoy de acuerdo / No creo que + subjonctif / Entiendo, pero…'], ['Ajouter', 'además, también, incluso'], ['Opposer', 'sin embargo, pero, en cambio, aunque'], ['Conclure, conséquence', 'por eso, entonces, así que, en resumen']] },
    { t: 'ex', items: [['Creo que el VAR mejoró el fútbol.', 'Je pense que le VAR a amélioré le foot.'], ['Sin embargo, rompe el ritmo del partido.', 'Cependant, il casse le rythme du match.'], ['Además, es más justo. Por eso estoy a favor.', 'En plus, c\'est plus juste. C\'est pour ça que je suis pour.']] },
    { t: 'trap', text: '« Je ne pense pas que ce soit… » → « No creo que sea… » : la négation de creer / pensar appelle le subjonctif (on le verra au mois 5).' }
  ],
  quiz: [
    { q: '« Cependant » se dit…', a: ['sin embargo', 'además', 'por eso'], why: 'sin embargo = cependant.' },
    { q: '« C\'est pour ça que… » →', a: ['Por eso…', 'Para eso…', 'Además…'], why: 'por eso = c\'est pour ça.' },
    { q: '« Je suis d\'accord avec toi » →', a: ['Estoy de acuerdo contigo.', 'Soy de acuerdo contigo.', 'Estoy de acuerdo con ti.'], why: 'estar de acuerdo, et con + tú = contigo.' }
  ], practice: null },

// ---------------- Mois 5 ----------------
{ id: 'subj-form', m: 5, icon: '🔄', title: 'Le subjonctif présent : formation', es: 'El presente de subjuntivo', min: 6,
  intro: 'Le subjonctif fait peur, mais sa formation est simple : on part du « yo » du présent et on inverse la voyelle.',
  blocks: [
    { t: 'rule', items: ['Prends le « yo » du présent, enlève le -o : hablo → habl-, tengo → teng-, hago → hag-.', 'Ajoute la voyelle « inverse » : -ar → e (hable, hables…) ; -er / -ir → a (coma, viva, tenga).', 'Irréguliers : ser → sea, estar → esté, ir → vaya, saber → sepa, dar → dé, haber → haya.', 'Verbes botte : même changement qu\'au présent, sauf nosotros (pueda, podamos).', 'Orthographe : llegar → llegue, buscar → busque, empezar → empiece.'] },
    { t: 'conj', verbs: ['hablar', 'comer', 'tener'], tense: 'subjuntivo' },
    { t: 'conj', verbs: ['ser', 'estar', 'ir'], tense: 'subjuntivo' },
    { t: 'tip', text: 'Tu connais déjà le subjonctif sans le savoir : « usted » à l\'impératif (¡Venga!, ¡Hable!) utilise exactement ces formes.' }
  ],
  quiz: [
    { q: 'tener → que yo ___', a: ['tenga', 'tena', 'tenia'], why: 'tengo → teng- + a.' },
    { q: 'hablar → que tú ___', a: ['hables', 'hablas', 'hablés'], why: '-ar → e : hables.' },
    { q: 'ir → que nosotros ___', a: ['vayamos', 'vamos', 'iramos'], why: 'ir est irrégulier : vaya, vayamos.' }
  ], practice: { tense: 'subjuntivo' } },

{ id: 'subj-uso', m: 5, icon: '🧭', title: 'Quand utiliser le subjonctif', es: 'Usos del subjuntivo', min: 7,
  intro: 'Au niveau B1, retiens les déclencheurs les plus fréquents. Règle d\'or : deux sujets différents reliés par « que ».',
  blocks: [
    { t: 'table', head: ['Déclencheur', 'Exemple'], rows: [['Quiero que…', 'Quiero que vengas. (je veux que tu viennes)'], ['Es importante que…', 'Es importante que lleguemos a tiempo.'], ['Espero que…', 'Espero que estés bien.'], ['Para que…', 'Te lo mando para que lo leas.'], ['Cuando + futur', 'Cuando llegues, llámame.'], ['Ojalá…', '¡Ojalá ganemos!'], ['No creo que…', 'No creo que sea necesario.'], ['Es posible que…', 'Es posible que llueva.']] },
    { t: 'rule', items: ['Même sujet → infinitif : Quiero ir (moi, moi).', 'Sujets différents → que + subjonctif : Quiero que vayas (moi, toi).'] },
    { t: 'trap', text: '« Quand tu arriveras » : le français met le futur, l\'espagnol le subjonctif → « Cuando llegues » ✓ / « Cuando llegarás » ✗.' }
  ],
  quiz: [
    { q: 'Quiero que tú ___ conmigo. (venir)', a: ['vengas', 'vienes', 'vendrás'], why: 'Deux sujets + quiero que → subjonctif.' },
    { q: 'Cuando ___ a Lima, te escribo. (llegar, yo)', a: ['llegue', 'llegaré', 'llego'], why: 'cuando + futur → subjonctif.' },
    { q: 'Quiero ___ en Colombia. (vivir, yo)', a: ['vivir', 'que viva', 'viva'], why: 'Même sujet → infinitif.' },
    { q: 'Espero que todo ___ bien. (estar)', a: ['esté', 'está', 'estará'], why: 'Espero que → subjonctif.' }
  ], practice: { tense: 'subjuntivo' } },

{ id: 'imperativo', m: 5, icon: '📣', title: 'L\'impératif : donner des consignes', es: 'El imperativo', min: 5,
  intro: 'Utile avec les clients et les touristes : « Suivez-moi », « N\'oubliez pas votre passeport ».',
  blocks: [
    { t: 'rule', items: ['tú (affirmatif) = forme « él » du présent : habla, come, escribe.', '8 irréguliers à tú : ven, di, sal, haz, ten, ve, pon, sé.', 'usted / ustedes = subjonctif : hable / hablen, venga / vengan.', 'Négatif (toutes personnes) = no + subjonctif : no hables, no venga.', 'Pronoms collés à l\'affirmatif (Llámame, Dímelo), avant au négatif (No me llames).', 'Avec les clients d\'une agence : usted.'] },
    { t: 'table', head: ['tú', 'usted (client)'], rows: [['Ven aquí.', 'Venga aquí.'], ['Toma la primera calle.', 'Tome la primera calle.'], ['No te preocupes.', 'No se preocupe.'], ['Llámame mañana.', 'Llámeme mañana.']] },
    { t: 'ex', items: [['Síganme, por favor.', 'Suivez-moi, s\'il vous plaît.'], ['No olviden su pasaporte.', 'N\'oubliez pas votre passeport.'], ['Dime qué te parece.', 'Dis-moi ce que tu en penses.']] }
  ],
  quiz: [
    { q: 'À un ami : « Viens ! » →', a: ['¡Ven!', '¡Vienes!', '¡Venga!'], why: 'venir → ven (irrégulier à tú).' },
    { q: 'À un client : « Attendez un instant » →', a: ['Espere un momento.', 'Espera un momento.', 'Esperas un momento.'], why: 'usted → subjonctif : espere.' },
    { q: '« Ne m\'appelle pas » →', a: ['No me llames.', 'No llámame.', 'No me llama.'], why: 'Négatif → no + pronom + subjonctif.' }
  ], practice: null },

{ id: 'correo', m: 5, icon: '✉️', title: 'Écrire un mail professionnel', es: 'El correo profesional', min: 6,
  intro: 'Pour tes candidatures VIA et aux agences réceptives : la structure et les formules à connaître par cœur.',
  blocks: [
    { t: 'table', head: ['Partie', 'Formules'], rows: [['Saludo', 'Estimado señor López: / Estimada señora Gómez: / Estimados señores:'], ['Introducción', 'Me permito escribirle con respecto a… / Le escribo para…'], ['Cuerpo', 'Adjunto mi currículum y mi portafolio. / Me interesa mucho el puesto de…'], ['Cierre', 'Quedo a su disposición para una entrevista. / En espera de su respuesta,'], ['Despedida', 'Saludos cordiales, / Atentamente,']] },
    { t: 'rule', items: ['Vouvoiement : usted (le, su, lo), jamais tú dans un premier mail.', 'Après la salutation : deux-points (:), pas de virgule.', 'Phrases courtes, une idée par paragraphe, 150 mots maximum.'] },
    { t: 'trap', text: '« Querido » est réservé aux proches. Et « Cordialement » ne se traduit pas mot à mot : « Saludos cordiales » ou « Atentamente ».' }
  ],
  quiz: [
    { q: 'Début de mail pro :', a: ['Estimada señora Gómez:', 'Querida señora Gómez,', 'Hola señora Gómez,'], why: 'Estimado/a + deux-points.' },
    { q: '« Vous trouverez ci-joint mon CV » →', a: ['Adjunto mi currículum.', 'Junto mi CV.', 'Le mando mi CV junto.'], why: 'Adjuntar = joindre.' },
    { q: 'Formule de fin la plus neutre :', a: ['Saludos cordiales,', 'Besos,', 'Cordialmente tuyo,'], why: 'Saludos cordiales = cordialement.' }
  ], practice: null },

// ---------------- Mois 6 ----------------
{ id: 'por-para', m: 6, icon: '🔀', title: 'Por ou para', es: 'Por o para', min: 6,
  intro: 'Les deux se traduisent souvent par « pour ». PARA regarde vers un but ; POR regarde vers une cause ou un moyen.',
  blocks: [
    { t: 'table', head: ['PARA (but, destination)', 'POR (cause, moyen, échange)'], rows: [['But : Estudio para trabajar en Perú.', 'Cause : Lo hago por mi familia.'], ['Destinataire : Es para ti.', 'Échange, prix : Lo compré por 20 dólares.'], ['Destination : Salgo para Lima.', 'Lieu de passage : Paso por el centro.'], ['Échéance : Para el viernes.', 'Durée, moment : Por la mañana.'], ['Opinion : Para mí, es fácil.', 'Moyen : Por correo, por teléfono.'], ['', 'Remercier : Gracias por tu ayuda.']] },
    { t: 'tip', text: 'Si tu peux remplacer par « afin de » ou « à destination de » → para. Si c\'est « à cause de », « par » ou « en échange de » → por.' }
  ],
  quiz: [
    { q: 'Gracias ___ tu ayuda.', a: ['por', 'para'], why: 'Remercier pour quelque chose → por.' },
    { q: 'Este regalo es ___ ti.', a: ['para', 'por'], why: 'Destinataire → para.' },
    { q: 'Te lo mando ___ correo.', a: ['por', 'para'], why: 'Moyen → por.' },
    { q: 'Necesito el informe ___ el viernes.', a: ['para', 'por'], why: 'Échéance → para.' }
  ], practice: null },

{ id: 'trampas', m: 6, icon: '🪤', title: 'Les pièges des francophones', es: 'Trampas para francófonos', min: 6,
  intro: 'Les erreurs les plus fréquentes quand on vient du français. Les connaître, c\'est déjà les éviter.',
  blocks: [
    { t: 'table', head: ['Faux ami', 'Vrai sens'], rows: [['embarazada', 'enceinte (gênée = avergonzada)'], ['constipado', 'enrhumé'], ['éxito', 'succès (sortie = salida)'], ['largo', 'long (large = ancho)'], ['quitar', 'enlever (quitter = dejar, salir de)'], ['recordar', 'se souvenir, rappeler'], ['carta', 'lettre, menu (au restaurant)']] },
    { t: 'table', head: ['Genre différent', 'Exemple'], rows: [['el equipo, el dolor, el color, el método', 'masculins en espagnol (féminins en français)'], ['la leche, la sangre, la nariz, la sal', 'féminins en espagnol (masculins en français)'], ['el problema, el sistema, el tema', 'masculins malgré le -a']] },
    { t: 'rule', items: ['Avoir faim / froid / X ans → tener hambre / frío / X años.', 'Il fait chaud → hace calor.', 'Je m\'appelle → me llamo.', 'Pas d\'article devant les professions : Soy fotógrafo (et non « un fotógrafo »).', 'Pas de « de » devant l\'infinitif après certains verbes : Necesito trabajar, Decidí ir.'] }
  ],
  quiz: [
    { q: '« Estoy constipado » veut dire…', a: ['Je suis enrhumé.', 'Je suis constipé.', 'Je suis fatigué.'], why: 'Faux ami : constipado = enrhumé (on dit aussi resfriado en Amérique latine).' },
    { q: '« J\'ai 25 ans » →', a: ['Tengo 25 años.', 'Soy 25 años.', 'He 25 años.'], why: 'L\'âge se dit avec tener.' },
    { q: '« Je suis photographe » →', a: ['Soy fotógrafo.', 'Soy un fotógrafo.', 'Estoy fotógrafo.'], why: 'Pas d\'article devant la profession.' },
    { q: 'Le problème →', a: ['el problema', 'la problema', 'lo problema'], why: 'Problema est masculin.' }
  ], practice: { game: 'traps' } }
];
