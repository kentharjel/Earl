// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACvNKWBr4Q4ak4NgZkkkNFAdcFDo_WKOg",
  authDomain: "quotes-d58b8.firebaseapp.com",
  projectId: "quotes-d58b8",
  storageBucket: "quotes-d58b8.firebasestorage.app",
  messagingSenderId: "760652716175",
  appId: "1:760652716175:web:3f0c8d4292074fdf8af8fa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)