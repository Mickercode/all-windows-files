// Vendor Dashboard JS
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('tofimotia_token');
  const user = JSON.parse(localStorage.getItem('tofimotia_user') || 'null');

  if (!token || !user) { window.location.href = 'vendor-signin.html'; return; }
  if (user.role === 'USER') { window.location.href = 'dashboard.html'; return; }
  if (user.role === 'ADMIN') { window.location.href = 'admin-dashboard.html'; return; }

  document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
  document.getElementById('userAvatar').textContent = user.firstName.charAt(0);

  setupMobileMenu();
  loadNotifications();

  document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('tofimotia_token');
    localStorage.removeItem('tofimotia_user');
    window.location.href = 'index.html';
  });

  loadVendorData();
});

async function loadVendorData() {
  const headers = authHeaders();

  try {
    const [venuesRes, performanceRes, revenueRes, requestsRes] = await Promise.allSettled([
      fetch('http://localhost:8080/api/v1/vendor/venues', { headers }),
      fetch('http://localhost:8080/api/v1/vendor/analytics/performance', { headers }),
      fetch('http://localhost:8080/api/v1/vendor/analytics/revenue', { headers }),
      fetch('http://localhost:8080/api/v1/vendor/bookings/requests', { headers }),
    ]);

    // Venues
    if (venuesRes.status === 'fulfilled' && venuesRes.value.ok) {
      const venues = (await venuesRes.value.json()).data || [];
      document.getElementById('statVenues').textContent = venues.length;
      renderVenues(venues);
    }

    // Performance
    if (performanceRes.status === 'fulfilled' && performanceRes.value.ok) {
      const perf = (await performanceRes.value.json()).data || {};
      document.getElementById('statTotalBookings').textContent = perf.totalBookings || 0;
      document.getElementById('statRating').textContent = perf.avgRating || '0.0';
    }

    // Revenue
    if (revenueRes.status === 'fulfilled' && revenueRes.value.ok) {
      const rev = (await revenueRes.value.json()).data || {};
      document.getElementById('statRevenue').innerHTML = `&#8358;${(rev.totalRevenue || 0).toLocaleString()}`;
    }

    // Booking Requests
    if (requestsRes.status === 'fulfilled' && requestsRes.value.ok) {
      const requests = (await requestsRes.value.json()).data || [];
      renderBookingRequests(requests);
    }
  } catch (err) {
    console.error('Failed to load vendor data:', err);
  }
}

function renderVenues(venues) {
  const container = document.getElementById('venueList');
  if (venues.length === 0) return;

  const hasImages = (v) => v.images && Array.isArray(v.images) && v.images.length > 0;

  container.innerHTML = `<div class="venue-grid">${venues.slice(0, 4).map(v => `
    <div class="venue-manage-card">
      <div class="venue-manage-image">
        ${hasImages(v)
          ? `<img src="${v.images[0]}" alt="${v.name}">`
          : `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(154,39,42,0.08),rgba(44,62,80,0.08));cursor:pointer;" onclick="document.getElementById('upload-${v.id}').click()">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span style="font-size:0.75rem;color:#A3A3A3;margin-top:0.5rem;">Upload Image</span>
            </div>`
        }
        <input type="file" id="upload-${v.id}" accept="image/*" style="display:none;" onchange="uploadVenueImage(${v.id}, this.files[0])">
        <span class="venue-active-badge">${v.isActive ? 'Active' : 'Inactive'}</span>
      </div>
      <div class="venue-manage-body">
        <div class="venue-manage-name">${v.name}</div>
        <div class="venue-manage-location">${v.location}</div>
        <div class="venue-manage-stats">
          <div class="venue-manage-stat">Capacity: <span>${v.capacity}</span></div>
          <div class="venue-manage-stat">&#8358;<span>${parseFloat(v.pricePerHour).toLocaleString()}</span>/hr</div>
        </div>
      </div>
      <div class="venue-manage-actions">
        <label for="upload-${v.id}" class="btn-dashboard outline" style="font-size: 0.75rem; padding: 0.3rem; cursor: pointer; text-align: center;">Upload Photo</label>
        <a href="venue-detail.html?id=${v.id}" class="btn-dashboard primary" style="font-size: 0.75rem; padding: 0.3rem; text-align: center;">View Details</a>
      </div>
    </div>
  `).join('')}</div>`;
}

async function uploadVenueImage(venueId, file) {
  if (!file) return;
  const formData = new FormData();
  formData.append('image', file);

  try {
    const res = await fetch(`http://localhost:8080/api/v1/upload/venue-image/${venueId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('tofimotia_token')}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    // Reload venues to show the new image
    loadVendorData();
  } catch (err) {
    alert('Image upload failed: ' + err.message);
  }
}

function renderBookingRequests(requests) {
  const container = document.getElementById('bookingRequests');
  if (requests.length === 0) return;

  container.innerHTML = requests.slice(0, 5).map(b => `
    <div class="booking-item">
      <div class="booking-image"></div>
      <div class="booking-info">
        <div class="booking-venue">${b.customer?.firstName || ''} ${b.customer?.lastName || ''}</div>
        <div class="booking-date">${formatDate(b.startDatetime)} &mdash; ${formatTime(b.startDatetime)} to ${formatTime(b.endDatetime)}</div>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn-dashboard primary" style="font-size: 0.7rem; padding: 0.3rem 0.6rem;" onclick="handleBooking(${b.id}, 'CONFIRMED')">Accept</button>
        <button class="btn-dashboard outline" style="font-size: 0.7rem; padding: 0.3rem 0.6rem;" onclick="handleBooking(${b.id}, 'CANCELLED')">Decline</button>
      </div>
    </div>
  `).join('');
}

async function handleBooking(id, status) {
  try {
    await fetch(`http://localhost:8080/api/v1/bookings/${id}/status`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    loadVendorData();
  } catch (err) {
    console.error('Failed to update booking:', err);
  }
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('tofimotia_token')}`,
  };
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });
}

async function loadNotifications() {
  try {
    const res = await fetch('http://localhost:8080/api/v1/notifications', { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    const unread = data.data?.unreadCount || 0;
    const dot = document.querySelector('.notification-dot');
    if (dot) dot.style.display = unread > 0 ? 'block' : 'none';
  } catch (err) { /* silent */ }
}

function setupMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  btn.addEventListener('click', () => { sidebar.classList.toggle('open'); overlay.classList.toggle('open'); });
  overlay.addEventListener('click', () => { sidebar.classList.remove('open'); overlay.classList.remove('open'); });
}
