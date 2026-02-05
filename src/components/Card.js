import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

const Card = ({ card, onSwipeLeft, onSwipeRight, isTop, theme }) => {
  const position = useRef(new Animated.ValueXY()).current;
  const rotate = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isTop,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          // Swipe derecha
          forceSwipe('right');
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          // Swipe izquierda
          forceSwipe('left');
        } else {
          // Volver a posición original
          resetPosition();
        }
      },
    })
  ).current;

  const forceSwipe = (direction) => {
    const x = direction === 'right' ? width + 100 : -width - 100;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: 250,
      useNativeDriver: false,
    }).start(() => {
      if (direction === 'right') {
        onSwipeRight();
      } else {
        onSwipeLeft();
      }
      position.setValue({ x: 0, y: 0 });
    });
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const cardStyle = {
    ...position.getLayout(),
    transform: [{ rotate }],
  };

  // Crear colores para el gradiente de la carta
  const cardGradient = [
    `${theme.color}25`, // Muy transparente
    `${theme.color}15`, // Aún más transparente
    `${theme.color}20`, // Ligeramente transparente
  ];

  return (
    <Animated.View
      style={[styles.card, cardStyle]}
      {...(isTop ? panResponder.panHandlers : {})}
    >
      <LinearGradient
        colors={cardGradient}
        style={styles.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.cardContent}>
          <Text style={styles.cardText}>{card.text}</Text>
        </View>
      </LinearGradient>
      
      {/* Indicadores de swipe más sutiles */}
      <Animated.View
        style={[
          styles.swipeIndicator,
          styles.swipeLeft,
          {
            opacity: position.x.interpolate({
              inputRange: [-width / 2, 0],
              outputRange: [0.7, 0],
              extrapolate: 'clamp',
            }),
          },
        ]}
      >
        <Text style={styles.swipeText}>←</Text>
      </Animated.View>
      
      <Animated.View
        style={[
          styles.swipeIndicator,
          styles.swipeRight,
          {
            opacity: position.x.interpolate({
              inputRange: [0, width / 2],
              outputRange: [0, 0.7],
              extrapolate: 'clamp',
            }),
          },
        ]}
      >
        <Text style={styles.swipeText}>→</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: width * 0.85,
    height: height * 0.55, // Reducido para que se vea completa
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.6)', // Fondo blanco semi-transparente
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    padding: 35,
  },
  cardText: {
    fontSize: 22,
    fontWeight: '300',
    color: '#2C2C2C', // Texto oscuro pero suave
    textAlign: 'center',
    lineHeight: 34,
    letterSpacing: 0.3,
  },
  swipeIndicator: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  swipeLeft: {
    left: 20,
  },
  swipeRight: {
    right: 20,
  },
  swipeText: {
    fontSize: 26,
    color: '#2C2C2C',
    fontWeight: '300',
  },
});

export default Card;