document.querySelector("#register-form").addEventListener("submit", async e => {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const payload = Object.fromEntries(f.entries());
    try { await apiRequest("/api/auth/register", { method: "POST", body: JSON.stringify(payload) }); showMessage("Cadastro realizado! Faça login para continuar.", "success"); setTimeout(() => go("../login/login.html"), 900); }
    catch (err) { showMessage(err.message, "error"); }
});
