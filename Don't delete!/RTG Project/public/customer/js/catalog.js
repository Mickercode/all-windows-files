// Feed Catalog — renders product cards in the Homestead Modern design

let currentCategory = '';
let searchQuery = '';

// Fallback static products (used if API fails or Supabase not configured)
const STATIC_PRODUCTS = [
    { id:'1', name:'Layer mash premium', description:'High-protein layer mash', category:'Poultry', subcategory:'Layer', price:15600, stock:200, image_url:'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=500&h=500&fit=crop', mill:'Hybrid Feeds Ltd', location:'Ibadan' },
    { id:'2', name:'Layer mash standard', description:'Standard layer mash', category:'Poultry', subcategory:'Layer', price:13200, stock:340, image_url:'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500&h=500&fit=crop', mill:'Top Feeds', location:'Lagos' },
    { id:'3', name:'Broiler starter crumb', description:'Starter crumbles for chicks 0-2 weeks', category:'Poultry', subcategory:'Broiler', price:17200, stock:180, image_url:'https://images.unsplash.com/photo-1574169208507-84376144848b?w=500&h=500&fit=crop', mill:'Vital Feeds', location:'Jos' },
    { id:'4', name:'Broiler finisher pellet', description:'Finisher pellets for broilers 4+ weeks', category:'Poultry', subcategory:'Broiler', price:16800, stock:220, image_url:'https://images.unsplash.com/photo-1593179528707-dc874d768823?w=500&h=500&fit=crop', mill:'Chi Farms', location:'Ibadan' },
    { id:'5', name:'Chick mash', description:'Complete starter diet for day-old chicks', category:'Poultry', subcategory:'Chick', price:18500, stock:140, image_url:'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500&h=500&fit=crop', mill:'Animal Care', location:'Ogun' },
    { id:'6', name:'Cattle concentrate', description:'High-energy concentrate for beef cattle', category:'Cattle', subcategory:'Beef', price:28400, stock:90, image_url:'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=500&h=500&fit=crop', mill:'Top Feeds', location:'Lagos' },
    { id:'7', name:'Dairy booster', description:'Lactation supplement for dairy cows', category:'Cattle', subcategory:'Dairy', price:24600, stock:65, image_url:'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=500&h=500&fit=crop', mill:'Hybrid Feeds Ltd', location:'Ibadan' },
    { id:'8', name:'Goat concentrate', description:'Complete concentrate for meat goats', category:'Goats & sheep', subcategory:'Goat', price:19200, stock:0, image_url:'https://images.unsplash.com/photo-1570750634838-078a496b6184?w=500&h=500&fit=crop', mill:'Vital Feeds', location:'Jos' },
    { id:'9', name:'Tilapia feed 3mm', description:'Floating pellets for tilapia fingerlings', category:'Fish', subcategory:'Tilapia', price:19800, stock:110, image_url:'https://images.unsplash.com/photo-1604848698030-c434ba08ece1?w=500&h=500&fit=crop', mill:'Animal Care', location:'Ogun' },
    { id:'10', name:'Tilapia feed 6mm', description:'Grow-out pellets for market-size tilapia', category:'Fish', subcategory:'Tilapia', price:21400, stock:95, image_url:'https://images.unsplash.com/photo-1599839575338-31b11ae5f0e0?w=500&h=500&fit=crop', mill:'Chi Farms', location:'Ibadan' },
    { id:'11', name:'Catfish starter', description:'Starter feed for catfish fry and fingerlings', category:'Fish', subcategory:'Catfish', price:22800, stock:75, image_url:'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&h=500&fit=crop', mill:'Top Feeds', location:'Lagos' },
    { id:'12', name:'Pig grower', description:'Grower feed for pigs 8-16 weeks', category:'Pigs', subcategory:'Grower', price:14800, stock:160, image_url:'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=500&fit=crop', mill:'Hybrid Feeds Ltd', location:'Ibadan' },
];

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartBadge();

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let debounce;
        searchInput.addEventListener('input', () => {
            clearTimeout(debounce);
            debounce = setTimeout(() => {
                searchQuery = searchInput.value.trim();
                loadProducts();
            }, 300);
        });
    }
});

function filterCategory(category, btn) {
    currentCategory = category;
    document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('filter-pill--active'));
    btn.classList.add('filter-pill--active');
    loadProducts();
}

async function loadProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = '<div class="loading-overlay"><div class="spinner"></div></div>';

    let products = [];

    // Try API first
    let url = '/products?limit=50';
    if (currentCategory) url += `&category=${encodeURIComponent(currentCategory)}`;
    if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;

    const result = await api.get(url);

    if (result && result.success && result.data.products.length > 0) {
        products = result.data.products;
    } else {
        // Fallback to static products
        products = STATIC_PRODUCTS.filter(p => {
            if (currentCategory && p.category !== currentCategory) return false;
            if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            return true;
        });
    }

    if (products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 64px 16px;">
                <div class="empty-state__title">No feeds found</div>
                <p style="color: var(--stone-muted); margin-top: 8px;">Try a different category or search term.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = products.map(product => {
        const isOos = product.stock === 0;
        const mill = product.mill || 'RTG Partner Mill';
        const location = product.location || '';
        const cat = product.subcategory
            ? `${product.category} · ${product.subcategory}`
            : product.category;
        const price = Number(product.price);
        const priceFormatted = '₦' + price.toLocaleString('en-NG');
        const imgErr = `this.src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect fill="%23E8E4D9" width="400" height="400"/><text x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%238B7E6E" font-size="14" font-family="sans-serif">No image</text></svg>'`;

        return `
            <div class="pcard ${isOos ? 'pcard--oos' : ''}">
                <a href="/product.html?id=${product.id}" class="pcard__img-wrap" style="display:block;text-decoration:none;">
                    <img src="${product.image_url || ''}" alt="${product.name}" class="pcard__img" loading="lazy" onerror="${imgErr}">
                    ${isOos ? '<div class="pcard__oos-badge">Out of stock — back Mon 21 Apr</div>' : ''}
                </a>
                <div class="pcard__body">
                    <div class="pcard__category">${cat}</div>
                    <a href="/product.html?id=${product.id}" class="pcard__name" style="text-decoration:none;color:var(--forest);display:block;">${product.name}</a>
                    <div class="pcard__mill">by ${mill}${location ? ' · ' + location : ''}</div>
                    <div class="pcard__price-row">
                        <span class="pcard__price">${priceFormatted}</span>
                        <span class="pcard__unit">per 25kg bag</span>
                    </div>
                    ${isOos
                        ? '<button class="pcard__btn pcard__btn--secondary">Notify me</button>'
                        : `<button class="pcard__btn" onclick='addToCart(${JSON.stringify({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image_url: product.image_url
                        }).replace(/'/g, "&#39;")})'>Add to order &rarr;</button>`
                    }
                </div>
            </div>
        `;
    }).join('');

    // Pagination
    const showingEl = document.getElementById('showingCount');
    const totalEl = document.getElementById('totalCount');
    const pagesEl = document.getElementById('paginationPages');

    if (showingEl) showingEl.textContent = products.length;
    if (totalEl) totalEl.textContent = result?.data?.total || products.length;

    if (pagesEl) {
        const total = result?.data?.total || products.length;
        const totalPages = Math.ceil(total / 12) || 1;

        let pagesHtml = '';
        for (let i = 1; i <= Math.min(totalPages, 3); i++) {
            pagesHtml += `<button class="page-pill ${i === 1 ? 'page-pill--active' : ''}">${i}</button>`;
        }
        if (totalPages > 4) pagesHtml += '<span style="padding: 0 4px; color: var(--stone-muted);">...</span>';
        if (totalPages > 3) pagesHtml += `<button class="page-pill">${totalPages}</button>`;
        if (totalPages > 1) pagesHtml += '<button class="page-pill page-pill--next">Next &rarr;</button>';
        pagesEl.innerHTML = pagesHtml;
    }
}
