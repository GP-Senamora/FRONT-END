
const API_BASE = window.SENAMORA_API_BASE || "";

async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = localStorage.getItem("senamora_token");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE}${path}`, {
    ...options, headers, credentials: "same-origin"
  });
  if (response.status === 204) return null;
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();
  if (!response.ok) {
    const message = typeof payload === "string" ? payload : (payload.message || payload.erro || "Não foi possível concluir a operação.");
    throw new Error(message);
  }
  return payload;
}

function showMessage(message, type = "info") {
  const target = document.querySelector("[data-feedback]");
  if (!target) { window.alert(message); return; }
  target.textContent = message;
  target.dataset.type = type;
  target.hidden = false;
}

function go(path) { window.location.href = path; }
function pageUrl(page) { return `../${page}/${page}.html`; }
