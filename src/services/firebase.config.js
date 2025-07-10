// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjEojzsuxQjKHy0ti9IBH1VZjuExY5KXs",
  authDomain: "teach-nest-5531d.firebaseapp.com",
  projectId: "teach-nest-5531d",
  storageBucket: "teach-nest-5531d.firebasestorage.app",
  messagingSenderId: "27990905420",
  appId: "1:27990905420:web:095e181aabb48c821c9ae9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);