/* ============================================
   EXTENDED INTERIORS - Admin Panel JavaScript
   ============================================ */

// --- Default Portfolio Data ---
const DEFAULT_PROJECTS = [
  {
    id: 1,
    name: 'The Lekki Penthouse',
    category: 'luxury',
    location: 'Lekki Phase 1, Lagos',
    description: 'A breathtaking penthouse transformation with panoramic views of the Lagos lagoon.',
    scope: 'Full Interior Design, Furniture Sourcing, Turnkey Execution',
    client: 'Private Homeowner',
    size: '450 sqm',
    duration: '5 Months',
    status: 'published',
    featured: true,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80'
    ],
    dateAdded: '2025-08-15'
  },
  {
    id: 2,
    name: 'Sterling Finance HQ',
    category: 'commercial',
    location: 'Victoria Island, Lagos',
    description: 'Corporate workspace redesign for a leading financial services firm.',
    scope: 'Interior Design, Space Planning',
    client: 'Sterling Finance Ltd',
    size: '800 sqm',
    duration: '4 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'],
    dateAdded: '2025-06-20'
  },
  {
    id: 3,
    name: 'Ikoyi Family Home',
    category: 'residential',
    location: 'Ikoyi, Lagos',
    description: 'Contemporary family living with warm, inviting spaces designed for everyday luxury.',
    scope: 'Interior Design, Furniture Sourcing',
    client: 'Private Homeowner',
    size: '350 sqm',
    duration: '3 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80'],
    dateAdded: '2025-05-10'
  },
  {
    id: 4,
    name: 'Banana Island Villa',
    category: 'residential',
    location: 'Banana Island, Lagos',
    description: 'Bespoke villa interiors blending modern luxury with cultural elements.',
    scope: 'Turnkey Execution',
    client: 'Private Homeowner',
    size: '600 sqm',
    duration: '6 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'],
    dateAdded: '2025-04-22'
  },
  {
    id: 5,
    name: 'Azure Hotel Lobby',
    category: 'commercial',
    location: 'Victoria Island, Lagos',
    description: 'Five-star hospitality design creating an unforgettable first impression.',
    scope: 'Interior Design, Furniture Sourcing, Turnkey Execution',
    client: 'Azure Hotels Group',
    size: '1200 sqm',
    duration: '8 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80'],
    dateAdded: '2025-03-15'
  },
  {
    id: 6,
    name: 'The Gold Suite',
    category: 'luxury',
    location: 'Lekki, Lagos',
    description: 'Opulent master bedroom suite with custom gold accents and premium finishes.',
    scope: 'Interior Design, Furniture Sourcing',
    client: 'Private Homeowner',
    size: '80 sqm',
    duration: '2 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80'],
    dateAdded: '2025-02-28'
  },
  {
    id: 7,
    name: 'Ajah Smart Home',
    category: 'residential',
    location: 'Ajah, Lagos',
    description: 'Tech-integrated modern living with smart home automation throughout.',
    scope: 'Interior Design, Space Planning, Turnkey Execution',
    client: 'Private Homeowner',
    size: '280 sqm',
    duration: '4 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&q=80'],
    dateAdded: '2025-01-18'
  },
  {
    id: 8,
    name: 'Yaba Tech Hub',
    category: 'commercial',
    location: 'Yaba, Lagos',
    description: 'Creative co-working space designed to inspire innovation and collaboration.',
    scope: 'Space Planning, Interior Design',
    client: 'TechHub Nigeria',
    size: '500 sqm',
    duration: '3 Months',
    status: 'published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80'],
    dateAdded: '2024-12-05'
  },
  {
    id: 9,
    name: 'The Oceanview Estate',
    category: 'luxury',
    location: 'Lekki, Lagos',
    description: 'Waterfront luxury living with floor-to-ceiling ocean views.',
    scope: 'Full Interior Design, Turnkey Execution',
    client: 'Private Homeowner',
    size: '520 sqm',
    duration: '7 Months',
    status: 'draft',
    featured: false,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80'],
    dateAdded: '2024-11-20'
  }
];

// --- Storage Helper ---
function getProjects() {
  const stored = localStorage.getItem('ei_projects');
  if (!stored) {
    localStorage.setItem('ei_projects', JSON.stringify(DEFAULT_PROJECTS));
    return DEFAULT_PROJECTS;
  }
  return JSON.parse(stored);
}

function saveProjects(projects) {
  localStorage.setItem('ei_projects', JSON.stringify(projects));
}

function getNextId() {
  const projects = getProjects();
  return projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
}

// --- Toast Notification ---
function showToast(message, type = 'success') {
  const existing = document.querySelector('.admin-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `admin-toast ${type}`;
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      ${type === 'success'
        ? '<polyline points="20 6 9 17 4 12"></polyline>'
        : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'}
    </svg>
    ${message}
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// --- Render Projects Table ---
function renderProjectsTable(filter = 'all', search = '') {
  const projects = getProjects();
  const tbody = document.getElementById('projects-tbody');
  if (!tbody) return;

  let filtered = projects;

  if (filter !== 'all') {
    filtered = filtered.filter(p => p.category === filter);
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="admin-empty">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
            <h3>No projects found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(project => `
    <tr data-id="${project.id}">
      <td>
        <div class="table-project-info">
          <div class="table-project-thumb">
            <img src="${project.image}" alt="${project.name}">
          </div>
          <div>
            <div class="table-project-name">${project.name}</div>
            <div class="table-project-location">${project.location}</div>
          </div>
        </div>
      </td>
      <td><span class="table-badge badge-${project.category}">${project.category}</span></td>
      <td>${project.client || '-'}</td>
      <td><span class="table-badge badge-${project.status}">${project.status}</span></td>
      <td>${project.dateAdded}</td>
      <td>
        <div class="table-actions">
          <button class="table-action-btn" onclick="editProject(${project.id})" title="Edit">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="table-action-btn ${project.status === 'published' ? '' : 'publish'}" onclick="toggleStatus(${project.id})" title="${project.status === 'published' ? 'Unpublish' : 'Publish'}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${project.status === 'published'
              ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'
              : '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>'
            }</svg>
          </button>
          <button class="table-action-btn delete" onclick="deleteProject(${project.id})" title="Delete">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  // Update stats
  updateStats();
}

// --- Update Dashboard Stats ---
function updateStats() {
  const projects = getProjects();
  const totalEl = document.getElementById('stat-total');
  const publishedEl = document.getElementById('stat-published');
  const draftEl = document.getElementById('stat-drafts');
  const categoriesEl = document.getElementById('stat-categories');

  if (totalEl) totalEl.textContent = projects.length;
  if (publishedEl) publishedEl.textContent = projects.filter(p => p.status === 'published').length;
  if (draftEl) draftEl.textContent = projects.filter(p => p.status === 'draft').length;
  if (categoriesEl) {
    const cats = new Set(projects.map(p => p.category));
    categoriesEl.textContent = cats.size;
  }
}

// --- Modal Controls ---
function openModal() {
  document.getElementById('project-modal').classList.add('active');
}

function closeModal() {
  document.getElementById('project-modal').classList.remove('active');
  document.getElementById('project-form').reset();
  document.getElementById('modal-title').textContent = 'Add New Project';
  document.getElementById('editing-id').value = '';
  document.getElementById('image-preview-container').innerHTML = '';
}

// --- Add New Project ---
function openAddModal() {
  closeModal(); // Reset
  document.getElementById('modal-title').textContent = 'Add New Project';
  document.getElementById('project-status').value = 'draft';
  openModal();
}

// --- Edit Project ---
function editProject(id) {
  const projects = getProjects();
  const project = projects.find(p => p.id === id);
  if (!project) return;

  document.getElementById('modal-title').textContent = 'Edit Project';
  document.getElementById('editing-id').value = id;
  document.getElementById('project-name').value = project.name;
  document.getElementById('project-category').value = project.category;
  document.getElementById('project-location').value = project.location;
  document.getElementById('project-client').value = project.client || '';
  document.getElementById('project-size').value = project.size || '';
  document.getElementById('project-duration').value = project.duration || '';
  document.getElementById('project-scope').value = project.scope || '';
  document.getElementById('project-description').value = project.description;
  document.getElementById('project-image-url').value = project.image;
  document.getElementById('project-status').value = project.status;
  document.getElementById('project-featured').checked = project.featured || false;

  // Show image preview
  const previewContainer = document.getElementById('image-preview-container');
  if (project.images && project.images.length > 0) {
    previewContainer.innerHTML = project.images.map((img, i) => `
      <div class="admin-image-preview-item">
        <img src="${img}" alt="Preview ${i + 1}">
      </div>
    `).join('');
  }

  openModal();
}

// --- Save Project ---
function saveProject(e) {
  e.preventDefault();

  const editingId = document.getElementById('editing-id').value;
  const projects = getProjects();

  const projectData = {
    name: document.getElementById('project-name').value.trim(),
    category: document.getElementById('project-category').value,
    location: document.getElementById('project-location').value.trim(),
    client: document.getElementById('project-client').value.trim(),
    size: document.getElementById('project-size').value.trim(),
    duration: document.getElementById('project-duration').value.trim(),
    scope: document.getElementById('project-scope').value.trim(),
    description: document.getElementById('project-description').value.trim(),
    image: document.getElementById('project-image-url').value.trim(),
    status: document.getElementById('project-status').value,
    featured: document.getElementById('project-featured').checked,
  };

  if (!projectData.name || !projectData.category || !projectData.image) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  if (editingId) {
    // Update existing
    const idx = projects.findIndex(p => p.id === parseInt(editingId));
    if (idx !== -1) {
      projects[idx] = { ...projects[idx], ...projectData };
      if (!projects[idx].images) projects[idx].images = [];
      if (!projects[idx].images.includes(projectData.image)) {
        projects[idx].images.unshift(projectData.image);
      }
    }
    showToast('Project updated successfully!');
  } else {
    // Add new
    projectData.id = getNextId();
    projectData.images = [projectData.image];
    projectData.dateAdded = new Date().toISOString().split('T')[0];
    projects.unshift(projectData);
    showToast('Project added successfully!');
  }

  saveProjects(projects);
  renderProjectsTable();
  closeModal();
}

// --- Delete Project ---
function deleteProject(id) {
  if (!confirm('Are you sure you want to delete this project? This cannot be undone.')) return;

  const projects = getProjects().filter(p => p.id !== id);
  saveProjects(projects);
  renderProjectsTable();
  showToast('Project deleted.');
}

// --- Toggle Published/Draft ---
function toggleStatus(id) {
  const projects = getProjects();
  const project = projects.find(p => p.id === id);
  if (!project) return;

  project.status = project.status === 'published' ? 'draft' : 'published';
  saveProjects(projects);
  renderProjectsTable();
  showToast(`Project ${project.status === 'published' ? 'published' : 'unpublished'}.`);
}

// --- Export Data ---
function exportData() {
  const projects = getProjects();
  const dataStr = JSON.stringify(projects, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `extended-interiors-portfolio-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Portfolio data exported!');
}

// --- Import Data ---
function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data)) {
        saveProjects(data);
        renderProjectsTable();
        showToast(`Imported ${data.length} projects successfully!`);
      } else {
        showToast('Invalid file format. Expected an array of projects.', 'error');
      }
    } catch {
      showToast('Failed to parse file. Please upload valid JSON.', 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

// ==========================================
// AUTHENTICATION
// ==========================================
// Credentials stored as SHA-256 hash for basic client-side auth
// Default: username = "admin", password = "Extended@2026"
// To change: update the hash below using: await hashCredentials('newuser', 'newpass')
const ADMIN_CREDENTIALS_HASH = 'eb064186c2230b2fb3ae7d8f2e70f074124d4d0eb5413f3c012aae28e54b079f';

async function hashCredentials(user, pass) {
  const encoder = new TextEncoder();
  const data = encoder.encode(user.toLowerCase().trim() + ':' + pass);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function adminLogin(e) {
  e.preventDefault();
  const user = document.getElementById('login-user').value;
  const pass = document.getElementById('login-pass').value;
  const errorEl = document.getElementById('login-error');

  const hash = await hashCredentials(user, pass);

  if (hash === ADMIN_CREDENTIALS_HASH) {
    // Store session
    sessionStorage.setItem('ei_admin_auth', 'true');
    sessionStorage.setItem('ei_admin_time', Date.now().toString());
    showDashboard();
    errorEl.classList.remove('show');
  } else {
    errorEl.classList.add('show');
    document.getElementById('login-pass').value = '';
    document.getElementById('login-pass').focus();
  }
}

function adminLogout() {
  sessionStorage.removeItem('ei_admin_auth');
  sessionStorage.removeItem('ei_admin_time');
  document.getElementById('admin-dashboard').style.display = 'none';
  document.getElementById('login-page').style.display = '';
  document.getElementById('login-form').reset();
  document.getElementById('login-error').classList.remove('show');
}

function checkAuth() {
  const auth = sessionStorage.getItem('ei_admin_auth');
  const time = parseInt(sessionStorage.getItem('ei_admin_time') || '0');
  // Session expires after 4 hours
  if (auth === 'true' && (Date.now() - time) < 4 * 60 * 60 * 1000) {
    return true;
  }
  sessionStorage.removeItem('ei_admin_auth');
  sessionStorage.removeItem('ei_admin_time');
  return false;
}

function showDashboard() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('admin-dashboard').style.display = '';
  renderProjectsTable();
}

// ==========================================
// MOBILE SIDEBAR
// ==========================================
function toggleSidebar() {
  const sidebar = document.getElementById('admin-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function closeSidebar() {
  const sidebar = document.getElementById('admin-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

  // --- Auth check ---
  if (checkAuth()) {
    showDashboard();
  }

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', adminLogin);
  }

  // --- Mobile sidebar ---
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

  // --- Search ---
  const searchInput = document.getElementById('project-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const filter = document.querySelector('.filter-active')?.dataset.filter || 'all';
      renderProjectsTable(filter, e.target.value);
    });
  }

  // --- Filter tabs ---
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('filter-active', 'active'));
      btn.classList.add('filter-active', 'active');
      const search = document.getElementById('project-search')?.value || '';
      renderProjectsTable(btn.dataset.filter, search);
    });
  });

  // --- Form submit ---
  const form = document.getElementById('project-form');
  if (form) {
    form.addEventListener('submit', saveProject);
  }

  // --- Close modal on overlay click ---
  const modalOverlay = document.getElementById('project-modal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // --- Escape key ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
