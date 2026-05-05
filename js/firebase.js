// Tales Online IT Organization — Firebase Config
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, set, get, child, query, orderByChild, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAM4R6aBRGGMQsHXi_uJgtQpi73SUKIfrE",
  authDomain: "sign-in-b3cbf.firebaseapp.com",
  databaseURL: "https://sign-in-b3cbf-default-rtdb.firebaseio.com",
  projectId: "sign-in-b3cbf",
  storageBucket: "sign-in-b3cbf.firebasestorage.app",
  messagingSenderId: "444130382857",
  appId: "1:444130382857:web:6cd817f6ca5f617f8094d8",
  measurementId: "G-5K0M53WFRJ"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, set, get, child, query, orderByChild, onValue };
