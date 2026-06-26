 /* =====================================================
       DATA — sample jobs, applications, interviews, etc.
    ===================================================== */

    /* All available job listings */
    let allJobs = [ 
      {
        id: 1, title: 'Senior Process Associate - Team Handling', company: 'KGISL', logo: 'KG',
        category: 'Healthcare & Life Sciences', location: 'Cochin (Ernakulam)', type: 'Full-Time',
        salary: '45,000 INR - 80,000 INR', exp: '1-3 years', posted: '1 Day Ago',
        tags: ['SAP','MS Excel (Advanced)','Healthcare Domain'], recommended: true, saved: false, applied: false,
      },
      {
        id: 2, title: 'Senior Process Executive - Claims', company: 'CTS', logo: 'CT',
        category: 'Healthcare & Life Sciences', location: 'Coimbatore', type: 'Part Time',
        salary: '35,000 INR - 75,000 INR', exp: '1-3 years', posted: '3 days ago',
        tags: ['Claims','Facets','Healthcare'], recommended: true, saved: true, applied: false,
      },
      {
        id: 3, title: 'Software Developer', company: 'Zoho Corporation', logo: 'ZC',
        category: 'Information Technology', location: 'Chennai', type: 'Internship',
        salary: '80,000 INR - 1,50,000 INR', exp: '1-3 years', posted: '5 days ago',
        tags: ['Java (OOP)','HTML/JS','RDBMS/SQL'], recommended: false, saved: false, applied: false,
      },
      {
        id: 4, title: 'Frontend Developer', company: 'TCS', logo: 'TC',
        category: 'Information Technology', location: 'Bangalore', type: 'Full-Time',
        salary: '45,000 INR - 70,000 INR', exp: 'Fresher (0-1 yr)', posted: '1 week ago',
        tags: ['HTML','CSS','JavaScript','React'], recommended: true, saved: true, applied: true,
      },
      {
        id: 5, title: 'HR Executive', company: 'Infosys BPM', logo: 'IB',
        category: 'Business, Finance & Administration', location: 'Mysore', type: 'Full-Time',
        salary: '40,000 INR - 55,000 INR', exp: '3-5 years', posted: '1 week ago',
        tags: ['End-to-End Recruitment','MS Office','Employee Relations'], recommended: false, saved: false, applied: false,
      },
      {
        id: 6, title: 'UI Designer', company: 'Wipro', logo: 'W',
        category: 'Creative, Design & Media', location: 'Remote', type: 'Remote',
        salary: '30,000 INR - 55,000 INR', exp: 'Fresher (0-1 yr)', posted: '2 weeks ago',
        tags: ['Figma','Prototyping','Visual Design Systems'], recommended: false, saved: true, applied: false,
      },
      {
        id: 7, title: 'Sales Executive', company: 'HDFC Bank', logo: 'HB',
        category: 'Sales & Customer Service', location: 'Mumbai', type: 'Full-Time',
        salary: '18,000 INR - 60,000 INR', exp: '1-3 years', posted: '3 days ago',
        tags: ['Field Sales','Relationship Management','Local Language Fluency','AWS'], recommended: true, saved: false, applied: false,
      },
    ];

    /* My submitted applications (tracks status) */
    let myApplications = [
      { job: 'Frontend Developer',  company: 'KGISL',          date: '01 Jun 2025', status: 'Shortlisted'   },
      { job: 'Software Developer',  company: 'TCS',            date: '05 Jun 2025', status: 'Under Review'  },
      { job: 'UI/UX Designer',      company: 'Freshworks',     date: '08 Jun 2025', status: 'Interview'     },
      { job: 'Data Analyst',        company: 'Wipro',          date: '10 Jun 2025', status: 'Rejected'      },
      { job: 'Backend Developer',   company: 'Amazon Dev',     date: '12 Jun 2025', status: 'Under Review'  },
    ];

    /* Upcoming interviews */
    const interviews = [
      {
        role: 'UI/UX Designer', company: 'Freshworks',
        date: '15 Jun 2025', time: '10:00 AM – 11:00 AM',
        mode: 'Video Call (Google Meet)', interviewer: 'Roy, Design Lead',
        link: 'https://meet.google.com/sample', color: 'purple',
      },
      {
        role: 'Frontend Developer', company: 'KGISL',
        date: '18 Jun 2025', time: '2:00 PM – 3:00 PM',
        mode: 'In-Person (Coimbatore Office)', interviewer: 'Priya S., HR Manager',
        link: null, color: 'primary',
      },
    ];

    /* Notifications data */
    const notifData = [
      { icon:'bi-check-circle',   bg:'var(--green-light)',  ic:'var(--green)',   text:'Your application to <b>Zoho Corp</b> was shortlisted!',          time:'10 min ago',  unread:true  },
      { icon:'bi-calendar-check', bg:'var(--purple-light)', ic:'var(--purple)',  text:'Interview scheduled — <b>Freshworks</b> on 15 Jun, 10 AM',        time:'2 hr ago',    unread:true  },
      { icon:'bi-briefcase',      bg:'var(--primary-light)',ic:'var(--primary)', text:'12 new jobs match your profile — <b>React Developer</b>',          time:'Yesterday',   unread:false },
      { icon:'bi-x-circle',       bg:'var(--red-light)',    ic:'var(--red)',     text:'Application to <b>Amazon Dev</b> was not shortlisted this time',   time:'2 days ago',  unread:false },
      { icon:'bi-eye',            bg:'var(--cyan-light)',   ic:'var(--cyan)',    text:'<b>TCS</b> viewed your profile',                                   time:'3 days ago',  unread:false },
    ];

    /* Track current job being applied to (used in modal) */
    let applyingToJob = null;

    /* =====================================================
       PAGE NAVIGATION
       showPage(id, sidebarEl) — switches visible page
    ===================================================== */
    const pageTitles = {
      dashboard:     ['Dashboard',          'Welcome back, Gokz 👋'],
      browse:        ['Browse Jobs',         'Find your next opportunity'],
      saved:         ['Saved Jobs',          'Jobs you bookmarked'],
      applied:       ['My Applications',     'Track your application status'],
      interviews:    ['Interviews',          'Upcoming scheduled interviews'],
      profile:       ['My Profile',          'Manage your personal details'],
      resume:        ['Resume Builder',      'Upload and manage your resumes'],
      notifications: ['Notifications',       'Your recent activity & alerts'],
      settings:      ['Settings',            'Account and privacy preferences'],
    };

    function showPage(id, linkEl) {
      /* Hide all pages */
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      const pg = document.getElementById('page-' + id);
      if (pg) pg.classList.add('active');

      /* Update active sidebar link */
      document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));
      if (linkEl) linkEl.classList.add('active');

      /* Update topbar heading */
      const [title, sub] = pageTitles[id] || [id, ''];
      document.getElementById('pageTitle').textContent    = title;
      document.getElementById('pageSubtitle').textContent = sub;

      /* Close sidebar and dropdowns */
      closeSidebar();
      closeDropdowns();

      /* Page-specific rendering */
      if (id === 'dashboard')     initDashboard();
      if (id === 'browse')        renderBrowse();
      if (id === 'saved')         renderSaved();
      if (id === 'applied')       renderApplications();
      if (id === 'interviews')    renderInterviews();
      if (id === 'notifications') renderNotifications();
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
    ===================================================== */
    function toggleDropdown(id, e) {
      e.stopPropagation();
      const el      = document.getElementById(id);
      const wasOpen = el.classList.contains('open');
      closeDropdowns();
      if (!wasOpen) el.classList.add('open');
    }
    function closeDropdowns() {
      document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
    }
    document.addEventListener('click', closeDropdowns);

    /* =====================================================
       TOAST NOTIFICATION
    ===================================================== */
    function toast(msg, type = 'info') {
      const icons  = { success:'bi-check-circle-fill', error:'bi-x-circle-fill', warning:'bi-exclamation-triangle-fill', info:'bi-info-circle-fill' };
      const colors = { success:'var(--green)', error:'var(--red)', warning:'var(--amber)', info:'var(--primary)' };
      const box    = document.getElementById('toastBox');
      const el     = document.createElement('div');
      el.className = `toast ${type}`;
      el.innerHTML = `
        <i class="bi ${icons[type]}" style="font-size:16px;color:${colors[type]};flex-shrink:0;"></i>
        <span style="flex:1;">${msg}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
      box.appendChild(el);
      setTimeout(() => { el.style.opacity='0'; el.style.transition='.3s'; setTimeout(()=>el.remove(),300); }, 3500);
    }
    
    /* =====================================================
       CONFIRM DIALOG
    ===================================================== */
    let confirmCb = null;
    function confirmAction(title, msg, onYes, danger = false) {
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmMsg').textContent   = msg;
      document.getElementById('confirmIcon').textContent  = danger ? '🗑️' : '⚠️';
      document.getElementById('confirmBtn').style.background = danger ? 'var(--red)' : 'var(--primary)';
      confirmCb = onYes;
      document.getElementById('confirmBg').classList.add('open');
    }
    function confirmYes()  { if (confirmCb) confirmCb(); closeConfirm(); }
    function closeConfirm(){ document.getElementById('confirmBg').classList.remove('open'); confirmCb = null; }

    /* =====================================================
       MODAL HELPERS
    ===================================================== */
    function openModal(id)  { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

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
        window.location.href = '/..//index.html'; 
      }, 1600);
    },
    false
  );
}

    /* =====================================================
       DASHBOARD — Charts and Recommended jobs
    ===================================================== */
    let dashChartsDone = false;

    function initDashboard() {
      if (!dashChartsDone) {
        dashChartsDone = true;
        renderDashboardCharts();
      }
      renderRecommended();
    }

    /* Render application trend line chart + status doughnut */
    function renderDashboardCharts() {
      const months  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const appData = [1, 2, 3, 5, 4, 7, 6, 9, 8, 11, 13, 14];

      const gridStyle = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid:{color:'#f8fafc'}, ticks:{color:'#94a3b8',font:{size:11}} },
          y: { grid:{color:'#f8fafc'}, ticks:{color:'#94a3b8',font:{size:11}}, beginAtZero: true },
        }
      };

      /* Line chart: application history per month */
      new Chart(document.getElementById('dashLine'), {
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
            fill: true, tension: .4,
          }]
        },
        options: gridStyle,
      });

      /* Doughnut chart: application status breakdown */
      new Chart(document.getElementById('dashDough'), {
        type: 'doughnut',
        data: {
          labels: ['Under Review','Shortlisted','Interview','Rejected'],
          datasets: [{
            data: [6, 5, 3, 4],
            backgroundColor: ['#f59e0b','#10b981','#7c3aed','#ef4444'],
            borderColor: '#fff', borderWidth: 3, hoverOffset: 8,
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, cutout: '64%',
          plugins: { legend: { position:'bottom', labels:{font:{size:11},padding:12,color:'#475569'} } }
        }
      });
    }

    /* Render up to 3 recommended jobs on dashboard */
    function renderRecommended() {
      const container = document.getElementById('recJobsList');
      const recs = allJobs.filter(j => j.recommended).slice(0, 3);
      container.innerHTML = recs.map(j => `
        <div style="display:flex;align-items:flex-start;gap:12px;
                    padding:12px 0;border-bottom:1px solid var(--border-light);">
          <div class="co-logo" style="font-size:13px;width:38px;height:38px;">${j.logo}</div>
          <div style="flex:1;">
            <div style="font-weight:700;font-size:13px;">${j.title}
              <span class="rec-badge">Match</span></div>
            <div style="font-size:12px;color:var(--text-sec);">${j.company} · ${j.location}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${j.salary} · ${j.type}</div>
          </div>
          <button class="btn-act ba-blue" onclick="openApplyModal(${j.id})">
            <i class="bi bi-send"></i> Apply
          </button>
        </div>`).join('');
    }

    /* =====================================================
       BROWSE JOBS — render all jobs with filter
    ===================================================== */
    function renderBrowse() {
      const q    = (document.getElementById('browseSearch')?.value || '').toLowerCase();
      const cat  = document.getElementById('browseCategory')?.value || '';
      const type = document.getElementById('browseType')?.value || '';

      const filtered = allJobs.filter(j => {
        const matchQ   = !q   || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.some(t=>t.toLowerCase().includes(q));
        const matchCat = !cat  || j.category === cat;
        const matchTyp = !type || j.type === type;
        return matchQ && matchCat && matchTyp;
      });

      const container = document.getElementById('browseList');

      if (!filtered.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:40px;color:var(--text-muted);">
            <i class="bi bi-search" style="font-size:40px;display:block;margin-bottom:10px;"></i>
            <div>No jobs found. Try different filters.</div>
          </div>`;
        return;
      }

      container.innerHTML = filtered.map(j => `
        <div class="job-card" id="jc-${j.id}">
          <div style="display:flex;align-items:flex-start;gap:14px;">
            <div class="co-logo">${j.logo}</div>
            <div style="flex:1;">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <div>
                  <div class="job-title">${j.title}
                    ${j.recommended ? '<span class="rec-badge">Recommended</span>' : ''}
                  </div>
                  <div class="job-company">${j.company}</div>
                </div>
                <!-- Save / Unsave bookmark button -->
                <button onclick="toggleSave(${j.id})" id="saveBtn-${j.id}"
                        style="background:none;border:none;font-size:20px;cursor:pointer;
                               color:${j.saved?'var(--amber)':'var(--text-muted)'};"
                        title="${j.saved?'Unsave':'Save'}">
                  <i class="bi ${j.saved?'bi-bookmark-heart-fill':'bi-bookmark-heart'}"></i>
                </button>
              </div>
              <div class="job-meta">
                <span><i class="bi bi-geo-alt"></i> ${j.location}</span>
                <span><i class="bi bi-clock"></i> ${j.type}</span>
                <span><i class="bi bi-currency-rupee"></i> ${j.salary}</span>
                <span><i class="bi bi-briefcase"></i> ${j.exp}</span>
                <span><i class="bi bi-calendar3"></i> ${j.posted}</span>
              </div>
              <div class="job-tags">${j.tags.map(t=>`<span class="skill-tag">${t}</span>`).join('')}</div>
            </div>
          </div>
          <!-- Job card action row -->
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap;">
            <button class="btn btn-secondary" style="font-size:12px;padding:6px 14px;"
                    onclick="viewDetails(${j.id})">
                <i class="bi bi-eye"></i> View Details
            </button>
            ${j.applied
              ? `<button class="btn-secondary" disabled style="font-size:12px;padding:6px 14px;opacity:.6;cursor:default;">
                   <i class="bi bi-check-circle"></i> Applied
                 </button>`
              : `<button class="btn-primary" style="font-size:12px;padding:6px 14px;"
                         onclick="openApplyModal(${j.id})">
                   <i class="bi bi-send"></i> Apply Now
                 </button>`
            }
          </div>
        </div>`).join('');
    }

function viewDetails(id) {
  window.location.href = `/JobDetails.html?id=${id}`;
}

    /* Toggle save/unsave a job */
    function toggleSave(id) {
      const j = allJobs.find(x => x.id === id);
      j.saved = !j.saved;
      /* Update the bookmark icon immediately */
      const btn = document.getElementById(`saveBtn-${id}`);
      if (btn) {
        btn.style.color = j.saved ? 'var(--amber)' : 'var(--text-muted)';
        btn.querySelector('i').className = `bi ${j.saved ? 'bi-bookmark-heart-fill' : 'bi-bookmark-heart'}`;
        btn.title = j.saved ? 'Unsave' : 'Save';
      }
      /* Update saved count in sidebar */
      const count = allJobs.filter(x => x.saved).length;
      document.getElementById('savedCount').textContent = count;
      toast(j.saved ? `"${j.title}" saved to bookmarks!` : `"${j.title}" removed from saved jobs.`,
            j.saved ? 'success' : 'warning');
    }

    /* =====================================================
       SAVED JOBS — show only bookmarked jobs
    ===================================================== */
    function renderSaved() {
      const saved = allJobs.filter(j => j.saved);
      const container = document.getElementById('savedList');

      if (!saved.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:60px;color:var(--text-muted);">
            <i class="bi bi-bookmark-heart" style="font-size:48px;display:block;margin-bottom:12px;color:var(--border);"></i>
            <div style="font-size:15px;font-weight:600;">No saved jobs yet</div>
            <div style="font-size:13px;margin-top:6px;">Browse jobs and click the bookmark icon to save them here.</div>
            <button class="btn-primary" style="margin-top:16px;"
                    onclick="showPage('browse', document.querySelector('[onclick*=browse]'))">
              <i class="bi bi-search"></i> Browse Jobs
            </button>
          </div>`;
        return;
      }

      /* Reuse the same job card layout but with unsave button */
      container.innerHTML = saved.map(j => `
        <div class="job-card">
          <div style="display:flex;align-items:flex-start;gap:14px;">
            <div class="co-logo">${j.logo}</div>
            <div style="flex:1;">
              <div class="job-title">${j.title}</div>
              <div class="job-company">${j.company}</div>
              <div class="job-meta">
                <span><i class="bi bi-geo-alt"></i> ${j.location}</span>
                <span><i class="bi bi-clock"></i> ${j.type}</span>
                <span><i class="bi bi-currency-rupee"></i> ${j.salary}</span>
              </div>
              <div class="job-tags">${j.tags.map(t=>`<span class="skill-tag">${t}</span>`).join('')}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap;">
            <button class="btn-secondary" style="font-size:12px;padding:6px 14px;"
                    onclick="toggleSave(${j.id});renderSaved()">
              <i class="bi bi-bookmark-x"></i> Unsave
            </button>
            <button class="btn-primary" style="font-size:12px;padding:6px 14px;"
                    onclick="openApplyModal(${j.id})">
              <i class="bi bi-send"></i> Apply Now
            </button>
          </div>
        </div>`).join('');
    }

    /* =====================================================
       APPLICATIONS TABLE
    ===================================================== */

    /* Map status strings to badge CSS classes */
    function appBadge(s) {
      return { 'Under Review':'b-amber','Shortlisted':'b-green','Interview':'b-purple','Rejected':'b-red','Withdrawn':'b-gray' }[s] || 'b-gray';
    }

    function renderApplications() {
      const tbody = document.getElementById('appTbody');
      if (!myApplications.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--text-muted);">No applications yet.</td></tr>`;
        return;
      }
      tbody.innerHTML = myApplications.map((a, i) => `
        <tr>
          <td><div style="font-weight:600;color:var(--text);">${a.job}</div></td>
          <td>${a.company}</td>
          <td>${a.date}</td>
          <td><span class="badge ${appBadge(a.status)}">${a.status}</span></td>
          <td>
            <button class="btn-act ba-blue" onclick="toast('Viewing application details','info')">
              <i class="bi bi-eye"></i>
            </button>
            ${a.status !== 'Withdrawn' && a.status !== 'Rejected'
              ? `<button class="btn-act ba-red"
                         onclick="confirmAction('Withdraw Application','Withdraw your application to ${a.company}?',()=>withdrawApp(${i}))">
                   <i class="bi bi-x-circle"></i> Withdraw
                 </button>`
              : ''}
          </td>
        </tr>`).join('');
    }

    /* Withdraw a submitted application */
    function withdrawApp(idx) {
      myApplications[idx].status = 'Withdrawn';
      renderApplications();
      toast('Application withdrawn successfully.', 'warning');
    }

    /* Filter application table rows by search text */
    function filterTbl(query, tbodyId) {
      const q = query.toLowerCase();
      document.querySelectorAll(`#${tbodyId} tr`).forEach(tr => {
        tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none';
      });
    }

    /* =====================================================
       APPLY MODAL — open with job info pre-filled
    ===================================================== */
    function openApplyModal(jobId) {
      const j = allJobs.find(x => x.id === jobId);
      if (!j) return;

      /* Show already applied message */
      if (j.applied) {
        toast(`You've already applied for "${j.title}" at ${j.company}.`, 'warning');
        return;
      }

      applyingToJob = j;
      document.getElementById('applyModalSub').textContent =
        `Applying for: ${j.title} at ${j.company}`;
      /* Reset form */
      document.getElementById('applyResume').value   = '';
      document.getElementById('applyCover').value    = '';
      // document.getElementById('applyExpSalary').value= '';
      document.getElementById('applyResumeErr').classList.remove('show');
      openModal('applyModal');
    }

    /* Submit the application */
    function submitApplication() {
      const resume = document.getElementById('applyResume').value;
      const errEl  = document.getElementById('applyResumeErr');

      /* Validate: resume is required */
      if (!resume) {
        errEl.classList.add('show');
        document.getElementById('applyResume').classList.add('error');
        toast('Please select a resume to apply.', 'error');
        return;
      }
      errEl.classList.remove('show');
      document.getElementById('applyResume').classList.remove('error');

      /* Mark job as applied */
      if (applyingToJob) {
        applyingToJob.applied = true;
        /* Add to my applications list */
        myApplications.unshift({
          job: applyingToJob.title,
          company: applyingToJob.company,
          date: new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }),
          status: 'Under Review',
        });
      }

      closeModal('applyModal');
      toast(`Application submitted for "${applyingToJob?.title}" at ${applyingToJob?.company}!`, 'success');
      applyingToJob = null;
    }

    /* =====================================================
       INTERVIEWS — render upcoming interview cards
    ===================================================== */
    function renderInterviews() {
      const container = document.getElementById('interviewList');

      if (!interviews.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:60px;color:var(--text-muted);">
            <i class="bi bi-calendar-x" style="font-size:48px;display:block;margin-bottom:12px;color:var(--border);"></i>
            <div style="font-size:15px;font-weight:600;">No interviews scheduled</div>
          </div>`;
        return;
      }

      const colorMap = {
        primary: ['var(--primary-light)', 'var(--primary)'],
        purple:  ['var(--purple-light)',  'var(--purple)'],
        green:   ['var(--green-light)',   'var(--green)'],
      };

      container.innerHTML = interviews.map(iv => {
        const [bg, fg] = colorMap[iv.color] || colorMap.primary;
        return `
          <div class="job-card">
            <div style="display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap;">
              <!-- Colored date badge -->
              <div style="width:60px;background:${bg};border-radius:10px;
                          display:flex;flex-direction:column;align-items:center;
                          justify-content:center;padding:10px 6px;flex-shrink:0;">
                <div style="font-size:10px;font-weight:700;color:${fg};text-transform:uppercase;">
                  ${iv.date.split(' ')[1]}
                </div>
                <div style="font-size:24px;font-weight:900;color:${fg};line-height:1;">
                  ${iv.date.split(' ')[0]}
                </div>
                <div style="font-size:10px;color:${fg};font-weight:600;">
                  ${iv.date.split(' ')[2]}
                </div>
              </div>
              <div style="flex:1;">
                <div style="font-size:15px;font-weight:700;color:var(--text);">${iv.role}</div>
                <div style="font-size:13px;color:var(--text-sec);font-weight:500;">${iv.company}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:8px;display:flex;flex-direction:column;gap:4px;">
                  <span><i class="bi bi-clock" style="margin-right:5px;"></i>${iv.time}</span>
                  <span><i class="bi bi-camera-video" style="margin-right:5px;"></i>${iv.mode}</span>
                  <span><i class="bi bi-person" style="margin-right:5px;"></i>Interviewer: ${iv.interviewer}</span>
                </div>
              </div>
              <!-- Actions -->
              <div style="display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;">
                ${iv.link ? `
                  <button class="btn-primary" style="font-size:12px;padding:6px 14px;"
                          onclick="toast('Joining interview room…','info')">
                    <i class="bi bi-camera-video"></i> Join Meeting
                  </button>` : ''}
                <button class="btn-secondary" style="font-size:12px;padding:6px 12px;"
                        onclick="toast('Interview added to calendar!','success')">
                  <i class="bi bi-calendar-plus"></i> Add to Calendar
                </button>
                <button class="btn-secondary" style="font-size:12px;padding:6px 12px;"
                        onclick="confirmAction('Reschedule Interview','Request to reschedule this interview?',()=>toast('Reschedule request sent!','info'))">
                  <i class="bi bi-clock-history"></i> Reschedule
                </button>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    /* =====================================================
       NOTIFICATIONS — full list on the notifications page
    ===================================================== */
    function renderNotifications() {
      const container = document.getElementById('notifPage');
      container.innerHTML = notifData.map(n => `
        <div style="display:flex;gap:12px;padding:14px 12px;
                    background:${n.unread?'var(--primary-pale)':'transparent'};
                    border-bottom:1px solid var(--border-light);
                    transition:background .15s;"
             onmouseover="this.style.background='var(--primary-pale)'"
             onmouseout ="this.style.background='${n.unread?'var(--primary-pale)':'transparent'}'">
          <div class="nd-icon" style="background:${n.bg};">
            <i class="bi ${n.icon}" style="color:${n.ic};"></i>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px;color:var(--text);">${n.text}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${n.time}</div>
          </div>
          ${n.unread ? `<div style="width:8px;height:8px;border-radius:50%;background:var(--primary);margin-top:5px;flex-shrink:0;"></div>` : ''}
        </div>`).join('');
    }

    /* =====================================================
       SETTINGS — Change Password Validation
    ===================================================== */
    function changePassword() {
      const cur = document.getElementById('curPwd').value;
      const nw  = document.getElementById('newPwd').value;
      const cfm = document.getElementById('cfmPwd').value;

      if (!cur || !nw || !cfm) {
        toast('All password fields are required.', 'error');
        return;
      }
      if (nw.length < 8) {
        toast('New password must be at least 8 characters.', 'error');
        return;
      }
      if (nw !== cfm) {
        toast('New password and confirm password do not match.', 'error');
        return;
      }

      toast('Password updated successfully!', 'success');
      ['curPwd','newPwd','cfmPwd'].forEach(id => document.getElementById(id).value = '');
    }

    /* =====================================================
       INITIALIZATION — Runs when DOM is ready
    ===================================================== */
    document.addEventListener('DOMContentLoaded', () => {
      /* Initialize dashboard (default active page) */
      initDashboard();

      /* Pre-render notifications */
      renderNotifications();

      /* Update saved job count in sidebar badge */
      document.getElementById('savedCount').textContent = allJobs.filter(j => j.saved).length;

      /* Update notification count in sidebar badge */
      document.getElementById('notifCount').textContent = notifData.filter(n => n.unread).length;
      
    });

    