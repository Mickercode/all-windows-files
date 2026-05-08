// Admin Dashboard JS
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('tofimotia_token');
  const user = JSON.parse(localStorage.getItem('tofimotia_user') || 'null');

  if (!token || !user) { window.location.href = 'signin.html'; return; }
  if (user.role !== 'ADMIN') { window.location.href = 'dashboard.html'; return; }

  document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
  document.getElementById('userAvatar').textContent = user.firstName.charAt(0);

  setupMobileMenu();

  document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('tofimotia_token');
    localStorage.removeItem('tofimotia_user');
    window.location.href = 'index.html';
  });

  loadAdminData();
});

async function loadAdminData() {
  const headers = authHeaders();

  try {
    const [usersRes, revenueRes, bookingsRes, growthRes] = await Promise.allSettled([
      fetch('http://localhost:8080/api/v1/admin/management/users', { headers }),
      fetch('http://localhost:8080/api/v1/admin/analytics/revenue', { headers }),
      fetch('http://localhost:8080/api/v1/admin/analytics/bookings', { headers }),
      fetch('http://localhost:8080/api/v1/admin/analytics/user-growth', { headers }),
    ]);

    // Users
    if (usersRes.status === 'fulfilled' && usersRes.value.ok) {
      const data = (await usersRes.value.json()).data || {};
      const users = data.users || [];
      document.getElementById('statTotalUsers').textContent = data.total || users.length;
      renderUsersTable(users);
    }

    // Revenue
    if (revenueRes.status === 'fulfilled' && revenueRes.value.ok) {
      const rev = (await revenueRes.value.json()).data || {};
      document.getElementById('statTotalRevenue').innerHTML = `&#8358;${(rev.totalRevenue || 0).toLocaleString()}`;
    }

    // Bookings
    if (bookingsRes.status === 'fulfilled' && bookingsRes.value.ok) {
      const stats = (await bookingsRes.value.json()).data || {};
      document.getElementById('statTotalBookings').textContent = stats.total || 0;
      document.getElementById('statConfirmedBookings').textContent = stats.confirmed || 0;
      document.getElementById('statPendingBookings').textContent = stats.pending || 0;
      document.getElementById('statCancelledBookings').textContent = stats.cancelled || 0;
    }

    // User Growth
    if (growthRes.status === 'fulfilled' && growthRes.value.ok) {
      const growth = (await growthRes.value.json()).data || {};
      document.getElementById('statTotalVenues').textContent = growth.total || 0;
    }
  } catch (err) {
    console.error('Failed to load admin data:', err);
  }
}

function renderUsersTable(users) {
  const tbody = document.getElementById('usersTableBody');
  const empty = document.getElementById('usersEmpty');

  if (users.length === 0) {
    empty.innerHTML = '<p>No users found</p>';
    return;
  }

  empty.style.display = 'none';
  tbody.innerHTML = users.slice(0, 10).map(u => `
    <tr>
      <td style="font-weight: 500;">${u.firstName} ${u.lastName}</td>
      <td>${u.email}</td>
      <td><span class="booking-status ${u.role === 'ADMIN' ? 'cancelled' : u.role === 'VENDOR' ? 'pending' : 'confirmed'}">${u.role}</span></td>
      <td>${formatDate(u.createdAt)}</td>
    </tr>
  `).join('');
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

function setupMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  btn.addEventListener('click', () => { sidebar.classList.toggle('open'); overlay.classList.toggle('open'); });
  overlay.addEventListener('click', () => { sidebar.classList.remove('open'); overlay.classList.remove('open'); });
}
