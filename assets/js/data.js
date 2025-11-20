// Base de datos de rutinas de ejercicio
const workoutDatabase = {
    weightLoss: [
        {
            id: 1,
            name: 'Cardio Rápido',
            duration: 5,
            exercises: [
                {
                    name: 'Saltos con pies juntos',
                    duration: 45,
                    rest: 15,
                    description: 'Salta con los pies juntos a ritmo rápido'
                },
                {
                    name: 'Burpees',
                    duration: 45,
                    rest: 15,
                    description: 'Agáchate, salta hacia atrás, flexiona brazos y salta hacia arriba'
                },
                {
                    name: 'Rodillas al pecho',
                    duration: 45,
                    rest: 15,
                    description: 'Levanta las rodillas al pecho alternadamente a ritmo rápido'
                },
                {
                    name: 'Montañero',
                    duration: 45,
                    rest: 15,
                    description: 'En posición de plancha, lleva las rodillas al pecho alternadamente'
                },
                {
                    name: 'Boxeo',
                    duration: 40,
                    rest: 20,
                    description: 'Realiza puñetazos alternativos (izq-der) a ritmo rápido'
                }
            ]
        }
    ],
    strength: [
        {
            id: 2,
            name: 'Fuerza Superior',
            duration: 5,
            exercises: [
                {
                    name: 'Flexiones',
                    duration: 45,
                    rest: 15,
                    description: 'Realiza flexiones manteniendo el cuerpo recto'
                },
                {
                    name: 'Dips en silla',
                    duration: 45,
                    rest: 15,
                    description: 'Usa una silla y realiza fondos de tríceps'
                },
                {
                    name: 'Flexiones en diamante',
                    duration: 45,
                    rest: 15,
                    description: 'Flexiones con manos en forma de diamante'
                },
                {
                    name: 'Planchas laterales',
                    duration: 30,
                    rest: 15,
                    description: 'Mantén posición lateral 30 segundos cada lado'
                },
                {
                    name: 'Estiramiento y respiración',
                    duration: 20,
                    rest: 0,
                    description: 'Respira profundamente y estira los músculos'
                }
            ]
        }
    ],
    flexibility: [
        {
            id: 3,
            name: 'Flexibilidad Total',
            duration: 5,
            exercises: [
                {
                    name: 'Estiramiento hacia adelante',
                    duration: 60,
                    rest: 0,
                    description: 'Mantén la posición tocando los dedos de los pies 60 segundos'
                },
                {
                    name: 'Estiramiento lateral',
                    duration: 45,
                    rest: 0,
                    description: 'Estira cada lado 45 segundos'
                },
                {
                    name: 'Rotación de hombros',
                    duration: 40,
                    rest: 0,
                    description: 'Realiza rotaciones lentas de hombros'
                },
                {
                    name: 'Flexión de caderas',
                    duration: 50,
                    rest: 0,
                    description: 'Mantén la posición de estiramiento de caderas'
                },
                {
                    name: 'Respiración profunda',
                    duration: 45,
                    rest: 0,
                    description: 'Inhalaciones y exhalaciones profundas para relajación'
                }
            ]
        }
    ]
};

// Objetivos disponibles
const workoutGoals = [
    {
        id: 'weightLoss',
        name: 'Bajar de Peso',
        emoji: '🔥',
        description: 'Rutinas de cardio intenso',
        color: '#FF6B6B'
    },
    {
        id: 'strength',
        name: 'Ganar Fuerza',
        emoji: '💪',
        description: 'Ejercicios de resistencia',
        color: '#4ECDC4'
    },
    {
        id: 'flexibility',
        name: 'Estiramiento',
        emoji: '🧘',
        description: 'Mejora tu flexibilidad',
        color: '#95E1D3'
    }
];
