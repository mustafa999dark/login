// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCcSX6o8NV38I5weMs6Zhy-GpBVHx5Y83k",
    authDomain: "hackathon-4eafd.firebaseapp.com",
    projectId: "hackathon-4eafd",
    storageBucket: "hackathon-4eafd.firebasestorage.app",
    messagingSenderId: "232777601449",
    appId: "1:232777601449:web:afb4f90305ff18410d34b8",
    measurementId: "G-1BCGES4X32"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// DOM Elements for THIS page
const dashboard = document.getElementById('dashboard');
const dashboardLoading = document.getElementById('dashboard-loading');
const userDisplay = document.getElementById('user-display');
const userEmail = document.getElementById('user-email');
const userAvatar = document.getElementById('user-avatar');
const logoutBtn = document.getElementById('logout-btn');

// Check user's authentication state
auth.onAuthStateChanged((user) => {
    if (user) {
        // User is signed in, show the dashboard
        userDisplay.textContent = user.displayName || user.email;
        userEmail.textContent = user.email;
        userAvatar.textContent = (user.displayName ? user.displayName.charAt(0) : user.email.charAt(0)).toUpperCase();
        
        dashboardLoading.style.display = 'none';
        dashboard.style.display = 'block';
    } else {
        // User is signed out, redirect to login page
        // Change 'index.html' if your login page has a different name
        window.location.href = 'index.html'; 
    }
});

// Logout functionality
logoutBtn.addEventListener('click', () => {
    auth.signOut().then(() => {
        // Sign-out successful. 
        // The onAuthStateChanged listener above will automatically redirect to index.html
        console.log("User logged out");
    }).catch((error) => {
        console.error("Logout error:", error);
    });
});