// auth.js
// Maneja login / register y sesión en localStorage

const API_BASE = (location.hostname === 'localhost') ? 'http://localhost:3000' : location.origin;

function apiFetch(path, opts = {}) {
  return fetch(API_BASE + path, opts).then(async r => {
    const txt = await r.text();
    try { return { ok: r.ok, status: r.status, body: txt ? JSON.parse(txt) : null }; }
    catch(e){ return { ok: r.ok, status: r.status, body: txt }; }
  });
}

function setSession(user) { localStorage.setItem('onhe_user', JSON.stringify(user)); updateUI(); }
function clearSession() { localStorage.removeItem('onhe_user'); updateUI(); }
function getSession() { try { return JSON.parse(localStorage.getItem('onhe_user')); } catch(e){ return null; } }

document.getElementById('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const username = document.getElementById('login_username').value.trim();
  const password = document.getElementById('login_password').value.trim();
  const res = await apiFetch('/auth/login', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) return showMsg('Login falló: ' + (res.body && res.body.error || res.status));
  setSession(res.body);
  showMsg('Bienvenida ' + res.body.name);
});

document.getElementById('registerForm').addEventListener('submit', async e => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('reg_name').value.trim(),
    username: document.getElementById('reg_username').value.trim(),
    email: document.getElementById('reg_email').value.trim() || null,
    password: document.getElementById('reg_password').value,
    role_id: Number(document.getElementById('reg_role').value)
  };
  const res = await apiFetch('/auth/register', {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
  });
  if (!res.ok) return showMsg('Registro falló: ' + (res.body && res.body.error || res.status));
  setSession(res.body);
  showMsg('Registro correcto — Hola ' + res.body.name);
});
