/**
 * Universal CRM Dashboard - Main Application Logic
 */

const CRMApp = {
  /**
   * Initialize the application
   */
  init(activePage) {
    this.initPreferences();
    this.initDarkMode();
    this.initAnimatedCounters();
    this.initModals();
    this.initTooltips();

    if (typeof SidebarNav !== 'undefined') {
      SidebarNav.init(activePage);
    }
  },

  /**
   * Initialize preferences (compact mode, sidebar position)
   */
  initPreferences() {
    if (window.CRMData && window.CRMData.user && window.CRMData.user.preferences) {
      const prefs = window.CRMData.user.preferences;
      
      // Compact mode
      if (prefs.compactMode) {
        document.body.classList.add('compact');
      } else {
        document.body.classList.remove('compact');
      }
      
      // Sidebar position
      if (prefs.sidebarPosition === 'Right') {
        document.body.classList.add('sidebar-right');
      } else {
        document.body.classList.remove('sidebar-right');
      }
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
      const isHeaderToggle = e.target.id === 'darkModeToggle' || e.target.closest('#darkModeToggle');
      const isSettingsToggle = e.target.id === 'settingsDarkToggle' || e.target.closest('#settingsDarkToggle');
      
      if (isHeaderToggle || isSettingsToggle) {
        const dark = document.documentElement.classList.toggle('dark');
        
        const headerBtn = document.getElementById('darkModeToggle');
        const settingsBtn = document.getElementById('settingsDarkToggle');
        
        headerBtn?.classList.toggle('active', dark);
        headerBtn?.setAttribute('aria-checked', dark ? 'true' : 'false');
        
        settingsBtn?.classList.toggle('active', dark);
        settingsBtn?.setAttribute('aria-checked', dark ? 'true' : 'false');
        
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
      high: 'badge-priority-high',
      medium: 'badge-priority-medium',
      low: 'badge-priority-low',
      remote: 'badge-remote',
      away: 'badge-away',
      'on-leave': 'badge-on-leave'
    };
    const displayMap = {
      'on-leave': 'On Leave'
    };
    const cls = map[status] || 'badge-secondary';
    const text = displayMap[status] || (status.charAt(0).toUpperCase() + status.slice(1));
    return `<span class="badge ${cls}">${text}</span>`;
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
   * Kanban drag and drop (persistent)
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

      column.addEventListener('drop', (e) => {
        e.preventDefault();
        column.classList.remove('drag-over');
        const dragging = document.querySelector('.dragging');
        if (dragging) {
          const taskId = dragging.dataset.taskId;
          const targetCol = column.dataset.column;
          if (taskId && targetCol) {
            this.moveTask(taskId, targetCol);
            if (typeof renderKanban === 'function') {
              renderKanban();
              this.initKanban(); // Re-initialize drag handlers on newly rendered cards
            }
          }
        }
      });
    });
  },

  /**
   * Move task from its current column to a target column persistently
   */
  moveTask(taskId, targetColumn) {
    taskId = parseInt(taskId);
    let foundTask = null;
    let sourceCol = null;

    if (!window.CRMData || !window.CRMData.tasks) return false;

    const keys = ['todo', 'inProgress', 'review', 'completed'];
    for (const key of keys) {
      if (window.CRMData.tasks[key]) {
        const idx = window.CRMData.tasks[key].findIndex(t => t.id === taskId);
        if (idx !== -1) {
          foundTask = window.CRMData.tasks[key].splice(idx, 1)[0];
          sourceCol = key;
          break;
        }
      }
    }

    if (foundTask) {
      if (!window.CRMData.tasks[targetColumn]) {
        window.CRMData.tasks[targetColumn] = [];
      }
      window.CRMData.tasks[targetColumn].push(foundTask);
      
      // Save changes
      if (typeof window.CRMData.save === 'function') {
        window.CRMData.save();
      }

      // Log activity
      if (window.CRMData.activities) {
        const activity = {
          id: Date.now(),
          action: 'Task updated',
          detail: `"${foundTask.title}" moved to ${targetColumn.replace(/([A-Z])/g, ' $1').toLowerCase()}`,
          time: 'Just now',
          icon: 'fa-tasks',
          color: '#F59E0B'
        };
        window.CRMData.activities.unshift(activity);
        if (typeof window.CRMData.save === 'function') {
          window.CRMData.save();
        }
      }
      return true;
    }
    return false;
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

const CRMToast = {
  show(title, message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconCls = 'fa-check';
    if (type === 'error') iconCls = 'fa-xmark';
    if (type === 'info') iconCls = 'fa-info';
    
    toast.innerHTML = `
      <div class="toast-icon"><i class="fa-solid ${iconCls}"></i></div>
      <div class="toast-content">
        <h4 class="toast-title">${title}</h4>
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close" aria-label="Close toast"><i class="fa-solid fa-xmark"></i></button>
      <div class="toast-progress"></div>
    `;
    
    container.appendChild(toast);
    
    // trigger reflow
    toast.offsetHeight;
    
    toast.classList.add('show');
    
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    });
    
    setTimeout(() => {
      if (toast.parentNode) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
      }
    }, 3000);
  }
};

if (typeof window !== 'undefined') {
  window.CRMApp = CRMApp;
  window.CRMToast = CRMToast;
}
