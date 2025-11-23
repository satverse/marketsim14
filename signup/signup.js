// signup.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// ------------------------------------------------------
// 🔹 Tumhara Firebase Config
// ------------------------------------------------------
const firebaseConfig = {
    apiKey: "AIzaSyAKoK4KByq9D03LWEQbXgJiAAsdMNOQXl4",
    authDomain: "marketsim-b99a4.firebaseapp.com",
    projectId: "marketsim-b99a4",
    storageBucket: "marketsim-b99a4.firebasestorage.app",
    messagingSenderId: "192617095146",
    appId: "1:192617095146:web:9adf80f3d76afbca22dc93",
    measurementId: "G-B7FJ9LGN66"
};


// ------------------------------------------------------
// 🔹 Firebase Initialize (IMPORTANT!)
// ------------------------------------------------------
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);



// -----------------------------
// 🔹 Form Submit Handling
// -----------------------------
document.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const inputs = document.querySelectorAll("input");

    const fullName = inputs[0].value.trim();
    const username = inputs[1].value.trim();
    const email = inputs[2].value.trim();
    const password = inputs[3].value.trim();
    const confirmPassword = inputs[4].value.trim();
    const terms = document.getElementById("terms").checked;

    // ---------------------------------
    // Validation
    // ---------------------------------
    if (!fullName || !username || !email || !password || !confirmPassword) {
        alert("Please fill all fields!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if (!terms) {
        alert("You must accept the Terms & Conditions!");
        return;
    }

    // ---------------------------------
    // Firebase Signup
    // ---------------------------------
    try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);

        window.location.href='../dashboard/dashboard.html'


    } catch (err) {
        console.error(err);
        alert(err.message);
    }
});
