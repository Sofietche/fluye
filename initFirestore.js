const { collection, addDoc } = require('firebase/firestore');
const { db } = require('./src/config/firebase.js');

// Y al final del archivo, cambia:
// export default initializeFirestore;
// Por:
//module.exports = initializeFirestore;

const exampleCards = {
  familia: [
    {
      theme: 'familia',
      text: '¿Cuál es tu recuerdo favorito de cuando eras niño?',
      order: 1
    },
    {
      theme: 'familia',
      text: '¿Qué tradición familiar te gustaría mantener siempre?',
      order: 2
    },
    {
      theme: 'familia',
      text: 'Comparte una historia divertida sobre alguien de la familia',
      order: 3
    }
  ],
  amigos: [
    {
      theme: 'amigos',
      text: '¿Cuál fue la última vez que reíste hasta que te dolió el estómago?',
      order: 1
    },
    {
      theme: 'amigos',
      text: 'Si pudieras revivir un día con este grupo, ¿cuál sería?',
      order: 2
    },
    {
      theme: 'amigos',
      text: 'Describe a cada persona aquí en una sola palabra positiva',
      order: 3
    }
  ],
  amor: [
    {
      theme: 'amor',
      text: '¿Qué es lo que más te gusta de estar conmigo?',
      order: 1
    },
    {
      theme: 'amor',
      text: '¿Cuál fue el momento en que supiste que querías estar conmigo?',
      order: 2
    },
    {
      theme: 'amor',
      text: 'Si pudieras planear la cita perfecta, ¿cómo sería?',
      order: 3
    }
  ],
  fiesta: [
    {
      theme: 'fiesta',
      text: 'JUEGO: Todos deben decir su peor chiste. El que haga reír menos, bebe',
      order: 1
    },
    {
      theme: 'fiesta',
      text: '¿Cuál es la historia más vergonzosa que puedes contar de ti mismo?',
      order: 2
    },
    {
      theme: 'fiesta',
      text: 'RETO: Imita a alguien del grupo sin decir quién es. Los demás adivinan',
      order: 3
    }
  ]
};

const initializeFirestore = async () => {
  try {
    console.log('Iniciando población de Firestore...');
    
    const cardsRef = collection(db, 'cards');
    
    for (const [theme, cards] of Object.entries(exampleCards)) {
      console.log(`\nAgregando cartas de ${theme}...`);
      
      for (const card of cards) {
        const docRef = await addDoc(cardsRef, card);
        console.log(`✓ Carta agregada con ID: ${docRef.id}`);
      }
    }
    
    console.log('\n¡Firestore inicializado con éxito!');
    console.log('Total de cartas agregadas:', Object.values(exampleCards).flat().length);
    
  } catch (error) {
    console.error('Error al inicializar Firestore:', error);
  }
};

// Descomenta la siguiente línea para ejecutar el script
//initializeFirestore();

export default initializeFirestore;
