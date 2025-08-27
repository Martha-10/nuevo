// dashboard.js
// UI global: mensajería, session, carga inicial y control de vistas role-based

function showMsg(t) {
    const m = document.createElement('div');
    m.textContent = t;
    m.className = 'card';
    m.style.margin = '12px 0';
    document.getElementById('messages').appendChild(m);
    setTimeout(() => m.remove(), 3500);
  }
  
  function getSession() { try { return JSON.parse(localStorage.getItem('onhe_user')); } catch(e){ return null; } }
  function updateUI() {
    const user = getSession();
    document.getElementById('who').textContent = user ? `${user.name} (${user.username||user.id}) — rol:${user.role_id}` : 'No autenticado';
    if (user) {
      document.getElementById('auth').classList.add('hidden');
      document.getElementById('dashboard').classList.remove('hidden');
      document.getElementById('section-users').classList.toggle('hidden', user.role_id !== 1);
      document.getElementById('section-stores').classList.toggle('hidden', user.role_id === 3);
      document.getElementById('section-cart-orders').classList.toggle('hidden', !(user.role_id === 3 || user.role_id === 1));
      if (user.role_id === 2) { document.getElementById('p_seller').value = user.id; }
      loadAll();
    } else {
      document.getElementById('auth').classList.remove('hidden');
      document.getElementById('dashboard').classList.add('hidden');
    }
    const nav = document.getElementById('nav');
    nav.innerHTML = '';
    if (user) {
      const span = document.createElement('span'); span.textContent = user.name; nav.appendChild(span);
      const a = document.createElement('a'); a.href = '#'; a.textContent = 'Cerrar'; a.onclick = e => { e.preventDefault(); localStorage.removeItem('onhe_user'); updateUI(); }; nav.appendChild(a);
    }
  }
  
  async function loadAll() {
    await loadProducts();
    await loadStores();
    await loadCart();
    await loadOrders();
    if (getSession() && getSession().role_id === 1) await loadUsers();
  }
  
  document.getElementById('btn-logout').addEventListener('click', () => { localStorage.removeItem('onhe_user'); updateUI(); showMsg('Sesión cerrada'); });
  document.getElementById('btn-refresh').addEventListener('click', () => loadAll());
  
  // admin: load users
  async function loadUsers() {
    const r = await apiFetch('/users');
    if (!r.ok) return;
    const tbody = document.querySelector('#tbl-users tbody');
    tbody.innerHTML = '';
    (r.body || []).forEach(u => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${u.id}</td><td>${escapeHtml(u.name)}</td><td>${u.email || u.username || ''}</td><td>${u.role_id || ''}</td><td></td>`;
      tbody.appendChild(tr);
    });
  }
  
  // initialize UI on load
  updateUI();
  