/**
 * Universal CRM Dashboard - Main Application Logic
 */

const CRMApp = {
  /**
   * Initialize the application
   */
  init(activePage) {
    this.initDarkMode();
    this.initAnimatedCounters();
    this.initModals();
    this.initTooltips();

    if (typeof SidebarNav !== 'undefined') {
      SidebarNav.init(activePage);
    }
  },

  /**
   * Dark mode toggle (UI only)
   */
  initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    const isDark = localStorage.getItem('crm-dark-mode') === 'true';

    if (isDark) {
      document.documentElement.classList.add('dark');
      toggle?.classList.add('active');
      toggle?.setAttribute('aria-checked', 'true');
    }

    // Use event delegation since navbar is dynamically rendered
    document.addEventListener('click', (e) => {
      if (e.target.id === 'darkModeToggle' || e.target.closest('#darkModeToggle')) {
        const btn = document.getElementById('darkModeToggle');
        const dark = document.documentElement.classList.toggle('dark');
        btn?.classList.toggle('active', dark);
        btn?.setAttribute('aria-checked', dark ? 'true' : 'false');
        localStorage.setItem('crm-dark-mode', dark);
      }
    });
  },

  /**
   * Animated number counters
   */
  initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  },

  animateCounter(element) {
    const target = parseFloat(element.dataset.count);
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    const isCurrency = element.dataset.currency === 'true';
    const duration = 1500;
    const start = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      let current = target * eased;

      if (isCurrency) {
        element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
      } else if (target % 1 !== 0) {
        element.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    element.classList.add('counting');
    requestAnimationFrame(update);
  },

  /**
   * Modal functionality
   */
  initModals() {
    document.querySelectorAll('[data-modal-open]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const modalId = trigger.dataset.modalOpen;
        const modal = document.getElementById(modalId);
        modal?.classList.add('show');
        document.body.style.overflow = 'hidden';
      });
    });

    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        modal?.classList.remove('show');
        document.body.style.overflow = '';
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('show');
          document.body.style.overflow = '';
        }
      });
    });
  },

  /**
   * Initialize tooltips via data attributes
   */
  initTooltips() {
    // Tooltips handled via CSS [data-tooltip]
  },

  /**
   * Get status badge HTML
   */
  getStatusBadge(status) {
    const map = {
      active: 'badge-success',
      inactive: 'badge-secondary',
      pending: 'badge-warning',
      paid: 'badge-success',
      overdue: 'badge-danger',
      new: 'badge-primary',
      contacted: 'badge-warning',
      qualified: 'badge-primary',
      proposal: 'badge-warning',
      won: 'badge-success',
      lost: 'badge-danger',
      high: 'badge-danger',
      medium: 'badge-warning',
      low: 'badge-secondary'
    };
    const cls = map[status] || 'badge-secondary';
    return `<span class="badge ${cls}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
  },

  /**
   * Get priority badge HTML
   */
  getPriorityBadge(priority) {
    return this.getStatusBadge(priority);
  },

  /**
   * Format currency
   */
  formatCurrency(amount) {
    return '$' + amount.toLocaleString();
  },

  /**
   * Render avatar
   */
  renderAvatar(initials, color, size = 36) {
    return `<div class="table-avatar" style="width:${size}px;height:${size}px;background:${color}">${initials}</div>`;
  },

  /**
   * Kanban drag and drop (visual only)
   */
  initKanban() {
    const cards = document.querySelectorAll('.kanban-card');
    const columns = document.querySelectorAll('.kanban-column');

    cards.forEach(card => {
      card.setAttribute('draggable', 'true');

      card.addEventListener('dragstart', () => {
        card.classList.add('dragging');
      });

      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        columns.forEach(col => col.classList.remove('drag-over'));
      });
    });

    columns.forEach(column => {
      column.addEventListener('dragover', (e) => {
        e.preventDefault();
        column.classList.add('drag-over');
        const dragging = document.querySelector('.dragging');
        if (dragging) {
          const cardsContainer = column.querySelector('.kanban-cards') || column;
          cardsContainer.appendChild(dragging);
        }
      });

      column.addEventListener('dragleave', () => {
        column.classList.remove('drag-over');
      });

      column.addEventListener('drop', () => {
        column.classList.remove('drag-over');
      });
    });
  },

  /**
   * Mark notifications as read
   */
  markAllNotificationsRead() {
    const items = document.querySelectorAll('.notification-item.unread');
    items.forEach(item => {
      item.classList.remove('unread');
    });
    const badge = document.querySelector('.navbar-badge.count');
    if (badge) badge.remove();
  }
};

if (typeof window !== 'undefined') {
  window.CRMApp = CRMApp;
}
