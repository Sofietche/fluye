# Fluye - App de Conversaciones

Una aplicación móvil minimalista para fomentar conversaciones profundas a través de diferentes temáticas.

## 🎨 Características

- 4 temáticas: Familia, Amigos, Amor, Fiesta
- Sistema de cartas tipo Tinder con gestos swipe
- Diseño minimalista con efectos de lámpara de lava
- Colores únicos por temática
- Cartas almacenadas en Firebase Firestore
- Compatible con iOS y Android (optimizado para iOS)

## 📋 Requisitos Previos

- Node.js (v16 o superior)
- npm o yarn
- Expo CLI: `npm install -g expo-cli`
- Cuenta de Firebase
- Para iOS: Xcode instalado (solo en Mac)
- Para Android: Android Studio instalado

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd fluye
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

#### 3.1. Crear proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto llamado "fluye"
3. Activa Firestore Database:
   - Ve a "Build" > "Firestore Database"
   - Click en "Create database"
   - Elige modo de producción (cambiaremos las reglas después)
   - Selecciona la región más cercana

#### 3.2. Obtener credenciales

1. En Firebase Console, ve a "Project Settings" (ícono de engranaje)
2. Scroll hasta "Your apps"
3. Click en el ícono web `</>`
4. Registra la app con el nombre "Fluye"
5. Copia las credenciales que aparecen

#### 3.3. Configurar credenciales en la app

Edita el archivo `src/config/firebase.js` y reemplaza con tus credenciales:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

#### 3.4. Configurar reglas de Firestore

En Firebase Console > Firestore Database > Rules, pega esto:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cards/{card} {
      allow read: if true;
      allow write: if false; // Solo tú puedes escribir desde la consola
    }
  }
}
```

Click en "Publish"

### 4. Inicializar Firestore con cartas de ejemplo

Edita `initFirestore.js` y descomenta la última línea:

```javascript
initializeFirestore();
```

Luego ejecuta:

```bash
node initFirestore.js
```

Deberías ver en consola:
```
✓ Carta agregada con ID: abc123...
¡Firestore inicializado con éxito!
Total de cartas agregadas: 12
```

Después de ejecutar, **vuelve a comentar** esa línea para evitar duplicados.

## 🎮 Ejecutar la App

### Iniciar Expo

```bash
npm start
```

Esto abrirá Expo Developer Tools en tu navegador.

### Probar en iOS (requiere Mac)

1. Instala Expo Go desde la App Store en tu iPhone
2. Escanea el código QR con la cámara de tu iPhone
3. O presiona `i` en la terminal para abrir en simulador de iOS

### Probar en Android

1. Instala Expo Go desde Google Play en tu Android
2. Escanea el código QR con la app Expo Go
3. O presiona `a` en la terminal para abrir en emulador de Android

### Probar en Web (para testing rápido)

```bash
npm run web
```

## 📁 Estructura del Proyecto

```
fluye/
├── App.js                          # Punto de entrada y navegación
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # Pantalla inicial con 4 temáticas
│   │   ├── IntroCardScreen.js     # Carta de presentación
│   │   ├── CardsScreen.js         # Pantalla principal de cartas
│   │   └── CompletionScreen.js    # Pantalla de felicitaciones
│   ├── components/
│   │   ├── Card.js                # Componente de carta con swipe
│   │   └── LavaBackground.js      # Fondo con efecto lámpara de lava
│   ├── config/
│   │   └── firebase.js            # Configuración de Firebase
│   └── utils/
│       └── constants.js           # Colores y constantes
├── initFirestore.js               # Script para poblar base de datos
├── package.json
└── README.md
```

## 🎨 Temáticas y Colores

- **Familia**: Naranja (#FF8C42)
- **Amigos**: Fucsia (#E91E63)
- **Amor**: Rojo (#D32F2F)
- **Fiesta**: Azul oscuro (#1A237E)

## 📝 Agregar Más Cartas

### Opción 1: Desde Firebase Console (Recomendado)

1. Ve a Firebase Console > Firestore Database
2. Click en la colección "cards"
3. Click en "Add document"
4. Crea un documento con estos campos:
   ```
   theme: "familia" | "amigos" | "amor" | "fiesta"
   text: "Tu pregunta o juego aquí"
   order: 1 (número opcional para orden)
   ```

### Opción 2: Programáticamente

Edita `initFirestore.js` y agrega más cartas al objeto `exampleCards`.

## 🔧 Personalización

### Cambiar colores

Edita `src/utils/constants.js` en la sección `THEMES`

### Modificar textos

Edita `src/utils/constants.js` en las secciones `INTRO_CARD` y `COMPLETION_MESSAGE`

### Ajustar animaciones

Edita `src/components/LavaBackground.js` para cambiar velocidades y tamaños de las manchas

## 🐛 Solución de Problemas

### Error: "Firebase is not initialized"

- Verifica que hayas configurado correctamente `src/config/firebase.js`
- Asegúrate de haber creado el proyecto en Firebase Console

### No aparecen las cartas

- Verifica que hayas ejecutado `initFirestore.js`
- Revisa Firebase Console > Firestore Database para ver si hay cartas
- Revisa las reglas de seguridad de Firestore

### Error al hacer swipe

- Asegúrate de que `react-native-gesture-handler` esté instalado
- Reinicia el servidor de Expo: `Ctrl+C` y luego `npm start`

### Problemas con animaciones

- Las animaciones pueden ser más lentas en web que en dispositivos físicos
- Para mejor experiencia, prueba en un dispositivo real

## 📱 Compilar para Producción

### iOS (requiere cuenta de Apple Developer)

```bash
expo build:ios
```

### Android

```bash
expo build:android
```

## 🚀 Próximas Mejoras

Ideas para expandir la app:

- [ ] Sistema de categorías personalizadas
- [ ] Historial de cartas jugadas
- [ ] Modo multijugador
- [ ] Temporizadores para respuestas
- [ ] Estadísticas y logros
- [ ] Compartir cartas favoritas
- [ ] Modo offline

## 📄 Licencia

Este proyecto es privado y de uso personal.

## 🙏 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de Solución de Problemas
2. Verifica la documentación de [Expo](https://docs.expo.dev/)
3. Consulta la documentación de [Firebase](https://firebase.google.com/docs)

---

Desarrollado con ❤️ para conectar personas
