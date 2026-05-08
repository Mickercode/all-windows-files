document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
    const dropdownBtns = document.querySelectorAll('.mobile-dropbtn');
    const dropdowns = document.querySelectorAll('.dropdown');

    // ============ AUTH STATE ============
    const token = localStorage.getItem('tofimotia_token');
    const user = JSON.parse(localStorage.getItem('tofimotia_user') || 'null');

    if (token && user) {
        // Logged in — show user menu, hide auth buttons
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.getElementById('userMenu');
        const mobileAuthButtons = document.getElementById('mobileAuthButtons');
        const mobileUserMenu = document.getElementById('mobileUserMenu');

        if (authButtons) authButtons.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        if (mobileAuthButtons) mobileAuthButtons.style.display = 'none';
        if (mobileUserMenu) mobileUserMenu.style.display = 'flex';

        // Set dashboard link based on role
        let dashboardUrl = 'dashboard.html';
        if (user.role === 'VENDOR') dashboardUrl = 'vendor-dashboard.html';
        if (user.role === 'ADMIN') dashboardUrl = 'admin-dashboard.html';

        const dashLink = document.getElementById('headerDashboardLink');
        const mobileDashLink = document.getElementById('mobileDashboardLink');
        if (dashLink) dashLink.href = dashboardUrl;
        if (mobileDashLink) mobileDashLink.href = dashboardUrl;

        // Logout handlers
        function logout(e) {
            e.preventDefault();
            localStorage.removeItem('tofimotia_token');
            localStorage.removeItem('tofimotia_user');
            window.location.href = 'index.html';
        }

        const logoutBtn = document.getElementById('headerLogoutBtn');
        const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
        if (logoutBtn) logoutBtn.addEventListener('click', logout);
        if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', logout);
    }

    // ============ MOBILE MENU ============
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('.mobile-menu') &&
                !e.target.closest('.mobile-menu-btn') &&
                mobileMenu.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Handle mobile dropdowns
    dropdownBtns.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdown = mobileDropdowns[index];
            mobileDropdowns.forEach((d, i) => {
                if (i !== index) d.classList.remove('active');
            });
            dropdown.classList.toggle('active');
        });
    });

    // Set active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Header transparency on home/about
    if (header && (currentPath === 'index.html' || currentPath === 'about.html' || currentPath === '')) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(8px)';
            } else {
                header.style.background = 'transparent';
                header.style.backdropFilter = 'none';
            }
        });

        if (window.scrollY <= 50) {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
        }
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1023 && mobileMenu) {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Handle dropdowns on mobile
    dropdowns.forEach(dropdown => {
        const dropdownBtn = dropdown.querySelector('.dropbtn');
        if (dropdownBtn && window.innerWidth <= 1023) {
            dropdownBtn.addEventListener('click', function(e) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    });
});
