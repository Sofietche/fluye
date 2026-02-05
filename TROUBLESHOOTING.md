# 🔧 Troubleshooting - Solución de Problemas

## 🔥 Problemas con Firebase

### Error: "Firebase app has not been initialized"

**Causa**: No configuraste correctamente las credenciales de Firebase.

**Solución**:
1. Verifica que `src/config/firebase.js` tenga tus credenciales reales
2. Asegúrate de que no haya comillas faltantes o errores de sintaxis
3. Reinicia el servidor Expo: `Ctrl+C` y luego `npm start`

```javascript
// Verifica que se vea así:
const firebaseConfig = {
  apiKey: "AIzaSy...",           // Debe empezar con AIzaSy
  authDomain: "fluye-xxx.firebaseapp.com",
  projectId: "fluye-xxx",
  storageBucket: "fluye-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

### Error: "Firestore: Missing or insufficient permissions"

**Causa**: Las reglas de seguridad de Firestore bloquean el acceso.

**Solución**:
1. Ve a Firebase Console → Firestore Database → Rules
2. Asegúrate de tener esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cards/{card} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

3. Click en "Publish"

### Error: "No cards available" o pantalla en blanco

**Causa**: No hay cartas en Firestore.

**Solución**:
1. Ejecuta el script de inicialización:
```bash
# Edita initFirestore.js y descomenta la última línea
node initFirestore.js
```

2. Verifica en Firebase Console → Firestore Database que hay documentos en la colección "cards"

3. Si hay cartas pero no aparecen, verifica que el campo `theme` esté escrito correctamente (minúsculas, sin espacios)

## 📱 Problemas con Expo

### Error: "Cannot find module 'expo'"

**Causa**: Dependencias no instaladas.

**Solución**:
```bash
rm -rf node_modules
npm install
```

### La app no se conecta al servidor

**Causa**: Problemas de red.

**Solución**:
1. Asegúrate de que tu computadora y teléfono estén en la **misma red WiFi**
2. Desactiva VPN si tienes una activa
3. En tu router, permite conexiones LAN
4. Intenta con conexión por cable USB:
   ```bash
   # iOS
   expo start --ios
   
   # Android
   expo start --android
   ```

### Error: "Unable to resolve module"

**Causa**: Cache corrupto de Metro bundler.

**Solución**:
```bash
# Limpiar cache
expo start -c

# O manualmente:
rm -rf node_modules/.cache
rm -rf .expo
npm start
```

### Pantalla blanca al abrir la app

**Causa**: Error de JavaScript no capturado.

**Solución**:
1. Abre la consola de Expo en tu navegador
2. Busca el error en rojo
3. Comunes:
   - Typo en un import
   - Componente no exportado correctamente
   - Variable undefined

## 🎨 Problemas de UI/UX

### El swipe no funciona

**Causa**: `react-native-gesture-handler` no configurado correctamente.

**Solución**:
1. Verifica que esté instalado:
```bash
npm install react-native-gesture-handler
```

2. En `babel.config.js` debe estar:
```javascript
plugins: ['react-native-reanimated/plugin']
```

3. Reinicia Expo completamente
4. Si usas iOS, prueba en dispositivo real (el simulador puede ser impreciso)

### Las animaciones están lentas o entrecortadas

**Causa**: Renderizado en modo desarrollo o hardware limitado.

**Solución**:
1. Las animaciones son más lentas en desarrollo que en producción
2. Prueba en dispositivo físico en lugar de simulador
3. Reduce complejidad de animaciones si es necesario:

```javascript
// En LavaBackground.js
const createAnimation = (animatedValue, duration) => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: { x: 10, y: 10 }, // Reduce movimiento
        duration: duration * 2,      // Haz más lento
        useNativeDriver: true,
      }),
      // ...
    ])
  );
};
```

### Los colores no se ven como esperaba

**Causa**: Pantalla del dispositivo o valores de color incorrectos.

**Solución**:
1. Verifica los valores hex en `src/utils/constants.js`
2. Prueba en diferentes dispositivos
3. Considera el brillo de pantalla del dispositivo
4. Ajusta opacity de overlays si es necesario

### El efecto de grano no se ve

**Causa**: El overlay de grano es muy sutil por diseño.

**Solución**:
1. Aumenta opacity en `LavaBackground.js`:
```javascript
grainOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'transparent',
  opacity: 0.3, // Aumenta de 0.15 a 0.3
}
```

2. O agrega una textura real (ver VISUAL_ENHANCEMENTS.md)

## 🔒 Problemas de Permisos

### Error: "Permission denied" al escribir archivos

**Causa**: Permisos del sistema de archivos.

**Solución**:
```bash
# macOS/Linux
sudo chown -R $USER:$USER node_modules
chmod -R 755 node_modules

# Windows
# Ejecuta terminal como administrador
```

## 📦 Problemas de Build

### Error: "Build failed" en EAS

**Causa**: Múltiples posibles causas.

**Solución**:
1. Lee el log completo del build
2. Errores comunes:
   - Bundle identifier duplicado (cámbialo en app.json)
   - Versión de SDK incompatible
   - Dependencia faltante en package.json

3. Verifica que `app.json` esté bien formado (JSON válido)

### Error: "No certificate found" (iOS)

**Causa**: Certificados de Apple no configurados.

**Solución**:
```bash
# EAS maneja esto automáticamente
eas credentials

# Selecciona "Set up push notifications"
# Deja que EAS genere los certificados
```

## 🌐 Problemas de Producción

### La app se crashea en producción pero no en desarrollo

**Causa**: Diferencias entre modo dev y producción.

**Solución**:
1. Instala crash reporting:
```bash
npm install expo-updates
npm install @react-native-firebase/crashlytics
```

2. Test en modo producción localmente:
```bash
expo start --no-dev --minify
```

3. Revisa logs en:
   - Firebase Crashlytics
   - TestFlight (iOS)
   - Internal Testing (Android)

### Las cartas no se cargan en producción

**Causa**: Reglas de Firebase o problemas de red.

**Solución**:
1. Verifica que las reglas de Firestore permitan lectura
2. Verifica que la colección "cards" tenga datos
3. Agrega mejor manejo de errores:

```javascript
const loadCards = async () => {
  try {
    setLoading(true);
    const cardsRef = collection(db, 'cards');
    const q = query(cardsRef, where('theme', '==', themeId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      console.warn('No cards found for theme:', themeId);
      Alert.alert('Error', 'No hay cartas disponibles para esta temática');
      return;
    }
    
    const loadedCards = [];
    querySnapshot.forEach((doc) => {
      loadedCards.push({ id: doc.id, ...doc.data() });
    });

    setCards(loadedCards);
  } catch (error) {
    console.error('Error loading cards:', error);
    Alert.alert('Error', 'No se pudieron cargar las cartas. Verifica tu conexión.');
  } finally {
    setLoading(false);
  }
};
```

## 🚨 Problemas de Seguridad

### Warning: "Insecure random number generator"

**Causa**: Advertencia normal en React Native.

**Solución**: Si usas crypto en producción, usa:
```bash
npm install react-native-get-random-values
```

```javascript
// En App.js antes de cualquier otro import
import 'react-native-get-random-values';
```

## 📊 Debugging Avanzado

### Activar modo debug detallado

```javascript
// En firebase.js después de initializeApp:
import { enableIndexedDbPersistence } from 'firebase/firestore';

// Log todas las consultas
if (__DEV__) {
  enableIndexedDbPersistence(db)
    .catch((err) => {
      if (err.code === 'failed-precondition') {
        console.log('Multiple tabs open');
      } else if (err.code === 'unimplemented') {
        console.log('Browser doesn\'t support');
      }
    });
}
```

### Inspeccionar tráfico de red

```bash
# Instala Reactotron
npm install --save-dev reactotron-react-native

# O usa React Native Debugger
brew install --cask react-native-debugger
```

### Logging personalizado

```javascript
// utils/logger.js
export const log = (message, data) => {
  if (__DEV__) {
    console.log(`[FLUYE] ${message}`, data);
  }
};

// Úsalo en componentes
import { log } from '../utils/logger';

log('Cards loaded', { count: cards.length, theme: themeId });
```

## ❓ Obtener Ayuda

Si ninguna solución funciona:

1. **Revisa la consola**: Siempre lee el mensaje de error completo
2. **Google el error**: Copia el mensaje exacto y búscalo
3. **Documentación oficial**:
   - Expo: https://docs.expo.dev/
   - Firebase: https://firebase.google.com/docs/
   - React Native: https://reactnative.dev/docs/
4. **Comunidades**:
   - Stack Overflow
   - Expo Forums: https://forums.expo.dev/
   - React Native Discord
5. **GitHub Issues**: Busca en los repos de las librerías que usas

## 🔍 Comandos Útiles de Diagnóstico

```bash
# Verificar versiones
expo --version
node --version
npm --version

# Info del proyecto
expo diagnostics

# Limpiar todo y empezar fresco
rm -rf node_modules
rm -rf .expo
rm package-lock.json
npm install
npm start --clear

# Ver logs detallados
expo start --verbose

# Test de build sin publicar
eas build --platform ios --profile preview
```

---

¿Todavía tienes problemas? Describe tu error específico y el contexto (qué estabas haciendo, qué mensajes aparecen, en qué dispositivo) para ayuda más detallada.
