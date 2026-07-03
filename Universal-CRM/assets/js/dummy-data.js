/**
 * Universal CRM Dashboard - Dummy Data
 * All sample data for the frontend demo
 */

const defaultCRMData = {
  user: {
    name: 'Sarah Mitchell',
    role: 'Sales Manager',
    email: 'sarah.mitchell@universalcrm.com',
    avatar: 'SM',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Experienced sales leader with 8+ years in B2B SaaS. Passionate about building relationships and driving revenue growth.',
    skills: ['Sales Strategy', 'CRM Management', 'Team Leadership', 'Negotiation', 'Data Analysis'],
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    },
    preferences: {
      compactMode: false,
      sidebarPosition: 'Left (Default)',
      language: 'English (US)',
      timezone: 'Pacific Time (PT)',
      dateFormat: 'MM/DD/YYYY',
      currency: 'USD ($)'
    },
    notifications: {
      email: true,
      push: true,
      meeting: true,
      task: false,
      weekly: true
    }
  },
  company: {
    name: 'Universal CRM Corp',
    domain: 'universalcrm.com',
    email: 'info@universalcrm.com',
    phone: '+1 (555) 987-6543',
    address: '100 Pine St, San Francisco, CA 94111',
    size: '51-200 employees',
    industry: 'Technology / SaaS'
  },

  stats: {
    totalCustomers: 2847,
    activeLeads: 156,
    employees: 48,
    pendingTasks: 23,
    todayMeetings: 5,
    revenue: 847250,
    sales: 1243,
    growth: 12.5
  },

  customers: [
    { id: 1, name: 'Acme Corporation', contact: 'John Smith', email: 'john@acme.com', phone: '+1 555-0101', company: 'Acme Corp', status: 'active', revenue: '$45,200', avatar: 'AC', color: '#2563EB', joined: '2024-01-15' },
    { id: 2, name: 'TechStart Inc', contact: 'Emily Chen', email: 'emily@techstart.io', phone: '+1 555-0102', company: 'TechStart', status: 'active', revenue: '$32,800', avatar: 'TS', color: '#7C3AED', joined: '2024-02-20' },
    { id: 3, name: 'Global Solutions', contact: 'Michael Brown', email: 'michael@globalsol.com', phone: '+1 555-0103', company: 'Global Solutions', status: 'pending', revenue: '$28,500', avatar: 'GS', color: '#059669', joined: '2024-03-10' },
    { id: 4, name: 'Innovate Labs', contact: 'Lisa Wang', email: 'lisa@innovate.io', phone: '+1 555-0104', company: 'Innovate Labs', status: 'active', revenue: '$67,900', avatar: 'IL', color: '#DC2626', joined: '2023-11-05' },
    { id: 5, name: 'DataFlow Systems', contact: 'David Park', email: 'david@dataflow.com', phone: '+1 555-0105', company: 'DataFlow', status: 'inactive', revenue: '$15,300', avatar: 'DF', color: '#D97706', joined: '2023-08-22' },
    { id: 6, name: 'CloudNine Services', contact: 'Anna Rodriguez', email: 'anna@cloudnine.com', phone: '+1 555-0106', company: 'CloudNine', status: 'active', revenue: '$52,100', avatar: 'CN', color: '#0891B2', joined: '2024-04-01' },
    { id: 7, name: 'Peak Performance', contact: 'James Wilson', email: 'james@peakperf.com', phone: '+1 555-0107', company: 'Peak Perf', status: 'active', revenue: '$41,600', avatar: 'PP', color: '#BE185D', joined: '2024-01-28' },
    { id: 8, name: 'NextGen Analytics', contact: 'Sophie Taylor', email: 'sophie@nextgen.io', phone: '+1 555-0108', company: 'NextGen', status: 'pending', revenue: '$38,200', avatar: 'NG', color: '#4F46E5', joined: '2024-05-12' }
  ],

  leads: [
    { id: 1, name: 'Enterprise Deal - FinTech', company: 'Capital One Ventures', value: '$125,000', status: 'qualified', priority: 'high', assignee: 'Sarah Mitchell', avatar: 'CO', color: '#2563EB', stage: 'negotiation' },
    { id: 2, name: 'SaaS Platform Upgrade', company: 'Meridian Health', value: '$78,500', status: 'proposal', priority: 'medium', assignee: 'James Wilson', avatar: 'MH', color: '#059669', stage: 'proposal' },
    { id: 3, name: 'Annual Contract Renewal', company: 'BlueSky Media', value: '$45,000', status: 'contacted', priority: 'low', assignee: 'Emily Chen', avatar: 'BS', color: '#7C3AED', stage: 'contact' },
    { id: 4, name: 'New Market Expansion', company: 'Horizon Retail', value: '$210,000', status: 'new', priority: 'high', assignee: 'Sarah Mitchell', avatar: 'HR', color: '#DC2626', stage: 'lead' },
    { id: 5, name: 'Integration Project', company: 'SyncWare Tech', value: '$56,200', status: 'qualified', priority: 'medium', assignee: 'David Park', avatar: 'SW', color: '#D97706', stage: 'qualified' },
    { id: 6, name: 'Consulting Package', company: 'Alpha Consulting', value: '$32,000', status: 'won', priority: 'low', assignee: 'Lisa Wang', avatar: 'AC', color: '#0891B2', stage: 'closed' }
  ],

  employees: [
    { id: 1, name: 'Sarah Mitchell', position: 'Sales Manager', department: 'Sales', email: 'sarah.m@company.com', phone: '+1 555-1001', performance: 94, attendance: 98, avatar: 'SM', color: '#2563EB', status: 'active' },
    { id: 2, name: 'James Wilson', position: 'Account Executive', department: 'Sales', email: 'james.w@company.com', phone: '+1 555-1002', performance: 88, attendance: 95, avatar: 'JW', color: '#7C3AED', status: 'active' },
    { id: 3, name: 'Emily Chen', position: 'Marketing Lead', department: 'Marketing', email: 'emily.c@company.com', phone: '+1 555-1003', performance: 91, attendance: 100, avatar: 'EC', color: '#059669', status: 'remote' },
    { id: 4, name: 'David Park', position: 'Senior Developer', department: 'Engineering', email: 'david.p@company.com', phone: '+1 555-1004', performance: 96, attendance: 92, avatar: 'DP', color: '#DC2626', status: 'active' },
    { id: 5, name: 'Lisa Wang', position: 'Customer Success', department: 'Support', email: 'lisa.w@company.com', phone: '+1 555-1005', performance: 89, attendance: 97, avatar: 'LW', color: '#D97706', status: 'away' },
    { id: 6, name: 'Michael Brown', position: 'HR Director', department: 'Human Resources', email: 'michael.b@company.com', phone: '+1 555-1006', performance: 85, attendance: 99, avatar: 'MB', color: '#0891B2', status: 'on-leave' }
  ],

  tasks: {
    todo: [
      { id: 1, title: 'Prepare Q2 sales report', description: 'Compile quarterly sales metrics and forecasts', priority: 'high', assignee: 'Sarah Mitchell', due: '2026-06-30', tags: ['Report', 'Sales'] },
      { id: 2, title: 'Update CRM documentation', description: 'Review and update internal CRM guides', priority: 'medium', assignee: 'David Park', due: '2026-07-02', tags: ['Documentation'] },
      { id: 3, title: 'Schedule client onboarding', description: 'Set up onboarding call with Acme Corp', priority: 'high', assignee: 'Lisa Wang', due: '2026-06-29', tags: ['Onboarding'] }
    ],
    inProgress: [
      { id: 4, title: 'Design new landing page', description: 'Create mockups for product landing page', priority: 'medium', assignee: 'Emily Chen', due: '2026-07-05', tags: ['Design', 'Marketing'] },
      { id: 5, title: 'API integration testing', description: 'Test third-party API integrations', priority: 'high', assignee: 'David Park', due: '2026-07-01', tags: ['Development'] }
    ],
    review: [
      { id: 6, title: 'Contract review - FinTech deal', description: 'Legal review of enterprise contract', priority: 'high', assignee: 'James Wilson', due: '2026-06-28', tags: ['Legal', 'Sales'] }
    ],
    completed: [
      { id: 7, title: 'Monthly team standup', description: 'Conducted June team meeting', priority: 'low', assignee: 'Sarah Mitchell', due: '2026-06-25', tags: ['Meeting'] },
      { id: 8, title: 'Customer feedback survey', description: 'Sent and analyzed Q2 survey results', priority: 'medium', assignee: 'Lisa Wang', due: '2026-06-24', tags: ['Survey'] }
    ]
  },

  meetings: [
    { id: 1, title: 'Q2 Strategy Review', date: '2026-06-29', time: '09:00 AM', duration: '1h', location: 'Conference Room A', participants: ['Sarah Mitchell', 'James Wilson', 'Emily Chen'], type: 'internal' },
    { id: 2, title: 'Client Demo - Acme Corp', date: '2026-06-29', time: '11:30 AM', duration: '45m', location: 'Zoom', participants: ['Sarah Mitchell', 'John Smith'], type: 'client' },
    { id: 3, title: 'Product Roadmap Sync', date: '2026-06-29', time: '02:00 PM', duration: '1h', location: 'Google Meet', participants: ['David Park', 'Emily Chen', 'Lisa Wang'], type: 'internal' },
    { id: 4, title: 'Sales Pipeline Review', date: '2026-06-30', time: '10:00 AM', duration: '30m', location: 'Conference Room B', participants: ['Sarah Mitchell', 'James Wilson'], type: 'internal' },
    { id: 5, title: 'Enterprise Onboarding', date: '2026-07-01', time: '03:00 PM', duration: '2h', location: 'Zoom', participants: ['Lisa Wang', 'Michael Brown'], type: 'client' }
  ],

  notifications: [
    { id: 1, title: 'New lead assigned', message: 'Enterprise Deal - FinTech has been assigned to you', time: '5 min ago', read: false, type: 'lead', icon: 'fa-user-plus' },
    { id: 2, title: 'Meeting reminder', message: 'Q2 Strategy Review starts in 30 minutes', time: '25 min ago', read: false, type: 'meeting', icon: 'fa-calendar' },
    { id: 3, title: 'Task completed', message: 'Customer feedback survey marked as complete', time: '1 hour ago', read: true, type: 'task', icon: 'fa-check-circle' },
    { id: 4, title: 'New customer signup', message: 'CloudNine Services joined as a new customer', time: '2 hours ago', read: true, type: 'customer', icon: 'fa-building' },
    { id: 5, title: 'Report ready', message: 'Your monthly sales report is ready to download', time: '3 hours ago', read: true, type: 'report', icon: 'fa-chart-bar' },
    { id: 6, title: 'Payment received', message: 'Invoice #2847 paid by Acme Corporation', time: '5 hours ago', read: false, type: 'payment', icon: 'fa-dollar-sign' }
  ],

  activities: [
    { id: 1, action: 'New customer added', detail: 'CloudNine Services joined the platform', time: '2 hours ago', icon: 'fa-user-plus', color: '#2563EB' },
    { id: 2, action: 'Deal closed', detail: 'Consulting Package - Alpha Consulting ($32,000)', time: '4 hours ago', icon: 'fa-handshake', color: '#22C55E' },
    { id: 3, action: 'Meeting scheduled', detail: 'Enterprise Onboarding with Meridian Health', time: '6 hours ago', icon: 'fa-calendar-plus', color: '#7C3AED' },
    { id: 4, action: 'Task assigned', detail: 'API integration testing assigned to David Park', time: '8 hours ago', icon: 'fa-tasks', color: '#F59E0B' },
    { id: 5, action: 'Lead updated', detail: 'FinTech deal moved to Negotiation stage', time: '1 day ago', icon: 'fa-arrow-right', color: '#0891B2' }
  ],

  chartData: {
    revenue: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [62000, 74000, 68000, 89000, 95000, 112000]
    },
    sales: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [145, 168, 152, 189, 201, 224]
    },
    performance: {
      labels: ['Sales', 'Marketing', 'Support', 'Engineering', 'HR'],
      data: [92, 85, 88, 94, 78]
    },
    leadSources: {
      labels: ['Website', 'Referral', 'Social Media', 'Email', 'Events'],
      data: [35, 25, 20, 12, 8]
    }
  },

  calendarEvents: {
    '2026-06-29': [{ title: 'Q2 Strategy Review', color: '#2563EB' }, { title: 'Client Demo', color: '#22C55E' }],
    '2026-06-30': [{ title: 'Sales Pipeline Review', color: '#7C3AED' }],
    '2026-07-01': [{ title: 'Enterprise Onboarding', color: '#F59E0B' }],
    '2026-07-05': [{ title: 'Team Offsite', color: '#EF4444' }],
    '2026-07-10': [{ title: 'Product Launch', color: '#2563EB' }]
  },

  customerProfile: {
    id: 1,
    name: 'John Smith',
    email: 'john@acme.com',
    phone: '+1 (555) 010-1234',
    company: 'Acme Corporation',
    position: 'VP of Operations',
    address: '123 Business Ave, San Francisco, CA 94102',
    status: 'active',
    avatar: 'JS',
    color: '#2563EB',
    joined: 'January 15, 2024',
    totalRevenue: '$145,800',
    invoices: [
      { id: 'INV-2847', date: '2026-06-15', amount: '$12,500', status: 'paid' },
      { id: 'INV-2831', date: '2026-05-15', amount: '$12,500', status: 'paid' },
      { id: 'INV-2815', date: '2026-04-15', amount: '$12,500', status: 'paid' },
      { id: 'INV-2799', date: '2026-03-15', amount: '$12,500', status: 'overdue' }
    ],
    notes: [
      { id: 1, author: 'Sarah Mitchell', date: '2026-06-20', content: 'Discussed Q3 expansion plans. Very interested in enterprise tier.' },
      { id: 2, author: 'Lisa Wang', date: '2026-06-10', content: 'Completed onboarding session. Team is adapting well to the platform.' }
    ],
    timeline: [
      { date: '2026-06-20', event: 'Quarterly business review completed', type: 'meeting' },
      { date: '2026-06-15', event: 'Invoice INV-2847 paid', type: 'payment' },
      { date: '2026-05-28', event: 'Support ticket resolved', type: 'support' },
      { date: '2026-05-15', event: 'Invoice INV-2831 paid', type: 'payment' },
      { date: '2026-04-01', event: 'Upgraded to Enterprise plan', type: 'upgrade' }
    ]
  }
};

// Load from localStorage if available, otherwise use default data
let CRMData;
const savedCRMData = typeof window !== 'undefined' ? localStorage.getItem('crm_data') : null;
if (savedCRMData) {
  try {
    CRMData = JSON.parse(savedCRMData);
    // Backfill defaults if missing
    if (!CRMData.company) {
      CRMData.company = defaultCRMData.company;
    }
    if (!CRMData.user.preferences) {
      CRMData.user.preferences = defaultCRMData.user.preferences;
    }
    if (!CRMData.user.notifications) {
      CRMData.user.notifications = defaultCRMData.user.notifications;
    }
  } catch (e) {
    console.error("Error parsing saved CRM data from localStorage:", e);
  }
}

if (!CRMData) {
  CRMData = defaultCRMData;
}

// Add save helper function
CRMData.save = function() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('crm_data', JSON.stringify({
      user: CRMData.user,
      company: CRMData.company,
      stats: CRMData.stats,
      customers: CRMData.customers,
      leads: CRMData.leads,
      employees: CRMData.employees,
      tasks: CRMData.tasks,
      meetings: CRMData.meetings,
      notifications: CRMData.notifications,
      activities: CRMData.activities,
      chartData: CRMData.chartData,
      calendarEvents: CRMData.calendarEvents,
      customerProfile: CRMData.customerProfile
    }));
  }
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.CRMData = CRMData;
}
