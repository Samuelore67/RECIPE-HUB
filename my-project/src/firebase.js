import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyARfNKUpsD5QqGxv_LplfEPEPcO58sit7o",
  authDomain: "recipe-hub-ec79a.firebaseapp.com",
  projectId: "recipe-hub-ec79a",
  storageBucket: "recipe-hub-ec79a.appspot.com",
  messagingSenderId: "213441458448",
  appId: "1:213441458448:web:0acccad3c4e0157a27f595",
  measurementId: "G-8XJZKRWD7T"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

if (typeof window !== "undefined") {
  isSupported().then((ok) => ok && getAnalytics(app));
}

export default app;
