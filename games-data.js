// Contenu des mini-jeux : « frase|bonne réponse|mauvaise réponse|explication »
const GAME_SER_ESTAR = `
Mi jefe ___ muy simpático.|es|está|Caractère durable → ser
Hoy ___ muy cansado.|estoy|soy|État passager → estar
El estadio ___ cerca de mi casa.|está|es|Localisation d'un lieu → estar
La reunión ___ en la sala dos.|es|está|Un événement « a lieu » → ser
___ las ocho de la noche.|Son|Están|L'heure → ser
Mi hermano ___ fotógrafo.|es|está|Profession → ser
¿Dónde ___ el baño?|está|es|Localisation → estar
La sopa ___ fría.|está|es|État du moment → estar
___ francés, de Metz.|Soy|Estoy|Origine, nationalité → ser
Nosotros ___ listos para salir.|estamos|somos|Estar listo = être prêt
Esa chica ___ muy inteligente.|es|está|Qualité, caractère → ser
La puerta ___ abierta.|está|es|État résultant d'une action → estar
Hoy ___ lunes.|es|está|Le jour → ser
___ en noviembre.|Estamos|Somos|Situer dans le temps : estar en + mois
El café ___ para ti.|es|está|Destinataire (para) → ser
Mis papás ___ de vacaciones.|están|son|Estar de vacaciones
Este reloj ___ de oro.|es|está|Matière → ser
¿Cómo ___ tú? Bien, gracias.|estás|eres|Comment tu vas (état) → estar
En general, la comida mexicana ___ deliciosa.|es|está|Caractéristique générale → ser
Este plato ___ delicioso, ¡gracias!|está|es|Impression sur ce plat précis → estar
El concierto ___ en el Estadio Azteca.|es|está|Un événement « a lieu » → ser
Bogotá ___ en Colombia.|está|es|Localisation → estar
___ importante practicar todos los días.|Es|Está|Expression impersonnelle → ser
Mi computadora ___ rota.|está|es|État → estar
Yo ___ trabajando desde casa.|estoy|soy|Action en cours : estar + gérondif
Ellos ___ muy altos.|son|están|Description physique → ser
La tienda ___ cerrada los domingos.|está|es|État (fermée) → estar
¿De dónde ___ ustedes?|son|están|Origine → ser
___ muy contento con mi trabajo.|Estoy|Soy|Émotion → estar
El examen ___ difícil.|es|está|Caractéristique → ser
Mi novia ___ enferma hoy.|está|es|Santé, état du moment → estar
La fiesta ___ el sábado.|es|está|Date d'un événement → ser
Ya ___ tarde, vámonos.|es|está|Expression du temps : es tarde
Lima ___ una ciudad grande.|es|está|Définition → ser
¿___ seguro? Sí, totalmente.|Estás|Eres|Estar seguro = être sûr
Este libro ___ de mi amigo.|es|está|Possession → ser
___ de acuerdo contigo.|Estoy|Soy|Estar de acuerdo
El cielo ___ nublado hoy.|está|es|Météo du moment → estar
Las fotos ___ en mi computadora.|están|son|Localisation → estar
___ un placer conocerte.|Es|Está|Expression figée : es un placer
`;
const GAME_PASADO = `
Ayer ___ al estadio con mis amigos.|fui|iba|Action ponctuelle (ayer) → indefinido
Cuando era niño, ___ al fútbol todos los días.|jugaba|jugué|Habitude passée → imperfecto
___ las diez cuando llegó el taxi.|Eran|Fueron|L'heure dans un récit → imperfecto
El año pasado ___ a Vietnam.|viajé|viajaba|Action terminée et datée → indefinido
Mientras ___, sonó el teléfono.|dormía|dormí|Action en cours (mientras) → imperfecto
De repente, ___ a llover.|empezó|empezaba|Événement soudain → indefinido
La casa ___ grande y tenía jardín.|era|fue|Description → imperfecto
Anoche ___ una película mexicana.|vi|veía|Action ponctuelle → indefinido
Antes no ___ nada de español.|hablaba|hablé|Situation passée (antes) → imperfecto
Cuando llegué a Hanói, ___ mucho calor.|hacía|hizo|Le décor de l'action → imperfecto
El partido ___ a las nueve y terminó a las once.|empezó|empezaba|Événements datés qui se suivent → indefinido
Siempre ___ el bus para ir al colegio.|tomaba|tomé|Habitude (siempre) → imperfecto
Ayer ___ tres horas en la oficina.|trabajé|trabajaba|Durée délimitée → indefinido
Yo ___ en la ducha cuando me llamaste.|estaba|estuve|Action en cours interrompue → imperfecto
Mi abuela ___ muy bien.|cocinaba|cocinó|Caractéristique passée → imperfecto
En 2023 ___ mi alternancia.|empecé|empezaba|Début daté → indefinido
___ veinte años cuando me fui a España.|Tenía|Tuve|L'âge dans le passé → imperfecto
La semana pasada ___ con el cliente.|hablé|hablaba|Action ponctuelle → indefinido
Todos los veranos ___ a la playa.|íbamos|fuimos|Habitude → imperfecto
___ nervioso antes de la entrevista.|Estaba|Estuve|État, décor → imperfecto
___ en Lyon dos años, de 2020 a 2022.|Viví|Vivía|Période fermée avec début et fin → indefinido
El guía ___ rápido, pero lo entendíamos.|hablaba|habló|Description → imperfecto
Cuando ___ la noticia, me puse feliz.|supe|sabía|Saber à l'indefinido = apprendre
No ___ qué decir.|sabía|supe|État mental → imperfecto
___ el informe y lo mandé.|Terminé|Terminaba|Actions successives → indefinido
El estadio ___ lleno.|estaba|estuvo|Description du décor → imperfecto
Ayer ___ a mi amigo en la calle.|vi|veía|Action ponctuelle → indefinido
Normalmente ___ temprano, pero ese día me levanté tarde.|me levantaba|me levanté|Habitude (normalmente) → imperfecto
Ese día ___ tarde al trabajo.|llegué|llegaba|Action ponctuelle → indefinido
Los niños ___ en el parque cuando empezó a llover.|jugaban|jugaron|Action en cours → imperfecto
___ un día muy largo.|Fue|Era|Bilan d'une journée terminée → indefinido
Conocí a Ana en 2024; ella ___ en una agencia.|trabajaba|trabajó|Situation de fond → imperfecto
El sábado ___ mi cumpleaños.|celebramos|celebrábamos|Action ponctuelle → indefinido
Mi primer celular ___ muy simple.|era|fue|Description → imperfecto
El vuelo ___ doce horas.|duró|duraba|Durée totale terminée → indefinido
Antes ___ en Metz, ahora vivo en Nancy.|vivía|viví|Situation passée opposée au présent → imperfecto
`;
const parseGame = txt => txt.trim().split('\n').map(l => { const [q, ok, no, why] = l.split('|'); return { q, ok, no, why }; });

// Le voyage : un pays par mois
const JOURNEY = [
  { id: 1, flag: '🇲🇽', country: 'México', city: 'Ciudad de México', color: '#D9734E' },
  { id: 2, flag: '🇨🇴', country: 'Colombia', city: 'Cartagena', color: '#E2A93B' },
  { id: 3, flag: '🇵🇪', country: 'Perú', city: 'Cusco', color: '#C8553D' },
  { id: 4, flag: '🇨🇱', country: 'Chile', city: 'Valparaíso', color: '#3D6FB6' },
  { id: 5, flag: '🇦🇷', country: 'Argentina', city: 'Buenos Aires', color: '#5B9BD5' },
  { id: 6, flag: '🎓', country: 'Meta B1', city: 'Tu VIA / PVT', color: '#7E9F4E' }
];
// Niveaux du CECRL selon l'XP total (environ 80 XP par jour sur 6 mois)
const CEFR = [[0, 'A2'], [2000, 'A2+'], [5000, 'B1−'], [9000, 'B1'], [13000, 'B1+']];
