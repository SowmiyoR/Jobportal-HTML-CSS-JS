// GET ID FROM URL
const params = new URLSearchParams(window.location.search);
const jobId = params.get("id");

// FIND JOB
const job = jobsData.find(j => j.id == jobId);

// ================= HEADER =================
document.getElementById("job-header").innerHTML = `
<div class="d-flex icons justify-content-between align-items-start">
    <div class="logo"><img src="${job.logo}" alt="logo" width="100"></div>
    <div class="jobd">
        
        <h4 class="fw-bold ">${job.title}</h4>
        <p class="text-muted mb-1 text-primary">${job.company}</p>

        <div class="d-flex gap-3 small text-muted">
            <span><i class="bi bi-geo-fill"></i> ${job.location}</span>
            <span><i class="bi bi-cash-coin"></i> ${job.salary}</span>
            <span><i class="bi bi-clock-fill"></i> ${job.type}</span>
        </div>
    </div>
    <div class="btnsa">
    <button type="button" class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#loginModal">
    Save Job
    </button>
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#loginModal">
    Apply Job
    </button>
    </div>
</div>
`;

// ================= LEFT =================
document.getElementById("job-left").innerHTML = `
<h5 class="fw-bold mb-3">Job Description</h5>
<p class="text-muted">
    ${job.description || job.req}
</p>

<ul class="text-muted">
    <li>${job.req}</li>
    <li>Meet productivity and quality goals</li>
    <li>Work with team and clients</li>
</ul>

<h5 class="fw-bold mt-4">Key Responsibilities</h5>
<ul class="text-muted">
    ${job.responsibilities }
</ul>

<hr>

<p><strong>Role:</strong> ${job.title}</p>
<p><strong>Industry:</strong> ${job.category}</p>
<p><strong>Employment Type:</strong> ${job.type}</p>

<p>${job.education || "Not specified"}</p>

<h6 class="fw-bold mt-3">Key Skills</h6>
<div class="d-flex flex-wrap gap-2">
${job.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}
</div>
`;

// ================= RIGHT =================
document.getElementById("job-right").innerHTML = `
<h6 class="fw-bold  mb-3 text-primary">Job Overview</h6>

<div class="d-flex iconside align-items-center mb-3">
    <div class="icon-box me-2"><i class="bi bi-briefcase-fill"></i></div>
    <div>
        <small class="text-muted">Job Title</small>
        <div>${job.title}</div>
    </div>
</div>

<div class="d-flex iconside align-items-center mb-3">
    <div class="icon-box me-2"><i class="bi bi-clock-fill"></i></div>
    <div>
        <small class="text-muted">Job Type</small>
        <div>${job.type}</div>
    </div>
</div>

<div class="d-flex iconside align-items-center mb-3">
    <div class="icon-box me-2"><i class="bi bi-folder-fill"></i></div>
    <div>
        <small class="text-muted">Category</small>
        <div>${job.category}</div>
    </div>
</div>

<div class="d-flex iconside align-items-center mb-3">
    <div class="icon-box me-2"><i class="bi bi-cash-coin"></i></div>
    <div>
        <small class="text-muted">Offered Salary</small>
        <div>${job.salary}</div>
    </div>
</div>

<div class="d-flex iconside align-items-center mb-3">
    <div class="icon-box me-2"><i class="bi bi-geo-fill"></i></div>
    <div>
        <small class="text-muted">Location</small>
        <div>${job.location}</div>
    </div>
</div>`;

// back to jobs page
function goBack(){
    window.history.back();
}
