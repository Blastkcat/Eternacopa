
const worldCupsData = [
    {
        id: '1930',
        year: 1930,
        country: 'Uruguay',
        flag: '🇺🇾',
        winner: 'Uruguay',
        bestPlayer: 'Guillermo Stábile (Argentina)',
        imageUrl: 'https://us.mundodeportivo.com/uploads/2022/04/20/626056627bc28.jpeg',
        description: 'La primera Copa Mundial de la FIFA fue única. Disputada íntegramente en Montevideo, la capital uruguaya, la edición inaugural de la prueba reina dejó numerosos detalles muy curiosos para el aficionado moderno: cuatro selecciones llegaron en el mismo barco, un estadio aún estaba en obras y un futbolista manco anotó en la final. En cualquier caso, el torneo acabó con el derroche de alegría habitual. El país decretó festivo nacional después de que la Celeste se convirtiera en la primera campeona del mundo tras derrotar 4-2 a su vecina Argentina.'
    },
    {
        id: '1934',
        year: 1934,
        country: 'Italia',
        flag: '🇮🇹',
        winner: 'Italia',
        bestPlayer: 'Oldrich Nejedly (Checoslovaquia)',
        imageUrl: 'https://fotos.perfil.com/2022/11/03/trim/1200/900/italia-1934-1447712.jpg',
        description: 'Italia, anfitriona del certamen, se convirtió en la primera ganadora europea de la Copa Mundial de la FIFA, una competición que apenas echaba a andar y que celebró su segunda edición en 1934. Fue un torneo a mayor escala que el de cuatro años atrás: contó con ocho ciudades sede en lugar de una y varias emisoras de radio comentaron los partidos en directo para sus oyentes en doce de los países participantes. Los goles de Raimondo Orsi y Angelo Schiavio permitieron a la Italia de Vittorio Pozzo remontar contra Checoslovaquia en la final de Roma y acabar ganando 2-1.'
    },
    {
        id: '1938',
        year: 1938,
        country: 'Francia',
        flag: '🇫🇷',
        winner: 'Italia',
        bestPlayer: 'Leonidas (Brasil)',
        imageUrl: 'https://as01.epimg.net/futbol/imagenes/2014/06/10/album/1402397461_213152_1529228259_noticia_normal.jpg',
        description: 'Con la sombra de la guerra amenazando a Europa, la tercera edición de la Copa Mundial de la FIFA se celebró en un contexto desolador. Sin embargo, el fútbol —y en particular el llamativo estilo que desplegó Brasil— ofreció un rayo de luz al público francés durante los 15 días que duró el certamen. Italia, la mejor selección y la más consistente, se proclamó campeona con merecimiento.'
    },
    {
        id: '1950',
        year: 1950,
        country: 'Brasil',
        flag: '🇧🇷',
        winner: 'Uruguay',
        bestPlayer: 'Ademir (Brasil)',
        imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.LcpCIhvkTv04DCfzgUR9iAHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Durante la II Guerra Mundial, el Vicepresidente de la FIFA, el italiano Ottorino Barassi, escondió el trofeo de la Copa Mundial de la FIFA en una caja de zapatos debajo de la cama y así evitó que cayera en manos del ejército de ocupación. La Copa Mundial de la FIFA volvió a celebrarse y Uruguay se alzó con la victoria en "la final que no fue una final". En el encuentro con Uruguay, Brasil necesitaba únicamente un empate para alzarse con el trofeo, pero perdió por 2-1 ante la hinchada de 174.000 espectadores.'
    },
    {
        id: '1954',
        year: 1954,
        country: 'Suiza',
        flag: '🇨🇭',
        winner: 'Alemania',
        bestPlayer: 'Sandor Kocsis (Hungría)',
        imageUrl: 'https://th.bing.com/th/id/R.2d8d57af4cc60fca414132425e858782?rik=DsmqcltTTLrHlQ&pid=ImgRaw&r=0',
        description: 'Cuatro años después del frenesí vivido en el estadio de Maracaná, el trofeo Jules Rimet volvió a Europa, al ambiente mucho más tranquilo de Suiza. Sin embargo, el terreno de juego fue escenario de un espectáculo apasionante. Hungría era la gran favorita. En el partido de la final contra Alemania, a la que ya había derrotado previamente con un 8-3, la selección húngara acabó perdiendo por 3-2.'
    },
    {
        id: '1958',
        year: 1958,
        country: 'Suecia',
        flag: '🇸🇪',
        winner: 'Brasil',
        bestPlayer: 'Just Fontaine (Francia)',
        imageUrl: 'https://th.bing.com/th/id/R.251fda6102d455e417d163304ce0526a?rik=r%2brYPKIX78bx6A&riu=http%3a%2f%2fimages.performgroup.com%2fdi%2flibrary%2fGoal_Brasil%2f69%2f41%2fbrazil-1958-world-cup-champion-29061958_oie68kisjilq1nytgvj7veu1f.jpg%3ft%3d-1634222531&ehk=CTBbc5js0WbXfWfXoSA2f9Ir4c6fLyzTi571uSxyM20%3d&risl=&pid=ImgRaw&r=0',
        description: 'Los días largos y soleados del verano sueco brindaron el contexto ideal para el primer triunfo de Brasil en la Copa Mundial de la FIFA en 1958, cuando un tal Pelé, con apenas 17 años, se presentó ante los aficionados al fútbol de todo el planeta. Brasil derrotó 5-2 a Suecia en la final.'
    },
    {
        id: '1962',
        year: 1962,
        country: 'Chile',
        flag: '🇨🇱',
        winner: 'Brasil',
        bestPlayer: 'Vava (Brasil)',
        imageUrl: 'https://tntsports.cl/__export/1588099186728/sites/cdfchile/img/2020/04/28/chile1962_crop1588099093234.jpg_815693918.jpg',
        description: 'Un apacible día de invierno en Santiago, y una semifinal de la Copa Mundial de la FIFA 1962, fueron el escenario de esta rara excepción. Brasil revalidó la corona mundialista con un triunfo convincente por 3-1 sobre Checoslovaquia.'
    },
    {
        id: '1966',
        year: 1966,
        country: 'Inglaterra',
        flag: 'GB󠁧󠁢󠁥󠁮󠁧󠁿',
        winner: 'Inglaterra',
        bestPlayer: 'Eusebio (Portugal)',
        imageUrl: 'https://th.bing.com/th/id/R.3dddedc30fe7dca933303a62a0ce6ef7?rik=QXaJMSKvoCzs5Q&pid=ImgRaw&r=0',
        description: 'Inglaterra, que jugaba ante su público, logró ganar la Copa Mundial en casa, en Wembley. Geoff Hurst marcó tres goles en la final. El triunfo otorgó a Inglaterra su única Copa Mundial hasta la fecha.'
    },
    {
        id: '1970',
        year: 1970,
        country: 'México',
        flag: '🇲🇽',
        winner: 'Brasil',
        bestPlayer: 'Gerd Mueller (Alemania)',
        imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.V8YBrv16oK1Ws0mdBD9XAwHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'México fue testigo de un hito histórico cuando Brasil conquistó su tercer título y pasó a quedarse en propiedad el prestigioso trofeo Jules Rimet. La Seleção, que derrotó 4-1 a Italia en la final, presentó un equipo plagado de estrellas: Pelé, Jairzinho, Tostão, Rivelino, Gerson, Carlos Alberto y Clodoaldo.'
    },
    {
        id: '1974',
        year: 1974,
        country: 'Alemania',
        flag: '🇩🇪',
        winner: 'Alemania',
        bestPlayer: 'Grzegorz Lato (Polonia)',
        imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.Piatv_Bv-xfIjW4du6YqbwHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Fue el torneo del «fútbol total», un escaparate para los formidables Johan Cruyff y Franz Beckenbauer. Ambos lideraron a sus respectivas selecciones hasta la final que se disputó en Múnich.'
    },
    {
        id: '1978',
        year: 1978,
        country: 'Argentina',
        flag: '🇦🇷',
        winner: 'Argentina',
        bestPlayer: 'Mario Kempes (Argentina)',
        imageUrl: 'https://media.todojujuy.com/adjuntos/227/imagenes/001/378/0001378959.png?0000-00-00-00-00-00',
        description: 'Argentina alcanzó la gloria ante su público, propulsada por los goles de Mario Kempes, ganador de la Bota de Oro, y el fervor de su vehemente hinchada, cuya lluvia de papelitos azules y blancos dejó imágenes para el recuerdo.'
    },
    {
        id: '1982',
        year: 1982,
        country: 'España',
        flag: '🇪🇸',
        winner: 'Italia',
        bestPlayer: 'Paolo Rossi (Italia)',
        imageUrl: 'https://historyofsoccer.info/wp-content/uploads/2022/09/Paolo-Rossi-rasing-the-1982-world-cup-trophy-above-his-head.webp',
        description: 'Italia ganaría el torneo por tercera vez, tras vencer a una creativa selección brasileña. Paolo Rossi marcó los tres goles contra Brasil. Italia llegó a la final, en la que derrotó a Alemania Occidental por 3-1.'
    },
    {
        id: '1986',
        year: 1986,
        country: 'México',
        flag: '🇲🇽',
        winner: 'Argentina',
        bestPlayer: 'Diego Maradona (Argentina)',
        imageUrl: 'https://diariohoynet.nyc3.cdn.digitaloceanspaces.com/adjuntos/galerias/000/488/0000488600.jpg',
        description: 'La vuelta de la Copa Mundial a México en 1986 significó otro torneo histórico. Argentina, inspirada por un Diego Maradona sublime, voló hasta la final. El triunfo por 3-2 otorgó a la Albiceleste su segundo título mundial y la gloria eterna a su inigualable dorsal 10.'
    },
    {
        id: '1990',
        year: 1990,
        country: 'Italia',
        flag: '🇮🇹',
        winner: 'Alemania',
        bestPlayer: 'Salvatore Schillaci (Italia)',
        imageUrl: 'https://th.bing.com/th/id/OIP.tTaQZOTN2VU6qB9oedTIiwHaEK?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Una jugada polémica en el minuto 85 de la final definió el campeonato. Alemania se proclamó campeona del mundo por tercera vez.'
    },
    {
        id: '1994',
        year: 1994,
        country: 'Estados Unidos',
        flag: '🇺🇸',
        winner: 'Brasil',
        bestPlayer: 'Romario (Brasil)',
        imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.WFNsK32dKSGh7RBmnoLvSAHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Una magnífica Copa Mundial, tan sólo empañada por la decepcionante final en la que se impuso Brasil por penales, tras empatar a cero con Italia. Brasil fue el mejor equipo del torneo.'
    },
    {
        id: '1998',
        year: 1998,
        country: 'Francia',
        flag: '🇫🇷',
        winner: 'Francia',
        bestPlayer: 'Ronaldo (Brasil)',
        imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.8pps2Clb1T2N3kwiSBeDYwHaE8?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Zinedine Zidane asestó a sus rivales brasileños dos golpes de los que ya no se recuperarían. Francia se proclamó campeona en casa con una victoria por 3-0.'
    },
    {
        id: '2002',
        year: 2002,
        country: 'Corea/Japón',
        flag: '🇰🇷🇯🇵',
        winner: 'Brasil',
        bestPlayer: 'Oliver Kahn (Alemania)',
        imageUrl: 'https://www.las2orillas.co/wp-content/uploads/2022/11/Mundial_japon_2002.jpeg',
        description: 'Brasil había sufrido la peor fase de clasificación de su historia. Las cuatro estrellas que lucía Brasil en el pecho acabarían siendo cinco en la edición de Corea/Japón.'
    },
    {
        id: '2006',
        year: 2006,
        country: 'Alemania',
        flag: '🇩🇪',
        winner: 'Italia',
        bestPlayer: 'Zinedine Zidane (Francia)',
        imageUrl: 'https://images.daznservices.com/di/library/DAZN_News/15/25/italia-campione-del-mondo-in-germania-nel-2006_4e2hkqxcb70d1lvwos2pjttsz.jpg?t=-507978088',
        description: 'Fabio Cannavaro levantó con orgullo el trofeo en el Estadio Olímpico de Berlín. Los Azzurri le ganaron la partida a Francia en la tanda de penales y sumaron la cuarta estrella a su escudo.'
    },
    {
        id: '2010',
        year: 2010,
        country: 'Sudáfrica',
        flag: '🇿🇦',
        winner: 'España',
        bestPlayer: 'Diego Forlán (Uruguay)',
        imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.y9iJQDSY6gxwCe5BRmLt6wHaE6?cb=12&rs=1&pid=ImgDetMain&o=7&rm=',
        description: 'La primera Copa Mundial de África. España coronó nuevas cumbres al convertirse, gracias a un gol de Andrés Iniesta en el minuto 116, en el octavo país que conquista el título.'
    },
    {
        id: '2014',
        year: 2014,
        country: 'Brasil',
        flag: '🇧🇷',
        winner: 'Alemania',
        bestPlayer: 'Lionel Messi (Argentina)',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Award_ceremony_of_the_World_Cup_in_Brazil_06.jpg/1200px-Award_ceremony_of_the_World_Cup_in_Brazil_06.jpg',
        description: 'Alemania recuperó el trofeo y se convirtió en la primera selección europea que conseguía triunfar en América. El combinado de Joachim Loew fue un digno y sensacional campeón.'
    },
    {
        id: '2018',
        year: 2018,
        country: 'Rusia',
        flag: '🇷🇺',
        winner: 'Francia',
        bestPlayer: 'Luka Modric (Croacia)',
        imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.iPiuBh8JEhqBzCqKO1A9ogHaEv?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        description: 'Francia se proclamó campeona por segunda vez en su historia al derrotar por 4-2 a Croacia. A sus 19 años, Kylian Mbappé se convirtió en apenas el segundo futbolista menor de 20 años en marcar un gol en la final de un Mundial.'
    },
    {
        id: '2022',
        year: 2022,
        country: 'Qatar',
        flag: '🇶🇦',
        winner: 'Argentina',
        bestPlayer: 'Lionel Messi (Argentina)',
        imageUrl: 'https://i0.wp.com/cloudfront--us--east--1-images-arcpublishing-com.cdn.ampproject.org/ii/AW/s/cloudfront-us-east-1.images.arcpublishing.com/infobae/QJNAV5TY3ZKYWWGFJUJ5MZVIA4.jpg?ssl=1',
        description: 'El torneo soñado de la Selección argentina. Messi, al fin, consiguió la tercera estrella para su país. La final será recordada como una de las más grandes de la historia del deporte. La Albiceleste y Francia chocaron en un duelo que tuvo todo.'
    }
];

// News Data
const newsData = [
    {
        id: '1',
        title: 'Argentina campeón del Mundo 2022',
        content: 'La Albiceleste logró su tercera Copa del Mundo tras una emocionante final contra Francia. Lionel Messi finalmente alcanza su sueño de levantar el trofeo más importante del fútbol mundial, consolidando su legado como uno de los mejores jugadores de la historia.',
        imageUrl: 'https://uh.gsstatic.es/sfAttachPlugin/2211435.jpg',
        author: 'Carlos Rodríguez',
        date: '18 Dic 2022',
        likes: 1523,
        comments: 234
    },
    {
        id: '2',
        title: 'El mejor gol en la historia de los Mundiales',
        content: 'Repasamos los goles más memorables de todas las ediciones del Mundial. Desde el legendario gol de Maradona en México 86 hasta las espectaculares anotaciones de años recientes.',
        imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.a8-tMDHUqUEVherOZRMhowHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        author: 'María González',
        date: '15 Oct 2024',
        likes: 892,
        comments: 156
    },
    {
        id: '3',
        title: 'Brasil 1970: El mejor equipo de todos los tiempos',
        content: 'El equipo de Pelé que conquistó México 1970 es considerado por muchos como el mejor en la historia del fútbol. Su juego ofensivo, su creatividad y la calidad de sus jugadores establecieron un estándar.',
        imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.m5tjsisPgG2P2ut6JGDV7AHaEk?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        author: 'Juan Martínez',
        date: '10 Oct 2024',
        likes: 1247,
        comments: 189
    },
    {
        id: '4',
        title: 'La pasión de los aficionados en los Mundiales',
        content: 'Los hinchas son el alma de cada Mundial. Desde las gradas pintadas de colores hasta los cánticos que retumban en los estadios, la pasión de los aficionados transforma cada partido.',
        imageUrl: 'https://th.bing.com/th/id/R.753f012b7906a062533dc0a1253d1f0a?rik=vkTyowSpdRoIOA&riu=http%3a%2f%2fblog.redbus.co%2fwp-content%2fuploads%2f2019%2f06%2fhinchas-1.jpg&ehk=xBehGBGm9XH6%2bUdBCb5OAS9ASJmT7ucEzdmNP34ZSvI%3d&risl=&pid=ImgRaw&r=0',
        author: 'Ana Silva',
        date: '5 Oct 2024',
        likes: 734,
        comments: 92
    },
    {
        id: '5',
        title: 'Los estadios más emblemáticos del mundial',
        content: 'Desde el Maracaná en Brasil hasta el Estadio Azteca en México, exploramos los templos del fútbol que han sido testigos de los momentos más importantes en la historia de las Copas del Mundo.',
        imageUrl: 'https://th.bing.com/th/id/R.5da68ff5cd0b9ff5d06b4fe63ebc0782?rik=TqnbTWoCbAXn%2bQ&riu=http%3a%2f%2ffernandes.arq.br%2fwp-content%2fuploads%2f2018%2f07%2f85e13febca193654f2814c7978c3af36.jpg&ehk=GEjFYUjrRJFhp4fNdVR2WVwdGQX6A9JxRMiuBp%2f6ACw%3d&risl=&pid=ImgRaw&r=0',
        author: 'Pedro Fernández',
        date: '1 Oct 2024',
        likes: 956,
        comments: 143
    },
    {
        id: '6',
        title: 'Curiosidades que no Sabías de los Mundiales',
        content: 'Datos fascinantes, récords increíbles y anécdotas sorprendentes de todas las ediciones del Mundial de Fútbol. Descubre los secretos y momentos únicos que han marcado la historia.',
        imageUrl: 'https://blog.juegaenlinea.com/wp-content/uploads/2022/12/Qatar2022.webp',
        author: 'Laura Ramírez',
        date: '25 Sep 2024',
        likes: 1089,
        comments: 201
    }
];
