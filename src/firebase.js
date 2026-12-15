import { initializeApp } from "firebase/app";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBVlZPhEBiNqeZIkOwoKTJgjdARnRpZBXk",
  authDomain: "netflix-clone-5fe30.firebaseapp.com",
  projectId: "netflix-clone-5fe30",
  storageBucket: "netflix-clone-5fe30.firebasestorage.app",
  messagingSenderId: "404370407728",
  appId: "1:404370407728:web:a1a7f8939fe59db07c08f5",
  measurementId: "G-4MMY5WMWS1"
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


const signup = async (name, email, password) => {

  const res = await createUserWithEmailAndPassword(
    auth, email, password
  );

  await updateProfile(res.user, {
    displayName: name
  });

};

const login = async (email, password) => {

  await signInWithEmailAndPassword(auth, email, password);

};


const logout = async () => {

  await signOut(auth);

};

export { auth, signup, login, logout };