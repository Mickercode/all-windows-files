// Venue Detail Page JS
const API_BASE = 'http://localhost:8080/api/v1';
let venueData = null;

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const venueId = params.get('id');

  if (!venueId) {
    window.location.href = 'browse-vendors.html';
    return;
  }

  loadVenue(venueId);
  setupBookingForm(venueId);
});

async function loadVenue(id) {
  try {
    const res = await fetch(`${API_BASE}/venues/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    venueData = data.data;
    renderVenue(venueData);
    loadReviews(id);
  } catch (err) {
    document.querySelector('.venue-gallery-placeholder').textContent = 'Venue not found';
  }
}

function renderVenue(v) {
  document.title = `${v.name} — Tofimotia`;
  document.getElementById('breadcrumbName').textContent = v.name;
  document.getElementById('venueName').textContent = v.name;
  document.getElementById('venueLocation').querySelector('span').textContent = v.location;
  document.getElementById('venueDescription').textContent = v.description || 'No description available.';
  document.getElementById('venuePrice').innerHTML = `&#8358;${parseFloat(v.pricePerHour).toLocaleString()} <span>/ hour</span>`;

  // Gallery
  const gallery = document.getElementById('venueGallery');
  if (v.images && v.images.length > 0) {
    gallery.innerHTML = `<img src="${v.images[0]}" alt="${v.name}">`;
  }

  // Meta
  const meta = document.getElementById('venueMeta');
  meta.innerHTML = `
    <div class="venue-meta-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
      Capacity: <strong>${v.capacity}</strong>
    </div>
    <div class="venue-meta-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      &#8358;${parseFloat(v.pricePerHour).toLocaleString()}/hr
    </div>
    <div class="venue-meta-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      Vendor: <strong>${v.vendor?.firstName || ''} ${v.vendor?.lastName || ''}</strong>
    </div>
  `;

  // Amenities
  if (v.amenities && Array.isArray(v.amenities) && v.amenities.length > 0) {
    document.getElementById('amenitiesSection').style.display = 'block';
    document.getElementById('amenitiesList').innerHTML = v.amenities
      .map(a => `<span class="amenity-tag">${a}</span>`).join('');
  }
}

async function loadReviews(venueId) {
  try {
    const res = await fetch(`${API_BASE}/reviews/venue/${venueId}`);
    const data = await res.json();
    if (!res.ok) return;

    const reviews = data.data || [];
    if (reviews.length === 0) return;

    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    document.getElementById('venueRating').innerHTML = `
      <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      <span>${avg.toFixed(1)} (${reviews.length} review${reviews.length > 1 ? 's' : ''})</span>
    `;

    document.getElementById('reviewsList').innerHTML = reviews.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="review-author">
            <div class="review-avatar">${(r.user?.firstName || 'U').charAt(0)}</div>
            <div>
              <div class="review-author-name">${r.user?.firstName || ''} ${r.user?.lastName || ''}</div>
              <div class="review-date">${new Date(r.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            </div>
          </div>
          <div class="review-stars">${renderStars(r.rating)}</div>
        </div>
        <p class="review-comment">${r.comment || ''}</p>
      </div>
    `).join('');
  } catch (err) {
    console.error('Failed to load reviews:', err);
  }
}

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<svg viewBox="0 0 24 24" class="${i < rating ? '' : 'empty'}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  ).join('');
}

function setupBookingForm(venueId) {
  const form = document.getElementById('bookingForm');
  const dateInput = document.getElementById('bookDate');
  const startInput = document.getElementById('bookStart');
  const endInput = document.getElementById('bookEnd');
  const bookBtn = document.getElementById('bookBtn');

  // Set minimum date to today
  dateInput.min = new Date().toISOString().split('T')[0];

  // Update summary on input change
  [dateInput, startInput, endInput].forEach(el => el.addEventListener('change', updateSummary));

  function updateSummary() {
    if (!dateInput.value || !startInput.value || !endInput.value || !venueData) return;

    const start = new Date(`${dateInput.value}T${startInput.value}`);
    const end = new Date(`${dateInput.value}T${endInput.value}`);
    const hours = Math.ceil((end - start) / (1000 * 60 * 60));

    if (hours <= 0) {
      bookBtn.textContent = 'End time must be after start time';
      bookBtn.disabled = true;
      document.getElementById('bookingSummary').style.display = 'none';
      return;
    }

    const rate = parseFloat(venueData.pricePerHour);
    const total = rate * hours;

    document.getElementById('summaryDuration').textContent = `${hours} hour${hours > 1 ? 's' : ''}`;
    document.getElementById('summaryRate').textContent = `\u20A6${rate.toLocaleString()}/hr`;
    document.getElementById('summaryTotal').textContent = `\u20A6${total.toLocaleString()}`;
    document.getElementById('bookingSummary').style.display = 'block';

    bookBtn.textContent = `Book Now — \u20A6${total.toLocaleString()}`;
    bookBtn.disabled = false;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('tofimotia_token');
    if (!token) {
      window.location.href = `signin.html?redirect=venue-detail.html?id=${venueId}`;
      return;
    }

    bookBtn.textContent = 'Booking...';
    bookBtn.disabled = true;

    try {
      const startDatetime = `${dateInput.value}T${startInput.value}:00`;
      const endDatetime = `${dateInput.value}T${endInput.value}:00`;

      // Create booking
      const bookRes = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          venueId: parseInt(venueId),
          startDatetime,
          endDatetime,
          specialRequests: document.getElementById('bookRequests').value || null,
        }),
      });

      const bookData = await bookRes.json();
      if (!bookRes.ok) throw new Error(bookData.message);

      // Initiate payment
      const payRes = await fetch(`${API_BASE}/payments/initiate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          bookingId: bookData.data.id,
          paymentMethod: 'MOCK_PAYMENT',
        }),
      });

      const payData = await payRes.json();
      if (!payRes.ok) throw new Error(payData.message);

      const result = document.getElementById('bookingResult');
      const isSuccess = payData.data.status === 'COMPLETED';

      form.style.display = 'none';
      result.style.display = 'block';
      result.innerHTML = `
        <div class="alert ${isSuccess ? 'success' : 'error'}">
          ${isSuccess ? 'Booking confirmed! Payment successful.' : 'Payment failed. Please try again.'}
        </div>
        <p style="font-size: 0.8rem; color: #737373; margin-top: 0.5rem;">
          Reference: ${payData.data.reference || '—'}
        </p>
        <a href="dashboard.html" class="btn-page primary" style="width: 100%; text-align: center; margin-top: 1rem; display: block;">
          Go to Dashboard
        </a>
      `;
    } catch (err) {
      bookBtn.textContent = 'Try Again';
      bookBtn.disabled = false;
      const result = document.getElementById('bookingResult');
      result.style.display = 'block';
      result.innerHTML = `<div class="alert error">${err.message}</div>`;
    }
  });
}
