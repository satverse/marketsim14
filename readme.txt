<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAKoK4KByq9D03LWEQbXgJiAAsdMNOQXl4",
    authDomain: "marketsim-b99a4.firebaseapp.com",
    projectId: "marketsim-b99a4",
    storageBucket: "marketsim-b99a4.firebasestorage.app",
    messagingSenderId: "192617095146",
    appId: "1:192617095146:web:9adf80f3d76afbca22dc93",
    measurementId: "G-B7FJ9LGN66"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>