import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
    apiKey: "AIzaSyBGBWxMadJu2TmSETJ_nPFTaPFQ516mc30",
    authDomain: "coddreposts.firebaseapp.com",
    databaseURL: "https://coddreposts-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "coddreposts",
    storageBucket: "coddreposts.firebasestorage.app",
    messagingSenderId: "904698146521",
    appId: "1:904698146521:web:b79398410a3998bce5d8c8"
};

const firebaseApp = initializeApp(firebaseConfig)

export const auth = getAuth(firebaseApp)
export const db = getDatabase(firebaseApp)