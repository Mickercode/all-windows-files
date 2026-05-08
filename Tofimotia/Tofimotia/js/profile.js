// Profile Settings JS
const API_BASE = 'http://localhost:8080/api/v1';

document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('tofimotia_token');
  if (!token) { window.location.href = 'signin.html'; return; }

  loadProfile();
  setupForms();
  setupNav();
});

async function loadProfile() {
  try {
    const res = await fetch(`${API_BASE}/users/profile`, { headers: authHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    const user = data.data;
    document.getElementById('firstName').value = user.firstName || '';
    document.getElementById('lastName').value = user.lastName || '';
    document.getElementById('profilePhone').value = user.phone || '';
    document.getElementById('profileName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('profileEmail').textContent = user.email;
    // Show avatar image or letter
    const avatarEl = document.getElementById('avatarLetter');
    if (user.profileData?.avatar) {
      avatarEl.innerHTML = `<img src="${user.profileData.avatar}" alt="${user.firstName}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
    } else {
      avatarEl.textContent = user.firstName.charAt(0);
    }

    // Load preferences
    const prefRes = await fetch(`${API_BASE}/users/preferences`, { headers: authHeaders() });
    if (prefRes.ok) {
      const prefData = await prefRes.json();
      const prefs = prefData.data || {};
      if (prefs.emailNotifications !== undefined) document.getElementById('prefEmailNotif').checked = prefs.emailNotifications;
      if (prefs.promotionalEmails !== undefined) document.getElementById('prefPromo').checked = prefs.promotionalEmails;
      if (prefs.bookingReminders !== undefined) document.getElementById('prefReminder').checked = prefs.bookingReminders;
    }
  } catch (err) {
    showAlert('error', 'Failed to load profile');
  }
}

function setupAvatarUpload() {
  const avatarInput = document.getElementById('avatarInput');
  if (avatarInput) {
    avatarInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('avatar', file);

      try {
        showAlert('warning', 'Uploading avatar...');
        const res = await fetch(`${API_BASE}/upload/avatar`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${localStorage.getItem('tofimotia_token')}` },
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Upload failed');

        const avatarEl = document.getElementById('avatarLetter');
        avatarEl.innerHTML = `<img src="${data.data.url}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
        showAlert('success', 'Avatar updated!');
      } catch (err) {
        showAlert('error', 'Avatar upload failed: ' + err.message);
      }
    });
  }
}

function setupForms() {
  setupAvatarUpload();
  // Profile form
  document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Saving...';
    btn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/users/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({
          firstName: document.getElementById('firstName').value,
          lastName: document.getElementById('lastName').value,
          phone: document.getElementById('profilePhone').value,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      // Update localStorage
      const user = JSON.parse(localStorage.getItem('tofimotia_user'));
      user.firstName = data.data.firstName;
      user.lastName = data.data.lastName;
      localStorage.setItem('tofimotia_user', JSON.stringify(user));

      showAlert('success', 'Profile updated successfully');
    } catch (err) {
      showAlert('error', err.message);
    } finally {
      btn.textContent = 'Save Changes';
      btn.disabled = false;
    }
  });

  // Password form
  document.getElementById('passwordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPw = document.getElementById('newPassword').value;
    const confirmPw = document.getElementById('confirmNewPassword').value;

    if (newPw !== confirmPw) {
      showAlert('error', 'Passwords do not match');
      return;
    }

    showAlert('warning', 'Password change is not yet supported by the backend');
  });

  // Preferences form
  document.getElementById('preferencesForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Saving...';
    btn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/users/preferences`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({
          emailNotifications: document.getElementById('prefEmailNotif').checked,
          promotionalEmails: document.getElementById('prefPromo').checked,
          bookingReminders: document.getElementById('prefReminder').checked,
        }),
      });
      if (!res.ok) throw new Error('Failed to save preferences');
      showAlert('success', 'Preferences updated');
    } catch (err) {
      showAlert('error', err.message);
    } finally {
      btn.textContent = 'Save Preferences';
      btn.disabled = false;
    }
  });
}

function setupNav() {
  document.querySelectorAll('.profile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      document.querySelectorAll('.profile-nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

function showAlert(type, message) {
  const container = document.getElementById('profileAlert');
  container.innerHTML = `<div class="alert ${type}">${message}</div>`;
  setTimeout(() => { container.innerHTML = ''; }, 4000);
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('tofimotia_token')}`,
  };
}
