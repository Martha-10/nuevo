// products.js
// Carga productos y maneja CRUD desde el frontend (usa apiFetch y getSession)

async function loadProducts() {
    const res = await apiFetch('/products');
    if (!res.ok) return showMsg('No pude cargar productos');
    const rows = res.body || [];
    const tbody = document.querySelector('#tbl-products tbody');
    tbody.innerHTML = '';
    rows.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${p.id}</td><td>${escapeHtml(p.name)}</td><td>$${Number(p.price).toFixed(2)}</td><td>${p.stock}</td>
        <td>
          <button data-id="${p.id}" class="edit">Editar</button>
          <button data-id="${p.id}" class="del">Borrar</button>
          <button data-id="${p.id}" class="addcart">+Carrito</button>
        </td>`;
      tbody.appendChild(tr);
    });
  
    tbody.querySelectorAll('.edit').forEach(b => b.onclick = async ev => {
      const id = ev.target.dataset.id;
      const r = await apiFetch('/products/' + id);
      if (r.ok) {
        const p = r.body;
        document.getElementById('p_id').value = p.id;
        document.getElementById('p_name').value = p.name;
        document.getElementById('p_desc').value = p.description || '';
        document.getElementById('p_price').value = p.price;
        document.getElementById('p_stock').value = p.stock;
        document.getElementById('p_cat').value = p.category || '';
        document.getElementById('p_store').value = p.store_id || '';
        document.getElementById('p_seller').value = p.seller_id || '';
      }
    });
  
    tbody.querySelectorAll('.del').forEach(b => b.onclick = async ev => {
      if (!confirm('Borrar producto?')) return;
      const id = ev.target.dataset.id;
      const r = await apiFetch('/products/' + id, { method: 'DELETE' });
      if (r.ok) { showMsg('Producto borrado'); loadProducts(); }
      else showMsg('Error borrando producto');
    });
  
    tbody.querySelectorAll('.addcart').forEach(b => b.onclick = async ev => {
      const id = Number(ev.target.dataset.id);
      const user = getSession();
      if (!user) return showMsg('Debes iniciar sesión como cliente');
      const r = await apiFetch('/cart', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ user_id: user.id, product_id: id, quantity: 1 })
      });
      if (!r.ok) return showMsg('Error al añadir al carrito');
      showMsg('Añadido al carrito');
      await loadCart();
    });
  }
  
  document.getElementById('productForm').addEventListener('submit', async e => {
    e.preventDefault();
    const payload = {
      name: document.getElementById('p_name').value.trim(),
      description: document.getElementById('p_desc').value.trim(),
      price: Number(document.getElementById('p_price').value),
      stock: Number(document.getElementById('p_stock').value),
      category: document.getElementById('p_cat').value || null,
      seller_id: document.getElementById('p_seller').value ? Number(document.getElementById('p_seller').value) : null,
      store_id: document.getElementById('p_store').value ? Number(document.getElementById('p_store').value) : null
    };
    const id = document.getElementById('p_id').value;
    if (id) {
      await apiFetch('/products/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      showMsg('Producto actualizado');
    } else {
      await apiFetch('/products', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      showMsg('Producto creado');
    }
    document.getElementById('productForm').reset();
    document.getElementById('p_id').value = '';
    await loadProducts();
  });
  
  // helper
  function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  