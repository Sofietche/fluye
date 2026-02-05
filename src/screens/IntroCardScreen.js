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
import { THEMES, INTRO_CARD } from '../utils/constants';

const { width } = Dimensions.get('window');

const IntroCardScreen = ({ route, navigation }) => {
  const { themeId } = route.params;
  const theme = THEMES[themeId];

  const handleStart = () => {
    navigation.navigate('Cards', { themeId });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Fondo con efecto lámpara de lava */}
      <LavaBackground colors={theme.gradient} animate={true} />

      {/* Contenido */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>{INTRO_CARD.title}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.subtitle}>{INTRO_CARD.subtitle}</Text>
          
          <View style={styles.spacer} />
          
          <Text style={styles.question}>{INTRO_CARD.question}</Text>
          
          <TouchableOpacity
            style={styles.button}
            onPress={handleStart}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{INTRO_CARD.buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Botón de volver */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.7}
      >
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 38,
    letterSpacing: 1,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginVertical: 25,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 1,
    opacity: 0.9,
  },
  spacer: {
    height: 40,
  },
  question: {
    fontSize: 22,
    fontWeight: '400',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 60,
    paddingVertical: 15,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#ffffff',
    letterSpacing: 2,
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
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '300',
  },
});

export default IntroCardScreen;
