import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDiBkK3YBmTIw-AvBqg64NE3NNZbfbphVg",
  authDomain: "movie-app-3e3de.firebaseapp.com",
  projectId: "movie-app-3e3de",
  storageBucket: "movie-app-3e3de.firebasestorage.app",
  messagingSenderId: "204201767432",
  appId: "1:204201767432:web:0870738dbec1a2afbe57bd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
