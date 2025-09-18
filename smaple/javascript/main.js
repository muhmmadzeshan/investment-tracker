// main.js

document.addEventListener('DOMContentLoaded', () => {
    // Navbar active link highlighting
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar nav a');
    navLinks.forEach(link => {
      if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
        link.classList.add('active');
      }
    });
  
    // Modal open/close handlers
    const modalTriggers = document.querySelectorAll('[data-modal-target]');
    const modals = document.querySelectorAll('.modal');
    const modalCloses = document.querySelectorAll('.modal-close');
  
    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', e => {
        e.preventDefault();
        const target = trigger.getAttribute('data-modal-target');
        const modal = document.querySelector(target);
        if (modal) modal.classList.add('active');
      });
    });
  
    modalCloses.forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('active');
      });
    });
  
    // Close modal on outside click
    modals.forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    });
  
    // Progress bar animation (if any)
    const progressFills = document.querySelectorAll('.progress-bar-fill');
    progressFills.forEach(fill => {
      const width = fill.getAttribute('data-progress');
      fill.style.width = width + '%';
    });
  
    // Investments page: populate investments table if present
    const investmentsTableBody = document.getElementById('investmentsTableBody');
    if (investmentsTableBody) {
      // Sample investment data
      const investments = [
        {
          id: 1,
          name: "Apple Inc.",
          type: "Stock",
          amount: 5000,
          currentValue: 6500,
          profitLoss: 1500,
          startDate: "2022-01-15",
          durationMonths: 18,
          status: "Active",
          icon: "https://img.icons8.com/color/48/000000/apple-logo.png",
          progress: 75
        },
        {
          id: 2,
          name: "SBI Mutual Fund",
          type: "Mutual Fund",
          amount: 3000,
          currentValue: 3500,
          profitLoss: 500,
          startDate: "2021-06-10",
          durationMonths: 24,
          status: "Active",
          icon: "https://img.icons8.com/ios-filled/48/000000/line-chart.png",
          progress: 50
        },
        {
          id: 3,
          name: "Gold ETF",
          type: "ETF",
          amount: 2000,
          currentValue: 1800,
          profitLoss: -200,
          startDate: "2020-11-01",
          durationMonths: 30,
          status: "Matured",
          icon: "https://img.icons8.com/ios-filled/48/000000/gold-bar.png",
          progress: 100
        }
      ];
  
      function formatCurrency(value) {
        return `$${value.toLocaleString()}`;
      }
  
      investments.forEach(inv => {
        const tr = document.createElement('tr');
  
        // Investment Name + Icon
        const tdName = document.createElement('td');
        const img = document.createElement('img');
        img.src = inv.icon;
        img.alt = inv.type + " icon";
        img.style.width = '24px';
        img.style.height = '24px';
        img.style.marginRight = '8px';
        img.style.verticalAlign = 'middle';
        tdName.appendChild(img);
        tdName.appendChild(document.createTextNode(inv.name));
        tr.appendChild(tdName);
  
        // Type
        const tdType = document.createElement('td');
        tdType.textContent = inv.type;
        tr.appendChild(tdType);
  
        // Amount
        const tdAmount = document.createElement('td');
        tdAmount.textContent = formatCurrency(inv.amount);
        tr.appendChild(tdAmount);
  
        // Start Date
        const tdStart = document.createElement('td');
        tdStart.textContent = inv.startDate;
        tr.appendChild(tdStart);
  
        // Duration
        const tdDuration = document.createElement('td');
        tdDuration.textContent = inv.durationMonths + " months";
        tr.appendChild(tdDuration);
  
        // Current Value
        const tdCurrent = document.createElement('td');
        tdCurrent.textContent = formatCurrency(inv.currentValue);
        tr.appendChild(tdCurrent);
  
        // Profit/Loss
        const tdPL = document.createElement('td');
        tdPL.textContent = (inv.profitLoss >= 0 ? "+" : "") + formatCurrency(inv.profitLoss);
        tdPL.classList.add(inv.profitLoss >= 0 ? 'text-success' : 'text-danger');
        tr.appendChild(tdPL);
  
        // Progress bar
        const tdProgress = document.createElement('td');
        const progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';
        const progressFill = document.createElement('div');
        progressFill.className = 'progress-bar-fill';
        progressFill.setAttribute('data-progress', inv.progress);
        progressBar.appendChild(progressFill);
        tdProgress.appendChild(progressBar);
        tr.appendChild(tdProgress);
  
        // Actions
        const tdActions = document.createElement('td');
        const btnEdit = document.createElement('button');
        btnEdit