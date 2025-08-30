// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  initializeAuth,
  // getReactNativePersistence
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYmHVGx-Hk_2BqKeJBz_O5d_OezA8KIbc",
  authDomain: "healthwaproject.firebaseapp.com",
  projectId: "healthwaproject",
  storageBucket: "healthwaproject.firebasestorage.app",
  messagingSenderId: "619606705165",
  appId: "1:619606705165:web:8ddc1eac556fd1d6c44144",
  measurementId: "G-SWRNYHJF6B",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

export const auth = initializeAuth(
  app
  // , {persistence: getReactNativePersistence(ReactNativeAsyncStorage)}
);
