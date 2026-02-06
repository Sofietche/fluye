import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;
const NOISE_URI =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAAAAABWESUoAAAEK0lEQVR4nAEgBN/7AOTskmKmLLekzMaSs4deeODJYE5vDQLqAdFDGJ/iuea/APXfH78/piCbp27CpJGC7/Zq1zZ6ALC6Efb1BOcPOCE2AFW32qvEuSL6UKjBXhaCNPJkQIqu4Z0Ls/m29LOiRL0CAE/UFFqQTkwTIm1egfud04nvec65kAfw7XLdRMaiGNidAPFN7l/YJPOCUVpM3NBSgkSbCanLWTmP5Q1vQb+i/4T1AJIWPZjzR9iKaMx9PT565+DAFufR0HNLBt/ERewpAmecAI3VMW0v8FSQbI0feXYaIDKf+R2JVwvfUhQZcyYjG+HHAGRnFY78vxVMaz03kvNxtn5DLkHrm9yq3qmZpGooSeU+ALB9P3AYKXmQ9x/3ATp89H51diQLIxNMXCGugr9FY5S9AADL+D9RH1gJ8GCiI1caBGhrYBcxnf6fKpJ/OXIQ8obAABF7N3Pcqb3XLSu/qr8e+ZYQjEGL/yqXPt4IaAUK7m7LAFiBXXIsX0K9SCdqSnCrQaXLVyg1D6ijWeJfGebTt5wfAMoR/43tdI85mGeMZdLIZiMPee4aA7ZkEFARMFR2FED5ACdC/r4eYkFqJHtpvVUbxB681ScUXskOyhBCDlEMES+UAB9fWiWQ2aB7q3QZ6wLMtkxq9KS98Y9QXVNIbBda9SGPADN/6vONXfmYZcr2jSXrlDP6vaH7opSHhO6qMXzoXjILAISKVpto30mHX+UORUjZCjqe2ZvA60A0sDOftvFldtn/AAHkCucnQBcb1tVxS4dvoTjt0YXjYoO6U2vt4JZd3eYuAO17/NxxgNwCFRGFBqYppvkeafMj8oUbibPqZNsCP5T2AGaefKEI6HQR1ekRTNckr4YZwxTYsSSNM3Z2nLwCQMZIAJ9K2x1H8tGLOeTfk533zvQr6u/VUk/pDj4Q81PPsu09ABBcCCVdb+Xktr0x1nm8j8sfJCtd/A7hkpp2oA5ErpdhAODNsYAd0skLmqJ1za/OHymofvo5X+ikrsFHiKcE7OI3ALpfzWaMlBCH1a5Lec2SlfxnSRPkDvEoHRZlbAf5mftDABtXZcpA+QCt6yKEjw06QjkOtnqbbVfcpOFrK9w1jRq/AP61Ua0Ju31YQRqWpTLBh+IKHf0ylaDZb0Vg16jDoHOKAMq7ySY4sGBTOXWDsL63QTbcYIS5508tdZntzeiCeKhVAOpNC0wrcEaoKuoKnatMMKHhES7w111inVoB1CMQoaDAAJxakzIheyFgjWhQXkZYakJD9inNJ5Xn2xxNMliYIos7AJC8eCQNVJAf+GXAgrN960bucjumrF1pH+NNWzTyl0QbAFuMMX57rPJjSHBWX2QaEFmmV5tgtmZZFAg7kpGfLH9xAC2FMSj4pG/AUfJSuGBuHmHR+yXm6Tug0u2Pt8/xfQEy1Pr4OmHwMMwAAAAASUVORK5CYII=';

const ACCENT_BY_THEME = {
  amor: '#FB7284',
  amigos: '#EB5823',
  familia: '#B21E00',
  fiesta: '#FB7284',
};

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

  const accentColor = ACCENT_BY_THEME[theme.id] || '#FFFFFF';
  const cardGradient = [
    'rgba(255, 245, 235, 0.9)',
    `${theme.color}CC`,
    `${theme.color}E6`,
    `${theme.color}FF`,
  ];
  const glowGradient = [
    `${accentColor}66`,
    'rgba(255, 255, 255, 0)',
  ];

  return (
    <Animated.View
      style={[styles.card, cardStyle]}
      {...(isTop ? panResponder.panHandlers : {})}
    >
      <View style={[styles.cardBase, { backgroundColor: theme.color }]} />
      <LinearGradient
        colors={cardGradient}
        locations={[0, 0.38, 0.62, 1]}
        style={styles.cardGradient}
        start={{ x: 0.5, y: 0.5 }}
        end={{ x: 1, y: 1 }}
      />
      <LinearGradient
        colors={glowGradient}
        style={styles.glowOverlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <Image source={{ uri: NOISE_URI }} style={styles.noiseOverlay} />
      <View style={styles.cardContent}>
        <Text style={styles.cardText}>{card.text}</Text>
      </View>
      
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
    width: width * 0.92,
    height: height * 0.78,
    borderRadius: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
    overflow: 'hidden',
  },
  cardBase: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    opacity: 0.55,
  },
  noiseOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    opacity: 0.18,
    resizeMode: 'repeat',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 32,
    paddingVertical: 40,
  },
  cardText: {
    fontSize: 28,
    fontWeight: '300',
    color: 'rgba(255, 255, 255, 0.92)',
    textAlign: 'center',
    lineHeight: 40,
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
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
