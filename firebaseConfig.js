import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBdtewsDjpE4rHhKmLMRNEK_TUnyNshGbk",
  authDomain: "scribbly-d971c.firebaseapp.com",
  projectId: "scribbly-d971c",
  storageBucket: "scribbly-d971c.firebasestorage.app",
  messagingSenderId: "389704606128",
  appId: "1:389704606128:web:f152dfb3ecbe7cab237675",
  measurementId: "G-VLCYFRGP5M"
}

export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
