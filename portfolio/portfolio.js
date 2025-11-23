function logout() {
    localStorage.removeItem("marketSimUser");
    window.location.href = "../login/login.html";
}