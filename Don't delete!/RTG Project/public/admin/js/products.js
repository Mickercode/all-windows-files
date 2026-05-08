document.addEventListener('DOMContentLoaded', () => {
    if (!requireAdmin()) return;
    loadProducts();
});

async function loadProducts() {
    const tbody = document.getElementById('productsTable');
    const result = await api.get('/products?limit=100');

    if (!result.success) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Failed to load products</td></tr>';
        return;
    }

    const products = result.data.products;
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:24px;">No products yet. Add your first product.</td></tr>';
        return;
    }

    tbody.innerHTML = products.map(p => `
        <tr>
            <td>
                <div style="display:flex;align-items:center;gap:12px;">
                    <img src="${p.image_url || ''}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:4px;background:#f0f0f0;"
                         onerror="this.style.display='none'">
                    <span>${p.name}</span>
                </div>
            </td>
            <td>${p.category}</td>
            <td>${formatMoney(p.price)}</td>
            <td>${p.stock}</td>
            <td>
                <button class="btn btn--ghost btn--sm" onclick="editProduct('${p.id}')">Edit</button>
                <button class="btn btn--danger btn--sm" onclick="deleteProduct('${p.id}', '${p.name}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function productForm(product = {}) {
    return `
        <div class="form-group">
            <label class="form-label">Name</label>
            <input class="form-input" id="pName" value="${product.name || ''}" required>
        </div>
        <div class="form-group">
            <label class="form-label">Category</label>
            <input class="form-input" id="pCategory" value="${product.category || ''}" required>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div class="form-group">
                <label class="form-label">Price (₦)</label>
                <input class="form-input" type="number" step="0.01" id="pPrice" value="${product.price || ''}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Stock</label>
                <input class="form-input" type="number" id="pStock" value="${product.stock ?? 0}" required>
            </div>
        </div>
        <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-input" id="pDesc" rows="2">${product.description || ''}</textarea>
        </div>
        <div class="form-group">
            <label class="form-label">Image URL</label>
            <input class="form-input" id="pImage" value="${product.image_url || ''}">
        </div>
    `;
}

function showAddProduct() {
    showModal('Add Product', productForm(), `
        <button class="btn btn--ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn--primary" onclick="saveProduct()">Save</button>
    `);
}

async function saveProduct(id) {
    const data = {
        name: document.getElementById('pName').value.trim(),
        category: document.getElementById('pCategory').value.trim(),
        price: Number(document.getElementById('pPrice').value),
        stock: Number(document.getElementById('pStock').value),
        description: document.getElementById('pDesc').value.trim(),
        image_url: document.getElementById('pImage').value.trim()
    };

    if (!data.name || !data.category || !data.price) {
        showToast('Name, category, and price are required', 'error');
        return;
    }

    const result = id
        ? await api.put(`/products/${id}`, data)
        : await api.post('/products', data);

    if (result.success) {
        showToast(id ? 'Product updated' : 'Product created', 'success');
        closeModal();
        loadProducts();
    } else {
        showToast(result.message || 'Failed to save product', 'error');
    }
}

async function editProduct(id) {
    const result = await api.get(`/products/${id}`);
    if (!result.success) {
        showToast('Failed to load product', 'error');
        return;
    }

    showModal('Edit Product', productForm(result.data), `
        <button class="btn btn--ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn--primary" onclick="saveProduct('${id}')">Update</button>
    `);
}

async function deleteProduct(id, name) {
    if (!confirm(`Delete "${name}"? This will hide it from the catalog.`)) return;

    const result = await api.delete(`/products/${id}`);
    if (result.success) {
        showToast('Product deleted', 'success');
        loadProducts();
    } else {
        showToast(result.message || 'Failed to delete', 'error');
    }
}
