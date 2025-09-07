window.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  // LOGIN PAGE
  if (path === "/auth/login" || path === "/") {
    if (localStorage.getItem("authToken")) {
      window.location.replace("/home");
      return;
    }

    const form = document.getElementById("loginForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("user").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("pw").value.trim();

        if (username !== "emilys") {
          alert("❌ Username must be 'emilys'");
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          alert("❌ Invalid email format");
          return;
        }

        if (password.length < 8) {
          alert("❌ Password must be at least 8 characters");
          return;
        }

        try {
          const res = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, email, expiresInMins: 30 }),
          });

          const data = await res.json();
          if (!res.ok) {
            alert("❌ Login failed: " + (data.message || "Unknown error"));
            return;
          }

          localStorage.setItem("authToken", data.token);
          localStorage.setItem("user", JSON.stringify(data));
          window.location.replace("/home");
        } catch (err) {
          alert("⚠️ Network error, try again");
        }
      });
    }
  }

  // HOME PAGE
  if (path === "/home") {
    const token = localStorage.getItem("authToken");
    if (!token) {
      window.location.replace("/auth/login");
      return;
    }

    const userInfo = document.getElementById("userInfo");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (userInfo && user.username) {
      userInfo.textContent = `Logged in as: ${user.username}`;
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.clear();
        window.location.replace("/auth/login");
      });
    }
  }
});
