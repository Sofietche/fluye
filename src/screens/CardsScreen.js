import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import Card from '../components/Card';
import LavaBackground from '../components/LavaBackground';
import { THEMES } from '../utils/constants';

const CardsScreen = ({ route, navigation }) => {
  const { themeId } = route.params;
  const theme = THEMES[themeId];
  
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = async () => {
    try {
      const cardsRef = collection(db, 'cards');
      const q = query(cardsRef, where('theme', '==', themeId));
      const querySnapshot = await getDocs(q);
      
      const loadedCards = [];
      querySnapshot.forEach((doc) => {
        loadedCards.push({ id: doc.id, ...doc.data() });
      });

      // Barajar las cartas aleatoriamente
      const shuffled = loadedCards.sort(() => Math.random() - 0.5);
      setCards(shuffled);
      setLoading(false);
    } catch (error) {
      console.error('Error loading cards:', error);
      setLoading(false);
    }
  };

  const handleSwipeLeft = () => {
    handleSwipe();
  };

  const handleSwipeRight = () => {
    handleSwipe();
  };

  const handleSwipe = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Terminó todas las cartas
      navigation.navigate('Completion', { themeId });
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LavaBackground colors={theme.gradient} animate={false} />
        <ActivityIndicator size="large" color="#ffffff" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  if (cards.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <LavaBackground colors={theme.gradient} animate={false} />
        <Text style={styles.errorText}>No hay cartas disponibles</Text>
        <TouchableOpacity
          style={styles.backButtonBottom}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.backButtonBottomText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Fondo con efecto lámpara de lava */}
      <LavaBackground colors={theme.gradient} animate={true} />

      {/* Contador de cartas */}
      <View style={styles.header}>
        <Text style={styles.counter}>
          {currentIndex + 1} / {cards.length}
        </Text>
      </View>

      {/* Stack de cartas */}
      <View style={styles.cardsContainer}>
        {cards.map((card, index) => {
          if (index < currentIndex) return null;
          
          const isTop = index === currentIndex;
          const nextCardOffset = (index - currentIndex) * 10;
          const nextCardScale = 1 - (index - currentIndex) * 0.05;

          return (
            <View
              key={card.id}
              style={[
                styles.cardWrapper,
                {
                  zIndex: cards.length - index,
                  top: nextCardOffset,
                  transform: [{ scale: nextCardScale }],
                  opacity: index === currentIndex + 2 ? 0 : 1,
                },
              ]}
            >
              <Card
                card={card}
                onSwipeLeft={handleSwipeLeft}
                onSwipeRight={handleSwipeRight}
                isTop={isTop}
                theme={theme}
              />
            </View>
          );
        })}
      </View>

      {/* Instrucciones */}
      <View style={styles.instructions}>
        <Text style={styles.instructionsText}>
          Desliza ← o → para continuar
        </Text>
      </View>

      {/* Botón de volver */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}
        activeOpacity={0.7}
      >
        <Text style={styles.backButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 2,
  },
  errorText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '300',
    textAlign: 'center',
    paddingHorizontal: 40,
    letterSpacing: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'flex-end',
  },
  counter: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '300',
    letterSpacing: 2,
  },
  cardsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardWrapper: {
    position: 'absolute',
  },
  instructions: {
    paddingBottom: 50,
    alignItems: 'center',
  },
  instructionsText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '300',
    letterSpacing: 1,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
  },
  backButtonText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '300',
  },
  backButtonBottom: {
    marginTop: 30,
    paddingHorizontal: 30,
    paddingVertical: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
  },
  backButtonBottomText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '400',
    letterSpacing: 1,
  },
});

export default CardsScreen;
