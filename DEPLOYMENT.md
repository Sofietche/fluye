# 🚀 Guía de Deployment - Fluye

## Preparación Antes de Publicar

### 1. Actualizar Información de la App

En `app.json`:

```json
{
  "expo": {
    "name": "Fluye",
    "slug": "fluye",
    "version": "1.0.0",
    "description": "Conecta a través de conversaciones profundas",
    "privacy": "unlisted", // o "public"
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#1a1a1a"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.tuempresa.fluye",
      "buildNumber": "1.0.0"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#1a1a1a"
      },
      "package": "com.tuempresa.fluye",
      "versionCode": 1
    }
  }
}
```

### 2. Crear Iconos y Splash Screen

**Dimensiones requeridas:**
- Icon: 1024x1024 px (PNG con transparencia)
- Splash: 1242x2436 px (PNG)
- Adaptive Icon (Android): 1024x1024 px

**Herramientas:**
- [Icon Kitchen](https://icon.kitchen/) - Genera todos los tamaños
- [Figma](https://figma.com) - Diseño de iconos
- [Canva](https://canva.com) - Plantillas rápidas

**Coloca los archivos en:**
```
assets/
├── icon.png           (1024x1024)
├── splash.png         (1242x2436)
├── adaptive-icon.png  (1024x1024)
└── favicon.png        (48x48)
```

## 📱 Publicar en iOS (App Store)

### Requisitos

- Mac con macOS
- Xcode instalado
- Apple Developer Account ($99/año)
- Certificados y provisioning profiles

### Paso 1: Configurar Apple Developer

1. Ve a [Apple Developer](https://developer.apple.com/)
2. Enrolla en el programa ($99/año)
3. Espera aprobación (24-48 horas)

### Paso 2: Crear App en App Store Connect

1. Ve a [App Store Connect](https://appstoreconnect.apple.com/)
2. Click en "My Apps" → "+"
3. Llena la información:
   - **Name**: Fluye
   - **Primary Language**: Español (o tu idioma)
   - **Bundle ID**: com.tuempresa.fluye
   - **SKU**: fluye-001

### Paso 3: Preparar Metadata

**Descripción corta:**
```
Desconecta para volver a conectar. 
Conversaciones profundas a través de cartas interactivas.
```

**Descripción larga:**
```
Fluye es una app minimalista diseñada para fomentar conversaciones 
significativas. Elige entre 4 temáticas:

👨‍👩‍👧‍👦 Familia - Fortalece lazos familiares
👥 Amigos - Conoce mejor a tus amigos
❤️ Amor - Profundiza tu relación de pareja
🎉 Fiesta - Rompe el hielo con juegos divertidos

Cada temática contiene cartas con preguntas, temas de conversación 
y juegos diseñados para crear momentos memorables.

Características:
• Interfaz minimalista e intuitiva
• Sin anuncios ni compras dentro de la app
• Funciona 100% offline después de la primera carga
• Diseño único con efectos visuales fluidos

¡Menos pantallas, más conexiones!
```

**Keywords (100 caracteres max):**
```
conversación,amigos,familia,juegos,cartas,preguntas,conexión,pareja
```

**Screenshots:** Necesitas 2-3 capturas por tamaño:
- iPhone 6.7" (1290 x 2796 px)
- iPhone 6.5" (1242 x 2688 px)
- iPhone 5.5" (1242 x 2208 px)

### Paso 4: Build con EAS (Expo Application Services)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login a tu cuenta de Expo
eas login

# Configurar proyecto
eas build:configure

# Build para iOS
eas build --platform ios
```

Opciones durante el build:
- **Build type**: archive (para App Store)
- **Bundle identifier**: com.tuempresa.fluye

Esto tomará 15-30 minutos. Al terminar, recibirás un link para descargar el `.ipa`

### Paso 5: Subir a App Store Connect

Opción A - Automático (recomendado):
```bash
eas submit --platform ios
```

Opción B - Manual:
1. Descarga el `.ipa` del build
2. Usa Transporter app (Mac App Store)
3. Arrastra el `.ipa` a Transporter
4. Click en "Deliver"

### Paso 6: Completar la Revisión

En App Store Connect:

1. **General Information**
   - Categoría: Social Networking o Entertainment
   - Rating: 4+ (sin contenido objetable)

2. **Pricing and Availability**
   - Price: Free
   - Availability: Todos los países o selecciona específicos

3. **Privacy**
   - Privacy Policy URL: (necesitas crear una)
   - Does your app use encryption? No

4. **App Review Information**
   - Contact: Tu email y teléfono
   - Demo account: (si necesitas login)
   - Notes: "App de conversación social sin login requerido"

5. Click en "Submit for Review"

**Tiempo de revisión**: 24-48 horas típicamente

## 🤖 Publicar en Android (Google Play)

### Requisitos

- Cuenta de Google Play Console ($25 una sola vez)
- Keystores para firma

### Paso 1: Crear Cuenta de Google Play

1. Ve a [Google Play Console](https://play.google.com/console/)
2. Paga el fee de $25
3. Completa verificación de identidad

### Paso 2: Crear App

1. Click en "Create app"
2. Llena información básica:
   - **Name**: Fluye
   - **Default language**: Español
   - **App or game**: App
   - **Free or paid**: Free

### Paso 3: Configurar Store Listing

**Short description** (80 caracteres):
```
Conversaciones profundas a través de cartas interactivas
```

**Full description** (4000 caracteres):
```
[Misma que iOS, puede ser más larga]
```

**App category**: Social o Entertainment

**Graphics:**
- Icon: 512x512 px
- Feature graphic: 1024x500 px
- Screenshots: 2-8 capturas (mínimo 320px, máximo 3840px)
- Promo video: (opcional) YouTube link

### Paso 4: Build con EAS

```bash
# Build para Android
eas build --platform android

# O ambas plataformas
eas build --platform all
```

Opciones:
- **Build type**: apk (para testing) o aab (para Play Store)
- Usa aab para publicación

### Paso 5: Subir a Play Store

Opción A - Automático:
```bash
eas submit --platform android
```

Opción B - Manual:
1. Play Console → Tu app → Production → Create new release
2. Upload el `.aab` file
3. Completa release notes

### Paso 6: Content Rating

1. Play Console → Content rating
2. Completa el cuestionario:
   - No violence
   - No sexual content
   - No profanity
   - Social interaction features: Yes
3. Aplica rating

### Paso 7: Preparar Release

1. **Countries**: Selecciona donde publicar
2. **Privacy Policy**: URL requerida
3. **App content**: Completa todos los items
4. **Target audience**: 13+ (Teen)

### Paso 8: Publicar

1. Review todo está completo (checkmarks verdes)
2. Production → Create new release
3. Release name: "1.0.0 - Initial release"
4. Review and rollout

**Tiempo de revisión**: Puede tomar hasta 7 días (normalmente 2-3 días)

## 🔄 Updates Futuros

### Actualizar la App

1. **Incrementa versión** en `app.json`:
```json
{
  "version": "1.1.0",
  "ios": { "buildNumber": "1.1.0" },
  "android": { "versionCode": 2 }
}
```

2. **Build nueva versión**:
```bash
eas build --platform all
```

3. **Submit**:
```bash
eas submit --platform all
```

### Over-The-Air (OTA) Updates

Para cambios que no requieren rebuild:

```bash
# Instalar expo-updates
npm install expo-updates

# Publicar update
eas update --branch production --message "Fixed bug in cards loading"
```

Los usuarios recibirán el update automáticamente.

**Nota:** OTA solo funciona para JavaScript/assets, no para cambios nativos.

## 📊 Analytics

### Agregar Analytics (Opcional)

**Google Analytics:**
```bash
npm install @react-native-firebase/analytics
```

**Mixpanel:**
```bash
npm install mixpanel-react-native
```

**Amplitude:**
```bash
npm install @amplitude/react-native
```

## ✅ Checklist Pre-Launch

- [ ] Todos los iconos y screenshots listos
- [ ] Privacy policy creada y publicada
- [ ] Terms of service (opcional pero recomendado)
- [ ] App probada en dispositivos reales (no solo simulador)
- [ ] Todas las cartas revisadas (sin typos)
- [ ] Firebase configurado con reglas de seguridad
- [ ] Analytics configurado (opcional)
- [ ] Crash reporting configurado (opcional)
- [ ] App store metadata en todos los idiomas
- [ ] Marketing materials preparados (website, redes sociales)

## 🎯 Post-Launch

1. **Monitorear**:
   - Reviews en App Store / Play Store
   - Crashes en Firebase Crashlytics
   - Analytics de uso

2. **Responder reviews**:
   - Contesta comentarios positivos y negativos
   - Implementa sugerencias de usuarios

3. **Marketing**:
   - Comparte en redes sociales
   - Product Hunt launch
   - Reddit (r/apps, r/androidapps)
   - Instagram/TikTok demos

4. **Iteración**:
   - Agrega más cartas basado en feedback
   - Mejora UX basado en analytics
   - Considera nuevas features

## 💰 Monetización (Futuro)

Ideas si quieres monetizar:

1. **Freemium**: Temáticas básicas gratis, premium de pago
2. **IAP**: Packs de cartas adicionales
3. **Suscripción**: Acceso a todas las cartas y features
4. **Tips/Donations**: Botón de propina voluntaria
5. **Sponsorships**: Colaboraciones con marcas

---

¿Necesitas ayuda con algún paso específico del deployment?
