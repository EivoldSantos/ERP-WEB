import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBIOsSJmGnXlgiXIQy7g0AdUijIXgEttsQ",
  authDomain: "dashboardiot-e21e0.firebaseapp.com",
  projectId: "dashboardiot-e21e0",
  storageBucket: "dashboardiot-e21e0.firebasestorage.app",
  messagingSenderId: "752290885765",
  appId: "1:752290885765:web:b2669e12454167b62c79ec",
  measurementId: "G-0RQZQL96EY"
};

// Otimização: evitar múltiplas inicializações
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Configurar auth
export const auth = getAuth(app);

export default app;
