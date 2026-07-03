/**
 * Universal CRM Dashboard - Sidebar & Navigation
 */

const SidebarNav = {
  menuItems: [
    { section: 'Main', items: [
      { label: 'Dashboard', icon: 'fa-gauge-high', href: 'index.html', page: 'dashboard' },
      { label: 'Customers', icon: 'fa-users', href: 'customers.html', page: 'customers' },
      { label: 'Customer Profile', icon: 'fa-user-circle', href: 'customer-profile.html', page: 'customer-profile' },
      { label: 'Leads', icon: 'fa-bullseye', href: 'leads.html', page: 'leads' },
      { label: 'Employees', icon: 'fa-id-badge', href: 'employees.html', page: 'employees' }
    ]},
    { section: 'Work', items: [
      { label: 'Tasks', icon: 'fa-list-check', href: 'tasks.html', page: 'tasks' },
      { label: 'Meetings', icon: 'fa-video', href: 'meetings.html', page: 'meetings' },
      { label: 'Calendar', icon: 'fa-calendar-days', href: 'calendar.html', page: 'calendar' },
      { label: 'Reports', icon: 'fa-chart-pie', href: 'reports.html', page: 'reports' }
    ]},
    { section: 'Account', items: [
      { label: 'Notifications', icon: 'fa-bell', href: 'notifications.html', page: 'notifications' },
      { label: 'Settings', icon: 'fa-gear', href: 'settings.html', page: 'settings' },
      { label: 'Profile', icon: 'fa-user', href: 'profile.html', page: 'profile' },
      { label: 'Logout', icon: 'fa-right-from-bracket', href: 'login.html', page: 'logout' }
    ]}
  ],

  /**
   * Render sidebar HTML
   */
  renderSidebar(activePage) {
    let navHTML = '';
    this.menuItems.forEach(section => {
      navHTML += `<div class="nav-section-title">${section.section}</div>`;
      section.items.forEach(item => {
        const isActive = item.page === activePage ? 'active' : '';
        navHTML += `
          <a href="${item.href}" class="nav-item ${isActive}" aria-label="${item.label}" ${isActive ? 'aria-current="page"' : ''}>
            <i class="fa-solid ${item.icon}" aria-hidden="true"></i>
            <span class="nav-label">${item.label}</span>
          </a>`;
      });
    });
    return navHTML;
  },

  /**
   * Render top navbar HTML
   */
  renderNavbar() {
    const user = CRMData.user;
    const unreadCount = CRMData.notifications.filter(n => !n.read).length;
    const recentNotifications = CRMData.notifications.slice(0, 4);

    const notifItems = recentNotifications.map(n => `
      <div class="dropdown-item ${n.read ? '' : 'font-semibold'}" role="menuitem">
        <i class="fa-solid ${n.icon} text-primary"></i>
        <div>
          <div style="font-size:13px;font-weight:500">${n.title}</div>
          <div style="font-size:12px;color:var(--text-secondary)">${n.time}</div>
        </div>
      </div>
    `).join('');

    const isImageAvatar = user.avatar && (user.avatar.startsWith('data:image/') || user.avatar.startsWith('http'));
    const avatarStyle = isImageAvatar 
      ? `style="background-image: url(${user.avatar}); background-size: cover; background-position: center;"`
      : '';
    const avatarContent = isImageAvatar ? '' : (user.avatar || 'SM');

    return `
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu">
        <i class="fa-solid fa-bars"></i>
      </button>
      <div class="navbar-search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <input type="search" placeholder="Search customers, leads, tasks..." aria-label="Search">
      </div>
      <div class="navbar-actions">
        <div class="dropdown">
          <button class="navbar-btn notification-btn" id="notificationBtn" aria-label="Notifications" aria-expanded="false">
            <i class="fa-solid fa-bell"></i>
            ${unreadCount > 0 ? `<span class="navbar-badge count">${unreadCount}</span>` : ''}
          </button>
          <div class="dropdown-menu" id="notificationDropdown" role="menu">
            <div class="dropdown-header flex items-center justify-between">
              <span>Notifications</span>
              <a href="notifications.html" style="font-size:12px;color:var(--primary);text-decoration:none">View all</a>
            </div>
            ${notifItems}
          </div>
        </div>
        <button class="navbar-btn messages-btn" aria-label="Messages">
          <i class="fa-solid fa-envelope"></i>
          <span class="navbar-badge"></span>
        </button>
        <button class="toggle-switch" id="darkModeToggle" aria-label="Toggle dark mode" role="switch" aria-checked="false"></button>
        <div class="dropdown">
          <button class="navbar-profile" id="profileDropdownBtn" aria-label="User menu" aria-expanded="false">
            <div class="profile-avatar" ${avatarStyle}>${avatarContent}</div>
            <div class="profile-info">
              <div class="profile-name">${user.name}</div>
              <div class="profile-role">${user.role}</div>
            </div>
            <i class="fa-solid fa-chevron-down" style="font-size:10px;color:var(--text-secondary)"></i>
          </button>
          <div class="dropdown-menu" id="profileDropdown" role="menu">
            <div class="dropdown-header">${user.name}</div>
            <a href="profile.html" class="dropdown-item" role="menuitem"><i class="fa-solid fa-user"></i> My Profile</a>
            <a href="settings.html" class="dropdown-item" role="menuitem"><i class="fa-solid fa-gear"></i> Settings</a>
            <a href="notifications.html" class="dropdown-item" role="menuitem"><i class="fa-solid fa-bell"></i> Notifications</a>
            <hr style="border:none;border-top:1px solid var(--border);margin:4px 0">
            <a href="login.html" class="dropdown-item" role="menuitem"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
          </div>
        </div>
      </div>`;
  },

  /**
   * Initialize layout on dashboard pages
   */
  init(activePage) {
    const sidebarNav = document.getElementById('sidebarNav');
    const topNavbar = document.getElementById('topNavbar');

    if (sidebarNav) {
      sidebarNav.innerHTML = this.renderSidebar(activePage);
    }
    if (topNavbar) {
      topNavbar.innerHTML = this.renderNavbar();
    }

    // Dynamic brand updating
    const sidebarBrand = document.querySelector('.sidebar-brand');
    if (sidebarBrand && typeof CRMData !== 'undefined' && CRMData.company && CRMData.company.name) {
      sidebarBrand.textContent = CRMData.company.name;
    }

    this.bindEvents();
  },

  /**
   * Bind sidebar and navbar events
   */
  bindEvents() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mainContent = document.querySelector('.main-content');
    const topNavbar = document.getElementById('topNavbar');

    // Desktop sidebar collapse
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        sidebar?.classList.toggle('collapsed');
        mainContent?.classList.toggle('sidebar-collapsed');
        topNavbar?.classList.toggle('sidebar-collapsed');
        const icon = sidebarToggle.querySelector('i');
        if (icon) {
          icon.className = sidebar?.classList.contains('collapsed')
            ? 'fa-solid fa-chevron-right'
            : 'fa-solid fa-chevron-left';
        }
      });
    }

    // Mobile menu
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        sidebar?.classList.add('mobile-open');
        sidebarOverlay?.classList.add('show');
        document.body.style.overflow = 'hidden';
      });
    }

    if (sidebarOverlay) {
      sidebarOverlay.addEventListener('click', () => {
        sidebar?.classList.remove('mobile-open');
        sidebarOverlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    }

    // Dropdown toggles
    this.setupDropdown('notificationBtn', 'notificationDropdown');
    this.setupDropdown('profileDropdownBtn', 'profileDropdown');

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
          menu.classList.remove('show');
        });
      }
    });
  },

  setupDropdown(btnId, menuId) {
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = menu.classList.contains('show');
      document.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
      if (!isOpen) {
        menu.classList.add('show');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
};

if (typeof window !== 'undefined') {
  window.SidebarNav = SidebarNav;
}
