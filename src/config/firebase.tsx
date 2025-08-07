import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCHELkSZ1zZCy_Ly9VF1iZWi8vv_yowtBM",
  authDomain: "diverse-62099.firebaseapp.com",
  projectId: "diverse-62099",
  storageBucket: "diverse-62099.firebasestorage.app",
  messagingSenderId: "533748266359",
  appId: "1:533748266359:web:5bbe4e8e50cf021f6d9d72",
  measurementId: "G-DJXCP6P9QV"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);