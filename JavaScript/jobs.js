// ================= JOB DATA =================
const jobsData = [

    // Healthcare
    {
        id: 1,
        title: "Senior Process Associate - Team Handling",
        company: "KGISL",
        rating: "4.5",
        reviews: "847",
        date: "14 Feb - 15 Mar",
        salary: "45,000 INR - 80,000 INR",
        location: "Cochin (Ernakulam)",
        req: "Should be good in making reports (MS-Excel / Invoice handling, Email, etc)",
        skills: ["US Healthcare Domain", "MS Excel (Advanced)", "SAP"],
        type: "Full Time",
        category: "Healthcare & Life Sciences",
        badge: "Walk-in",
        posted: "1 Day Ago",
        logo: "/Assets/kgisl.png",
        description: "As a Senior Process Associate - Team Handling, you will be a pivotal link between operational execution and team leadership within the US Healthcare domain. This role requires a blend of technical expertise in healthcare processing and the ability to mentor a team to meet stringent quality and productivity targets. You will be responsible for managing complex workflows, ensuring accurate financial documentation through invoice handling, and maintaining seamless communication with stakeholders.",
        responsibilities:`
        <b>Team Leadership & Operations</b><br>
        <li>Team Handling: Oversee day-to-day operations of the associate team to ensure all US Healthcare processing targets are met within stipulated timelines.
        <br>
        <li>Workflow Management: Utilize SAP and internal systems to track process flow and resolve any operational bottlenecks.
        <br>
        <li>Process Excellence: Apply domain knowledge in US Healthcare (Revenue Cycle Management or Claims) to maintain high accuracy standards.
        <br>
        <b>Reporting & Documentation</b><br>
        <li>Advanced Reporting: Generate and analyze daily/weekly/monthly performance reports using MS-Excel (Pivot tables, VLOOKUPs, etc.).
        <br>
        <li>Financial Tracking: Manage Invoice handling and ensure all financial documentation is processed without discrepancies.
        <br>
        <li>Professional Communication: Handle high-level Email correspondence with clients and management regarding process updates and escalations.
        <br>
        <b>Quality Assurance</b><br>
        <li>Audit & Review: Perform regular quality checks on team output to ensure compliance with healthcare regulations and client SLAs.
        <br>
        <li>Training: Identify skill gaps and provide hands-on training to junior associates on Excel and SAP functionalities.
        `,
        education:`<b>Primary Education:</b> Bachelor’s Degree in any stream (B.Com, BBA, or B.Sc preferred given the reporting requirements).<br><br>
        <b>Experience:</b> Prior experience in a Senior Associate or Team Lead capacity within a BPO/KPO environment, specifically in the Healthcare sector.<br><br>
        <b>Technical Skills:</b> * Expertise in MS Office (Excel is mandatory).<br>
        Hands-on experience with SAP software.<br>
        Strong understanding of US Healthcare terminology and processes.`
    
    },

    // Healthcare
    {
        id: 2,
        title: "Senior Process Executive - Claims",
        company: "Cognizant Technology Solutions",
        rating: "4.5",
        reviews: "500",
        date: "15 Feb - 1 Mar",
        salary: "35,000 INR - 75,000 INR",
        location: "Coimbatore",
        req: "Healthcare claims processing experience needed",
        skills: ["Claims Adjudication", "Facets Platform", "Medical Coding"],
        type: "Part Time",
        category: "Healthcare & Life Sciences",
        badge: "Walk-in",
        posted: "3 Days Ago",
        logo: "/Assets/cts.png",
        description:"As a Senior Process Executive - Claims, you will be responsible for the end-to-end processing and adjudication of medical claims within the US Healthcare ecosystem. Working in a specialized Part-Time capacity, you will utilize the Facets platform to ensure that claims are processed accurately, meeting all regulatory compliance and client-specific business rules. This role is ideal for experienced healthcare professionals who possess a keen eye for detail and a strong understanding of medical billing and coding standards.",
        responsibilities:`
        <b>Claims Adjudication & Processing</b><br>
        <li>Technical Processing: Execute accurate data entry and adjudication of healthcare claims using the Facets core administrative system.
        <br>
        <li>Error Resolution: Identify and resolve claims discrepancies, pendings, and denials by analyzing provider and member data.
        <br>
        <li>Compliance: Ensure all processing adheres to HIPAA regulations and specific US Healthcare payer policies.
        <br>
        <b>Quality & Productivity</b><br>
        <li>Target Management: Maintain high productivity levels consistent with part-time schedules while achieving 99% or higher quality accuracy.
        <br>
        <li>Documentation: Maintain clear records of claim adjustments and historical notes within the internal database for audit purposes.
        <br>
        <b>Domain Expertise</b><br>
        <li>Medical Knowledge: Apply understanding of CPT, ICD-10, and HCPCS codes to validate the medical necessity of submitted claims.
        <br>
        <li>Coordination of Benefits (COB): Determine primary and secondary insurance responsibilities to prevent overpayment or duplicate claims.`,
        education:`
        <b>Primary Education:</b> Bachelor’s degree in any discipline (Life Sciences, B.Com, or B.Sc are often preferred for these analytical roles).<br><br>
        <b>Experience:</b> Minimum 1–3 years of direct experience in Healthcare Claims Processing or Revenue Cycle Management (RCM).<br><br>
        <b>Technical Skills:</b>
        Proficiency in the Facets claims processing application.<br>
        Strong foundational knowledge of the US Healthcare industry.<br>
        Ability to handle complex claim types (e.g., Professional, Institutional, or Dental).`
    },

    // IT
    {
        id: 3,
        title: "Software Developer",
        company: "Zoho Corporation",
        rating: "4.0",
        reviews: "347",
        date: "11 Jan - 15 Jan",
        salary: "80,000 INR - 1,50,000 INR",
        location: "Chennai",
        req: "Java Full Stack Developer",
        skills: ["Java (OOP)", "HTML/JS", "RDBMS/SQL"],
        type: "Internship",
        category: "Information Technology",
        badge: "Walk-in",
        posted: "1 Day Ago",
        logo: "/Assets/zoho.png",
        description:"As a Software Developer Intern at Zoho, you will be immersed in a fast-paced environment where you will contribute to building and scaling world-class SaaS products. This internship is designed for aspiring developers who are passionate about clean code and robust architecture. You will work closely with senior engineering teams to develop high-performance web applications using Java-based technologies, ensuring a seamless integration between front-end interfaces and back-end logic.",
        responsibilities:`
        <b>Full Stack Development<br></b>
        <li>Core Development: Assist in developing and maintaining web applications using Java and related frameworks.
        <br>
        <li>Front-End Integration: Create responsive and user-friendly interfaces using HTML, CSS, and JavaScript.
        <br>
        <li>Database Management: Help write and optimize SQL queries to interact with relational databases.
        <br>
        <b>Software Lifecycle & Quality<br></b>
        <li>Code Implementation: Write clean, maintainable, and efficient code following Zoho’s coding standards.
        <br>
        <li>Testing & Debugging: Identify, troubleshoot, and fix bugs to ensure the stability and performance of the applications.
        <br>
        <li>Code Review: Participate in peer code reviews to learn best practices and improve software quality.
        <br>
        <b>Collaboration & Learning<br></b>
        <li>Technical Documentation: Document technical specifications and maintain clear comments within codebases for future scalability.
        <br>
        <li>Agile Participation: Engage in daily stand-ups and sprint planning to track project progress and milestones.`,
        education:`
        <b>Primary Education:</b> Currently pursuing or recently completed a Bachelor’s Degree (B.E./B.Tech) in Computer Science, Information Technology, or a related field.
        <br><br>
        <b>Experience:</b> No professional experience required, but personal projects or academic coursework in Java Full Stack development is highly preferred.
        <br><br>
        <b>Technical Skills:</b>
        Strong foundational knowledge of Java (OOD/OOP concepts).
        Proficiency in Web Technologies: HTML5, CSS3, and Vanilla JavaScript.
        Familiarity with version control tools like Git and build tools like Maven.
        Basic understanding of relational databases (e.g., MySQL).`
    },

    // IT
    {
        id: 4,
        title: "Frontend Developer",
        company: "TCS",
        rating: "4.2",
        reviews: "1200",
        date: "20 Feb - 25 Mar",
        salary: "45,000 INR - 70,000 INR",
        location: "Bangalore",
        req: "React.js Developer",
        skills: ["React.js"," Modern JavaScript (ES6+)"," CSS (Flex/Grid)"],
        type: "Full Time",
        category: "Information Technology",
        badge: "Remote",
        posted: "Today",
        logo: "/Assets/tcs.jpg",
        description:"As a Frontend Developer at TCS, you will join a high-impact engineering team dedicated to building scalable, user-centric web applications. This Remote role focuses on creating seamless digital experiences using React.js. You will work closely with UX/UI designers and backend engineers to translate complex wireframes into high-quality, production-ready code, ensuring technical feasibility and optimal performance across all modern browsers and devices.",
        responsibilities:`
        <b>Development & Architecture<br></b>
        <li>React Integration: Develop and maintain highly responsive user interface components using React.js.
        <br>
        <li>Component Library: Build reusable frontend libraries and components to ensure consistency across the platform.
        <br>
        <li>Performance Tuning: Optimize web applications for maximum speed, scalability, and high-quality performance.
        <br>
        <b>Collaboration & Integration<br></b>
        <li>API Connectivity: Partner with backend developers to integrate RESTful APIs and ensure smooth data flow between the server and the UI.
        <br>
        <li>Design Implementation: Use modern CSS techniques (Flexbox, Grid, or Styled Components) to ensure pixel-perfect, responsive designs.
        <br>
        <b>Quality & Standards<br></b>
        <li>Testing: Conduct thorough unit testing and debugging to maintain code quality and system stability.
        <br>
        <li>Code Reviews: Participate in peer code reviews to ensure best practices and maintain high engineering standards.`,
        education:`
        <b>Primary Education:</b> Bachelor’s Degree in Computer Science (B.E./B.Tech), Information Technology, or a related technical field.<br><br>
        <b>Professional Experience:</b> Minimum of 2+ years of professional experience in Frontend Development with deep expertise in React.js.<br><br>
        <b>Technical Proficiency:</b> * Expert knowledge of modern JavaScript (ES6+), HTML5, and CSS3.<br>
        Experience with state management tools like Redux or Context API.<br>
        Proficient with version control systems, specifically Git.  <br><br>
        <b>Preferred Skills:</b> Previous experience working in a remote, Agile/Scrum development environment is highly valued.`
    },

    // Business
    {
        id: 5,
        title: "HR Executive",
        company: "Infosys",
        rating: "4.1",
        reviews: "2100",
        date: "01 Mar - 30 Mar",
        salary: "40,000 INR - 55,000 INR",
        location: "Mysore",
        req: "Handle recruitment & employee management",
        skills: ["End-to-End Recruitment", "Employee Relations", "MS Office"],
        type: "Full Time",
        category: "Business, Finance & Administration",
        badge: "Hybrid",
        posted: "2 Days Ago",
        logo: "/Assets/infosys-logo-png.png",
        description:"As an HR Executive at Infosys, you will be a vital part of the Human Resources team, focusing on talent acquisition and the overall employee lifecycle. Operating in a Hybrid work model, you will balance remote recruitment strategies with on-campus employee engagement initiatives at the Mysore development center. Your role is to identify top talent, manage seamless onboarding, and serve as a primary point of contact for employee queries, ensuring a positive and productive workplace culture.",
        responsibilities:`
        <b>Talent Acquisition & Recruitment<br></b>
        <li>End-to-End Hiring: Manage the full recruitment cycle, from sourcing and screening candidates to conducting interviews and extending offers.
        <br>
        <li>Sourcing Strategy: Utilize job portals, LinkedIn, and internal databases to build a robust pipeline of qualified candidates for various technical and non-technical roles.
        <br>
        <li>Onboarding: Coordinate and facilitate the orientation process for new hires to ensure a smooth transition into the Infosys ecosystem.
        <br>
        <b>Employee Relations & Management<br></b>
        <li>Policy Administration: Assist in the implementation and communication of HR policies, ensuring all employees are aware of their benefits and responsibilities.
        <br>
        <li>Engagement Initiatives: Organize and lead employee engagement activities, both virtually and on-site, to boost team morale and retention.
        <br>
        <li>Conflict Resolution: Act as a mediator for employee grievances and provide guidance on workplace professional standards.
        <br>
        <b>HR Operations & Documentation<br></b>
        <li>Data Maintenance: Maintain accurate and up-to-date employee records in the Human Resource Information System (HRIS).
        <br>
        <li>Exit Formalities: Manage the offboarding process, including conducting exit interviews and processing final settlements.`,
        education:`
        <b>Primary Education:</b> MBA in Human Resources (HR) or a Master’s degree in Social Work (MSW) or a related field.<br><br>
        <b>Professional Experience:</b> Minimum of 1–3 years of experience in HR operations or recruitment, preferably within the IT/ITES industry.<br><br>
        <b>Key Skills:</b> * Strong understanding of labor laws and HR best practices.<br>
        Excellent verbal and written communication skills in English.<br>
        Proficiency in MS Office (Excel & PowerPoint) for reporting and presentations.<br><br>
        <b>Soft Skills:</b> Exceptional interpersonal skills and the ability to maintain confidentiality regarding sensitive employee data.`
    },

    // Creative
    {
        id: 6,
        title: "UI Designer",
        company: "Wipro",
        rating: "3.8",
        reviews: "950",
        date: "05 Mar - 20 Mar",
        salary: "30,000 INR - 55,000 INR",
        location: "Hyderabad",
        req: "Figma & Adobe XD experience",
        skills: ["Figma/Adobe XD", "Prototyping", "Visual Design Systems"],
        type: "Remote",
        category: "Creative, Design & Media",
        badge: "Walk-in",
        posted: "5 Days Ago",
        logo: "/Assets/wipro.png",
        description:"As a UI Designer at Wipro, you will be responsible for creating aesthetically pleasing and highly functional digital interfaces for global clients. You will work at the intersection of creativity and technology, transforming complex user requirements into intuitive visual designs. This role requires a deep understanding of design systems, typography, and color theory to ensure a consistent and engaging user experience across web and mobile platforms.",
        responsibilities:`
        <b>Visual Design & Prototyping<br></b>
        <li>Interface Creation: Design high-fidelity mockups and interactive prototypes using Figma and Adobe XD.
        <br>
        <li>Design Systems: Contribute to and maintain comprehensive design systems to ensure visual consistency across various products.
        <br>
        <li>Asset Management: Create and export custom icons, illustrations, and graphics optimized for web and mobile development.
        <br>
        <b>Collaboration & User Experience<br></b>
        <li>Stakeholder Alignment: Work closely with UX researchers and Product Managers to understand user personas and journey maps.
        <br>
        <li>Developer Handoff: Ensure a smooth transition from design to development by providing clear specifications and assets to the Frontend team.
        <br>
        <li>Iterative Design: Refine designs based on user feedback, usability testing results, and data-driven insights.
        <br>
        <b>Quality & Innovation<br></b>
        <li>Trend Analysis: Stay updated with the latest UI trends, techniques, and technologies to keep Wipro’s digital products modern and competitive.
        <br>
        <li>Responsive Design: Ensure all designs are fully responsive and provide a seamless experience across desktops, tablets, and smartphones.`,
        education:`
        <b>Primary Education:</b> Bachelor’s Degree in Graphic Design, Fine Arts, Interaction Design, or a related field. (A professional certification in UI/UX is highly valued).<br><br>
        <b>Professional Experience:</b> Minimum of 1–2 years of experience in UI design with a strong portfolio showcasing live projects.<br><br>
        <b>Technical Proficiency:</b> * Expert-level skills in Figma and Adobe XD.<br>
        Proficiency in the Adobe Creative Suite (Photoshop, Illustrator).<br>
        Basic understanding of HTML/CSS to ensure design feasibility.<br><br>
        <b>Soft Skills:</b> Excellent visual communication skills and the ability to articulate design decisions to non-technical stakeholders.`
    },

    // Sales
    {
        id: 7,
        title: "Sales Executive",
        company: "HDFC Bank",
        rating: "4.3",
        reviews: "900",
        date: "10 Mar - 25 Mar",
        salary: "18,000 INR - 60,000 INR",
        location: "Mumbai",
        req: "Field sales & customer handling",
        skills: ["Field Sales", "Relationship Management", "Local Language Fluency"],
        type: "Full Time",
        category: "Sales & Customer Service",
        badge: "Walk-in",
        posted: "2 Days Ago",
        logo: "/Assets/Hdfc.webp",
        description:"As a Sales Executive at HDFC Bank, you will be at the forefront of the bank’s growth, driving the acquisition of new customers and promoting financial products. This role is primarily focused on Field Sales, requiring you to proactively identify potential clients, understand their financial needs, and provide tailored banking solutions. You will represent one of India's leading private sector banks, ensuring high standards of service while expanding the bank’s market presence in the Mumbai region.",
        responsibilities:`
        <b>Business Development & Acquisition<br></b>
        <li>Customer Sourcing: Proactively identify and meet potential customers through field visits, references, and networking.
        <br>
        <li>Product Promotion: Educate clients on various banking products, including Savings Accounts, Current Accounts, and Insurance/Loan products.
        <br>
        <li>Lead Conversion: Follow up on leads provided by the branch and convert them into successful sales through effective persuasion.
        <br>
        <b>Relationship Management<br></b>
        <li>Customer Consultation: Conduct face-to-face meetings to build long-term relationships and understand the financial goals of your clients.
        <br>
        <li>Service Quality: Ensure a seamless onboarding process for new customers, assisting them with the necessary documentation and KYC requirements.
        <br>
        <li>Market Intelligence: Stay updated on competitor offerings and market trends in the Mumbai financial landscape to stay ahead.
        <br>
        <b>Compliance & Reporting<br></b>
        <li>Daily Documentation: Maintain accurate daily logs of field visits, customer interactions, and sales pipelines.
        <br>
        <li>Target Achievement: Consistently meet or exceed monthly sales targets as defined by the branch management.`,
        education:`
        <b>Primary Education:</b> Bachelor’s Degree in any stream (B.Com, BBA, or BMS preferred).<br><br>
        <b>Professional Experience:</b> 0–2 years of experience. Freshers with a strong passion for sales and excellent convincing skills are highly encouraged to apply.<br><br>
        <b>Key Skills:</b> * Strong Communication: Fluency in English and Hindi (knowledge of Marathi is a major advantage for Mumbai field sales).<br><br>
        <b>Resilience:</b> High energy and the ability to handle field-based work and travel across the city.<br><br>
        <b>Interpersonal Skills:</b> Natural ability to build rapport and handle customer objections professionally.<br><br>
        <b>Requirements:</b> A valid two-wheeler license and a vehicle are often preferred for field-based navigation.`
    },

    // Engineering
    {
        id: 8,
        title: "Mechanical Engineer",
        company: "L&T",
        rating: "4.4",
        reviews: "600",
        date: "12 Mar - 30 Mar",
        salary: "18,000 INR - 50,000 INR",
        location: "Kerala",
        req: "Experience in manufacturing systems",
        skills: ["AutoCAD (2D/3D)"," Manufacturing Systems", "Quality Control"],
        type: "Full Time",
        category: "Engineering & Manufacturing",
        badge: "Walk-in",
        posted: "Today",
        logo: "/Assets/l&t.jpg",
        description:"As a Mechanical Engineer at L&T, you will be responsible for overseeing complex manufacturing processes and ensuring the structural integrity of mechanical systems. You will work within a high-precision environment to design, develop, and test mechanical components used in large-scale industrial projects. This role requires a strong blend of theoretical engineering knowledge and practical application to maintain L&T’s standards of safety, quality, and efficiency.",
        responsibilities:`
        <b>Design & Technical Planning<br></b>
        <li>CAD Drafting: Develop detailed 2D and 3D mechanical drawings and layouts using AutoCAD and other specialized engineering software.
        <br>
        <li>System Design: Design and evaluate manufacturing systems, ensuring all components meet project specifications and stress requirements.
        <br>
        <li>Prototyping: Assist in the creation and testing of prototypes to validate mechanical designs before full-scale production.
        <br>
        <b>Manufacturing & Operations<br></b>
        <li>Process Optimization: Monitor and improve manufacturing workflows to increase productivity and reduce waste on the production floor.
        <br>
        <li>Quality Control: Conduct rigorous inspections and audits of mechanical parts to ensure compliance with international engineering standards and L&T’s internal protocols.
        <br>
        <li>Equipment Maintenance: Oversee the installation, operation, and maintenance of heavy machinery and manufacturing equipment.
        <br>
        <b>Project Management<br></b>
        <li>Technical Documentation: Maintain comprehensive records of design changes, maintenance logs, and project progress reports.
        <br>
        <li>Cross-functional Collaboration: Coordinate with civil and electrical engineering teams to ensure seamless integration of mechanical systems into larger infrastructure projects.`,
        education:`
        <b>Primary Education:</b> Bachelor’s Degree (B.E./B.Tech) in Mechanical Engineering. (Higher degrees or specialized certifications in manufacturing are a plus).<br><br>
        <b>Professional Experience:</b> 2–5 years of experience in a manufacturing or heavy engineering environment.<br><br>
        <b>Technical Proficiency:</b> * Expert-level proficiency in AutoCAD and 3D modeling tools (like SolidWorks or CATIA).<br>
        Strong understanding of thermodynamics, fluid mechanics, and material science.<br>
        Familiarity with Lean Manufacturing or Six Sigma methodologies is highly desirable.<br><br>
        <b>Soft Skills:</b> Strong analytical problem-solving abilities and the leadership skills necessary to manage on-site technical teams.`
    },

    // Sales
    {
        id: 9,
        title: "Customer Support Executive",
        company: "Amazon",
        rating: "4.2",
        reviews: "1500",
        date: "05 Apr - 20 Apr",
        salary: "28,000 INR - 38,000 INR",
        location: "Pune",
        req: "Handle customer queries via chat and calls. Good communication required.",
        skills: ["Verbal/Written English", "Problem Solving", "High Typing Speed"],
        type: "Full Time",
        category: "Sales & Customer Service",
        badge: "Work from Office",
        posted: "Today",
        logo: "/Assets/amazon.png",
        description:"As a Customer Support Executive at Amazon, you will be the voice of the world’s most customer-centric company. Based in our Pune office, your primary mission is to provide world-class support to Amazon customers by resolving their queries and concerns across various platforms. You will act as a problem-solver, ensuring that every interaction leaves the customer feeling heard and valued, while maintaining the high service standards that define the Amazon brand.",
        responsibilities:`
        <b>Customer Interaction & Resolution<br></b>
        <li>Omnichannel Support: Professionally handle customer queries through multiple channels, including Inbound Calls, Live Chat, and Email.
        <br>
        <li>Problem Solving: Diagnose and resolve issues related to order tracking, payment discrepancies, returns, and account management.
        <br>
        <li>Escalation Management: Identify complex issues that require specialized attention and escalate them to the appropriate department while keeping the customer updated.
        <br>
        <b>Service Quality & Compliance<br></b>
        <li>Customer Obsession: Consistently achieve high Customer Satisfaction (CSAT) scores by providing accurate and empathetic solutions.
        <br>
        <li>Process Adherence: Follow Amazon’s standard operating procedures (SOPs) and data privacy policies to ensure secure and efficient handling of customer information.
        <br>
        <li>Documentation: Accurately log all customer interactions and technical issues in the internal CRM system for future reference and trend analysis.
        <br>
        <b>Continuous Improvement<br></b>
        <li>Feedback Loop: Provide insights to team leads regarding recurring customer pain points to help improve Amazon’s overall service and products.
        <br>
        <li>Skill Development: Participate in regular training sessions to stay updated on new site features, promotional offers, and communication techniques.`,
        education:`
        <b>Primary Education:</b> Successfully completed 10+2 (Higher Secondary) or a Bachelor’s Degree in any discipline.<br><br>
        <b>Professional Experience:</b> 0–2 years of experience. Freshers with exceptional communication skills and a "customer-first" attitude are highly encouraged to apply.<br><br>
        <b>Key Skills:</b> * Excellent Communication: Near-native fluency in English (both written and verbal). Proficiency in Hindi or Marathi is a strong advantage for the Pune location.<br><br>
        <b>Technical Literacy:</b> Ability to navigate multiple browser tabs and use basic office software (Word, Excel) quickly and accurately.<br><br>
        <b>Typing Speed:</b> A minimum typing speed of 30–35 WPM with high accuracy for chat-based support.<br><br>
        <b>Soft Skills:</b> High emotional intelligence, patience, and the ability to remain calm and professional under pressure.`
    }
];

// ================= GLOBAL VARIABLES =================
let filteredJobs = [...jobsData];
const jobsPerPage = 3;
let currentPage = 1;


// ================= DISPLAY JOBS =================
function displayJobs(page) {

    const container = document.getElementById('job-container');
    if (!container) return;

    container.innerHTML = "";

    // -------- NO JOBS FOUND --------
    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-search fs-1 text-muted"></i>
                <h5 class="mt-3 fw-bold text-primary">0 Jobs Found</h5>
                <p class="text-muted">Try changing your filters</p>
                <button class="btn btn-outline-primary mt-2" onclick="resetFilters()">
                    Clear Filters
                </button>
            </div>
        `;
        document.getElementById("pagination-list").innerHTML = "";
        return;
    }

    // -------- PAGINATION --------
    const start = (page - 1) * jobsPerPage;
    const end = start + jobsPerPage;
    const paginatedJobs = filteredJobs.slice(start, end);

    // -------- RENDER JOBS --------
    paginatedJobs.forEach(job => {

        const skillsHTML = job.skills.map(s => `<span class="skill-badge">${s}</span>`).join('');

        // Job type color
        let typeColorClass = "";
        const jobType = job.type.toLowerCase();

        if (jobType.includes("full time")) typeColorClass = "bg-success text-white";
        else if (jobType.includes("part time")) typeColorClass = "bg-primary text-white";
        else if (jobType.includes("internship")) typeColorClass = "bg-warning text-dark";
        else if (jobType.includes("remote")) typeColorClass = "bg-info text-white";
        else typeColorClass = "bg-secondary text-white";

        const card = `
        <div class="job-list-card p-4 mb-4 bg-white rounded border"> 
            <div class="row align-items-start">
                <div class="col-lg-10"> 
                    <h5 class="fw-bold mb-1">${job.title}</h5>
                    <p class="mb-2 text-muted"><strong>${job.company}</strong> ⭐ ${job.rating} | ${job.reviews} Reviews</p>
                    <div class="job-meta d-flex flex-wrap gap-3 mb-2 text-muted small">
                        <span><i class="bi bi-calendar"></i> ${job.date}</span>
                        <span><i class="bi bi-currency-rupee"></i> ${job.salary}</span>
                        <span><i class="bi bi-geo-alt"></i> ${job.location}</span>
                        <span><i class="bi bi-list-stars"></i> ${job.category}</span>
                    </div>
                    <p class="text-muted mb-2 small">Requirements: ${job.req}</p>
                    <div class="skills mb-3">${skillsHTML}</div>
                    <div class="d-flex align-items-center gap-3 flex-wrap">
                        <span class="badge ${typeColorClass} text-white border">${job.type}</span>
                        <span class="badge bg-warning-subtle text-warning border">${job.badge}</span>
                        <span class="text-muted small">${job.posted}</span>
                    </div>
                </div>
                <div class="col-lg-2 text-lg-end text-start mt-3 mt-lg-0">
                    <img src="${job.logo}" width="50" alt="logo">
                    <div class="mt-4 d-flex flex-column gap-2">
                        <button class="btn btn-outline-primary btn-sm"
                        onclick="window.location.href='../Jobdetails.html?id=${job.id}'">
                        Details
                        </button>
                        <button type="button" class="btn btn-primary text-white" data-bs-toggle="modal" data-bs-target="#loginModal">
                        Apply
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
        container.innerHTML += card;
    });

    setupPagination();
}


// ================= PAGINATION =================
function setupPagination() {
    const paginationList = document.getElementById('pagination-list');
    if (!paginationList) return;

    paginationList.innerHTML = "";

    const pageCount = Math.ceil(filteredJobs.length / jobsPerPage);

    // Prev Button
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${currentPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#">Previous</a>`;
    prevLi.onclick = (e) => {
        e.preventDefault();
        if(currentPage > 1) { currentPage--; displayJobs(currentPage); window.scrollTo(0,0); }
    };
    paginationList.appendChild(prevLi);

    // Number buttons
    for (let i = 1; i <= pageCount; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${currentPage === i ? 'active' : ''}`;
        li.innerHTML = `<a class="page-link" href="#">${i}</a>`;

        li.onclick = (e) => {
            e.preventDefault();
            currentPage = i;
            displayJobs(currentPage);
        };

        paginationList.appendChild(li);
    }

    // Next Button
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${currentPage === pageCount ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#">Next</a>`;
    nextLi.onclick = (e) => {
        e.preventDefault();
        if(currentPage < pageCount) { currentPage++; displayJobs(currentPage); window.scrollTo(0,0); }
    };
    paginationList.appendChild(nextLi);
}


// ================= APPLY FILTER =================
document.getElementById("applyFilter").addEventListener("click", () => {

    const getChecked = (name) =>
        Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
            .map(el => el.value.toLowerCase());

    const locations = getChecked("location");
    const types = getChecked("type");
    const categories = getChecked("category");

    filteredJobs = jobsData.filter(job => {

        const selectedMainLocations = ["coimbatore", "chennai", "bangalore", "mysore"];

        const matchLocation =
            locations.length === 0 ||

            // Normal match
            locations.some(loc => loc !== "other" && loc === job.location.toLowerCase()) ||

            // "Other" logic
            (locations.includes("other") &&
            !selectedMainLocations.includes(job.location.toLowerCase()));

        const matchType =
            types.length === 0 ||
            types.some(t =>
                job.type.toLowerCase().replace("-", " ")
                === t.toLowerCase().replace("-", " ")
            );

        const matchCategory =
            categories.length === 0 ||
            categories.includes("all") ||   
            categories.includes(job.category);

        return matchLocation && matchType && matchCategory; 
    });
    // Filter message setting on the top right
    const count = filteredJobs.length;

    const searchInfo = document.getElementById("search-info");

    let message = "";

    if (count === 0) {
        message = "No jobs match your selected filters.";
    } else {
        message = `${count} job${count !== 1 ? "s" : ""} found`;
    }

    searchInfo.innerText = message;
        currentPage = 1;
        displayJobs(currentPage);
        window.scrollTo(0, 0);
    });

// ================= CLEAR FILTER (FIXED) =================
document.getElementById("clearFiltersBtn").addEventListener("click", resetFilters);


// ================= RESET FUNCTION =================
function resetFilters() {

    // Uncheck checkboxes
    document.querySelectorAll("input[type='checkbox']")
        .forEach(cb => cb.checked = false);

    // Reset data
    filteredJobs = [...jobsData];
    currentPage = 1;

    // Jobs Available message after clearing the filter
    document.getElementById("search-info").innerText =
    `Showing ${jobsData.length} jobs available`;

    // Reload UI
    displayJobs(currentPage);
    window.scrollTo(0, 0);
}


// ================= PAGE LOAD =================
window.onload = () => {

    const params = new URLSearchParams(window.location.search);
    const keyword = params.get("keyword")?.toLowerCase() || "";
    const location = params.get("location")?.toLowerCase() || "";

    // Apply search filter
    if (keyword || location) {
        filteredJobs = jobsData.filter(job => {

            const matchKeyword =
                job.title.toLowerCase().includes(keyword) ||
                job.company.toLowerCase().includes(keyword) ||
                job.skills.join(" ").toLowerCase().includes(keyword);

            const matchLocation =
                job.location.toLowerCase().includes(location);

            return matchKeyword && matchLocation;
        });

        // Show message
        document.getElementById("search-info").innerText =
            `${filteredJobs.length} job(s) found for your search`;
    }

    displayJobs(currentPage);
};
