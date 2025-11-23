const user = localStorage.getItem("marketSimUser");
if (user) {
    // Already logged in → direct dashboard
    window.location.href = "../dashboard/dashboard.html";
}

// -----------------------------------------
// IMPORT FIREBASE MODULES
// -----------------------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

// -----------------------------------------
// YOUR FIREBASE CONFIG
// -----------------------------------------
const firebaseConfig = {
    apiKey: "AIzaSyAKoK4KByq9D03LWEQbXgJiAAsdMNOQXl4",
    authDomain: "marketsim-b99a4.firebaseapp.com",
    projectId: "marketsim-b99a4",
    storageBucket: "marketsim-b99a4.firebasestorage.app",
    messagingSenderId: "192617095146",
    appId: "1:192617095146:web:9adf80f3d76afbca22dc93",
    measurementId: "G-B7FJ9LGN66"
};

// -----------------------------------------
// INITIALIZE FIREBASE
// -----------------------------------------
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// -----------------------------------------
// LOGIN FUNCTION
// -----------------------------------------
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        alert("Please enter email and password!");
        return;
    }

try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // Save login
    localStorage.setItem("marketSimUser", JSON.stringify({
        uid: userCredential.user.uid,
        email: userCredential.user.email
    }));

    window.location.href = "../dashboard/dashboard.html";
    } catch (error) {
        alert("Incorrectn password or email!")
    }

});
