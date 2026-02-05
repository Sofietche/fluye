import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import LavaBackground from '../components/LavaBackground';
import { THEMES, COMPLETION_MESSAGE } from '../utils/constants';

const { width } = Dimensions.get('window');

const CompletionScreen = ({ route, navigation }) => {
  const { themeId } = route.params;
  const theme = THEMES[themeId];

  const handleGoHome = () => {
    navigation.navigate('Home');
  };

  const handlePlayAgain = () => {
    navigation.navigate('IntroCard', { themeId });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Fondo con efecto lámpara de lava */}
      <LavaBackground colors={theme.gradient} animate={true} />

      {/* Contenido */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>{COMPLETION_MESSAGE.title}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.subtitle}>{COMPLETION_MESSAGE.subtitle}</Text>
          
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleGoHome}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Inicio</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={handlePlayAgain}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Jugar de nuevo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 40,
    width: width * 0.85,
    alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  title: {
    fontSize: 36,
    fontWeight: '400',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 2,
  },
  divider: {
    width: 80,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginVertical: 25,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 1,
    opacity: 0.9,
    marginBottom: 40,
  },
  buttonsContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#ffffff',
    letterSpacing: 1.5,
  },
});

export default CompletionScreen;
