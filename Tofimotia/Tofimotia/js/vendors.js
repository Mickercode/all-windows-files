// Hardcoded fallback vendors (used when API has no data)
const fallbackVendors = [
    { id: 1, name: "The Grand Ballroom", location: "Victoria Island, Lagos", category: "wedding", rating: 4.8, reviews: 128, price: "₦500,000", pricePerHour: 500000, capacity: 1000, image: "public/assets/venue1.jpg", featured: true },
    { id: 2, name: "Landmark Event Center", location: "Oniru, Lagos", category: "corporate", rating: 4.9, reviews: 256, price: "₦750,000", pricePerHour: 750000, capacity: 2000, image: "public/assets/venue2.jpg", featured: true },
    { id: 3, name: "Balmoral Convention Center", location: "Federal Palace Hotel, Lagos", category: "corporate", rating: 4.7, reviews: 189, price: "₦650,000", pricePerHour: 650000, capacity: 1500, image: "public/assets/venue3.jpg", featured: true },
    { id: 4, name: "Ocean View Gardens", location: "Lekki, Lagos", category: "party", rating: 4.6, reviews: 94, price: "₦350,000", pricePerHour: 350000, capacity: 400, image: "public/assets/venue4.jpg", featured: true },
    { id: 5, name: "Eko Hotels & Suites", location: "Victoria Island, Lagos", category: "wedding", rating: 4.9, reviews: 312, price: "₦1,200,000", pricePerHour: 1200000, capacity: 3000, image: "public/assets/venue5.jpg", featured: true },
    { id: 6, name: "Oriental Hotel", location: "Lekki, Lagos", category: "corporate", rating: 4.7, reviews: 167, price: "₦850,000", pricePerHour: 850000, capacity: 1200, image: "public/assets/venue6.jpg", featured: true },
];

let vendors = [];
let currentCategory = 'all';

const API_BASE = 'http://localhost:8080/api/v1';

document.addEventListener('DOMContentLoaded', async function() {
    // Try to load venues from API, fallback to hardcoded
    await loadVenues();

    const filtersBtn = document.getElementById('filtersBtn');
    const filtersPanel = document.getElementById('filtersPanel');
    const searchBtn = document.getElementById('searchBtn');
    const vendorSearch = document.getElementById('vendorSearch');
    const locationSearch = document.getElementById('locationSearch');

    // Toggle filters panel
    if (filtersBtn && filtersPanel) {
        filtersBtn.addEventListener('click', function() {
            filtersPanel.classList.toggle('active');
        });
        document.addEventListener('click', function(e) {
            if (!e.target.closest('#filtersPanel') && !e.target.closest('#filtersBtn') && filtersPanel.classList.contains('active')) {
                filtersPanel.classList.remove('active');
            }
        });
    }

    // Handle search
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = (vendorSearch?.value || '').toLowerCase();
            const location = (locationSearch?.value || '').toLowerCase();

            const filtered = vendors.filter(v => {
                const matchesSearch = !searchTerm || v.name.toLowerCase().includes(searchTerm) || (v.category || '').toLowerCase().includes(searchTerm);
                const matchesLocation = !location || v.location.toLowerCase().includes(location);
                return matchesSearch && matchesLocation;
            });
            displayVendorsGrid(filtered);
        });
    }

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.filter;
            displayVendorsCarousel();
        });
    });

    // Carousel navigation
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    if (prevBtn) prevBtn.addEventListener('click', () => moveCarousel('prev'));
    if (nextBtn) nextBtn.addEventListener('click', () => moveCarousel('next'));

    // Filter checkboxes
    const filterCheckboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const selected = Array.from(filterCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
            const filtered = vendors.filter(v => {
                if (selected.length === 0) return true;
                return selected.some(f => (v.category || '').toLowerCase() === f || (f === '4plus' && (v.rating || 0) >= 4) || (f === '3plus' && (v.rating || 0) >= 3));
            });
            displayVendorsGrid(filtered);
        });
    });
});

async function loadVenues() {
    try {
        const res = await fetch(`${API_BASE}/venues`);
        const data = await res.json();

        if (res.ok && data.data && data.data.length > 0) {
            // Map API venues to display format
            vendors = data.data.map(v => ({
                id: v.id,
                name: v.name,
                location: v.location || 'Lagos, Nigeria',
                category: (v.amenities && v.amenities[0]) || 'venue',
                rating: 0,
                reviews: 0,
                price: `₦${parseFloat(v.pricePerHour).toLocaleString()}`,
                pricePerHour: parseFloat(v.pricePerHour),
                capacity: v.capacity,
                image: (v.images && v.images[0]) || '',
                featured: true,
                isApi: true,
            }));
        } else {
            vendors = fallbackVendors;
        }
    } catch (err) {
        console.log('API not available, using fallback vendors');
        vendors = fallbackVendors;
    }

    displayVendorsGrid(vendors);
    displayVendorsCarousel();
}

function displayVendorsGrid(vendorsToShow) {
    const vendorsGrid = document.getElementById('vendorsGrid');
    if (!vendorsGrid) return;

    if (vendorsToShow.length === 0) {
        vendorsGrid.innerHTML = '<p style="text-align: center; color: #737373; padding: 2rem; grid-column: 1 / -1;">No venues found matching your search.</p>';
        return;
    }

    vendorsGrid.innerHTML = vendorsToShow.map(vendor => `
        <div class="vendor-card">
            <div class="vendor-image">
                ${vendor.image ? `<img src="${vendor.image}" alt="${vendor.name}">` : `<div style="width:100%;height:100%;background:linear-gradient(135deg,rgba(154,39,42,0.1),rgba(44,62,80,0.1));display:flex;align-items:center;justify-content:center;color:#A3A3A3;">${vendor.name.charAt(0)}</div>`}
            </div>
            <div class="vendor-info">
                <h3>${vendor.name}</h3>
                <div class="vendor-meta">
                    <span class="category">${vendor.category}</span>
                    <span class="rating">
                        <i class="fas fa-star"></i>
                        ${vendor.rating || '—'}
                    </span>
                    <span class="price">${vendor.price}/hr</span>
                </div>
                <p class="location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${vendor.location}
                </p>
                <a href="venue-detail.html?id=${vendor.id}" class="view-profile" ${!vendor.isApi ? 'style="pointer-events:none;opacity:0.5;"' : ''}>
                    ${vendor.isApi ? 'View Details' : 'View Profile'}
                </a>
            </div>
        </div>
    `).join('');
}

function displayVendorsCarousel() {
    const vendorsCarousel = document.querySelector('.vendors-carousel');
    if (!vendorsCarousel) return;

    const filtered = currentCategory === 'all' ? vendors : vendors.filter(v => (v.category || '').toLowerCase() === currentCategory);

    vendorsCarousel.innerHTML = filtered.map(vendor => `
        <div class="vendor-card ${vendor.category}">
            <div class="vendor-image">
                ${vendor.image ? `<img src="${vendor.image}" alt="${vendor.name}">` : `<div style="width:100%;height:100%;background:linear-gradient(135deg,rgba(154,39,42,0.15),rgba(44,62,80,0.15));display:flex;align-items:center;justify-content:center;color:#9A272A;font-size:2rem;font-weight:700;">${vendor.name.charAt(0)}</div>`}
                <div class="vendor-category">${vendor.category}</div>
            </div>
            <div class="vendor-info">
                <h3>${vendor.name}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${vendor.location}</p>
                <div class="vendor-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${vendor.rating || '—'}</span>
                        ${vendor.reviews ? `<span class="reviews">(${vendor.reviews} reviews)</span>` : ''}
                    </div>
                    <div class="capacity">
                        <i class="fas fa-users"></i>
                        <span>${vendor.capacity || '—'}</span>
                    </div>
                </div>
                <div class="vendor-footer">
                    <div class="price">${vendor.price}</div>
                    <a href="venue-detail.html?id=${vendor.id}" class="btn btn-outline" ${!vendor.isApi ? 'style="pointer-events:none;opacity:0.5;"' : ''}>View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

let carouselPosition = 0;

function moveCarousel(direction) {
    const vendorsCarousel = document.querySelector('.vendors-carousel');
    if (!vendorsCarousel) return;
    const card = vendorsCarousel.querySelector('.vendor-card');
    if (!card) return;

    const cardWidth = card.offsetWidth + 24;
    const containerWidth = vendorsCarousel.parentElement.offsetWidth;
    const maxPosition = vendorsCarousel.scrollWidth - containerWidth;

    if (direction === 'next') {
        carouselPosition = Math.min(carouselPosition + cardWidth, maxPosition);
    } else {
        carouselPosition = Math.max(carouselPosition - cardWidth, 0);
    }

    vendorsCarousel.style.transform = `translateX(-${carouselPosition}px)`;
}
