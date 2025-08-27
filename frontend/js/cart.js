// cart.js
// Mostrar carrito, crear orden y gestionar items

async function loadCart() {
    const user = getSession();
    if (!user) return;
    const r = await apiFetch('/cart?user_id=' + user.id);
    if (!r.ok) return;
    const tbody = document.querySelector('#tbl-cart tbody');
    tbody.innerHTML = '';
    let total = 0, count = 0;
    (r.body || []).forEach(c => {
      const price = c.product_price || 0;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${c.id}</td><td>${escapeHtml(c.product_name)}</td><td>${c.quantity}</td><td>$${(price * c.quantity).toFixed(2)}</td><td><button data-id="${c.id}" class="rem">Eliminar</button></td>`;
      tbody.appendChild(tr);
      total += price * c.quantity;
      count += c.quantity;
    });
    document.getElementById('cart-summary').textContent = `${count} items — Total: $${total.toFixed(2)}`;
  
    tbody.querySelectorAll('.rem').forEach(b => b.onclick = async ev => {
      const id = ev.target.dataset.id;
      await apiFetch('/cart/' + id, { method: 'DELETE' });
      showMsg('Eliminado del carrito');
      await loadCart();
    });
  }
  
  document.getElementById('btn-place-order').addEventListener('click', async () => {
    const user = getSession();
    if (!user) return showMsg('Inicia sesión para crear orden');
    const r = await apiFetch('/cart?user_id=' + user.id);
    if (!r.ok) return showMsg('No pude leer carrito');
    const items = (r.body || []).map(it => ({ product_id: it.product_id, quantity: it.quantity }));
    if (!items.length) return showMsg('Carrito vacío');
    const ord = await apiFetch('/orders', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ customer_id: user.id, shipping: 5.00, destination: 'national', items }) });
    if (!ord.ok) return showMsg('Error al crear orden: ' + (ord.body && ord.body.error || ord.status));
    showMsg('Orden creada ID ' + ord.body.id);
    // limpiar carrito (el backend no lo hace automáticamente)
    const cartItems = await apiFetch('/cart?user_id=' + user.id);
    if (cartItems.ok) {
      for (const ci of (cartItems.body || [])) {
        await apiFetch('/cart/' + ci.id, { method: 'DELETE' });
      }
    }
    await loadCart();
    await loadOrders();
  });
  
  async function loadOrders() {
    const r = await apiFetch('/orders');
    if (!r.ok) return;
    const tbody = document.querySelector('#tbl-orders tbody');
    tbody.innerHTML = '';
    (r.body || []).forEach(o => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${o.id}</td><td>${o.customer_id}</td><td>$${Number(o.total).toFixed(2)}</td><td>${o.status}</td>`;
      tbody.appendChild(tr);
    });
  }
  