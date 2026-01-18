document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("loginBtn").addEventListener("click", showLoginForm);
    document.getElementById("signupBtn").addEventListener("click", showSignupForm);
    document.getElementById("guestBtn").addEventListener("click", continueAsGuest);
});

function showLoginForm() {
    let username = prompt("Enter your username:");
    if (!username) {
        alert("Please enter a username.");
        return;
    }

    fetch("auth_backend.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `username=${encodeURIComponent(username)}&check_user=true`
    })
    .then(response => response.text())
    .then(data => {
        if (data === "User not found") {
            alert("Username not recognized. Please sign up first.");
        } else {
            let password = prompt("Enter your password:");
            if (!password) {
                alert("Please enter a password.");
                return;
            }

            fetch("auth_backend.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&login=true`
            })
            .then(response => response.text())
            .then(data => {
                if (data.includes("Incorrect password")) {
                    alert("Incorrect password. Please try again.");
                } else {
                    window.location.href = data;
                }
            })
            .catch(error => console.error("Error:", error));
        }
    })
    .catch(error => console.error("Error:", error));
}

function showSignupForm() {
    let newUsername = prompt("Choose a username:");
    if (!newUsername) {
        alert("Please enter a username.");
        return;
    }

    let newPassword = prompt("Choose a password:");
    if (!newPassword) {
        alert("Please enter a password.");
        return;
    }

    fetch("auth_backend.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `username=${encodeURIComponent(newUsername)}&password=${encodeURIComponent(newPassword)}&signup=true`
    })
    .then(response => response.text())
    .then(data => {
        alert(data);
    })
    .catch(error => console.error("Error:", error));
}

function continueAsGuest() {
    fetch("logout.php") // Clear any previous session
      .then(() => {
        alert("You are continuing as a guest. Some features may be limited.");
        window.location.href = "dashboard.html";
      });
  }
  