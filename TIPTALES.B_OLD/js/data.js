const TIPTALES_DATA = {
    translations: {
        es: {
            nav: { home: 'Inicio', stories: 'Historias', challenges: "TAREAS", tournaments: "Torneos", profile: 'Mi Perfil', settings: 'Ajustes', premium: 'Premium', support: 'Apóyanos' },
            home: {
                subtitle: 'Mecanografía inmersiva a través de mundos literarios.',
                cta: 'Comenzar Viaje',
                immersion: { title: 'Inmersión Total', desc: 'No solo escribes palabras. Vives historias.' },
                speed: { title: 'Flow Estado', desc: 'Memoria muscular y velocidad pura.' },
                game: { title: 'Nivel Superior', desc: 'Sube de rango y compite.' },
                quote: { text: '"TIPTALES no te obliga a practicar. Te engancha a hacerlo."', author: '— Manifiesto' },
                benefits: {
                    title: 'Por qué mejorar tu mecanografía',
                    intro: 'El tiempo es tu recurso más valioso. Escribir rápido no es solo una habilidad, es un superpoder.',
                    time: { title: 'Ahorra 20 días al año', short: 'Recupera tiempo valioso', desc: 'Incrementar tu velocidad de 40 a 70 WPM libera cientos de horas anuales.' },
                    focus: { title: 'Piensa y crea sin barreras', short: 'Fluidez mental total', desc: 'Elimina la fricción entre tu mente y la pantalla.' },
                    career: { title: 'Impulsa tu carrera profesional', short: 'Eficiencia laboral superior', desc: 'Destaca por tu rapidez y calidad en cada entrega.' }
                }
            },
            stories: {
                subtitle: 'Elige tu aventura',
                express: {
                    title: 'Modo Escritura Exprés',
                    desc: 'Actívalo para escribir sin mayúsculas ni tildes. Velocidad pura.',
                    info: 'Elimina la necesidad de usar Shift (mayúsculas) y tildes. El texto se adapta automáticamente para que solo tengas que preocuparte por las letras base. Ideal para practicar velocidad pura y flow.',
                    options: { title: 'Personalizar Modo Exprés', desc: 'Elige qué elementos ocultar del texto para centrarte en tu velocidad.', accents: 'Tildes', punctuation: 'Puntuación', caps: 'Mayúsculas' }
                },
                modal: { start: 'Empezar a leer', reviews: 'reseñas' },
                search: 'Buscar historias...',
                no_results: 'No hay resultados',
                no_results_desc: 'Prueba con otros términos o filtros.',
                premium_tag: '💎 PREMIUM'
            },
            difficulty: { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' },
            category: { all: 'Todos', read: 'Leídos', mystery: 'Misterio', fantasy: 'Fantasía', 'sci-fi': 'Ciencia Ficción', horror: 'Terror', romance: 'Romance', adventure: 'Aventura', tournament: 'Torneo' },
            practice: {
                not_found: 'Historia no encontrada', wpm: 'WPM', acc: 'ACC', restart: 'Reiniciar Historia',
                finished: { title: '🎉 ¡Historia Terminada!', speed: 'Velocidad Final', accuracy: 'Precisión', replay: 'Volver a Jugar', more: 'Más Historias' },
                resume: { title: '¿Continuar donde lo dejaste?', desc: 'Tienes progreso guardado en esta historia', continue: 'Continuar leyendo', restart: 'Empezar desde el principio' }
            },
            common: { page: 'Página', all: 'Todos', reset: 'Reiniciar' },
            profile: {
                level: 'NIVEL', rank: 'RANGO MUNDIAL',
                tabs: { overview: 'Resumen', history: 'Historial', achievements: 'Logros', ranking: 'Ranking' },
                stats: { books: 'Libros Leídos', words: 'Palabras Totales', speed: 'Velocidad Media', streak: 'Racha Diaria' },
                history: { rank: 'Rango', user: 'Usuario', level: 'Nivel', xp: 'XP' }
            },
            premium: {
                title: 'TipTales Premium', subtitle: 'Eleva tu experiencia de escritura.', subscribe: 'Mejorar ahora',
                features_list: ['Acceso ilimitado a todas las historias', 'Temas y fuentes profesionales', 'Modo sin distracciones', 'Sin anuncios', 'Estadísticas avanzadas'],
                price: '4.99€/mes', best_value: 'Mejor Valor'
            },
            settings: {
                title: 'Configuración',
                tabs: { general: 'General', appearance: 'Apariencia', sound: 'Sonido', account: 'Cuenta' },
                language: { label: 'Idioma de la Interfaz', desc: 'Selecciona cómo quieres ver la aplicación.', current: 'Español' },
                sound: { label: 'Efectos de Sonido', desc: 'Retroalimentación auditiva al escribir.', profile: 'Perfil Mecánico', volume: 'Volumen' },
                appearance: { font: 'Tipografía', font_desc: 'Elige la fuente que mejor se adapte a tu lectura.', size: 'Tamaño del Texto', color: 'Color de Acento', theme: 'Tema de la Interfaz' },
                support: { label: 'Apoyar el Proyecto', desc: 'Ayúdanos a mantener los servidores.', btn: 'Donar' },
                font: { modern: 'Moderna (Inter)', classic: 'Clásica (Serif)', mono: 'Código (Mono)', elegant: 'Elegante', script: 'Manuscrita' },
                footer: 'TIPTALES v2.0 • Pro'
            },
            challenges: { title: 'Tablón de Misiones', subtitle: 'Completa tareas, gana XP y sube de nivel.', claim: 'Reclamar', claimed: 'Completado', go: 'Ir', alert: { claimed: '¡Recompensa reclamada!' } }
        },
        en: {
            nav: { home: 'Home', stories: 'Stories', challenges: "TASKS", tournaments: "Tournaments", profile: 'Profile', settings: 'Settings', premium: 'Premium', support: 'Support Us' },
            home: {
                subtitle: 'Immersive typing through literary worlds.',
                cta: 'Start Journey',
                immersion: { title: 'Total Immersion', desc: 'You don\'t just type words. You live stories.' },
                speed: { title: 'Flow State', desc: 'Muscle memory and pure speed.' },
                game: { title: 'Next Level', desc: 'Rank up and compete.' },
                quote: { text: '"TIPTALES doesn\'t force you to practice. It hooks you to it."', author: '— Manifesto' },
                benefits: {
                    title: 'Why improve your typing',
                    intro: 'Time is your most valuable resource. Typing fast is a superpower.',
                    time: { title: 'Save 20 days a year', short: 'Reclaim valuable time', desc: 'Increasing your speed from 40 to 70 WPM frees up hundreds of hours.' },
                    focus: { title: 'Think and create without barriers', short: 'Total mental flow', desc: 'Remove the friction between your mind and the screen.' },
                    career: { title: 'Boost your career', short: 'Superior work efficiency', desc: 'Stand out for your speed and quality in every delivery.' }
                }
            },
            stories: {
                subtitle: 'Choose your adventure',
                express: {
                    title: 'Express Typing Mode',
                    desc: 'Enable to type without caps or accents. Pure speed.',
                    info: 'Removes the need for Shift and accents. Text automatically adapts so you only focus on base letters. Perfect for practicing raw speed and flow.',
                    options: { title: 'Customize Express Mode', desc: 'Choose which elements to hide to focus on your typing speed.', accents: 'Accents', punctuation: 'Puntuación', caps: 'Capital Letters' }
                },
                modal: { start: 'Start Reading', reviews: 'reviews' },
                search: 'Search stories...',
                no_results: 'No results found',
                no_results_desc: 'Try other terms or filters.',
                premium_tag: '💎 PREMIUM'
            },
            difficulty: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
            category: { all: 'All', read: 'Read', mystery: 'Mystery', fantasy: 'Fantasy', 'sci-fi': 'Sci-Fi', horror: 'Horror', romance: 'Romance', adventure: 'Adventure' },
            practice: {
                not_found: 'Story not found', wpm: 'WPM', acc: 'ACC', restart: 'Restart Story',
                finished: { title: '🎉 Story Finished!', speed: 'Final Speed', accuracy: 'Accuracy', replay: 'Replay', more: 'More Stories' },
                resume: { title: 'Continue where you left off?', desc: 'You have saved progress in this story', continue: 'Continue reading', restart: 'Start from beginning' }
            },
            common: { page: 'Page', all: 'All', reset: 'Reset' },
            profile: {
                level: 'LEVEL', rank: 'WORLD RANK',
                tabs: { overview: 'Overview', history: 'History', achievements: 'Achievements', ranking: 'Ranking' },
                stats: { books: 'Books Read', words: 'Total Words', speed: 'Avg Speed', streak: 'Daily Streak' },
                history: { rank: 'Rank', user: 'User', level: 'Level', xp: 'XP' }
            },
            premium: {
                title: 'TIPTALES Premium', subtitle: 'The Professional Suite for the Modern Writer.',
                features_list: ['No Ads or Distractions', 'Creator Pack: Fonts, Sounds & Themes', 'Ghost Mode', 'Professional Speed Certification', 'Cognitive Error Analysis'],
                price: '4.99/mo', best_value: 'Recommended'
            },
            settings: {
                title: 'Settings',
                tabs: { general: 'General', appearance: 'Appearance', sound: 'Sound', account: 'Account' },
                language: { label: 'Interface Language', desc: 'Select how you want to see the application.', current: 'English' },
                sound: { label: 'Sound Effects', desc: 'Auditory feedback while typing.', profile: 'Mechanical Profile', volume: 'Volume' },
                appearance: { font: 'Typography', font_desc: 'Choose the font that suits your reading best.', size: 'Text Size', color: 'Accent Color', theme: 'Interface Theme' },
                support: { label: 'Support the Project', desc: 'Help us maintain the servers.', btn: 'Donate' },
                font: { modern: 'Modern (Inter)', classic: 'Classic (Serif)', mono: 'Code (Mono)', elegant: 'Elegant', script: 'Script' },
                footer: 'TIPTALES v2.0 • Pro'
            },
            challenges: { title: 'Mission Board', subtitle: 'Complete tasks, earn XP and level up.', claim: 'Claim', claimed: 'Completed', go: 'Go', alert: { claimed: 'Reward claimed!' } }
        }
    },
    stories: [
        {
            id: "story-library",
            title: { es: "La Biblioteca que Nunca Dormía", en: "The Sleepless Library" },
            description: { es: "Una historia misteriosa sobre libros que te eligen.", en: "A mysterious story about books that choose you." },
            difficulty: "Medium", category: "Mystery", premium: false, rating: 4.8, ratingCount: 124,
            coverImage: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800",
            content: {
                es: ["El lugar donde el tiempo se detiene: Nadie en la ciudad hablaba de la biblioteca del barrio antiguo. No porque no existiera, sino porque parecía no querer ser recordada...", "Sus muros eran altos, de piedra oscura, y sus ventanas estrechas dejaban pasar una luz tenue...", "La puerta principal estaba entreabierta. Eso ya era raro. Empujó con cuidado..."],
                en: ["The Place Where Time Stops: No one in the city spoke of the library in the old quarter...", "Its dark stone walls were high, and narrow windows let in dim light...", "The main door was ajar. That was already odd. He pushed carefully..."]
            }
        },
        {
            id: "story-1",
            title: { es: "El Bosque de los Susurros", en: "The Whispering Forest" },
            description: { es: "Una aventura mágica en un bosque encantado.", en: "A magical adventure in an enchanted forest." },
            difficulty: "Medium", category: "Fantasy", premium: false, rating: 4.5, ratingCount: 89,
            coverImage: "https://images.unsplash.com/photo-1448375240586-dfd8d395ea6c?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `El viento soplaba suavemente entre las ramas de los robles centenarios. Ana caminaba con cuidado, pisando las hojas secas que crujían bajo sus botas.`),
                en: Array.from({ length: 10 }, (_, i) => `The wind blew softly through the branches of the ancient oaks. Ana walked carefully, stepping on the dry leaves that crunched under her boots.`)
            }
        },
        {
            id: "story-2",
            title: { es: "Código Neon: La Huida", en: "Neon Code: The Escape" },
            description: { es: "Thriller cyberpunk de alta velocidad.", en: "High-speed cyberpunk thriller." },
            difficulty: "Hard", category: "Sci-Fi", premium: true, rating: 4.9, ratingCount: 215,
            coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `Las luces de neón se reflejaban en el asfalto mojado. Jax ajustó su interfaz ocular y escaneó la multitud. Su objetivo estaba cerca.`),
                en: Array.from({ length: 10 }, (_, i) => `The neon lights reflected on the wet asphalt. Jax adjusted his ocular interface and scanned the crowd. His target was close.`)
            }
        },
        {
            id: "new-story-1",
            title: { es: "El Relojero Ciego", en: "The Blind Watchmaker" },
            description: { es: "Un misterio oculto en los engranajes del tiempo.", en: "A mystery hidden in the gears of time." },
            difficulty: "Medium", category: "Mystery", premium: false, rating: 4.7, ratingCount: 302,
            coverImage: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `Elias no necesitaba ver para saber que el tiempo estaba equivocado. Sentía el ritmo de los engranajes en la punta de sus dedos.`),
                en: Array.from({ length: 10 }, (_, i) => `Elias didn't need to see to know that time was wrong. He felt the rhythm of the gears in his fingertips.`)
            }
        },
        {
            id: "new-story-2",
            title: { es: "La Última Transmisión", en: "The Last Transmission" },
            description: { es: "Terror en el espacio profundo.", en: "Horror in deep space." },
            difficulty: "Hard", category: "Sci-Fi", premium: true, rating: 4.9, ratingCount: 512,
            coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `S.O.S. desde la nave Ícaro. La tripulación ha desaparecido y los sensores detectan movimiento en los niveles inferiores.`),
                en: Array.from({ length: 10 }, (_, i) => `S.O.S. from the ship Icarus. The crew has disappeared and sensors detect movement on the lower levels.`)
            }
        },
        {
            id: "new-story-10",
            title: { es: "Medianoche en París", en: "Midnight in Paris" },
            description: { es: "Amor a la luz de la Torre Eiffel.", en: "Love in the light of the Eiffel Tower." },
            difficulty: "Easy", category: "Romance", premium: true, rating: 4.8, ratingCount: 450,
            coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `París bajo la luna era un escenario de cuento. Juliette esperaba en el puente de las Artes. Habían pasado años.`),
                en: Array.from({ length: 10 }, (_, i) => `Paris under the moon was a storyteller's stage. Juliette waited on the bridge des Arts. Years had passed.`)
            }
        },
        {
            id: "story-3",
            title: { es: "El Detective del Tiempo", en: "The Time Detective" },
            description: { es: "Arthur viaja al Londres de 1888 para evitar un crimen.", en: "Arthur travels to 1888 London to prevent a crime." },
            difficulty: "Medium", category: "Mystery", premium: true, rating: 4.7, ratingCount: 142,
            coverImage: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `El reloj de bolsillo vibró en su chaleco. Alguien estaba a punto de cometer un asesinato en el Londres de 1888.`),
                en: Array.from({ length: 10 }, (_, i) => `The pocket watch vibrated in his vest. Someone was about to commit a murder in 1888 London.`)
            }
        },
        {
            id: "story-4",
            title: { es: "Mars Chronicles", en: "Mars Chronicles" },
            description: { es: "Sobreviviendo a la tormenta en el Planeta Rojo.", en: "Surviving the storm on the Red Planet." },
            difficulty: "Hard", category: "Sci-Fi", premium: false, rating: 4.2, ratingCount: 56,
            coverImage: "https://images.unsplash.com/photo-1541873836018-97eb338421c9?auto=format&fit=crop&q=80&w=800",
            content: {
                es: Array.from({ length: 10 }, (_, i) => `La tormenta de polvo llevaba tres días golpeando la cúpula principal. Los sensores indicaban peligro.`),
                en: Array.from({ length: 10 }, (_, i) => `The dust storm had been battering the main dome for three days. Sensors indicated danger.`)
            }
        }
    ],
    challenges: [
        { id: 1, title: { es: 'Velocista Matutino', en: 'Morning Sprinter' }, goal: { es: 'Alcanza 60 WPM', en: 'Reach 60 WPM' }, reward: '50 XP', progress: 80, completed: false, claimed: false },
        { id: 2, title: { es: 'Precisión de Cirujano', en: 'Surgeon Precision' }, goal: { es: '100% Precisión en 1 historia', en: '100% Accuracy in 1 story' }, reward: '100 XP', progress: 100, completed: true, claimed: false }
    ]
};
