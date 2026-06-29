/**
 * Universal CRM Dashboard - Chart.js Configurations
 */

const CRMCharts = {
  chartDefaults: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          font: { family: 'Inter', size: 12 },
          color: '#64748B',
          usePointStyle: true,
          padding: 20
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Inter' }, color: '#64748B' }
      },
      y: {
        grid: { color: 'rgba(226, 232, 240, 0.5)' },
        ticks: { font: { family: 'Inter' }, color: '#64748B' }
      }
    }
  },

  /**
   * Revenue line chart
   */
  initRevenueChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const isDark = document.documentElement.classList.contains('dark');
    const gridColor = isDark ? 'rgba(51, 65, 85, 0.5)' : 'rgba(226, 232, 240, 0.5)';

    return new Chart(ctx, {
      type: 'line',
      data: {
        labels: CRMData.chartData.revenue.labels,
        datasets: [{
          label: 'Revenue',
          data: CRMData.chartData.revenue.data,
          borderColor: '#2563EB',
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#2563EB',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        ...this.chartDefaults,
        plugins: {
          ...this.chartDefaults.plugins,
          legend: { display: false }
        },
        scales: {
          x: { ...this.chartDefaults.scales.x, grid: { display: false } },
          y: {
            ...this.chartDefaults.scales.y,
            grid: { color: gridColor },
            ticks: {
              callback: (value) => '$' + (value / 1000) + 'k',
              color: '#64748B'
            }
          }
        }
      }
    });
  },

  /**
   * Sales bar chart
   */
  initSalesChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
      type: 'bar',
      data: {
        labels: CRMData.chartData.sales.labels,
        datasets: [{
          label: 'Sales',
          data: CRMData.chartData.sales.data,
          backgroundColor: [
            'rgba(37, 99, 235, 0.8)',
            'rgba(124, 58, 237, 0.8)',
            'rgba(5, 150, 105, 0.8)',
            'rgba(37, 99, 235, 0.8)',
            'rgba(124, 58, 237, 0.8)',
            'rgba(5, 150, 105, 0.8)'
          ],
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        ...this.chartDefaults,
        plugins: {
          ...this.chartDefaults.plugins,
          legend: { display: false }
        }
      }
    });
  },

  /**
   * Performance bar chart
   */
  initPerformanceChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
      type: 'bar',
      data: {
        labels: CRMData.chartData.performance.labels,
        datasets: [{
          label: 'Performance %',
          data: CRMData.chartData.performance.data,
          backgroundColor: '#2563EB',
          borderRadius: 8
        }]
      },
      options: {
        indexAxis: 'y',
        ...this.chartDefaults,
        plugins: {
          ...this.chartDefaults.plugins,
          legend: { display: false }
        },
        scales: {
          x: {
            max: 100,
            grid: { color: 'rgba(226, 232, 240, 0.5)' },
            ticks: { callback: (v) => v + '%', color: '#64748B' }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#64748B' }
          }
        }
      }
    });
  },

  /**
   * Lead sources pie/doughnut chart
   */
  initPieChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: CRMData.chartData.leadSources.labels,
        datasets: [{
          data: CRMData.chartData.leadSources.data,
          backgroundColor: [
            '#2563EB',
            '#7C3AED',
            '#22C55E',
            '#F59E0B',
            '#EF4444'
          ],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { family: 'Inter', size: 12 },
              color: '#64748B',
              usePointStyle: true,
              padding: 16
            }
          }
        }
      }
    });
  },

  /**
   * Initialize all charts on reports page
   */
  initReportsCharts() {
    this.initRevenueChart('reportRevenueChart');
    this.initSalesChart('reportSalesChart');
    this.initPerformanceChart('reportPerformanceChart');
    this.initPieChart('reportPieChart');
  },

  /**
   * Initialize dashboard charts
   */
  initDashboardCharts() {
    this.initRevenueChart('dashboardRevenueChart');
    this.initSalesChart('dashboardSalesChart');
  }
};

if (typeof window !== 'undefined') {
  window.CRMCharts = CRMCharts;
}
