document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const togglePassword = document.getElementById("togglePassword");
  const password = document.getElementById("password");
  if (togglePassword && password) {
    togglePassword.addEventListener("click", () => {
      const show = password.type === "password";
      password.type = show ? "text" : "password";
      togglePassword.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.getElementById("loginMessage");
      if (message) message.textContent = "Tampilan login sudah siap. Proses autentikasi belum diaktifkan; berikutnya kita hubungkan ke Cloudflare Worker dan D1.";
    });
  }
});
