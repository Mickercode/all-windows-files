// User Dashboard JS
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('tofimotia_token');
  const user = JSON.parse(localStorage.getItem('tofimotia_user') || 'null');

  // Redirect if not logged in
  if (!token || !user) {
    window.location.href = 'signin.html';
    return;
  }

  // Redirect vendors/admins to their dashboards
  if (user.role === 'VENDOR') { window.location.href = 'vendor-dashboard.html'; return; }
  if (user.role === 'ADMIN') { window.location.href = 'admin-dashboard.html'; return; }

  // Set user info in sidebar
  document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
  document.getElementById('userAvatar').textContent = user.firstName.charAt(0);

  // Mobile menu
  setupMobileMenu();

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('tofimotia_token');
    localStorage.removeItem('tofimotia_user');
    window.location.href = 'index.html';
  });

  // Load dashboard data
  loadDashboardData();
  loadNotifications();
});

async function loadDashboardData() {
  try {
    const [bookingsRes, paymentsRes] = await Promise.allSettled([
      fetch('http://localhost:8080/api/v1/bookings/my-bookings', { headers: authHeaders() }),
      fetch('http://localhost:8080/api/v1/payments/my-payments', { headers: authHeaders() }),
    ]);

    if (bookingsRes.status === 'fulfilled' && bookingsRes.value.ok) {
      const bookings = (await bookingsRes.value.json()).data || [];
      document.getElementById('statBookings').textContent = bookings.length;
      document.getElementById('statConfirmed').textContent = bookings.filter(b => b.status === 'CONFIRMED').length;
      document.getElementById('statPending').textContent = bookings.filter(b => b.status === 'PENDING').length;
      renderUpcomingBookings(bookings);
    }

    if (paymentsRes.status === 'fulfilled' && paymentsRes.value.ok) {
      const payments = (await paymentsRes.value.json()).data || [];
      renderPayments(payments);
    }
  } catch (err) {
    console.error('Failed to load dashboard data:', err);
  }
}

function renderUpcomingBookings(bookings) {
  const container = document.getElementById('upcomingBookings');
  const upcoming = bookings
    .filter(b => b.status !== 'CANCELLED' && new Date(b.startDatetime) > new Date())
    .sort((a, b) => new Date(a.startDatetime) - new Date(b.startDatetime))
    .slice(0, 5);

  if (upcoming.length === 0) return;

  container.innerHTML = upcoming.map(b => `
    <div class="booking-item">
      <div class="booking-image"></div>
      <div class="booking-info">
        <div class="booking-venue">${b.venue?.name || 'Venue'}</div>
        <div class="booking-date">${formatDate(b.startDatetime)} &mdash; ${formatTime(b.startDatetime)} to ${formatTime(b.endDatetime)}</div>
      </div>
      <span class="booking-status ${b.status.toLowerCase()}">${b.status}</span>
    </div>
  `).join('');
}

function renderPayments(payments) {
  const container = document.getElementById('recentPayments');
  if (payments.length === 0) return;

  container.innerHTML = `
    <table class="dashboard-table">
      <thead><tr><th>Reference</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
      <tbody>
        ${payments.slice(0, 5).map(p => `
          <tr>
            <td style="font-family: monospace; font-size: 0.75rem;">${p.reference || '—'}</td>
            <td>&#8358;${parseFloat(p.amount).toLocaleString()}</td>
            <td><span class="booking-status ${p.status === 'COMPLETED' ? 'confirmed' : p.status === 'PENDING' ? 'pending' : 'cancelled'}">${p.status}</span></td>
            <td>${formatDate(p.createdAt)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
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
    const notifs = data.data?.notifications || [];
    const unread = data.data?.unreadCount || 0;

    // Update notification dot
    const dot = document.querySelector('.notification-dot');
    if (dot) dot.style.display = unread > 0 ? 'block' : 'none';

    // Update activity feed
    const activityContainer = document.getElementById('recentActivity');
    if (notifs.length > 0 && activityContainer) {
      activityContainer.innerHTML = notifs.slice(0, 5).map(n => `
        <div class="activity-item" style="${n.read ? '' : 'background: rgba(154,39,42,0.03); border-radius: 4px; padding: 0.5rem;'}">
          <div class="activity-dot ${n.type.includes('success') || n.type.includes('confirmed') ? 'success' : n.type.includes('fail') || n.type.includes('cancel') ? 'warning' : 'accent'}"></div>
          <div>
            <div class="activity-text">${n.message}</div>
            <div class="activity-time">${timeAgo(n.createdAt)}</div>
          </div>
        </div>
      `).join('');
    }

    // Update stat for reviews
    const reviewRes = await fetch('http://localhost:8080/api/v1/reviews/my-reviews', { headers: authHeaders() });
    if (reviewRes.ok) {
      const reviewData = await reviewRes.json();
      document.getElementById('statReviews').textContent = (reviewData.data || []).length;
    }
  } catch (err) {
    console.error('Failed to load notifications:', err);
  }
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function setupMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  btn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
}
