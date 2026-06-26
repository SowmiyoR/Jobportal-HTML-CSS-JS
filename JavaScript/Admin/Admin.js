'use strict';

/* ══ PAGE META ══ */
const PAGE_META={
  dashboard:['Dashboard','Welcome back, Sowmiya Priya'],
  users:['Manage Users','View, search, block or remove users'],
  employers:['Manage Employers','Approve and verify employer accounts'],
  companies:['Manage Companies','Review and manage registered companies'],
  jobs:['Manage Jobs','Approve, deactivate or remove job listings'],
  skills:['Manage Skills','Add, edit or delete skill tags'],
  categories:['Manage Categories','Manage job categories'],
  applications:['Applications Monitor','View and moderate all applications'],
  notifications:['Notifications','Send and manage system notifications'],
  reports:['Reports & Analytics','Platform growth and trends'],
  settings:['Settings','Profile, security and system configuration'],
}; 

/* ══ DATA ══ */
let users=[
  {id:'#U001',name:'Sowmiya Priya',email:'sowmi@jobportal.com',role:'Admin',status:'Active',joined:'Jan 2025'},
  {id:'#U002',name:'Gokz',email:'gokz@gmail.com',role:'Job Seeker',status:'Active',joined:'Feb 2025'},
  {id:'#U003',name:'Roy',email:'roy@zoho.com',role:'Employer',status:'Active',joined:'Mar 2025'},
  {id:'#U004',name:'Priya',email:'priya@gmail.com',role:'Job Seeker',status:'Blocked',joined:'Mar 2025'},
  {id:'#U005',name:'Vihaan',email:'vihaan@email.com',role:'Job Seeker',status:'Active',joined:'Apr 2025'},
  {id:'#U006',name:'Vasanthi',email:'vasanthi@kgisl.com',role:'Employer',status:'Active',joined:'Apr 2025'},
  {id:'#U007',name:'User984',email:'984@gmail.com',role:'Job Seeker',status:'Blocked',joined:'May 2025'},
];
let employers=[
  {id:'#E001',company:'KGISL',contact:'Vasanthi V',email:'hr@kgisl.com',jobs:18,status:'Verified'},
  {id:'#E002',company:'Cognizant',contact:'Priya',email:'recruit@cts.com',jobs:34,status:'Verified'},
  {id:'#E003',company:'Zoho Corporation',contact:'Roy',email:'careers@zoho.com',jobs:42,status:'Verified'},
  {id:'#E004',company:'TechNovus Pvt',contact:'Soniya',email:'hr@technovus.in',jobs:0,status:'Pending'},
  {id:'#E005',company:'Infosys BPM',contact:'Mariappan',email:'jobs@infosys.com',jobs:27,status:'Verified'},
  {id:'#E006',company:'SpamCo Ltd',contact:'Unknown',email:'info@spam.co',jobs:8,status:'Blocked'},
];
let companies=[
  {id:'#C001',name:'KGISL',industry:'IT Services',location:'Coimbatore',size:'500+',status:'Verified'},
  {id:'#C002',name:'Zoho Corp',industry:'Software',location:'Chennai',size:'12,000+',status:'Verified'},
  {id:'#C003',name:'Cognizant',industry:'IT Consulting',location:'Chennai',size:'300,000+',status:'Verified'},
  {id:'#C004',name:'MedHealth India',industry:'Healthcare',location:'Coimbatore',size:'50+',status:'Pending'},
];
let jobs=[
  {id:'#J001',title:'Senior Process Associate',company:'KGISL',category:'Operations',status:'Active',posted:'01 Jun'},
  {id:'#J002',title:'Software Developer',company:'Zoho Corp',category:'Engineering',status:'Active',posted:'02 Jun'},
  {id:'#J003',title:'UI/UX Designer',company:'Freshworks',category:'Design',status:'Pending',posted:'05 Jun'},
  {id:'#J004',title:'Data Analyst',company:'Cognizant',category:'Data',status:'Active',posted:'06 Jun'},
  {id:'#J005',title:'FAKE: Work from Home',company:'Unknown',category:'—',status:'Flagged',posted:'07 Jun'},
  {id:'#J006',title:'HR Executive',company:'Infosys',category:'HR',status:'Inactive',posted:'08 Jun'},
];
let applications=[
  {id:'#A001',candidate:'Vikram',job:'Software Developer',employer:'Zoho',date:'08 Jun',status:'Under Review'},
  {id:'#A002',candidate:'Kanima',job:'UI/UX Designer',employer:'Freshworks',date:'08 Jun',status:'Interview'},
  {id:'#A003',candidate:'Riya',job:'HR Executive',employer:'Infosys',date:'07 Jun',status:'Rejected'},
  {id:'#A004',candidate:'Bot #442',job:'ALL JOBS',employer:'Multiple',date:'07 Jun',status:'Spam'},
  {id:'#A005',candidate:'Sunil',job:'Senior Associate',employer:'KGISL',date:'06 Jun',status:'Approved'},
  {id:'#A006',candidate:'Vihaan',job:'Data Analyst',employer:'Cognizant',date:'05 Jun',status:'Under Review'},
];
let skills=['JavaScript','Python','React.js','Node.js','SQL','Java','PHP','UI/UX Design','Figma','Machine Learning','Data Analysis','SEO','Digital Marketing','Swift','Kotlin','Docker','AWS','Spring Boot','Photoshop','Excel','Communication','Project Management'];
let categories=[
  {id:1,name:'Engineering',icon:'✨',count:42},
  {id:2,name:'Design',icon:'🎨',count:18},
  {id:3,name:'Marketing',icon:'📢',count:12},
  {id:4,name:'Data Science',icon:'📊',count:24},
  {id:5,name:'HR & Admin',icon:'👥',count:9},
  {id:6,name:'Sales',icon:'💼',count:15},
  {id:7,name:'Operations',icon:'🏭',count:11},
];
let notifInbox=[
  {title:'New job waiting approval',target:'Admins',date:'2 min ago',status:'Unread'},
  {title:'New employer registered',target:'Admins',date:'1 hr ago',status:'Unread'},
  {title:'Application submitted',target:'Admins',date:'3 hr ago',status:'Read'},
  {title:'System maintenance notice',target:'All Users',date:'1 day ago',status:'Read'},
];
let chartsInit={};
let sidebarCollapsed=false;

/* ══ TOAST ══ */
function toast(msg,type='info',duration=3500){
  const icons={success:'bi-check-circle-fill',error:'bi-x-circle-fill',warning:'bi-exclamation-triangle-fill',info:'bi-info-circle-fill'};
  const colors={success:'#10b981',error:'#ef4444',warning:'#f59e0b',info:'#0F6ED0'};
  const el=document.createElement('div');
  el.className=`toast-item ${type}`;
  el.innerHTML=`<i class="bi ${icons[type]} toast-icon" style="color:${colors[type]};"></i><span class="toast-msg">${msg}</span><button class="toast-close" onclick="this.parentElement.remove()"><i class="bi bi-x"></i></button>`;
  document.getElementById('toastContainer').appendChild(el);
  setTimeout(()=>{el.style.opacity='0';setTimeout(()=>el.remove(),300);},duration);
}

/* ══ CONFIRM ══ */
function confirmAction(title,msg,onConfirm,danger=true){
  const ov=document.createElement('div');ov.className='confirm-overlay';
  ov.innerHTML=`<div class="confirm-box"><div style="font-size:2rem;margin-bottom:.5rem;">${danger?'⚠️':'❓'}</div><h5>${title}</h5><p>${msg}</p><div class="confirm-btns"><button class="btn-secondary" id="cnlBtn">Cancel</button><button class="${danger?'btn-danger':'btn-primary'}" id="cfmBtn">Confirm</button></div></div>`;
  document.body.appendChild(ov);
  ov.querySelector('#cnlBtn').onclick=()=>ov.remove();
  ov.querySelector('#cfmBtn').onclick=()=>{ov.remove();onConfirm();};
  ov.onclick=(e)=>{if(e.target===ov)ov.remove();};
}

/* ══ DYN MODAL ══ */
function openDynModal(title,bodyHTML,footerHTML,large=false){
  document.getElementById('dynModalTitle').textContent=title;
  document.getElementById('dynModalBody').innerHTML=bodyHTML;
  document.getElementById('dynModalFooter').innerHTML=footerHTML;
  document.getElementById('dynModalBox').className='cmodal-box'+(large?' lg':'');
  document.getElementById('dynModal').classList.add('open');
}
function closeDynModal(){document.getElementById('dynModal').classList.remove('open');}

/* ══ PROFILE MODAL ══ */
function openProfileModal(){document.getElementById('profileModal').classList.add('open');closeAllDropdowns();}
function closeProfileModal(){document.getElementById('profileModal').classList.remove('open');}

/* ══ SIDEBAR ══ */
function toggleSidebar(){
  const sb=document.getElementById('sidebar'),mw=document.getElementById('mainWrap'),tb=document.getElementById('topbar');
  if(window.innerWidth<=900){sb.classList.toggle('mobile-open');document.getElementById('mobOverlay').classList.toggle('show');}
  else{sidebarCollapsed=!sidebarCollapsed;sb.classList.toggle('collapsed',sidebarCollapsed);mw.classList.toggle('collapsed-offset',sidebarCollapsed);tb.classList.toggle('collapsed-offset',sidebarCollapsed);}
}
function closeMobSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('mobOverlay').classList.remove('show');}

/* ══ NAV ══ */
function gotoPage(id,el){
  document.querySelectorAll('.page-content').forEach(p=>p.classList.remove('active'));
  const pg=document.getElementById('page-'+id);if(pg)pg.classList.add('active');
  document.querySelectorAll('.sb-link').forEach(l=>l.classList.remove('active'));
  if(el)el.classList.add('active');
  const meta=PAGE_META[id];
  if(meta){document.getElementById('pgTitle').textContent=meta[0];document.getElementById('pgSub').textContent=meta[1];}
  if(id==='users')renderUsersTable();
  if(id==='employers')renderEmployersTable();
  if(id==='companies')renderCompaniesTable();
  if(id==='jobs')renderJobsTable();
  if(id==='applications')renderApplicationsTable();
  if(id==='skills')renderSkills();
  if(id==='categories')renderCategories();
  if(id==='notifications')renderNotifInbox();
  if(id==='reports')setTimeout(()=>initReportCharts(),80);
  if(id==='dashboard')setTimeout(()=>initDashboardCharts(),80);
  closeMobSidebar();closeAllDropdowns();
}

/* ══ DROPDOWNS ══ */
function toggleNotifDropdown(e){e.stopPropagation();document.getElementById('avatarDropdown').classList.remove('open');document.getElementById('notifDropdown').classList.toggle('open');}
function toggleAvatarDropdown(e){e.stopPropagation();document.getElementById('notifDropdown').classList.remove('open');document.getElementById('avatarDropdown').classList.toggle('open');}
function closeAllDropdowns(){document.getElementById('notifDropdown').classList.remove('open');document.getElementById('avatarDropdown').classList.remove('open');}
document.addEventListener('click',closeAllDropdowns);

/* ══ LOGOUT ══ */
function doLogout(){
  closeAllDropdowns();
  confirmAction('Logout','Are you sure you want to logout?',
    ()=>{
      localStorage.removeItem('isLoggedIn');
    toast('Logged out successfully. Redirecting…','info');
    setTimeout(()=>{
      window.location.href='/..//index.html';
      },1600);
  },false);
}

/* ══ BADGE HELPERS ══ */
function roleBadge(r){const m={'Admin':'b-admin','Job Seeker':'b-seeker','Employer':'b-employer'};return `<span class="badge ${m[r]||'b-inactive'}">${r}</span>`;}
function statusBadge(s){const m={'Active':'b-active','Blocked':'b-blocked','Pending':'b-pending','Verified':'b-verified','Approved':'b-approved','Inactive':'b-inactive','Flagged':'b-flagged','Under Review':'b-pending','Interview':'b-interview','Rejected':'b-blocked','Spam':'b-flagged','Unread':'b-pending','Read':'b-inactive'};return `<span class="badge ${m[s]||'b-inactive'}">${s}</span>`;}
function initials(n){return n.split(' ').map(p=>p[0]).join('').toUpperCase().slice(0,2);}
function validateField(id,cond,errMsg){
  const el=document.getElementById(id);if(!el)return true;
  el.classList.remove('is-invalid');
  const fb=el.nextElementSibling;
  if(!cond(el.value)){el.classList.add('is-invalid');if(fb&&fb.classList.contains('invalid-feedback'))fb.textContent=errMsg;return false;}
  return true;
}
function clearInvalid(modal){modal.querySelectorAll('.is-invalid').forEach(e=>e.classList.remove('is-invalid'));}

/* ══════════════════════════════
   MANAGE USERS
══════════════════════════════ */
function renderUsersTable(filter='',roleF='',statusF=''){
  const tbody=document.getElementById('usersTbody');
  let list=users.filter(u=>{
    const mt=!filter||u.name.toLowerCase().includes(filter)||u.email.toLowerCase().includes(filter)||u.id.toLowerCase().includes(filter);
    return mt&&(!roleF||u.role===roleF)&&(!statusF||u.status===statusF);
  });
  if(!list.length){tbody.innerHTML=`<tr><td colspan="7" style="text-align:center;padding:2rem;color:#94a3b8;">No users found.</td></tr>`;return;}
  tbody.innerHTML=list.map(u=>`
  <tr>
    <td><span class="u-avatar">${initials(u.name)}</span></td>
    <td><strong style="color:#1e293b;">${u.name}</strong><div style="font-size:.72rem;color:#94a3b8;">${u.id}</div></td>
    <td>${u.email}</td>
    <td>${roleBadge(u.role)}</td>
    <td>${statusBadge(u.status)}</td>
    <td>${u.joined}</td>
    <td><div style="display:flex;gap:.3rem;flex-wrap:wrap;">
      <button class="ab ab-view btn-sm" onclick="viewUser('${u.id}')"><i class="bi bi-eye"></i></button>
      <button class="ab ab-edit btn-sm" onclick="openEditUserModal('${u.id}')"><i class="bi bi-pencil"></i></button>
      <button class="ab ${u.status==='Blocked'?'ab-approve':'ab-block'} btn-sm" onclick="toggleBlockUser('${u.id}')"><i class="bi ${u.status==='Blocked'?'bi-unlock':'bi-slash-circle'}"></i> ${u.status==='Blocked'?'Unblock':'Block'}</button>
      <button class="ab ab-delete btn-sm" onclick="deleteUser('${u.id}')"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
  document.getElementById('usersCount').textContent=`Showing ${list.length} of ${users.length}`;
}
function filterUsers(){renderUsersTable(document.getElementById('userSearch').value.toLowerCase(),document.getElementById('userRoleFilter').value,document.getElementById('userStatusFilter').value);}
function viewUser(id){
  const u=users.find(x=>x.id===id);
  openDynModal('User Profile',`
    <div style="text-align:center;margin-bottom:1.2rem;"><div class="profile-avatar-big" style="margin:0 auto .75rem;">${initials(u.name)}</div><h5 style="font-weight:800;">${u.name}</h5>${roleBadge(u.role)}</div>
    <div style="background:#f8fafc;border-radius:10px;padding:1rem 1.2rem;">
      <div class="detail-row"><span class="detail-label">ID</span><span class="detail-val">${u.id}</span></div>
      <div class="detail-row"><span class="detail-label">Email</span><span class="detail-val">${u.email}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(u.status)}</span></div>
      <div class="detail-row"><span class="detail-label">Joined</span><span class="detail-val">${u.joined}</span></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Close</button><button class="btn-primary" onclick="closeDynModal();openEditUserModal('${u.id}')"><i class="bi bi-pencil me-1"></i>Edit</button>`
  );
}
function openAddUserModal(){
  openDynModal('Add New User',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Full Name <span style="color:red">*</span></label><input type="text" id="mu_name" placeholder="Enter full name…"/><div class="invalid-feedback">Full name is required.</div></div>
        <div class="col-6"><label>Email <span style="color:red">*</span></label><input type="email" id="mu_email" placeholder="user@email.com"/><div class="invalid-feedback">Valid email is required.</div></div>
        <div class="col-6"><label>Phone</label><input type="tel" id="mu_phone" placeholder="+91 9876543210"/></div>
        <div class="col-6"><label>Role <span style="color:red">*</span></label><select id="mu_role"><option value="">Select role…</option><option>Job Seeker</option><option>Employer</option><option>Admin</option></select><div class="invalid-feedback">Role is required.</div></div>
        <div class="col-6"><label>Password <span style="color:red">*</span></label><input type="password" id="mu_pass" placeholder="Min 6 characters"/><div class="invalid-feedback">Password must be at least 6 characters.</div></div>
        <div class="col-6"><label>Status</label><select id="mu_status"><option>Active</option><option>Blocked</option></select></div>
        <div class="col-12"><label>Joined Date</label><input type="month" id="mu_joined"/></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitAddUser()"><i class="bi bi-check me-1"></i>Add User</button>`
  );
}
function submitAddUser(){
  let ok=true;
  if(!validateField('mu_name',v=>v.trim(),'Full name is required.'))ok=false;
  if(!validateField('mu_email',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Valid email is required.'))ok=false;
  if(!validateField('mu_role',v=>v,'Role is required.'))ok=false;
  if(!validateField('mu_pass',v=>v.length>=6,'Password must be at least 6 characters.'))ok=false;
  if(!ok){toast('Please fix the errors in the form.','error');return;}
  const name=document.getElementById('mu_name').value.trim();
  const email=document.getElementById('mu_email').value.trim();
  const role=document.getElementById('mu_role').value;
  const status=document.getElementById('mu_status').value;
  const joined=document.getElementById('mu_joined').value||'2026';
  const newId='#U'+String(users.length+1).padStart(3,'0');
  users.push({id:newId,name,email,role,status,joined});
  renderUsersTable();closeDynModal();
  toast(`✔ User "${name}" added successfully!`,'success');
}
function openEditUserModal(id){
  const u=users.find(x=>x.id===id);
  openDynModal('Edit User — '+u.name,`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Full Name <span style="color:red">*</span></label><input type="text" id="eu_name" value="${u.name}"/><div class="invalid-feedback">Full name is required.</div></div>
        <div class="col-6"><label>Email <span style="color:red">*</span></label><input type="email" id="eu_email" value="${u.email}"/><div class="invalid-feedback">Valid email is required.</div></div>
        <div class="col-6"><label>Role <span style="color:red">*</span></label><select id="eu_role"><option ${u.role==='Job Seeker'?'selected':''}>Job Seeker</option><option ${u.role==='Employer'?'selected':''}>Employer</option><option ${u.role==='Admin'?'selected':''}>Admin</option></select></div>
        <div class="col-6"><label>Status</label><select id="eu_status"><option ${u.status==='Active'?'selected':''}>Active</option><option ${u.status==='Blocked'?'selected':''}>Blocked</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitEditUser('${u.id}')"><i class="bi bi-check me-1"></i>Save Changes</button>`
  );
}
function submitEditUser(id){
  let ok=true;
  if(!validateField('eu_name',v=>v.trim(),'Full name is required.'))ok=false;
  if(!validateField('eu_email',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Valid email is required.'))ok=false;
  if(!ok){toast('Please fix the errors in the form.','error');return;}
  const u=users.find(x=>x.id===id);
  u.name=document.getElementById('eu_name').value.trim();
  u.email=document.getElementById('eu_email').value.trim();
  u.role=document.getElementById('eu_role').value;
  u.status=document.getElementById('eu_status').value;
  renderUsersTable();closeDynModal();
  toast(`✔ User "${u.name}" updated successfully!`,'success');
}
function toggleBlockUser(id){
  const u=users.find(x=>x.id===id);const action=u.status==='Blocked'?'Unblock':'Block';
  confirmAction(`${action} User`,`${action} <strong>${u.name}</strong>?`,()=>{
    u.status=u.status==='Blocked'?'Active':'Blocked';renderUsersTable();
    toast(`User "${u.name}" ${action.toLowerCase()}ed.`,u.status==='Active'?'success':'warning');
  },u.status!=='Blocked');
}
function deleteUser(id){
  const u=users.find(x=>x.id===id);
  confirmAction('Delete User',`Permanently delete <strong>${u.name}</strong>? This cannot be undone.`,()=>{
    users=users.filter(x=>x.id!==id);renderUsersTable();
    toast(`User "${u.name}" deleted.`,'success');
  });
}

/* ══════════════════════════════
   MANAGE EMPLOYERS
══════════════════════════════ */
function renderEmployersTable(filter='',statusF=''){
  const tbody=document.getElementById('employersTbody');
  let list=employers.filter(e=>(!filter||e.company.toLowerCase().includes(filter)||e.email.toLowerCase().includes(filter))&&(!statusF||e.status===statusF));
  if(!list.length){tbody.innerHTML=`<tr><td colspan="6" style="text-align:center;padding:2rem;color:#94a3b8;">No employers found.</td></tr>`;return;}
  tbody.innerHTML=list.map(e=>`
  <tr>
    <td><strong style="color:#1e293b;">${e.company}</strong><div style="font-size:.72rem;color:#94a3b8;">${e.id}</div></td>
    <td>${e.contact}</td><td>${e.email}</td><td>${e.jobs}</td><td>${statusBadge(e.status)}</td>
    <td><div style="display:flex;gap:.3rem;flex-wrap:wrap;">
      <button class="ab ab-view btn-sm" onclick="viewEmployer('${e.id}')"><i class="bi bi-eye"></i></button>
      ${e.status==='Pending'?`<button class="ab ab-approve btn-sm" onclick="approveEmployer('${e.id}')"><i class="bi bi-check-circle"></i> Approve</button>`:''}
      <button class="ab ${e.status==='Blocked'?'ab-approve':'ab-block'} btn-sm" onclick="toggleBlockEmployer('${e.id}')"><i class="bi ${e.status==='Blocked'?'bi-unlock':'bi-slash-circle'}"></i></button>
      <button class="ab ab-delete btn-sm" onclick="deleteEmployer('${e.id}')"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
}
function filterEmployers(){renderEmployersTable(document.getElementById('empSearch').value.toLowerCase(),document.getElementById('empStatusFilter').value);}
function viewEmployer(id){
  const e=employers.find(x=>x.id===id);
  openDynModal('Employer Details',`
    <div style="background:#f8fafc;border-radius:10px;padding:1rem 1.2rem;">
      <div class="detail-row"><span class="detail-label">ID</span><span class="detail-val">${e.id}</span></div>
      <div class="detail-row"><span class="detail-label">Company</span><span class="detail-val"><strong>${e.company}</strong></span></div>
      <div class="detail-row"><span class="detail-label">Contact</span><span class="detail-val">${e.contact}</span></div>
      <div class="detail-row"><span class="detail-label">Email</span><span class="detail-val">${e.email}</span></div>
      <div class="detail-row"><span class="detail-label">Jobs Posted</span><span class="detail-val">${e.jobs}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(e.status)}</span></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Close</button>`
  );
}
function openAddEmployerModal(){
  openDynModal('Add Employer',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Company Name <span style="color:red">*</span></label><input type="text" id="ae_company" placeholder="Company name…"/><div class="invalid-feedback">Company name is required.</div></div>
        <div class="col-6"><label>Contact Person <span style="color:red">*</span></label><input type="text" id="ae_contact" placeholder="HR Manager name…"/><div class="invalid-feedback">Contact name is required.</div></div>
        <div class="col-6"><label>Email <span style="color:red">*</span></label><input type="email" id="ae_email" placeholder="hr@company.com"/><div class="invalid-feedback">Valid email is required.</div></div>
        <div class="col-6"><label>Status</label><select id="ae_status"><option>Pending</option><option>Verified</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitAddEmployer()"><i class="bi bi-check me-1"></i>Add Employer</button>`
  );
}
function submitAddEmployer(){
  let ok=true;
  if(!validateField('ae_company',v=>v.trim(),'Company name is required.'))ok=false;
  if(!validateField('ae_contact',v=>v.trim(),'Contact name is required.'))ok=false;
  if(!validateField('ae_email',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Valid email is required.'))ok=false;
  if(!ok){toast('Please fix the errors in the form.','error');return;}
  const company=document.getElementById('ae_company').value.trim();
  employers.push({id:'#E'+String(employers.length+1).padStart(3,'0'),company,contact:document.getElementById('ae_contact').value.trim(),email:document.getElementById('ae_email').value.trim(),jobs:0,status:document.getElementById('ae_status').value});
  renderEmployersTable();closeDynModal();
  toast(`✔ Employer "${company}" added successfully!`,'success');
}
function approveEmployer(id){const e=employers.find(x=>x.id===id);e.status='Verified';renderEmployersTable();toast(`✔ "${e.company}" approved and verified!`,'success');}
function toggleBlockEmployer(id){
  const e=employers.find(x=>x.id===id);const action=e.status==='Blocked'?'Unblock':'Block';
  confirmAction(`${action} Employer`,`${action} <strong>${e.company}</strong>?`,()=>{
    e.status=e.status==='Blocked'?'Verified':'Blocked';renderEmployersTable();
    toast(`"${e.company}" ${action.toLowerCase()}ed.`,e.status==='Blocked'?'warning':'success');
  },e.status!=='Blocked');
}
function deleteEmployer(id){
  const e=employers.find(x=>x.id===id);
  confirmAction('Delete Employer',`Permanently delete <strong>${e.company}</strong>?`,()=>{
    employers=employers.filter(x=>x.id!==id);renderEmployersTable();
    toast(`"${e.company}" deleted.`,'success');
  });
}

/* ══════════════════════════════
   MANAGE COMPANIES
══════════════════════════════ */
function renderCompaniesTable(filter=''){
  const tbody=document.getElementById('companiesTbody');
  let list=companies.filter(c=>!filter||c.name.toLowerCase().includes(filter)||c.industry.toLowerCase().includes(filter));
  tbody.innerHTML=list.map(c=>`
  <tr>
    <td><strong style="color:#1e293b;">${c.name}</strong><div style="font-size:.72rem;color:#94a3b8;">${c.id}</div></td>
    <td>${c.industry}</td><td>${c.location}</td><td>${c.size}</td><td>${statusBadge(c.status)}</td>
    <td><div style="display:flex;gap:.3rem;flex-wrap:wrap;">
      <button class="ab ab-view btn-sm" onclick="viewCompany('${c.id}')"><i class="bi bi-eye"></i> View</button>
      <button class="ab ab-edit btn-sm" onclick="openEditCompanyModal('${c.id}')"><i class="bi bi-pencil"></i></button>
      ${c.status==='Pending'?`<button class="ab ab-approve btn-sm" onclick="verifyCompany('${c.id}')"><i class="bi bi-check"></i> Verify</button>`:''}
      <button class="ab ab-delete btn-sm" onclick="deleteCompany('${c.id}')"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
}
function viewCompany(id){
  const c=companies.find(x=>x.id===id);
  openDynModal('Company Details',`
    <div style="background:#f8fafc;border-radius:10px;padding:1rem 1.2rem;">
      <div class="detail-row"><span class="detail-label">Company</span><span class="detail-val"><strong>${c.name}</strong></span></div>
      <div class="detail-row"><span class="detail-label">Industry</span><span class="detail-val">${c.industry}</span></div>
      <div class="detail-row"><span class="detail-label">Location</span><span class="detail-val">${c.location}</span></div>
      <div class="detail-row"><span class="detail-label">Size</span><span class="detail-val">${c.size} employees</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(c.status)}</span></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Close</button>`
  );
}
function openAddCompanyModal(){
  openDynModal('Add Company',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Company Name <span style="color:red">*</span></label><input type="text" id="ac_name" placeholder="Company name…"/><div class="invalid-feedback">Company name is required.</div></div>
        <div class="col-6"><label>Industry <span style="color:red">*</span></label><input type="text" id="ac_industry" placeholder="e.g. IT Services…"/><div class="invalid-feedback">Industry is required.</div></div>
        <div class="col-6"><label>Location <span style="color:red">*</span></label><input type="text" id="ac_location" placeholder="City…"/><div class="invalid-feedback">Location is required.</div></div>
        <div class="col-6"><label>Company Size</label><select id="ac_size"><option>1-50</option><option>50-200</option><option>200-500</option><option>500+</option><option>1,000+</option></select></div>
        <div class="col-6"><label>Status</label><select id="ac_status"><option>Pending</option><option>Verified</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitAddCompany()"><i class="bi bi-check me-1"></i>Add Company</button>`
  );
}
function submitAddCompany(){
  let ok=true;
  if(!validateField('ac_name',v=>v.trim(),'Company name is required.'))ok=false;
  if(!validateField('ac_industry',v=>v.trim(),'Industry is required.'))ok=false;
  if(!validateField('ac_location',v=>v.trim(),'Location is required.'))ok=false;
  if(!ok){toast('Please fix the errors.','error');return;}
  const name=document.getElementById('ac_name').value.trim();
  companies.push({id:'#C'+String(companies.length+1).padStart(3,'0'),name,industry:document.getElementById('ac_industry').value.trim(),location:document.getElementById('ac_location').value.trim(),size:document.getElementById('ac_size').value,status:document.getElementById('ac_status').value});
  renderCompaniesTable();closeDynModal();
  toast(`✔ Company "${name}" added!`,'success');
}
function openEditCompanyModal(id){
  const c=companies.find(x=>x.id===id);
  openDynModal('Edit Company',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Company Name <span style="color:red">*</span></label><input type="text" id="ec_name" value="${c.name}"/><div class="invalid-feedback">Required.</div></div>
        <div class="col-6"><label>Industry</label><input type="text" id="ec_industry" value="${c.industry}"/></div>
        <div class="col-6"><label>Location</label><input type="text" id="ec_location" value="${c.location}"/></div>
        <div class="col-6"><label>Status</label><select id="ec_status"><option ${c.status==='Pending'?'selected':''}>Pending</option><option ${c.status==='Verified'?'selected':''}>Verified</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitEditCompany('${c.id}')">Save Changes</button>`
  );
} 
function submitEditCompany(id){
  if(!validateField('ec_name',v=>v.trim(),'Company name is required.')){toast('Company name is required.','error');return;}
  const c=companies.find(x=>x.id===id);
  c.name=document.getElementById('ec_name').value.trim();
  c.industry=document.getElementById('ec_industry').value.trim();
  c.location=document.getElementById('ec_location').value.trim();
  c.status=document.getElementById('ec_status').value;
  renderCompaniesTable();closeDynModal();
  toast(`✔ Company "${c.name}" updated!`,'success');
}
function verifyCompany(id){const c=companies.find(x=>x.id===id);c.status='Verified';renderCompaniesTable();toast(`✔ "${c.name}" verified!`,'success');}
function deleteCompany(id){
  const c=companies.find(x=>x.id===id);
  confirmAction('Delete Company',`Delete <strong>${c.name}</strong>?`,()=>{
    companies=companies.filter(x=>x.id!==id);renderCompaniesTable();toast(`"${c.name}" deleted.`,'success');
  });
}

/* ══════════════════════════════
   MANAGE JOBS
══════════════════════════════ */
function renderJobsTable(filter='',statusF='',catF=''){
  const tbody=document.getElementById('jobsTbody');
  let list=jobs.filter(j=>(!filter||j.title.toLowerCase().includes(filter)||j.company.toLowerCase().includes(filter))&&(!statusF||j.status===statusF)&&(!catF||j.category===catF));
  if(!list.length){tbody.innerHTML=`<tr><td colspan="6" style="text-align:center;padding:2rem;color:#94a3b8;">No jobs found.</td></tr>`;return;}
  tbody.innerHTML=list.map(j=>`
  <tr>
    <td><strong style="color:#1e293b;">${j.title}</strong></td>
    <td>${j.company}</td><td>${j.category}</td><td>${statusBadge(j.status)}</td><td>${j.posted}</td>
    <td><div style="display:flex;gap:.3rem;flex-wrap:wrap;">
      <button class="ab ab-view btn-sm" onclick="viewJob('${j.id}')"><i class="bi bi-eye"></i></button>
      <button class="ab ab-edit btn-sm" onclick="openEditJobModal('${j.id}')"><i class="bi bi-pencil"></i></button>
      ${j.status==='Pending'?`<button class="ab ab-approve btn-sm" onclick="approveJob('${j.id}')"><i class="bi bi-check-circle"></i> Approve</button>`:''}
      ${j.status==='Active'?`<button class="ab ab-block btn-sm" onclick="deactivateJob('${j.id}')"><i class="bi bi-pause-circle"></i> Deactivate</button>`:''}
      ${j.status==='Inactive'?`<button class="ab ab-approve btn-sm" onclick="activateJob('${j.id}')"><i class="bi bi-play-circle"></i> Activate</button>`:''}
      <button class="ab ab-flag btn-sm" onclick="flagJob('${j.id}')"><i class="bi bi-flag"></i> Flag</button>
      <button class="ab ab-delete btn-sm" onclick="deleteJob('${j.id}')"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
}
function filterJobs(){renderJobsTable(document.getElementById('jobSearch').value.toLowerCase(),document.getElementById('jobStatusFilter').value,document.getElementById('jobCatFilter').value);}
function viewJob(id){
  const j=jobs.find(x=>x.id===id);
  openDynModal('Job Details',`
    <div style="background:#f8fafc;border-radius:10px;padding:1rem 1.2rem;">
      <div class="detail-row"><span class="detail-label">Job Title</span><span class="detail-val"><strong>${j.title}</strong></span></div>
      <div class="detail-row"><span class="detail-label">Company</span><span class="detail-val">${j.company}</span></div>
      <div class="detail-row"><span class="detail-label">Category</span><span class="detail-val">${j.category}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(j.status)}</span></div>
      <div class="detail-row"><span class="detail-label">Posted</span><span class="detail-val">${j.posted}</span></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Close</button>${j.status==='Pending'?`<button class="btn-primary" onclick="closeDynModal();approveJob('${j.id}')"><i class="bi bi-check me-1"></i>Approve</button>`:''}`
  );
}
function openAddJobModal(){
  openDynModal('Post New Job',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Job Title <span style="color:red">*</span></label><input type="text" id="aj_title" placeholder="e.g. Software Developer…"/><div class="invalid-feedback">Job title is required.</div></div>
        <div class="col-6"><label>Company <span style="color:red">*</span></label><input type="text" id="aj_company" placeholder="Company name…"/><div class="invalid-feedback">Company is required.</div></div>
        <div class="col-6"><label>Category <span style="color:red">*</span></label><select id="aj_cat"><option value="">Select…</option><option>Engineering</option><option>Design</option><option>Data</option><option>HR</option><option>Marketing</option><option>Operations</option></select><div class="invalid-feedback">Category is required.</div></div>
        <div class="col-6"><label>Posted Date</label><input type="text" id="aj_posted" placeholder="e.g. 01 Jun"/></div>
        <div class="col-6"><label>Status</label><select id="aj_status"><option>Pending</option><option>Active</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitAddJob()"><i class="bi bi-check me-1"></i>Post Job</button>`,true
  );
}
function submitAddJob(){
  let ok=true;
  if(!validateField('aj_title',v=>v.trim(),'Job title is required.'))ok=false;
  if(!validateField('aj_company',v=>v.trim(),'Company is required.'))ok=false;
  if(!validateField('aj_cat',v=>v,'Category is required.'))ok=false;
  if(!ok){toast('Please fix the errors.','error');return;}
  const title=document.getElementById('aj_title').value.trim();
  jobs.push({id:'#J'+String(jobs.length+1).padStart(3,'0'),title,company:document.getElementById('aj_company').value.trim(),category:document.getElementById('aj_cat').value,status:document.getElementById('aj_status').value,posted:document.getElementById('aj_posted').value||'Now'});
  renderJobsTable();closeDynModal();
  toast(`✔ Job "${title}" posted!`,'success');
}
function openEditJobModal(id){
  const j=jobs.find(x=>x.id===id);
  openDynModal('Edit Job',`
    <div class="af">
      <div class="row g-3">
        <div class="col-6"><label>Job Title <span style="color:red">*</span></label><input type="text" id="ej_title" value="${j.title}"/><div class="invalid-feedback">Required.</div></div>
        <div class="col-6"><label>Company</label><input type="text" id="ej_company" value="${j.company}"/></div>
        <div class="col-6"><label>Category</label><select id="ej_cat"><option ${j.category==='Engineering'?'selected':''}>Engineering</option><option ${j.category==='Design'?'selected':''}>Design</option><option ${j.category==='Data'?'selected':''}>Data</option><option ${j.category==='HR'?'selected':''}>HR</option><option ${j.category==='Marketing'?'selected':''}>Marketing</option><option ${j.category==='Operations'?'selected':''}>Operations</option><option value="—" ${j.category==='—'?'selected':''}>—</option></select></div>
        <div class="col-6"><label>Status</label><select id="ej_status"><option ${j.status==='Active'?'selected':''}>Active</option><option ${j.status==='Pending'?'selected':''}>Pending</option><option ${j.status==='Inactive'?'selected':''}>Inactive</option><option ${j.status==='Flagged'?'selected':''}>Flagged</option></select></div>
      </div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitEditJob('${j.id}')">Save Changes</button>`
  );
}
function submitEditJob(id){
  if(!validateField('ej_title',v=>v.trim(),'Job title is required.')){toast('Job title is required.','error');return;}
  const j=jobs.find(x=>x.id===id);
  j.title=document.getElementById('ej_title').value.trim();
  j.company=document.getElementById('ej_company').value.trim();
  j.category=document.getElementById('ej_cat').value;
  j.status=document.getElementById('ej_status').value;
  renderJobsTable();closeDynModal();
  toast(`✔ Job "${j.title}" updated!`,'success');
}
function approveJob(id){const j=jobs.find(x=>x.id===id);j.status='Active';renderJobsTable();toast(`✔ "${j.title}" approved and now live!`,'success');}
function deactivateJob(id){const j=jobs.find(x=>x.id===id);confirmAction('Deactivate Job',`Deactivate <strong>${j.title}</strong>?`,()=>{j.status='Inactive';renderJobsTable();toast(`"${j.title}" deactivated.`,'warning');});}
function activateJob(id){const j=jobs.find(x=>x.id===id);j.status='Active';renderJobsTable();toast(`✔ "${j.title}" re-activated!`,'success');}
function flagJob(id){const j=jobs.find(x=>x.id===id);confirmAction('Flag as Fake',`Mark <strong>${j.title}</strong> as spam/fake?`,()=>{j.status='Flagged';renderJobsTable();toast(`"${j.title}" flagged as fake.`,'error');});}
function deleteJob(id){const j=jobs.find(x=>x.id===id);confirmAction('Delete Job',`Permanently delete <strong>${j.title}</strong>?`,()=>{jobs=jobs.filter(x=>x.id!==id);renderJobsTable();toast(`"${j.title}" deleted.`,'success');});}

/* ══════════════════════════════
   APPLICATIONS
══════════════════════════════ */
function renderApplicationsTable(filter='',statusF=''){
  const tbody=document.getElementById('appsTbody');
  let list=applications.filter(a=>(!filter||a.candidate.toLowerCase().includes(filter)||a.job.toLowerCase().includes(filter))&&(!statusF||a.status===statusF));
  if(!list.length){tbody.innerHTML=`<tr><td colspan="6" style="text-align:center;padding:2rem;color:#94a3b8;">No applications found.</td></tr>`;return;}
  tbody.innerHTML=list.map(a=>`
  <tr>
    <td><strong style="color:#1e293b;">${a.candidate}</strong></td>
    <td>${a.job}</td><td>${a.employer}</td><td>${a.date}</td><td>${statusBadge(a.status)}</td>
    <td><div style="display:flex;gap:.3rem;flex-wrap:wrap;">
      <button class="ab ab-view btn-sm" onclick="viewApplication('${a.id}')"><i class="bi bi-eye"></i> View</button>
      <button class="ab ab-approve btn-sm" onclick="approveApp('${a.id}')"><i class="bi bi-check"></i> Approve</button>
      <button class="ab ab-flag btn-sm" onclick="spamApp('${a.id}')"><i class="bi bi-flag"></i> Spam</button>
      <button class="ab ab-delete btn-sm" onclick="rejectApp('${a.id}')"><i class="bi bi-x"></i> Reject</button>
    </div></td>
  </tr>`).join('');
}
function viewApplication(id){
  const a=applications.find(x=>x.id===id);
  openDynModal('Application Details',`
    <div style="background:#f8fafc;border-radius:10px;padding:1rem 1.2rem;">
      <div class="detail-row"><span class="detail-label">Candidate</span><span class="detail-val"><strong>${a.candidate}</strong></span></div>
      <div class="detail-row"><span class="detail-label">Job Applied</span><span class="detail-val">${a.job}</span></div>
      <div class="detail-row"><span class="detail-label">Employer</span><span class="detail-val">${a.employer}</span></div>
      <div class="detail-row"><span class="detail-label">Date</span><span class="detail-val">${a.date}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="detail-val">${statusBadge(a.status)}</span></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Close</button><button class="btn-primary" onclick="closeDynModal();approveApp('${a.id}')"><i class="bi bi-check me-1"></i>Approve</button>`
  );
}
function filterApps(){renderApplicationsTable(document.getElementById('appSearch').value.toLowerCase(),document.getElementById('appStatusFilter').value);}
function approveApp(id){const a=applications.find(x=>x.id===id);a.status='Approved';renderApplicationsTable();toast(`✔ Application ${id} approved!`,'success');}
function spamApp(id){const a=applications.find(x=>x.id===id);a.status='Spam';renderApplicationsTable();toast(`Application ${id} marked as spam.`,'warning');}
function rejectApp(id){
  confirmAction('Reject Application','Reject this application?',()=>{
    const a=applications.find(x=>x.id===id);a.status='Rejected';renderApplicationsTable();toast(`Application ${id} rejected.`,'error');
  });
}

/* ══════════════════════════════
   SKILLS
══════════════════════════════ */
function renderSkills(filter=''){
  const wrap=document.getElementById('skillsWrap');
  const list=skills.filter(s=>s.toLowerCase().includes(filter.toLowerCase()));
  wrap.innerHTML=list.length?list.map(s=>`<span class="skill-tag">${s}<button class="del" onclick="deleteSkill('${s}')">×</button></span>`).join(''):`<p style="color:#94a3b8;font-size:.85rem;padding:.5rem 0;">No skills found.</p>`;
}
function addSkill(){
  const input=document.getElementById('skillNameInput'),catEl=document.getElementById('skillCatInput');
  const name=input.value.trim();let valid=true;
  input.classList.remove('is-invalid');catEl.classList.remove('is-invalid');
  if(!name){input.classList.add('is-invalid');valid=false;}
  if(!catEl.value){catEl.classList.add('is-invalid');valid=false;}
  if(!valid){toast('Please fill all required fields.','error');return;}
  if(skills.includes(name)){toast(`"${name}" already exists!`,'warning');return;}
  skills.push(name);input.value='';catEl.value='';
  renderSkills();toast(`✔ Skill "${name}" added!`,'success');
}
function deleteSkill(name){
  confirmAction('Delete Skill',`Remove skill <strong>${name}</strong>?`,()=>{
    skills=skills.filter(s=>s!==name);renderSkills();toast(`Skill "${name}" deleted.`,'success');
  });
}

/* ══════════════════════════════
   CATEGORIES
══════════════════════════════ */
function renderCategories(){
  const tbody=document.getElementById('catTbody');
  tbody.innerHTML=categories.map(c=>`
  <tr>
    <td>${c.id}</td><td style="font-size:1.2rem;">${c.icon||'📁'}</td>
    <td><strong style="color:#1e293b;">${c.name}</strong></td><td>${c.count}</td>
    <td><div style="display:flex;gap:.3rem;">
      <button class="ab ab-edit btn-sm" onclick="openEditCatModal(${c.id})"><i class="bi bi-pencil"></i></button>
      <button class="ab ab-delete btn-sm" onclick="deleteCategory(${c.id})"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
}
function addCategory(){
  const el=document.getElementById('catNameInput'),icon=document.getElementById('catIconInput').value.trim()||'📁';
  const name=el.value.trim();el.classList.remove('is-invalid');
  if(!name){el.classList.add('is-invalid');toast('Category name is required.','error');return;}
  if(categories.find(c=>c.name===name)){toast(`"${name}" already exists!`,'warning');return;}
  categories.push({id:categories.length+1,name,icon,count:0});
  el.value='';document.getElementById('catIconInput').value='';
  renderCategories();toast(`✔ Category "${name}" added!`,'success');
}
function openEditCatModal(id){
  const c=categories.find(x=>x.id===id);
  openDynModal('Edit Category',`
    <div class="af">
      <label>Category Name <span style="color:red">*</span></label>
      <input type="text" id="ec_catname" value="${c.name}"/>
      <div class="invalid-feedback">Category name is required.</div>
      <label>Icon (emoji)</label>
      <input type="text" id="ec_caticon" value="${c.icon||''}"/>
    </div>`,
    `<button class="btn-secondary" onclick="closeDynModal()">Cancel</button><button class="btn-primary" onclick="submitEditCat(${c.id})">Save</button>`
  );
}
function submitEditCat(id){
  if(!validateField('ec_catname',v=>v.trim(),'Category name is required.')){toast('Category name is required.','error');return;}
  const c=categories.find(x=>x.id===id);
  c.name=document.getElementById('ec_catname').value.trim();
  c.icon=document.getElementById('ec_caticon').value.trim()||'📁';
  renderCategories();closeDynModal();toast(`✔ Category updated!`,'success');
}
function deleteCategory(id){
  const c=categories.find(x=>x.id===id);
  confirmAction('Delete Category',`Delete <strong>${c.name}</strong>?`,()=>{
    categories=categories.filter(x=>x.id!==id);renderCategories();toast(`Category "${c.name}" deleted.`,'success');
  });
}

/* ══════════════════════════════
   NOTIFICATIONS
══════════════════════════════ */
function sendNotification(){
  const title=document.getElementById('notifTitle').value.trim();
  const msg=document.getElementById('notifMsg').value.trim();
  const target=document.getElementById('notifTarget').value;
  let valid=true;
  ['notifTitle','notifMsg','notifTarget'].forEach(id=>{
    const el=document.getElementById(id);el.classList.remove('is-invalid');
    if(!el.value.trim()){el.classList.add('is-invalid');valid=false;}
  });
  if(!valid){toast('Please fill all required fields.','error');return;}
  notifInbox.unshift({title,target,date:'Just now',status:'Unread'});
  document.getElementById('notifTitle').value='';
  document.getElementById('notifMsg').value='';
  document.getElementById('notifTarget').value='';
  renderNotifInbox();
  toast(`✔ Notification sent to "${target}"!`,'success');
}
function renderNotifInbox(){
  const tbody=document.getElementById('notifTbody');
  tbody.innerHTML=notifInbox.map((n,i)=>`
  <tr class="${n.status==='Unread'?'notif-row unread':''}">
    <td><strong style="color:#1e293b;">${n.title}</strong>${n.status==='Unread'?'<span class="badge b-pending" style="margin-left:.5rem;font-size:.62rem;">New</span>':''}</td>
    <td>${n.target}</td><td>${n.date}</td><td>${statusBadge(n.status)}</td>
    <td><div style="display:flex;gap:.3rem;">
      <button class="ab ab-view btn-sm" onclick="markNotifRead(${i})"><i class="bi bi-check2"></i></button>
      <button class="ab ab-delete btn-sm" onclick="deleteNotif(${i})"><i class="bi bi-trash"></i></button>
    </div></td>
  </tr>`).join('');
}
function markNotifRead(i){notifInbox[i].status='Read';renderNotifInbox();toast('Marked as read.','info');}
function markAllNotifRead(){notifInbox.forEach(n=>n.status='Read');renderNotifInbox();toast('All notifications marked as read.','success');}
function deleteNotif(i){confirmAction('Delete Notification','Remove this notification?',()=>{notifInbox.splice(i,1);renderNotifInbox();toast('Notification deleted.','success');});}

/* ══════════════════════════════
   SETTINGS
══════════════════════════════ */
function saveProfile(){
  let ok=true;
  if(!validateField('settName',v=>v.trim(),'Name is required.'))ok=false;
  if(!validateField('settEmail',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Valid email is required.'))ok=false;
  if(!ok){toast('Please fix the errors in the form.','error');return;}
  toast('✔ Profile updated successfully!','success');
}
function changePassword(){
  const cur=document.getElementById('settCurPwd').value;
  const nw=document.getElementById('settNewPwd').value;
  const cfm=document.getElementById('settCfmPwd').value;
  let valid=true;
  ['settCurPwd','settNewPwd','settCfmPwd'].forEach(id=>{const el=document.getElementById(id);el.classList.remove('is-invalid');if(!el.value){el.classList.add('is-invalid');valid=false;}});
  if(!valid){toast('All password fields are required.','error');return;}
  if(nw.length<6){document.getElementById('settNewPwd').classList.add('is-invalid');toast('New password must be at least 6 characters.','error');return;}
  if(nw!==cfm){document.getElementById('settCfmPwd').classList.add('is-invalid');toast('New passwords do not match.','error');return;}
  toast('✔ Password changed successfully!','success');
  ['settCurPwd','settNewPwd','settCfmPwd'].forEach(id=>document.getElementById(id).value='');
}
function saveSiteSettings(){
  const sn=document.getElementById('siteName').value.trim();
  const se=document.getElementById('siteEmail').value.trim();
  if(!sn){toast('Site name is required.','error');return;}
  if(!se||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(se)){toast('Valid support email is required.','error');return;}
  toast('✔ Site settings saved!','success');
}

/* ══════════════════════════════
   CHARTS
══════════════════════════════ */
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const APP_DATA=[65,89,95,110,140,130,160,175,190,210,230,260];
const JOB_CAT=['Engineering','Design','Data','HR','Marketing','Sales','Operations'];
const JOB_CNT=[42,18,24,9,12,15,11];
const CHART_OPTS={responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'#f1f5f9'},ticks:{color:'#94a3b8',font:{size:11}}},y:{grid:{color:'#f1f5f9'},ticks:{color:'#94a3b8',font:{size:11}},beginAtZero:true}}};

function mkLine(id,labels,data,label){const c=document.getElementById(id);if(!c)return;new Chart(c,{type:'line',data:{labels,datasets:[{label,data,borderColor:'#0F6ED0',backgroundColor:'rgba(15,110,208,.07)',borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#0F6ED0',fill:true,tension:.4}]},options:{...CHART_OPTS}});}
function mkBar(id,labels,data,label){const c=document.getElementById(id);if(!c)return;new Chart(c,{type:'bar',data:{labels,datasets:[{label,data,backgroundColor:'rgba(15,110,208,.75)',borderColor:'#0F6ED0',borderWidth:2,borderRadius:6,hoverBackgroundColor:'rgba(15,110,208,.9)'}]},options:{...CHART_OPTS}});}
function mkDoughnut(id,labels,data,colors){const c=document.getElementById(id);if(!c)return;new Chart(c,{type:'doughnut',data:{labels,datasets:[{data,backgroundColor:colors,borderColor:'#fff',borderWidth:3,hoverOffset:8}]},options:{responsive:true,maintainAspectRatio:false,cutout:'62%',plugins:{legend:{position:'bottom',labels:{font:{size:11},padding:14,color:'#475569'}}}}});}

function initDashboardCharts(){if(!chartsInit.dash){chartsInit.dash=true;mkLine('dashLine',MONTHS,APP_DATA,'Applications');mkBar('dashBar',JOB_CAT,JOB_CNT,'Jobs');mkDoughnut('dashPie',['Job Seekers','Employers','Admins'],[750,450,5],['#0F6ED0','#10b981','#f59e0b']);}}
function initReportCharts(){if(!chartsInit.report){chartsInit.report=true;mkBar('rptBar',JOB_CAT,JOB_CNT,'Jobs by Category');mkLine('rptLine',MONTHS,APP_DATA,'Monthly Applications');mkDoughnut('rptPie',['Job Seekers','Employers','Admins'],[750,450,5],['#0F6ED0','#10b981','#f59e0b']);}}

/* ══ EXPORT ══ */
function exportCSV(type){toast(`✔ ${type==='report'?'Analytics report':'Data'} exported as CSV successfully!`,'success');}

/* ══ INIT ══ */
document.addEventListener('DOMContentLoaded',()=>{
  setTimeout(()=>initDashboardCharts(),100);
  document.getElementById('skillFilterInput')?.addEventListener('input',e=>renderSkills(e.target.value));
  ['userSearch','userRoleFilter','userStatusFilter'].forEach(id=>document.getElementById(id)?.addEventListener('input',filterUsers));
  ['empSearch','empStatusFilter'].forEach(id=>document.getElementById(id)?.addEventListener('input',filterEmployers));
  ['jobSearch','jobStatusFilter','jobCatFilter'].forEach(id=>document.getElementById(id)?.addEventListener('input',filterJobs));
  document.getElementById('appSearch')?.addEventListener('input',()=>filterApps());
  document.getElementById('appStatusFilter')?.addEventListener('change',()=>filterApps());
  document.getElementById('compSearch')?.addEventListener('input',e=>renderCompaniesTable(e.target.value.toLowerCase()));
  setTimeout(()=>toast('👋 Welcome back, Sowmiya Priya!','info',4000),600);
});

// Animation effect
