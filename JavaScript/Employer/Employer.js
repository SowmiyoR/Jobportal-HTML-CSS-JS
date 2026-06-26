 /* =====================================================
       DATA — Sample data used across the dashboard
    ===================================================== */

    /* Sample job posts data */
    let jobPosts = [
      { id: 1, title: 'Software Developer',  category: 'Engineering', location: 'Chennai',     type: 'Full-Time',   salary: '₹40K–60K', openings: 3, status: 'Active',   posted: '01 Jun 2025', applications: 48 },
      { id: 2, title: 'UI/UX Designer',      category: 'Design',      location: 'Remote',      type: 'Remote',      salary: '₹35K–50K', openings: 2, status: 'Active',   posted: '03 Jun 2025', applications: 31 },
      { id: 3, title: 'Data Analyst',         category: 'Data Science',location: 'Bangalore',  type: 'Full-Time',   salary: '₹30K–45K', openings: 5, status: 'Pending',  posted: '05 Jun 2025', applications: 22 },
      { id: 4, title: 'HR Executive',         category: 'HR & Admin',  location: 'Chennai',     type: 'Full-Time',   salary: '₹25K–35K', openings: 1, status: 'Closed',   posted: '28 May 2025', applications: 19 },
      { id: 5, title: 'Marketing Manager',    category: 'Marketing',   location: 'Coimbatore', type: 'Full-Time',   salary: '₹45K–70K', openings: 1, status: 'Draft',    posted: '—',           applications: 0  },
    ];

    /* Sample applications data */
    let applications = [
      { name: 'SowmiyoR',      email: 'sowmiyor@gmail.com',   job: 'Software Developer', date: 'Today, 9:30 AM',    exp: '2 years',   status: 'New',        initials: 'KM', color: 'primary' },
      { name: 'Roy',           email: 'roy@gmail.com', job: 'Data Analyst',       date: 'Yesterday, 3:15 PM',exp: '4 years',   status: 'Reviewing',  initials: 'VS', color: 'cyan'    },
      { name: 'Gokz',          email: 'gokz@gmail.com',    job: 'UI/UX Designer',     date: '10 Jun 2025',       exp: '3 years',   status: 'Shortlisted',initials: 'AR', color: 'purple'  },
      { name: 'Prasanth',      email: 'prasanth@gmail.com',   job: 'Software Developer', date: '09 Jun 2025',       exp: '1 year',    status: 'New',        initials: 'SG', color: 'amber'   },
      { name: 'Priya',         email: 'priya@email.com',     job: 'HR Executive',       date: '08 Jun 2025',       exp: '6 years',   status: 'Rejected',   initials: 'RP', color: 'red'     },
      { name: 'Malar',         email: 'malar@gmail.com',   job: 'Data Analyst',       date: '07 Jun 2025',       exp: '5 years',   status: 'Interview',  initials: 'MD', color: 'green'   },
    ];

    /* Sample notifications */
    const notifications = [
      { icon: 'bi-person-check',      bg: 'var(--green-light)',  ic: 'var(--green)',   text: 'Sowmi applied for <b>Software Developer</b>',         time: '5 min ago',  unread: true  },
      { icon: 'bi-shield-check',      bg: 'var(--primary-light)',ic: 'var(--primary)', text: 'Your job post was <b>approved</b> by admin',              time: '2 hr ago',   unread: true  },
      { icon: 'bi-exclamation-triangle',bg:'var(--amber-light)', ic: 'var(--amber)',   text: 'Job <b>Data Analyst</b> expires in 3 days',               time: 'Yesterday',  unread: false },
      { icon: 'bi-person-x',          bg: 'var(--red-light)',    ic: 'var(--red)',     text: 'Candidate Malar withdrew their application',           time: '2 days ago', unread: false },
      { icon: 'bi-calendar-check',    bg: 'var(--purple-light)', ic: 'var(--purple)', text: 'Interview with Roy scheduled for <b>15 Jun 2025</b>', time: '3 days ago', unread: false },
    ];

    /* =====================================================
       PAGE NAVIGATION
       showPage(pageId, sidebarLinkElement)
       - Hides all pages, shows the target page
       - Updates active sidebar link
       - Updates topbar title
    ===================================================== */

    /* Map of page IDs to display titles */
    const pageTitles = {
      'dashboard':       'Dashboard',
      'post-job':        'Post a Job',
      'my-jobs':         'My Job Posts',
      'applications':    'Applications',
      'shortlisted':     'Shortlisted Candidates',
      'company-profile': 'Company Profile',
      'notifications':   'Notifications',
      'settings':        'Settings',
    };

    function showPage(pageId, linkEl) {
      /* Hide every page */
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

      /* Show the requested page */
      const page = document.getElementById('page-' + pageId);
      if (page) page.classList.add('active');

      /* Remove active class from all sidebar links */
      document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));

      /* Set active on the clicked sidebar link (if provided) */
      if (linkEl) linkEl.classList.add('active');

      /* Update topbar title */
      document.getElementById('pageTitle').textContent    = pageTitles[pageId] || pageId;
      document.getElementById('pageSubtitle').textContent = 'Zoho Corporation · Employer Dashboard';

      /* Close mobile sidebar + dropdowns */
      closeSidebar();
      closeDropdowns();

      /* Lazy-initialize page-specific content */
      if (pageId === 'dashboard')     initDashboardCharts();
      if (pageId === 'my-jobs')       renderJobPosts();
      if (pageId === 'applications')  renderApplications();
      if (pageId === 'notifications') renderNotifications();
    }

    /* =====================================================
       SIDEBAR TOGGLE (Mobile)
    ===================================================== */
    function toggleSidebar() {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('mobOverlay').classList.toggle('show');
    }

    function closeSidebar() {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('mobOverlay').classList.remove('show');
    }

    /* =====================================================
       DROPDOWN TOGGLE (Bell / Avatar)
       Closes all dropdowns first, then opens the target
    ===================================================== */
    function toggleDropdown(id, event) {
      event.stopPropagation();                    /* prevent document click from closing it immediately */
      const el      = document.getElementById(id);
      const wasOpen = el.classList.contains('open');
      closeDropdowns();                           /* close any open dropdown */
      if (!wasOpen) el.classList.add('open');     /* open if it was closed */
    }

    function closeDropdowns() {
      document.querySelectorAll('.notif-dd, .avatar-dd').forEach(d => d.classList.remove('open'));
    }

    /* Close dropdowns when clicking anywhere else */
    document.addEventListener('click', closeDropdowns);

    /* =====================================================
       TOAST NOTIFICATION
       toast(message, type)
       type: 'success' | 'error' | 'warning' | 'info'
    ===================================================== */
    function toast(msg, type = 'info') {
      /* Icon and color mapping */
      const icons = {
        success: 'bi-check-circle-fill',
        error:   'bi-x-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info:    'bi-info-circle-fill',
      };
      const colors = {
        success: 'var(--green)',
        error:   'var(--red)',
        warning: 'var(--amber)',
        info:    'var(--primary)',
      };

      const box = document.getElementById('toastBox');
      const el  = document.createElement('div');
      el.className = `toast ${type}`;
      el.innerHTML = `
        <i class="bi ${icons[type]}" style="font-size:16px;color:${colors[type]};flex-shrink:0;"></i>
        <span class="toast-msg">${msg}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
      `;
      box.appendChild(el);

      /* Auto-remove after 3.5 seconds */
      setTimeout(() => {
        el.style.transition = 'opacity .3s';
        el.style.opacity    = '0';
        setTimeout(() => el.remove(), 300);
      }, 3500);
    }

    /* =====================================================
       CONFIRM DIALOG
       confirmAction(title, message, onYes, isDanger)
       Displays a custom confirmation box
    ===================================================== */
    let confirmCallback = null;   /* stores the callback for "Confirm" button */

    function confirmAction(title, msg, onYes, isDanger = false) {
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmMsg').textContent   = msg;
      document.getElementById('confirmIcon').textContent  = isDanger ? '🗑️' : '⚠️';

      /* Style confirm button red for dangerous actions */
      const btn = document.getElementById('confirmBtn');
      btn.style.background = isDanger ? 'var(--red)' : 'var(--primary)';

      confirmCallback = onYes;
      document.getElementById('confirmBg').classList.add('open');
    }

    function confirmYes() {
      if (confirmCallback) confirmCallback();   /* run the stored callback */
      closeConfirm();
    }

    function closeConfirm() {
      document.getElementById('confirmBg').classList.remove('open');
      confirmCallback = null;
    }

    /* =====================================================
       LOGOUT
    ===================================================== */
    function doLogout() {
  closeDropdowns();
  confirmAction(
    'Logout',
    'Are you sure you want to logout?',
    () => {
      toast('Logging out… Redirecting to login.', 'info');
      setTimeout(() => {
        window.location.href = '/..//index.html'; // ✅ clean & portable
      }, 1600);
    },
    false
  );
}
    /* =====================================================
       POST JOB FORM — Validation & Submit
    ===================================================== */

    /**
     * postJob()
     * Validates the Post a Job form fields.
     * If valid, adds the job to jobPosts array and shows success toast.
     */
    function postJob() {
      let valid = true;

      /* Helper: show or clear field error */
      function validate(inputId, errId, condition) {
        const inp = document.getElementById(inputId);
        const err = document.getElementById(errId);
        if (!condition) {
          inp.classList.add('error');
          err.classList.add('show');
          valid = false;
        } else {
          inp.classList.remove('error');
          err.classList.remove('show');
        }
      }

      const title    = document.getElementById('jTitle').value.trim();
      const category = document.getElementById('jCategory').value;
      const location = document.getElementById('jLocation').value.trim();
      const desc     = document.getElementById('jDesc').value.trim();

      /* Validate required fields */
      validate('jTitle',    'jTitleErr',    title.length > 0);
      validate('jCategory', 'jCategoryErr', category !== '');
      validate('jLocation', 'jLocationErr', location.length > 0);
      validate('jDesc',     'jDescErr',     desc.length > 10);

      if (!valid) {
        toast('Please fix the errors in the form.', 'error');
        return;
      }

      /* Build new job object */
      const newJob = {
        id:           jobPosts.length + 1,
        title,
        category,
        location,
        type:         document.getElementById('jType').value,
        salary:       document.getElementById('jSalary').value || 'Not specified',
        openings:     parseInt(document.getElementById('jOpenings').value) || 1,
        status:       'Pending',   /* new jobs await admin approval */
        posted:       new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }),
        applications: 0,
      };

      jobPosts.unshift(newJob);    /* add to start of array */
      clearJobForm();
      toast(`Job "${title}" posted successfully! Awaiting admin approval.`, 'success');

      /* Navigate to My Jobs to see the new post */
      setTimeout(() => showPage('my-jobs', null), 1200);
    }

    /**
     * saveDraft()
     * Saves the current form as a draft (status = 'Draft')
     */
    function saveDraft() {
      const title = document.getElementById('jTitle').value.trim();
      if (!title) { toast('Enter at least a job title to save draft.', 'warning'); return; }

      jobPosts.unshift({
        id: jobPosts.length + 1, title,
        category: document.getElementById('jCategory').value || '—',
        location: document.getElementById('jLocation').value || '—',
        type: document.getElementById('jType').value,
        salary: document.getElementById('jSalary').value || '—',
        openings: 1, status: 'Draft',
        posted: '—', applications: 0,
      });

      toast(`Draft "${title}" saved.`, 'info');
    }

    /**
     * clearJobForm()
     * Resets all Post a Job fields
     */
    function clearJobForm() {
      ['jTitle','jCategory','jLocation','jSalary','jDesc','jSkills'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.classList.remove('error'); }
      });
      ['jTitleErr','jCategoryErr','jLocationErr','jDescErr'].forEach(id => {
        document.getElementById(id).classList.remove('show');
      });
      document.getElementById('jOpenings').value = 1;
    }

    /* =====================================================
       RENDER JOB POSTS (My Jobs page)
    ===================================================== */

    /**
     * Status badge class map for jobs
     */
    function jobStatusBadge(status) {
      const map = { Active: 'b-green', Pending: 'b-amber', Closed: 'b-red', Draft: 'b-gray' };
      return map[status] || 'b-gray';
    }

    /**
     * renderJobPosts()
     * Builds the job card list for the My Jobs page
     */
    function renderJobPosts(filter = '', statusFilter = '') {
      const container = document.getElementById('jobsList');

      /* Filter jobs by search text and status */
      const filtered = jobPosts.filter(j => {
        const matchText   = !filter       || j.title.toLowerCase().includes(filter.toLowerCase()) || j.category.toLowerCase().includes(filter.toLowerCase());
        const matchStatus = !statusFilter || j.status === statusFilter;
        return matchText && matchStatus;
      });

      if (!filtered.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:40px;color:var(--text-muted);">
            <i class="bi bi-briefcase" style="font-size:36px;display:block;margin-bottom:10px;"></i>
            No jobs found.
          </div>`;
        return;
      }

      /* Build each job card */
      container.innerHTML = filtered.map(j => `
        <div class="job-card" id="jc-${j.id}">
          <div class="job-card-left">
            <div class="job-card-title">${j.title}</div>
            <div class="job-card-meta">
              <span><i class="bi bi-grid"></i> ${j.category}</span>
              <span><i class="bi bi-geo-alt"></i> ${j.location}</span>
              <span><i class="bi bi-clock"></i> ${j.type}</span>
              <span><i class="bi bi-currency-rupee"></i> ${j.salary}</span>
              <span><i class="bi bi-people"></i> ${j.openings} opening${j.openings > 1 ? 's' : ''}</span>
              <span><i class="bi bi-calendar"></i> ${j.posted}</span>
            </div>
            <div style="margin-top:8px;">
              <span class="badge ${jobStatusBadge(j.status)}">${j.status}</span>
              <span style="font-size:12px;color:var(--text-muted);margin-left:10px;">
                <i class="bi bi-file-earmark-person"></i> ${j.applications} applications
              </span>
            </div>
          </div>
          <!-- Job card action buttons -->
          <div style="display:flex;gap:5px;flex-wrap:wrap;flex-shrink:0;align-items:flex-start;">
            <button class="btn-act ba-blue" onclick="toast('Viewing applicants for ${j.title}','info')">
              <i class="bi bi-eye"></i> View
            </button>
            <button class="btn-act ba-amber" onclick="editJob(${j.id})">
              <i class="bi bi-pencil"></i> Edit
            </button>
            ${j.status === 'Active' ? `
              <button class="btn-act ba-red" onclick="closeJob(${j.id})">
                <i class="bi bi-x-circle"></i> Close
              </button>` : ''}
            ${j.status === 'Draft' ? `
              <button class="btn-act ba-green" onclick="publishDraft(${j.id})">
                <i class="bi bi-send"></i> Publish
              </button>` : ''}
            <button class="btn-act ba-red"
                    onclick="confirmAction('Delete Job','Delete job post &quot;${j.title}&quot;? This cannot be undone.',()=>deleteJob(${j.id}),true)">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      `).join('');
    }

    /* Close an active job */
    function closeJob(id) {
      const j = jobPosts.find(x => x.id === id);
      confirmAction('Close Job', `Close job post "${j.title}"? Applicants will no longer be able to apply.`, () => {
        j.status = 'Closed';
        renderJobPosts();
        toast(`"${j.title}" closed successfully.`, 'warning');
      });
    }

    /* Delete a job post */
    function deleteJob(id) {
      const j = jobPosts.find(x => x.id === id);
      jobPosts = jobPosts.filter(x => x.id !== id);
      renderJobPosts();
      toast(`"${j.title}" deleted.`, 'success');
    }

    /* Publish a draft */
    function publishDraft(id) {
      const j = jobPosts.find(x => x.id === id);
      j.status = 'Pending';
      j.posted = new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
      renderJobPosts();
      toast(`"${j.title}" submitted for admin approval.`, 'success');
    }

    /* Edit job (simple toast; real app would open a prefilled modal) */
    function editJob(id) {
      const j = jobPosts.find(x => x.id === id);
      toast(`Editing "${j.title}"…`, 'info');
    }

    /* Filter job list by search text */
    function filterTable(query, tbodyId) {
      const q = query.toLowerCase();
      document.querySelectorAll(`#${tbodyId} tr`).forEach(tr => {
        tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none';
      });
    }

    /* Filter job cards by status (My Jobs page) */
    function filterByStatus(status, tbodyId) {
      renderJobPosts('', status);
    }

    /* =====================================================
       RENDER APPLICATIONS TABLE
    ===================================================== */

    /**
     * Application status badge helper
     */
    function appBadge(status) {
      const map = {
        'New':         'b-amber',
        'Reviewing':   'b-blue',
        'Shortlisted': 'b-green',
        'Interview':   'b-purple',
        'Rejected':    'b-red',
        'Hired':       'b-green',
      };
      return map[status] || 'b-gray';
    }

    /**
     * Color class for avatar background
     */
    function avatarColor(color) {
      const map = {
        primary: ['var(--primary-light)', 'var(--primary)'],
        cyan:    ['var(--cyan-light)',    'var(--cyan)'],
        purple:  ['var(--purple-light)',  'var(--purple)'],
        amber:   ['var(--amber-light)',   'var(--amber)'],
        red:     ['var(--red-light)',     'var(--red)'],
        green:   ['var(--green-light)',   'var(--green)'],
      };
      return map[color] || map.primary;
    }

    /**
     * renderApplications()
     * Builds the applications table rows
     */
    function renderApplications() {
      const tbody = document.getElementById('appsTbody');
      if (!applications.length) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-muted);">No applications yet.</td></tr>`;
        return;
      }

      tbody.innerHTML = applications.map((a, idx) => {
        const [bg, fg] = avatarColor(a.color);
        return `
          <tr>
            <!-- Applicant info with avatar -->
            <td>
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="avatar-init" style="background:${bg};color:${fg};">${a.initials}</div>
                <div>
                  <div style="font-weight:600;color:var(--text);">${a.name}</div>
                  <div style="font-size:11px;color:var(--text-muted);">${a.email}</div>
                </div>
              </div>
            </td>
            <td>${a.job}</td>
            <td>${a.date}</td>
            <td>${a.exp}</td>
            <td><span class="badge ${appBadge(a.status)}">${a.status}</span></td>
            <!-- Action buttons: view, shortlist, interview, reject -->
            <td>
              <div style="display:flex;gap:3px;flex-wrap:wrap;">
                <button class="btn-act ba-blue"   onclick="toast('Viewing ${a.name}','info')">
                  <i class="bi bi-eye"></i>
                </button>
                <button class="btn-act ba-green"  onclick="shortlistApp(${idx})">
                  <i class="bi bi-bookmark-plus"></i> Shortlist
                </button>
                <button class="btn-act ba-purple" onclick="scheduleInterview(${idx})">
                  <i class="bi bi-calendar-plus"></i>
                </button>
                <button class="btn-act ba-red"    onclick="rejectApp(${idx})">
                  <i class="bi bi-x-circle"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    /* Shortlist an applicant */
    function shortlistApp(idx) {
      applications[idx].status = 'Shortlisted';
      renderApplications();
      toast(`${applications[idx].name} shortlisted!`, 'success');
    }

    /* Schedule an interview */
    function scheduleInterview(idx) {
      applications[idx].status = 'Interview';
      renderApplications();
      toast(`Interview scheduled for ${applications[idx].name}.`, 'success');
    }

    /* Reject an application */
    function rejectApp(idx) {
      confirmAction(
        'Reject Application',
        `Reject application from ${applications[idx].name}?`,
        () => {
          applications[idx].status = 'Rejected';
          renderApplications();
          toast(`${applications[idx].name}'s application rejected.`, 'warning');
        }
      );
    }

    /* =====================================================
       RENDER NOTIFICATIONS LIST
    ===================================================== */
    function renderNotifications() {
      const list = document.getElementById('notifList');
      list.innerHTML = notifications.map(n => `
        <div style="display:flex;gap:12px;padding:14px 12px;
                    border-bottom:1px solid var(--border-light);
                    background:${n.unread ? 'var(--primary-pale)' : 'transparent'};
                    transition:background .15s;"
             onmouseover="this.style.background='var(--primary-pale)'"
             onmouseout ="this.style.background='${n.unread ? 'var(--primary-pale)' : 'transparent'}'">
          <!-- Notification icon -->
          <div class="nd-icon" style="background:${n.bg};">
            <i class="bi ${n.icon}" style="color:${n.ic};"></i>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px;color:var(--text);">${n.text}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${n.time}</div>
          </div>
          <!-- Unread blue dot indicator -->
          ${n.unread ? `<div style="width:8px;height:8px;border-radius:50%;background:var(--primary);margin-top:5px;flex-shrink:0;"></div>` : ''}
        </div>
      `).join('');
    }

    /* =====================================================
       SETTINGS — Change Password
    ===================================================== */
    function changePassword() {
      const cur = document.getElementById('curPwd').value;
      const nw  = document.getElementById('newPwd').value;
      const cfm = document.getElementById('cfmPwd').value;

      /* All fields required */
      if (!cur || !nw || !cfm) {
        toast('All password fields are required.', 'error');
        return;
      }

      /* Minimum length check */
      if (nw.length < 8) {
        toast('New password must be at least 8 characters.', 'error');
        return;
      }

      /* Confirmation match */
      if (nw !== cfm) {
        toast('New password and confirmation do not match.', 'error');
        return;
      }

      /* Success */
      toast('Password updated successfully!', 'success');
      ['curPwd', 'newPwd', 'cfmPwd'].forEach(id => document.getElementById(id).value = '');
    }

    /* =====================================================
       DASHBOARD CHARTS (Chart.js)
    ===================================================== */

    /* Track if charts were already created to avoid re-initializing */
    let chartsCreated = false;

    /**
     * initDashboardCharts()
     * Initializes the line chart and doughnut chart on the Dashboard page.
     * Only runs once due to chartsCreated flag.
     */
    function initDashboardCharts() {
      if (chartsCreated) return;
      chartsCreated = true;

      const months     = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const appData    = [12, 19, 28, 34, 22, 41, 55, 48, 62, 54, 68, 75];

      /* Shared chart grid/tick style */
      const gridOpts = {
        scales: {
          x: { grid: { color: '#f8fafc' }, ticks: { color: '#94a3b8', font: { size: 11 } } },
          y: { grid: { color: '#f8fafc' }, ticks: { color: '#94a3b8', font: { size: 11 } }, beginAtZero: true },
        }
      };

      /* ── Line Chart: Application Trends ── */
      new Chart(document.getElementById('dashLineChart'), {
        type: 'line',
        data: {
          labels: months,
          datasets: [{
            label: 'Applications',
            data: appData,
            borderColor: '#0F6ED0',
            backgroundColor: 'rgba(15,110,208,.07)',
            borderWidth: 2.5,
            pointRadius: 4,
            pointBackgroundColor: '#0F6ED0',
            fill: true,
            tension: .4,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          ...gridOpts,
        }
      });

      /* ── Doughnut Chart: Applicant Status ── */
      new Chart(document.getElementById('dashDoughnut'), {
        type: 'doughnut',
        data: {
          labels: ['New', 'Reviewing', 'Shortlisted', 'Interview', 'Rejected'],
          datasets: [{
            data: [40, 30, 15, 10, 5],
            backgroundColor: ['#f59e0b','#0F6ED0','#10b981','#7c3aed','#ef4444'],
            borderColor: '#fff',
            borderWidth: 3,
            hoverOffset: 8,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '64%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { font: { size: 11 }, padding: 12, color: '#475569' }
            }
          }
        }
      });
    }

    /* =====================================================
       INITIALIZATION — Runs when the DOM is ready
    ===================================================== */
    document.addEventListener('DOMContentLoaded', () => {
      /* Initialize dashboard page (it's the default visible page) */
      initDashboardCharts();

      /* Pre-render notifications so the bell page is ready */
      renderNotifications();

      /* Set today's date as the default deadline in the Post a Job form */
      const deadlineInput = document.getElementById('jDeadline');
      if (deadlineInput) {
        const today = new Date();
        today.setDate(today.getDate() + 30);           /* default: 30 days from now */
        deadlineInput.value = today.toISOString().split('T')[0];
      }
    });

    

    