# 📊 Estructura de Datos - Firestore

## Colección: `cards`

Cada documento en la colección `cards` representa una carta del juego.

### Estructura de un Documento

```javascript
{
  theme: string,      // "familia" | "amigos" | "amor" | "fiesta"
  text: string,       // La pregunta, tema de conversación o juego
  order: number,      // Número opcional para orden específico
  createdAt: timestamp // (opcional) Fecha de creación
}
```

### Ejemplo de Documento

```javascript
{
  theme: "familia",
  text: "¿Cuál es tu recuerdo favorito de cuando eras niño?",
  order: 1
}
```

## 📝 Plantilla para Agregar Cartas

### Desde Firebase Console

1. Firestore Database → Colección `cards`
2. "Add document" → Auto-ID
3. Agregar campos:

```
theme: familia
text: ¿Cuál es tu tradición familiar favorita?
order: 10
```

### JSON para Importación Masiva

Si quieres importar muchas cartas de una vez, puedes usar esta estructura JSON:

```json
{
  "cards": [
    {
      "theme": "familia",
      "text": "¿Qué consejo te dieron tus padres que sigues hasta hoy?",
      "order": 4
    },
    {
      "theme": "familia",
      "text": "Describe tu hogar ideal en 3 palabras",
      "order": 5
    },
    {
      "theme": "amigos",
      "text": "¿Cuál es la aventura más loca que hemos vivido juntos?",
      "order": 4
    },
    {
      "theme": "amigos",
      "text": "Si fuéramos un grupo de superhéroes, ¿qué poder tendría cada uno?",
      "order": 5
    },
    {
      "theme": "amor",
      "text": "¿Qué canción describe mejor nuestra relación?",
      "order": 4
    },
    {
      "theme": "amor",
      "text": "¿Cuál es tu sueño que quieres que cumplamos juntos?",
      "order": 5
    },
    {
      "theme": "fiesta",
      "text": "RETO: Todos deben bailar 30 segundos sin música",
      "order": 4
    },
    {
      "theme": "fiesta",
      "text": "Cuenta la anécdota más graciosa de una fiesta pasada",
      "order": 5
    }
  ]
}
```

## 🎯 Ideas de Cartas por Temática

### 👨‍👩‍👧‍👦 Familia (Naranja)

**Preguntas profundas:**
- ¿Qué lección importante te enseñó tu familia?
- ¿Cuál es el mejor consejo que has recibido de un familiar?
- Si pudieras cambiar una cosa de tu infancia, ¿qué sería?
- ¿Qué tradición familiar te gustaría crear?

**Preguntas ligeras:**
- ¿Cuál es el apodo más gracioso en tu familia?
- Comparte una historia vergonzosa de la familia
- ¿Quién cocina mejor en tu familia y qué plato?

### 👥 Amigos (Fucsia)

**Conversación:**
- ¿Qué es lo que más valoras de esta amistad?
- ¿Cuál fue el momento en que supiste que éramos buenos amigos?
- Si pudieras viajar a cualquier lugar con este grupo, ¿dónde?

**Juegos:**
- Cada persona debe contar su momento más vergonzoso
- ¿Qué rol tiene cada uno en el grupo? (el chistoso, el sabio, etc)
- Intercambien sus primeras impresiones de cada uno

### ❤️ Amor (Rojo)

**Profundas:**
- ¿Qué es lo que más admiras de mí?
- ¿Cuál es tu mayor miedo en una relación?
- ¿Cómo te imaginas nuestro futuro en 5 años?

**Románticas:**
- ¿Cuál ha sido nuestro mejor momento juntos?
- ¿Qué pequeño gesto mío te hace más feliz?
- Si pudieras revivir una cita, ¿cuál sería?

### 🎉 Fiesta (Azul oscuro)

**Juegos:**
- RETO: Imita a alguien famoso, los demás adivinan
- Todos cierran los ojos. ¿Quién es más probable que...?
- Dos verdades y una mentira - los demás adivinan la mentira

**Retos:**
- Habla con acento diferente durante 3 turnos
- Cuenta tu historia más vergonzosa de fiesta
- Improvisa un rap sobre la persona de tu derecha

## 🔍 Consultas Útiles

### Obtener cartas de una temática específica

```javascript
import { collection, query, where, getDocs } from 'firebase/firestore';

const cardsRef = collection(db, 'cards');
const q = query(cardsRef, where('theme', '==', 'familia'));
const querySnapshot = await getDocs(q);
```

### Contar cartas por temática

```javascript
// En Firebase Console puedes filtrar por:
// theme == "familia"
// theme == "amigos"
// theme == "amor"
// theme == "fiesta"
```

## 📈 Estadísticas Recomendadas

Para una buena experiencia:

- **Mínimo por temática**: 20 cartas
- **Ideal por temática**: 50-100 cartas
- **Máximo recomendado**: Ilimitado

Esto asegura variedad y que los usuarios puedan jugar múltiples veces sin repetir.

## 🔒 Reglas de Seguridad

Las reglas actuales permiten:
- ✅ Leer (cualquiera puede ver las cartas)
- ❌ Escribir (solo tú desde Firebase Console)

Si quieres permitir que usuarios agreguen cartas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cards/{card} {
      allow read: if true;
      allow create: if request.auth != null; // Solo usuarios autenticados
      allow update, delete: if false; // Nadie puede editar o borrar
    }
  }
}
```

## 🚀 Expansión Futura

Campos adicionales que podrías agregar:

```javascript
{
  theme: string,
  text: string,
  order: number,
  difficulty: string,     // "easy" | "medium" | "hard"
  type: string,          // "question" | "game" | "challenge"
  minPlayers: number,    // Número mínimo de jugadores
  duration: number,      // Tiempo estimado en minutos
  imageUrl: string,      // URL de imagen relacionada
  tags: array,          // ["icebreaker", "deep", "funny"]
  likes: number,        // Sistema de likes
  authorId: string,     // ID del creador
}
```
