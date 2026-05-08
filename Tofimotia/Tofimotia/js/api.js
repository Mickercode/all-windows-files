// Tofimotia API Client
const API_BASE = 'http://localhost:8080/api/v1';

const api = {
  getToken() {
    return localStorage.getItem('tofimotia_token');
  },

  getUser() {
    const user = localStorage.getItem('tofimotia_user');
    return user ? JSON.parse(user) : null;
  },

  setAuth(token, user) {
    localStorage.setItem('tofimotia_token', token);
    localStorage.setItem('tofimotia_user', JSON.stringify(user));
  },

  clearAuth() {
    localStorage.removeItem('tofimotia_token');
    localStorage.removeItem('tofimotia_user');
  },

  async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Request failed');
    }
    return data;
  },

  // Auth
  async register(body) {
    const data = await this.request('/auth/register', { method: 'POST', body: JSON.stringify(body) });
    this.setAuth(data.data.token, data.data.user);
    return data.data;
  },

  async login(body) {
    const data = await this.request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
    this.setAuth(data.data.token, data.data.user);
    return data.data;
  },

  async refreshToken() {
    const data = await this.request('/auth/refresh-token', { method: 'POST' });
    this.setAuth(data.data.token, data.data.user);
    return data.data;
  },

  logout() {
    this.clearAuth();
    window.location.href = 'index.html';
  },

  // Users
  getProfile: () => api.request('/users/profile'),
  updateProfile: (body) => api.request('/users/profile', { method: 'PUT', body: JSON.stringify(body) }),
  getPreferences: () => api.request('/users/preferences'),
  updatePreferences: (body) => api.request('/users/preferences', { method: 'PUT', body: JSON.stringify(body) }),

  // Venues
  getVenues: () => api.request('/venues'),
  getVenue: (id) => api.request(`/venues/${id}`),
  searchVenues: (params) => api.request(`/venues/search?${new URLSearchParams(params)}`),
  checkAvailability: (venueId, start, end) => api.request(`/venues/availability/${venueId}?startDatetime=${start}&endDatetime=${end}`),
  getMyVenues: () => api.request('/venues/my-venues'),
  createVenue: (body) => api.request('/venues', { method: 'POST', body: JSON.stringify(body) }),
  updateVenue: (id, body) => api.request(`/venues/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteVenue: (id) => api.request(`/venues/${id}`, { method: 'DELETE' }),

  // Bookings
  createBooking: (body) => api.request('/bookings', { method: 'POST', body: JSON.stringify(body) }),
  getMyBookings: () => api.request('/bookings/my-bookings'),
  getBooking: (id) => api.request(`/bookings/${id}`),
  getVenueBookings: (venueId) => api.request(`/bookings/venue/${venueId}`),
  updateBookingStatus: (id, status) => api.request(`/bookings/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // Payments
  initiatePayment: (body) => api.request('/payments/initiate', { method: 'POST', body: JSON.stringify(body) }),
  verifyPayment: (ref) => api.request(`/payments/verify/${ref}`),
  getMyPayments: () => api.request('/payments/my-payments'),
  getVendorPayments: () => api.request('/payments/vendor-payments'),
  refundPayment: (id, reason) => api.request(`/payments/${id}/refund`, { method: 'POST', body: JSON.stringify({ reason }) }),

  // Reviews
  createReview: (body) => api.request('/reviews', { method: 'POST', body: JSON.stringify(body) }),
  getVenueReviews: (venueId) => api.request(`/reviews/venue/${venueId}`),
  getMyReviews: () => api.request('/reviews/my-reviews'),
  deleteReview: (id) => api.request(`/reviews/${id}`, { method: 'DELETE' }),

  // Admin
  getRevenueAnalytics: () => api.request('/admin/analytics/revenue'),
  getBookingAnalytics: () => api.request('/admin/analytics/bookings'),
  getUserGrowth: () => api.request('/admin/analytics/user-growth'),
  listUsers: (params) => api.request(`/admin/management/users?${new URLSearchParams(params)}`),
  getUserDetails: (id) => api.request(`/admin/management/users/${id}`),
  updateUserRole: (id, role) => api.request(`/admin/management/users/${id}/role`, { method: 'PUT', body: JSON.stringify({ role }) }),
  getVendorApplications: () => api.request('/admin/management/vendors/applications'),
  verifyVendor: (id, status) => api.request(`/admin/management/vendors/${id}/verify`, { method: 'PUT', body: JSON.stringify({ status }) }),
  getVenueApprovals: () => api.request('/admin/management/venues/approvals'),
  toggleVenue: (id, isActive) => api.request(`/admin/management/venues/${id}/toggle`, { method: 'PUT', body: JSON.stringify({ isActive }) }),
  getSupportTickets: (params) => api.request(`/admin/support-tickets?${new URLSearchParams(params || {})}`),
  updateTicketStatus: (id, status) => api.request(`/admin/support-tickets/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  getSystemSettings: () => api.request('/admin/settings'),
  updateSetting: (key, value) => api.request(`/admin/settings/${key}`, { method: 'PUT', body: JSON.stringify({ value }) }),

  // Vendor Dashboard
  getVendorProfile: () => api.request('/vendor/profile'),
  updateVendorProfile: (body) => api.request('/vendor/profile', { method: 'PUT', body: JSON.stringify(body) }),
  getVendorRevenue: () => api.request('/vendor/analytics/revenue'),
  getVendorPerformance: () => api.request('/vendor/analytics/performance'),
  getCustomerInsights: () => api.request('/vendor/analytics/customer-insights'),
  getBookingCalendar: (start, end) => api.request(`/vendor/bookings/calendar?startDate=${start}&endDate=${end}`),
  getBookingRequests: () => api.request('/vendor/bookings/requests'),
  getBookingHistory: () => api.request('/vendor/bookings/history'),

  // Notifications
  getNotifications: () => api.request('/notifications'),
  markAllRead: () => api.request('/notifications/read-all', { method: 'PUT' }),
  markRead: (id) => api.request(`/notifications/${id}/read`, { method: 'PUT' }),
  clearNotifications: () => api.request('/notifications/clear', { method: 'DELETE' }),

  // Support Tickets
  createTicket: (body) => api.request('/tickets', { method: 'POST', body: JSON.stringify(body) }),
  getMyTickets: () => api.request('/tickets'),
  getTicket: (id) => api.request(`/tickets/${id}`),
  addTicketMessage: (id, message) => api.request(`/tickets/${id}/message`, { method: 'PUT', body: JSON.stringify({ message }) }),

  // Password Reset
  forgotPassword: (email) => api.request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
  resetPassword: (token, newPassword) => api.request('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),

  // Uploads (these use FormData, not JSON)
  async uploadVenueImage(venueId, file) {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE}/upload/venue-image/${venueId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.getToken()}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    return data;
  },

  async uploadVenueImages(venueId, files) {
    const formData = new FormData();
    for (const file of files) formData.append('images', file);
    const res = await fetch(`${API_BASE}/upload/venue-images/${venueId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.getToken()}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    return data;
  },

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    const res = await fetch(`${API_BASE}/upload/avatar`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.getToken()}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    return data;
  },
};
