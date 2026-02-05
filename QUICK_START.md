# 🚀 Guía Rápida de Inicio - Fluye

## Pasos para tener la app funcionando en 10 minutos

### 1️⃣ Instalar dependencias (2 min)

```bash
cd fluye
npm install
```

### 2️⃣ Configurar Firebase (5 min)

**A. Crear proyecto:**
- Ve a https://console.firebase.google.com/
- Click en "Add project" → nombre: "fluye"
- Desactiva Google Analytics (opcional)
- Click "Create project"

**B. Activar Firestore:**
- En el menú lateral: "Build" → "Firestore Database"
- Click "Create database"
- Selecciona "Start in production mode"
- Elige tu región → "Enable"

**C. Obtener credenciales:**
- Click en el ícono de configuración ⚙️ → "Project settings"
- Scroll hasta "Your apps"
- Click en el ícono web `</>`
- Nombre de app: "Fluye"
- Copia el objeto `firebaseConfig`

**D. Pegar credenciales:**
- Abre `src/config/firebase.js`
- Reemplaza las líneas con "TU_..." por tus valores reales

**E. Configurar reglas:**
- Firestore Database → pestaña "Rules"
- Pega esto:
```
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
- Click "Publish"

### 3️⃣ Cargar cartas de ejemplo (1 min)

```bash
# Edita initFirestore.js
# Descomenta la última línea: initializeFirestore();

node initFirestore.js

# Vuelve a comentar esa línea para evitar duplicados
```

Deberías ver:
```
✓ Carta agregada con ID: ...
¡Firestore inicializado con éxito!
Total de cartas agregadas: 12
```

### 4️⃣ Ejecutar la app (2 min)

```bash
npm start
```

**En tu teléfono:**
1. Instala "Expo Go" desde App Store (iOS) o Google Play (Android)
2. Escanea el QR que aparece en la terminal
3. ¡Listo! La app se abrirá

**En simulador (solo Mac para iOS):**
```bash
# Presiona 'i' en la terminal para iOS
# Presiona 'a' en la terminal para Android
```

## ✅ Verificación

Si todo está bien, deberías ver:

1. ✓ Pantalla de inicio con 4 botones circulares de colores
2. ✓ Al seleccionar una temática, aparece la carta de presentación
3. ✓ Al presionar "Sí", aparecen las cartas con efecto lámpara de lava
4. ✓ Puedes hacer swipe izquierda/derecha para cambiar de carta
5. ✓ Al terminar, aparece la pantalla de felicitaciones

## 🐛 Problemas Comunes

**"Firebase not configured"**
→ Revisa que hayas pegado correctamente las credenciales en `src/config/firebase.js`

**"No cards available"**
→ Ejecuta `node initFirestore.js` para cargar las cartas de ejemplo

**App no se conecta**
→ Asegúrate de estar en la misma red WiFi que tu computadora

**Animaciones lentas**
→ Normal en simulador, prueba en un dispositivo físico para mejor experiencia

## 📱 Próximos Pasos

Una vez que la app funcione:

1. **Agregar más cartas**: Ve a Firebase Console → Firestore Database → Colección "cards"
2. **Personalizar colores**: Edita `src/utils/constants.js`
3. **Cambiar textos**: Edita mensajes en `src/utils/constants.js`

## 📚 Documentación Completa

Lee `README.md` para información detallada sobre:
- Estructura del proyecto
- Cómo agregar cartas
- Personalización avanzada
- Compilar para producción

---

¿Necesitas ayuda? Revisa el README.md completo o la documentación de:
- Expo: https://docs.expo.dev/
- Firebase: https://firebase.google.com/docs/firestore
