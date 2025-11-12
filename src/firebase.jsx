import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  measurementId: ""
};

// Otimização: evitar múltiplas inicializações
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Configurar auth
export const auth = getAuth(app);

export default app;
