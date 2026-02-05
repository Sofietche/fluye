import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Reemplaza con tu configuración de Firebase
// Ve a Firebase Console > Project Settings > Your apps > SDK setup and configuration
const firebaseConfig = {
  apiKey: "AIzaSyBD5dHtXQ0yGU54HjTzgC2XHRWtF2NN71M",
  authDomain: "fluye-f7129.firebaseapp.com",
  projectId: "fluye-f7129",
  storageBucket: "fluye-f7129.firebasestorage.app",
  messagingSenderId: "206859607719",
  appId: "1:206859607719:web:2168a62b4d8d3f2e928582"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
export const db = getFirestore(app);

export default app;
