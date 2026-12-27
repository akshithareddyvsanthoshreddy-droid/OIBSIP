
const users = JSON.parse(localStorage.getItem("users")) || [];

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

// Registration
const registerBtn = document.getElementById("registerBtn");

if (registerBtn) {
    registerBtn.addEventListener("click", async () => {
        const username = document.getElementById("regUsername").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const message = document.getElementById("regMessage");

        if (!username || !email || !password) {
            message.textContent = "Please fill all fields!";
            return;
        }

        if (password.length < 8 || !/\d/.test(password)) {
            message.textContent = "Password needs 8 characters and 1 number.";
            return;
        }

        if (users.some(user => user.email === email)) {
            message.textContent = "Account already exists!";
            return;
        }

        if (!crypto.subtle) {
            message.textContent = "Please run using localhost or HTTPS.";
            return;
        }

        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);
        const hashedPassword = Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");

        users.push({ username, email, password: hashedPassword });
        saveUsers();

        message.style.color = "green";
        message.textContent = "Registration successful! Please login.";
    });
}

// Login
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            message.textContent = "Please fill all fields!";
            return;
        }

        if (!crypto.subtle) {
            message.textContent = "Please run using localhost or HTTPS.";
            return;
        }

        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest("SHA-256", data);
        const hashedPassword = Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");

        const user = users.find(
            u => u.email === email && u.password === hashedPassword
        );

        if (user) {
            sessionStorage.setItem("loggedInUser", user.username);
            window.location.href = "dashboard.html";
        } else {
            message.textContent = "Invalid email or password!";
        }
    });
}

// Dashboard protection
if (window.location.pathname.endsWith("dashboard.html")) {
    const loggedInUser = sessionStorage.getItem("loggedInUser");

    if (!loggedInUser) {
        window.location.replace("login.html");
    } else {
        document.getElementById("welcome").textContent =
            "Hello, " + loggedInUser + "!";
    }
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
    });
}
