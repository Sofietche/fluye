import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { THEMES } from '../utils/constants';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const handleThemePress = (themeId) => {
    navigation.navigate('IntroCard', { themeId });
  };

  const themes = Object.values(THEMES);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Fondo gradiente suave */}
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d', '#1a1a1a']}
        style={StyleSheet.absoluteFill}
      />

      {/* Logo/Título */}
      <View style={styles.header}>
        <Text style={styles.logo}>fluye</Text>
      </View>

      {/* Grid de temáticas */}
      <View style={styles.themesContainer}>
        {themes.map((theme, index) => (
          <TouchableOpacity
            key={theme.id}
            style={styles.themeButtonContainer}
            onPress={() => handleThemePress(theme.id)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={theme.gradient}
              style={styles.themeButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.themeName}>{theme.name}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer minimalista */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Elige una temática para comenzar</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: '300',
    color: '#ffffff',
    letterSpacing: 8,
  },
  themesContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  themeButtonContainer: {
    marginVertical: 12,
    width: width * 0.7,
    height: 80,
  },
  themeButton: {
    flex: 1,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  themeName: {
    fontSize: 24,
    fontWeight: '400',
    color: '#ffffff',
    letterSpacing: 2,
  },
  footer: {
    paddingBottom: 50,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#888888',
    letterSpacing: 1,
  },
});

export default HomeScreen;
