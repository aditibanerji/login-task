document.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("user");

  if (!user) {
    window.location.href = "/auth/login";
    return;
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "/auth/login";
  });
});
