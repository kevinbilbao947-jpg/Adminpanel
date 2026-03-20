// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYKGvxAjGfE5ssjJoEBeDy8xRlYmh3mcU",
  authDomain: "app-store-e6bf0.firebaseapp.com",
  databaseURL: "https://app-store-e6bf0-default-rtdb.firebaseio.com",
  projectId: "app-store-e6bf0",
  storageBucket: "app-store-e6bf0.firebasestorage.app",
  messagingSenderId: "17194691280",
  appId: "1:17194691280:web:47cad79e4bfb90c8ab8cd5",
  measurementId: "G-LSEMZNJYH2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };