// stores.js
// CRUD de tiendas desde frontend

async function loadStores() {
    const r = await apiFetch('/stores');
    if (!r.ok) return showMsg('No pude cargar tiendas');
    const tbody = document.querySelector('#tbl-stores tbody');
    tbody.innerHTML = '';
    (r.body || []).forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${s.id}</td><td>${escapeHtml(s.name)}</td><td>${s.owner_id||''}</td>
        <td><button data-id="${s.id}" class="edit">Editar</button> <button data-id="${s.id}" class="del">Borrar</button></td>`;
      tbody.appendChild(tr);
    });
  
    tbody.querySelectorAll('.edit').forEach(b => b.onclick = async ev => {
      const id = ev.target.dataset.id;
      const rr = await apiFetch('/stores/' + id);
      if (rr.ok) {
        document.getElementById('s_id').value = rr.body.id;
        document.getElementById('s_name').value = rr.body.name;
        document.getElementById('s_owner').value = rr.body.owner_id;
      }
    });
  
    tbody.querySelectorAll('.del').forEach(b => b.onclick = async ev => {
      if (!confirm('Borrar tienda?')) return;
      const id = ev.target.dataset.id;
      await apiFetch('/stores/' + id, { method: 'DELETE' });
      await loadStores();
    });
  }
  
  document.getElementById('storeForm').addEventListener('submit', async e => {
    e.preventDefault();
    const payload = { name: document.getElementById('s_name').value, owner_id: document.getElementById('s_owner').value ? Number(document.getElementById('s_owner').value) : null };
    const id = document.getElementById('s_id').value;
    if (id) {
      await apiFetch('/stores/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      showMsg('Tienda actualizada');
    } else {
      await apiFetch('/stores', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      showMsg('Tienda creada');
    }
    document.getElementById('storeForm').reset();
    await loadStores();
  });
  