# 📱 Fluye - Proyecto Completo

¡Bienvenido al proyecto Fluye! Esta carpeta contiene todo lo necesario para desarrollar y desplegar tu app móvil de conversaciones.

## 🎯 ¿Qué es Fluye?

Una app móvil minimalista para iOS y Android que fomenta conversaciones profundas a través de cartas interactivas estilo Tinder. Los usuarios eligen entre 4 temáticas (Familia, Amigos, Amor, Fiesta), cada una con su propio color y conjunto de cartas.

## 📁 Estructura del Proyecto

```
fluye/
│
├── 📄 Documentación Principal
│   ├── README.md                    → Documentación completa del proyecto
│   ├── QUICK_START.md              → Guía rápida (10 minutos para empezar)
│   ├── TROUBLESHOOTING.md          → Solución de problemas comunes
│   ├── DEPLOYMENT.md               → Guía para publicar en App/Play Store
│   ├── FIRESTORE_STRUCTURE.md      → Estructura de base de datos
│   └── VISUAL_ENHANCEMENTS.md      → Mejoras visuales opcionales
│
├── ⚙️ Configuración
│   ├── package.json                → Dependencias del proyecto
│   ├── app.json                    → Configuración de Expo
│   ├── babel.config.js             → Configuración de Babel
│   └── .gitignore                  → Archivos a ignorar en Git
│
├── 🚀 Entrada de la App
│   ├── App.js                      → Punto de entrada y navegación
│   └── initFirestore.js            → Script para poblar base de datos
│
├── 📂 src/
│   ├── screens/                    → Pantallas de la app
│   │   ├── HomeScreen.js          → Pantalla inicial (4 botones)
│   │   ├── IntroCardScreen.js     → Carta de presentación
│   │   ├── CardsScreen.js         → Pantalla principal con swipe
│   │   └── CompletionScreen.js    → Pantalla de felicitaciones
│   │
│   ├── components/                 → Componentes reutilizables
│   │   ├── Card.js                → Carta individual con swipe
│   │   └── LavaBackground.js      → Fondo animado con efecto lámpara
│   │
│   ├── config/                     → Configuración
│   │   └── firebase.js            → Setup de Firebase/Firestore
│   │
│   └── utils/                      → Utilidades
│       └── constants.js           → Colores, temas, constantes
│
└── 📱 assets/                      → Recursos (agregar iconos/splash)
    └── (pendiente: icon.png, splash.png, etc.)
```

## 🚀 Empezar en 3 Pasos

### 1. Instalar Dependencias
```bash
cd fluye
npm install
```

### 2. Configurar Firebase
- Lee `QUICK_START.md` (sección Firebase)
- Copia tus credenciales a `src/config/firebase.js`
- Ejecuta `node initFirestore.js` para cargar cartas de ejemplo

### 3. Ejecutar
```bash
npm start
```
Escanea el QR con Expo Go en tu móvil

## 📖 Guías por Objetivo

### "Quiero empezar rápido"
→ Lee: `QUICK_START.md`

### "Tengo un error"
→ Lee: `TROUBLESHOOTING.md`

### "Quiero publicar la app"
→ Lee: `DEPLOYMENT.md`

### "Quiero mejorar el diseño"
→ Lee: `VISUAL_ENHANCEMENTS.md`

### "Quiero agregar más cartas"
→ Lee: `FIRESTORE_STRUCTURE.md`

### "Quiero entender todo el proyecto"
→ Lee: `README.md`

## 🎨 Características Implementadas

✅ Pantalla de inicio con 4 temáticas (círculos/óvalos)
✅ Carta de presentación "Desconectar para conectar"
✅ Sistema de cartas con swipe (izquierda/derecha)
✅ Fondos animados tipo lámpara de lava
✅ 4 colores únicos por temática:
   - Familia: Naranja (#FF8C42)
   - Amigos: Fucsia (#E91E63)
   - Amor: Rojo (#D32F2F)
   - Fiesta: Azul oscuro (#1A237E)
✅ Integración con Firestore (base de datos)
✅ 3 cartas de ejemplo por temática (12 total)
✅ Barajado aleatorio de cartas
✅ Pantalla de felicitaciones al terminar
✅ Diseño minimalista con tipografía limpia
✅ Animaciones suaves entre pantallas
✅ Compatible con iOS y Android

## 🔧 Stack Tecnológico

- **Framework**: React Native con Expo
- **Navegación**: React Navigation (Stack Navigator)
- **Base de datos**: Firebase Firestore
- **Gestos**: React Native Gesture Handler
- **Animaciones**: React Native Animated + Reanimated
- **Gradientes**: expo-linear-gradient
- **Lenguaje**: JavaScript (ES6+)

## 📝 Próximos Pasos Sugeridos

1. **Crear iconos y splash screen** (ver assets/)
2. **Agregar más cartas** (mínimo 20 por temática recomendado)
3. **Probar en dispositivos físicos** (iOS y Android)
4. **Ajustar colores/diseño** según preferencia
5. **Agregar textura de grano real** (opcional, ver VISUAL_ENHANCEMENTS.md)
6. **Configurar analytics** (opcional)
7. **Preparar para publicación** (ver DEPLOYMENT.md)

## 🎯 Cartas de Ejemplo Incluidas

**Familia** (3 cartas):
- ¿Cuál es tu recuerdo favorito de cuando eras niño?
- ¿Qué tradición familiar te gustaría mantener siempre?
- Comparte una historia divertida sobre alguien de la familia

**Amigos** (3 cartas):
- ¿Cuál fue la última vez que reíste hasta que te dolió el estómago?
- Si pudieras revivir un día con este grupo, ¿cuál sería?
- Describe a cada persona aquí en una sola palabra positiva

**Amor** (3 cartas):
- ¿Qué es lo que más te gusta de estar conmigo?
- ¿Cuál fue el momento en que supiste que querías estar conmigo?
- Si pudieras planear la cita perfecta, ¿cómo sería?

**Fiesta** (3 cartas):
- JUEGO: Todos deben decir su peor chiste. El que haga reír menos, bebe
- ¿Cuál es la historia más vergonzosa que puedes contar de ti mismo?
- RETO: Imita a alguien del grupo sin decir quién es. Los demás adivinan

## ⚠️ Antes de Ejecutar

1. ✅ Instalar Node.js (v16+)
2. ✅ Instalar Expo CLI: `npm install -g expo-cli`
3. ✅ Crear cuenta de Firebase
4. ✅ Configurar proyecto en Firebase Console
5. ✅ Copiar credenciales a `src/config/firebase.js`
6. ✅ Instalar Expo Go en tu móvil (App Store / Play Store)

## 💡 Tips Útiles

- **Desarrollo rápido**: Usa web para probar cambios rápidos (`npm run web`)
- **Mejor experiencia**: Siempre prueba en dispositivo físico, no simulador
- **Performance**: Las animaciones son más fluidas en producción que en dev
- **Cartas**: Puedes agregar cartas directamente desde Firebase Console
- **Colores**: Fácilmente cambiables en `src/utils/constants.js`

## 📞 Soporte

Si tienes dudas:

1. Revisa la documentación correspondiente (lista arriba)
2. Consulta TROUBLESHOOTING.md para problemas comunes
3. Lee la documentación oficial:
   - Expo: https://docs.expo.dev/
   - Firebase: https://firebase.google.com/docs/
   - React Native: https://reactnative.dev/docs/

## 📄 Licencia

Este proyecto es de uso personal/privado.

---

## 🎉 ¡Listo para Empezar!

```bash
cd fluye
npm install
npm start
```

Lee `QUICK_START.md` para instrucciones detalladas paso a paso.

**¡Que disfrutes construyendo Fluye!** 🚀
