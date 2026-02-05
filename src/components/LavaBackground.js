import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const LavaBackground = ({ colors, animate = false }) => {
  const blob1Position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const blob2Position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const blob3Position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const blob4Position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  useEffect(() => {
    if (animate) {
      // Animación muy sutil y lenta
      const createAnimation = (animatedValue, duration, distance = 30) => {
        return Animated.loop(
          Animated.sequence([
            Animated.timing(animatedValue, {
              toValue: { x: Math.random() * distance - distance/2, y: Math.random() * distance - distance/2 },
              duration: duration,
              useNativeDriver: true,
            }),
            Animated.timing(animatedValue, {
              toValue: { x: 0, y: 0 },
              duration: duration,
              useNativeDriver: true,
            }),
          ])
        );
      };

      const anim1 = createAnimation(blob1Position, 15000, 40);
      const anim2 = createAnimation(blob2Position, 18000, 35);
      const anim3 = createAnimation(blob3Position, 20000, 30);
      const anim4 = createAnimation(blob4Position, 22000, 25);

      anim1.start();
      anim2.start();
      anim3.start();
      anim4.start();

      return () => {
        anim1.stop();
        anim2.stop();
        anim3.stop();
        anim4.stop();
      };
    }
  }, [animate]);

  // Crear colores más suaves y translúcidos
  const softColors = colors.map(color => `${color}40`); // Muy transparente
  const mediumColors = colors.map(color => `${color}60`);

  return (
    <View style={styles.container}>
      {/* Base blanca/crema */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#F5F5F0' }]} />

      {/* Múltiples capas de gradientes difuminados */}
      <Animated.View
        style={[
          styles.blob,
          styles.blob1,
          {
            transform: [
              { translateX: blob1Position.x },
              { translateY: blob1Position.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[softColors[0], 'transparent', mediumColors[1]]}
          style={styles.blobGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.blob,
          styles.blob2,
          {
            transform: [
              { translateX: blob2Position.x },
              { translateY: blob2Position.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[mediumColors[1], 'transparent', softColors[2]]}
          style={styles.blobGradient}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.blob,
          styles.blob3,
          {
            transform: [
              { translateX: blob3Position.x },
              { translateY: blob3Position.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={['transparent', softColors[0], mediumColors[2]]}
          style={styles.blobGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.blob,
          styles.blob4,
          {
            transform: [
              { translateX: blob4Position.x },
              { translateY: blob4Position.y },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[mediumColors[0], softColors[1], 'transparent']}
          style={styles.blobGradient}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
        />
      </Animated.View>

      {/* Capa de suavizado final */}
      <View style={styles.softOverlay} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  blob: {
    position: 'absolute',
  },
  blob1: {
    width: width * 1.2,
    height: height * 0.6,
    top: -height * 0.1,
    left: -width * 0.2,
  },
  blob2: {
    width: width * 1.1,
    height: height * 0.5,
    bottom: -height * 0.05,
    right: -width * 0.15,
  },
  blob3: {
    width: width * 0.9,
    height: height * 0.7,
    top: height * 0.2,
    left: width * 0.1,
  },
  blob4: {
    width: width * 0.8,
    height: height * 0.4,
    top: height * 0.5,
    right: -width * 0.1,
  },
  blobGradient: {
    flex: 1,
  },
  softOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default LavaBackground;