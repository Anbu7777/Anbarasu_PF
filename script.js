(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // =========================================================
    // DATA
    // =========================================================

    const ROLES = ["Data Analytics", "Python Development", "Power BI Dashboards", "AI Web Apps"];

    const VIEW_LABELS = {
        overview: "Overview",
        recruiter: "Recruiter",
        analyst: "Data Lead",
        builder: "Builder"
    };

    const PROJECTS = [
        {
            id: "healthguard",
            title: "HealthGuard",
            category: "iot",
            featured: true,
            badge: "🏆 1ST PRIZE · HACKATHON",
            accent: "#fbbf24",
            summary: "Smart IoT healthcare monitoring system tracking vital parameters with real-time emergency alerts via Python, Flask & ESP32.",
            description: "Built to solve delayed emergency response in patient monitoring, HealthGuard pairs an ESP32 hardware node with a lightweight Python & Flask backend to continuously read vital metrics and trigger immediate threshold alerts.",
            tags: ["Python", "Flask", "ESP32", "IoT"],
            features: [
                "Continuous vital health parameter monitoring",
                "Threshold-based emergency alert system",
                "Lightweight Python & Flask monitoring backend",
                "Awarded First Prize at the college hackathon"
            ],
            liveUrl: null,
            githubUrl: "https://github.com/Anbu7777/Smart-Health-Care-Monitoring-System",
            art: `<svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="78" stroke="currentColor" stroke-width="2" stroke-dasharray="6 8"/><path d="M22 104h38l16-42 22 76 18-50 12 16h50" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "udyam-guide",
            title: "Udyam Guide",
            category: "ai",
            featured: false,
            badge: "● LIVE ON VERCEL",
            accent: "#14f1d9",
            summary: "Bilingual (Tamil & English) AI government scheme finder recommending tailored schemes to entrepreneurs.",
            description: "Udyam Guide simplifies discovering government initiatives by capturing simple user inputs and returning personalized matches in both Tamil and English—deployed live on Vercel.",
            tags: ["AI Matching", "Web App", "Tamil & English"],
            features: [
                "Personalized AI-assisted scheme discovery",
                "Bilingual UI in Tamil & English",
                "Live production deployment on Vercel",
                "Responsive, entrepreneur-friendly workflow"
            ],
            liveUrl: "https://udyam-guide-bay.vercel.app/",
            githubUrl: null,
            art: `<svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="68" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="38" stroke="currentColor" stroke-width="3"/><path d="M100 18v164M18 100h164" stroke="currentColor" stroke-width="2"/></svg>`
        },
        {
            id: "powerbi",
            title: "Power BI Dashboards",
            category: "data",
            featured: false,
            badge: "DATA & BI",
            accent: "#6366f1",
            summary: "Interactive executive dashboards transforming raw datasets into clear KPI stories and actionable visuals.",
            description: "A curated analytics showcase centered on cleaning, modeling, and visualizing business datasets with interactive slicers and crisp KPI summaries.",
            tags: ["Power BI", "KPIs", "Data Modeling"],
            features: [
                "Interactive slicers and trend comparisons",
                "Clean executive KPI cards for fast decisions",
                "Structured raw-to-insight modeling",
                "Continuous dashboard updates in progress"
            ],
            liveUrl: null,
            githubUrl: "https://github.com/Anbu7777",
            art: `<svg viewBox="0 0 200 200" fill="none"><rect x="28" y="106" width="28" height="64" rx="5" stroke="currentColor" stroke-width="4"/><rect x="86" y="68" width="28" height="102" rx="5" stroke="currentColor" stroke-width="4"/><rect x="144" y="34" width="28" height="136" rx="5" stroke="currentColor" stroke-width="4"/></svg>`
        },
        {
            id: "excel-sales",
            title: "Excel Sales Analysis",
            category: "data",
            featured: false,
            badge: "ANALYTICS",
            accent: "#34d399",
            summary: "Structured Microsoft Excel sales analysis revealing trends, clean datasets, pivot breakdowns, and charts.",
            description: "Hands-on Excel reporting projects turning raw sales tables into clean analytical summaries using formulas, pivot tables, and visual charts.",
            tags: ["Excel", "Data Cleaning", "Pivot Charts"],
            features: [
                "Data cleaning and standardization workflows",
                "Dynamic pivot tables and trend charts",
                "Clear business summary views",
                "Designed for real-world reporting"
            ],
            liveUrl: null,
            githubUrl: "https://github.com/Anbu7777",
            art: `<svg viewBox="0 0 200 200" fill="none"><rect x="24" y="34" width="152" height="132" rx="12" stroke="currentColor" stroke-width="3"/><path d="M24 76h152M24 118h152M76 34v132M124 34v132" stroke="currentColor" stroke-width="2"/></svg>`
        },
        {
            id: "academex",
            title: "AcademeX",
            category: "ai",
            featured: false,
            badge: "IN DEVELOPMENT",
            accent: "#f472b6",
            summary: "Integrated AI-powered student platform designed for academic planning, skills, and performance insights.",
            description: "AcademeX combines academic planning, skill tracking, and performance insights into one unified student web platform.",
            tags: ["HTML", "CSS", "JavaScript", "Python"],
            features: [
                "Unified academic planning experience",
                "Skill progression and goal tracking",
                "Student performance insight concepts",
                "Currently under active development"
            ],
            liveUrl: null,
            githubUrl: "https://github.com/Anbu7777",
            art: `<svg viewBox="0 0 200 200" fill="none"><polygon points="100,32 176,72 100,112 24,72" stroke="currentColor" stroke-width="3"/><path d="M52 86v48c20 22 76 22 96 0V86" stroke="currentColor" stroke-width="3"/></svg>`
        }
    ];

    const SKILL_GROUPS = [
        {
            id: "analytics",
            name: "Data & Analytics",
            color: "#14f1d9",
            desc: "Core stack driving my Data Analyst career goal",
            items: [
                { name: "Power BI", code: "BI", level: 82, core: true },
                { name: "Microsoft Excel", code: "XL", level: 86, core: true },
                { name: "Data Analytics", code: "DA", level: 78, core: true },
                { name: "Data Cleaning", code: "DC", level: 80, core: false },
                { name: "Visualization", code: "VZ", level: 78, core: false },
                { name: "KPI Reporting", code: "KP", level: 76, core: false }
            ]
        },
        {
            id: "programming",
            name: "Programming",
            color: "#fbbf24",
            desc: "Strong foundations from diplomas & projects",
            items: [
                { name: "Python", code: "PY", level: 85, core: true },
                { name: "C Language", code: "C", level: 76, core: false },
                { name: "C++", code: "C+", level: 72, core: false },
                { name: "Java & J2EE", code: "JV", level: 68, core: true }
            ]
        },
        {
            id: "web-iot",
            name: "Web & IoT",
            color: "#818cf8",
            desc: "Shipping responsive UIs & connected prototypes",
            items: [
                { name: "HTML5", code: "HT", level: 78, core: true },
                { name: "CSS3", code: "CS", level: 74, core: true },
                { name: "JavaScript", code: "JS", level: 65, core: false },
                { name: "Flask", code: "FL", level: 66, core: false },
                { name: "ESP32 & IoT", code: "IO", level: 70, core: false }
            ]
        },
        {
            id: "soft",
            name: "Professional & Security",
            color: "#34d399",
            desc: "Communication, speed & foundational cybersecurity",
            items: [
                { name: "Ethical Hacking", code: "EH", level: 65, core: false },
                { name: "Communication", code: "CM", level: 85, core: true },
                { name: "Problem Solving", code: "PS", level: 84, core: true },
                { name: "Typewriting (30 WPM)", code: "TW", level: 92, core: false }
            ]
        }
    ];

    const MILESTONES = [
        { chapter: "analytics", date: "2026", accent: "#14f1d9", title: "B.Tech CSBS — Current CGPA 8.52", org: "MKCE, Karur", desc: "Balancing Computer Science fundamentals with Business Systems and Data Analytics.", certId: null },
        { chapter: "analytics", date: "JUN 2026", accent: "#14f1d9", title: "Data Analytics Internship", org: "Cybernaut EdTech Pvt. Ltd.", desc: "Hands-on internship covering Excel workflows, Power BI dashboards, and analytics reporting.", certId: "internship" },
        { chapter: "events", date: "AUG 2026", accent: "#fbbf24", title: "CIH'26 Coimbatore Innovation Hackathon", org: "AIC RAISE & Rathinam Global Univ.", desc: "Participated in a 24-hour national innovation challenge.", certId: "hackathon" },
        { chapter: "foundations", date: "JUL–OCT 2026", accent: "#818cf8", title: "NPTEL Ethical Hacking Certification", org: "IIT Kharagpur · SWAYAM", desc: "Completed the 12-week cybersecurity course and passed the proctored exam.", certId: "nptel" },
        { chapter: "events", date: "JUL 2026", accent: "#fbbf24", title: "Seedling 2026 Business Plan Competition", org: "MKCE · MBA & IIC", desc: "Intra-institutional entrepreneurship and business planning pitch event.", certId: "seedling" },
        { chapter: "events", date: "MAR 2026", accent: "#fbbf24", title: "YUVASAKTHI 2K26 — Battle of the Bidders", org: "NPR College of Engineering", desc: "National-level technical symposium competition.", certId: "yuvasakthi" },
        { chapter: "events", date: "FEB 2026", accent: "#fbbf24", title: "Project Exhibition '26", org: "MKCE, Karur", desc: "Presented the Nutrition Tracking System project during National Science Day.", certId: "expo" },
        { chapter: "events", date: "FEB 2026", accent: "#34d399", title: "THIRAN 2026 — How To Brand Yourself", org: "Sri Eshwar College of Engg.", desc: "Workshop attended at an international techno-cultural fest.", certId: "sri-eshwar" },
        { chapter: "events", date: "NOV 2025", accent: "#34d399", title: "SELVAM SPARKZ - 25 Workshop", org: "Selvam College of Technology", desc: "National-level technical symposium workshop.", certId: "selvam" },
        { chapter: "foundations", date: "AUG 2025", accent: "#818cf8", title: "Java & Advance Java · Grade A", org: "Gates Computer Education", desc: "Training covering OOP, AWT, Swing, Networking, Servlet, and JSP.", certId: "java" },
        { chapter: "foundations", date: "AUG 2025", accent: "#818cf8", title: "Typewriting English Junior · Distinction", org: "Govt. of Tamil Nadu (DOTE)", desc: "Passed at 30 WPM in First Class with Distinction.", certId: "typewriting" },
        { chapter: "foundations", date: "DEC 2022–MAY 2023", accent: "#818cf8", title: "ADCP Diploma · Grade A++", org: "Cadd Cae Computers", desc: "Six-month Advanced Diploma in C & Graphics, C++, and Python.", certId: "adcp" }
    ];

    const CERTIFICATES = [
        { id: "adcp", title: "C, C++ & Python Programming (ADCP)", issuer: "Cadd Cae Computers", date: "Dec 2022 – May 2023", meta: "Grade A++", category: "certification", file: "./assets/certificates/c-cpp-python.jpg" },
        { id: "java", title: "Programming with Java & Advance Java", issuer: "Gates Computer Education", date: "May – Aug 2025", meta: "Grade A", category: "certification", file: "./assets/certificates/java-j2ee.jpg" },
        { id: "typewriting", title: "Junior Grade Typewriting English", issuer: "Govt. of Tamil Nadu", date: "Aug 2025", meta: "30 WPM · Distinction", category: "certification", file: "./assets/certificates/typewriting.jpg" },
        { id: "nptel", title: "NPTEL Ethical Hacking", issuer: "IIT Kharagpur", date: "Jul – Oct 2026", meta: "12-Week Certification", category: "certification", file: "./assets/certificates/nptel-ethical-hacking.jpg" },
        { id: "comm", title: "Corporate Communication Mastery", issuer: "Evoreia Skills & MKCE", date: "2026", meta: "Completion", category: "certification", file: "./assets/certificates/corporate-communication.jpg" },
        { id: "internship", title: "Data Analytics Internship", issuer: "Cybernaut EdTech", date: "10 – 24 Jun 2026", meta: "Excel & Power BI", category: "internship", file: "./assets/certificates/internship-cybernaut.jpg" },
        { id: "hackathon", title: "CIH'26 Innovation Hackathon", issuer: "Rathinam Global Univ.", date: "4 – 5 Aug 2026", meta: "24-Hr National Event", category: "event", file: "./assets/certificates/hackathon-cih26.jpg" },
        { id: "expo", title: "Project Exhibition '26", issuer: "MKCE, Karur", date: "28 Feb 2026", meta: "Nutrition Tracking System", category: "event", file: "./assets/certificates/project-expo.jpg" },
        { id: "seedling", title: "Seedling 2026 Business Plan", issuer: "MKCE · MBA & IIC", date: "16 Jul 2026", meta: "Competition", category: "event", file: "./assets/certificates/seedling-2026.jpg" },
        { id: "selvam", title: "SELVAM SPARKZ - 25 Workshop", issuer: "Selvam College", date: "7 Nov 2025", meta: "Symposium Workshop", category: "event", file: "./assets/certificates/selvam-college.jpg" },
        { id: "sri-eshwar", title: "THIRAN 2026 — How To Brand Yourself", issuer: "Sri Eshwar College", date: "4 – 6 Feb 2026", meta: "Fest Workshop", category: "event", file: "./assets/certificates/sri-eshwar-college.jpg" },
        { id: "yuvasakthi", title: "YUVASAKTHI 2K26", issuer: "NPR College of Engg.", date: "6 Mar 2026", meta: "Battle of the Bidders", category: "event", file: "./assets/certificates/yuvashakthi.jpg" }
    ];

    // =========================================================
    // HELPERS
    // =========================================================

    const toastEl = document.getElementById("toast");
    let toastTimer = null;
    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        toastEl.setAttribute("aria-hidden", "false");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("show");
            toastEl.setAttribute("aria-hidden", "true");
        }, 2400);
    }

    function syncModalLock() {
        document.body.classList.toggle("modal-open", Boolean(document.querySelector(".modal-backdrop.open")));
    }

    // =========================================================
    // SUBTLE CONSTELLATION CANVAS
    // =========================================================

    const canvas = document.getElementById("ambientCanvas");
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext("2d");
        let w = 0, h = 0;
        const pts = [];
        const cols = ["#14f1d9", "#6366f1", "#fbbf24"];
        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const count = window.innerWidth < 700 ? 22 : 42;
        for (let i = 0; i < count; i++) {
            pts.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22,
                r: Math.random() * 1.5 + 0.6,
                c: cols[i % cols.length]
            });
        }

        const tick = () => {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < pts.length; i++) {
                const a = pts[i];
                a.x += a.vx;
                a.y += a.vy;
                if (a.x < 0 || a.x > w) a.vx *= -1;
                if (a.y < 0 || a.y > h) a.vy *= -1;
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fillStyle = a.c;
                ctx.globalAlpha = 0.5;
                ctx.fill();

                for (let j = i + 1; j < pts.length; j++) {
                    const b = pts[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < 120) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = "#14f1d9";
                        ctx.globalAlpha = (1 - d / 120) * 0.06;
                        ctx.stroke();
                    }
                }
            }
            ctx.globalAlpha = 1;
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    // =========================================================
    // HERO ROLE ROTATOR & SUBTLE PORTRAIT TILT
    // =========================================================

    const roleEl = document.getElementById("roleRotator");
    if (roleEl && !prefersReducedMotion) {
        let rIdx = 0;
        setInterval(() => {
            rIdx = (rIdx + 1) % ROLES.length;
            roleEl.style.opacity = "0";
            setTimeout(() => {
                roleEl.textContent = ROLES[rIdx];
                roleEl.style.opacity = "1";
            }, 220);
        }, 2600);
    }

    const portraitCard = document.getElementById("portraitCard");
    if (portraitCard && hasFinePointer && !prefersReducedMotion) {
        portraitCard.addEventListener("mousemove", (e) => {
            const r = portraitCard.getBoundingClientRect();
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
            const rx = (0.5 - (e.clientY - r.top) / r.height) * 8;
            portraitCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        portraitCard.addEventListener("mouseleave", () => {
            portraitCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
        });
    }

    // =========================================================
    // NAVBAR AUTO-HIDE, PROGRESS & SCROLL SPY
    // =========================================================

    const navbar = document.getElementById("navbar");
    const scrollBar = document.getElementById("scrollProgressBar");
    let lastY = window.scrollY;

    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollBar && max > 0) scrollBar.style.width = `${Math.min(100, (y / max) * 100)}%`;
        if (navbar) {
            navbar.classList.toggle("scrolled", y > 40);
            if (y > 260 && y > lastY + 8) navbar.classList.add("hidden");
            else if (y < lastY - 4 || y <= 100) navbar.classList.remove("hidden");
        }
        lastY = y;
    }, { passive: true });

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
    if ("IntersectionObserver" in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === entry.target.id));
                }
            });
        }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });
        sections.forEach((s) => spy.observe(s));
    }

    // Scroll Reveal
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        document.body.classList.add("reveal-ready");
        const rev = new IntersectionObserver((entries, obs) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("visible");
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.04 });
        reveals.forEach((el) => rev.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener("click", () => {
            const open = mobileDrawer.classList.toggle("open");
            mobileBtn.setAttribute("aria-expanded", String(open));
            mobileDrawer.setAttribute("aria-hidden", String(!open));
        });
        mobileDrawer.querySelectorAll("a").forEach((a) => {
            a.addEventListener("click", () => {
                mobileDrawer.classList.remove("open");
                mobileBtn.setAttribute("aria-expanded", "false");
                mobileDrawer.setAttribute("aria-hidden", "true");
            });
        });
    }

    // =========================================================
    // VIEW MODE LENS SWITCHER
    // =========================================================

    const lensBtn = document.getElementById("lensBtn");
    const lensMenu = document.getElementById("lensMenu");
    const lensLabel = document.getElementById("lensLabel");
    const lensOptions = document.querySelectorAll(".lens-option");

    function closeLens() {
        if (!lensMenu || !lensBtn) return;
        lensMenu.classList.remove("open");
        lensMenu.setAttribute("aria-hidden", "true");
        lensBtn.setAttribute("aria-expanded", "false");
    }

    function setView(view) {
        document.body.dataset.view = view;
        if (lensLabel) lensLabel.textContent = VIEW_LABELS[view] || "Overview";
        lensOptions.forEach((o) => o.classList.toggle("active", o.dataset.view === view));
        closeLens();
        showToast(`Switched to ${VIEW_LABELS[view]} view — sections reordered`);
    }

    if (lensBtn) {
        lensBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const open = lensMenu.classList.toggle("open");
            lensMenu.setAttribute("aria-hidden", String(!open));
            lensBtn.setAttribute("aria-expanded", String(open));
        });
    }
    lensOptions.forEach((o) => o.addEventListener("click", () => setView(o.dataset.view)));
    document.addEventListener("click", (e) => {
        if (lensMenu && !lensMenu.contains(e.target) && e.target !== lensBtn) closeLens();
    });

    // =========================================================
    // RENDER SELECTED WORK (FILTERABLE)
    // =========================================================

    const workGrid = document.getElementById("workGrid");
    const projFilters = document.querySelectorAll("[data-proj-filter]");

    function renderProjects(filter = "all") {
        if (!workGrid) return;
        const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
        workGrid.innerHTML = list.map((p) => `
            <article class="work-card ${filter === "all" && p.featured ? "featured" : ""}" style="--p-accent:${p.accent}" data-cursor="VIEW">
                <div class="work-visual">
                    <span class="work-badge">${p.badge}</span>
                    ${p.art}
                </div>
                <div class="work-body">
                    <h3>${p.title}</h3>
                    <p>${p.summary}</p>
                    <div class="tag-row">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
                    <div class="work-actions">
                        <button type="button" class="btn btn-primary btn-sm" data-open-project="${p.id}">Case Study ↗</button>
                        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Live ↗</a>` : ""}
                        ${!p.liveUrl && p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub ↗</a>` : ""}
                    </div>
                </div>
            </article>
        `).join("");
    }

    projFilters.forEach((btn) => {
        btn.addEventListener("click", () => {
            projFilters.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            renderProjects(btn.dataset.projFilter);
        });
    });
    renderProjects("all");

    // =========================================================
    // RENDER SKILL MATRIX (SPOTLIGHT)
    // =========================================================

    const skillTabs = document.getElementById("skillTabs");
    const skillPanelHead = document.getElementById("skillPanelHead");
    const skillGrid = document.getElementById("skillGrid");

    function renderSkills(id) {
        const g = SKILL_GROUPS.find((x) => x.id === id) || SKILL_GROUPS[0];
        if (!skillPanelHead || !skillGrid) return;
        skillPanelHead.innerHTML = `
            <div>
                <h3 style="color:${g.color}">${g.name}</h3>
                <p>${g.desc}</p>
            </div>
            <span class="mono">${g.items.length} TOOLS</span>
        `;
        skillGrid.innerHTML = g.items.map((item) => `
            <div class="skill-tile" style="--s-color:${g.color};--lvl:${item.level}%">
                <div class="skill-tile-head">
                    <span class="skill-mono">${item.code}</span>
                    ${item.core ? `<span class="core-pill">CORE</span>` : ""}
                </div>
                <strong>${item.name}</strong>
                <div class="skill-bar"><span></span></div>
                <small>${item.level}% Proficiency</small>
            </div>
        `).join("");

        skillGrid.querySelectorAll(".skill-tile").forEach((tile) => {
            tile.addEventListener("mousemove", (e) => {
                const r = tile.getBoundingClientRect();
                tile.style.setProperty("--mx", `${e.clientX - r.left}px`);
                tile.style.setProperty("--my", `${e.clientY - r.top}px`);
            });
        });
    }

    if (skillTabs) {
        skillTabs.innerHTML = SKILL_GROUPS.map((g, i) => `
            <button type="button" class="skill-tab ${i === 0 ? "active" : ""}" style="--s-color:${g.color}" role="tab" aria-selected="${i === 0}" data-skill-tab="${g.id}">
                <span>${g.name}</span>
                <span class="count">${g.items.length}</span>
            </button>
        `).join("");
        skillTabs.querySelectorAll(".skill-tab").forEach((b) => {
            b.addEventListener("click", () => {
                skillTabs.querySelectorAll(".skill-tab").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
                b.classList.add("active");
                b.setAttribute("aria-selected", "true");
                renderSkills(b.dataset.skillTab);
            });
        });
    }
    renderSkills("analytics");

    // =========================================================
    // RENDER MILESTONES TIMELINE
    // =========================================================

    const timeline = document.getElementById("timeline");
    const chapterBtns = document.querySelectorAll("[data-chapter]");

    function renderTimeline(chapter = "all") {
        if (!timeline) return;
        const list = chapter === "all" ? MILESTONES : MILESTONES.filter((m) => m.chapter === chapter);
        timeline.innerHTML = list.map((m) => `
            <article class="milestone" style="--m-accent:${m.accent}">
                <div class="milestone-info">
                    <span class="mono" style="color:${m.accent}">${m.org}</span>
                    <h4>${m.title}</h4>
                    <p>${m.desc}</p>
                </div>
                <div class="milestone-meta">
                    <span class="mono">${m.date}</span>
                    ${m.certId ? `<button type="button" class="btn btn-ghost btn-sm" data-open-cert="${m.certId}">View Cert ↗</button>` : ""}
                </div>
            </article>
        `).join("");
    }

    chapterBtns.forEach((b) => {
        b.addEventListener("click", () => {
            chapterBtns.forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            renderTimeline(b.dataset.chapter);
        });
    });
    renderTimeline("all");

    // =========================================================
    // RENDER CERTIFICATE VAULT
    // =========================================================

    const vaultGrid = document.getElementById("vaultGrid");
    const vaultCount = document.getElementById("vaultCount");
    const certFilters = document.querySelectorAll("[data-cert-filter]");

    function renderVault(filter = "all") {
        if (!vaultGrid) return;
        const list = filter === "all" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter);
        if (vaultCount) vaultCount.textContent = String(list.length);
        vaultGrid.innerHTML = list.map((c) => `
            <button type="button" class="vault-card" data-open-cert="${c.id}" data-cursor="VIEW">
                <div class="vault-top">
                    <span class="mono teal">${c.issuer}</span>
                    <span class="verified-chip">✓ VERIFIED</span>
                </div>
                <h4>${c.title}</h4>
                <small>${c.date} · ${c.meta}</small>
                <span class="vault-cta">Inspect certificate ↗</span>
            </button>
        `).join("");
    }

    certFilters.forEach((b) => {
        b.addEventListener("click", () => {
            certFilters.forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            renderVault(b.dataset.certFilter);
        });
    });
    renderVault("all");

    // =========================================================
    // PROJECT MODAL
    // =========================================================

    const projectModal = document.getElementById("projectModal");
    const projectModalHead = document.getElementById("projectModalHead");
    const projectModalBody = document.getElementById("projectModalBody");
    const closeProjectModalBtn = document.getElementById("closeProjectModal");

    function openProjectModal(id) {
        const p = PROJECTS.find((x) => x.id === id);
        if (!p || !projectModal) return;
        projectModalHead.style.setProperty("--m-accent", p.accent);
        projectModalHead.innerHTML = `
            <span class="mono" style="color:${p.accent}">${p.badge}</span>
            <h3 id="projectModalTitle">${p.title}</h3>
            <p style="color:#cbd5e1;max-width:560px">${p.summary}</p>
        `;
        projectModalBody.innerHTML = `
            <h4>OVERVIEW</h4>
            <p>${p.description}</p>
            <h4>STACK</h4>
            <div class="tag-row">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
            <h4>KEY HIGHLIGHTS</h4>
            <ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
            <div class="work-actions" style="margin-top:22px">
                ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Visit Live Site ↗</a>` : ""}
                ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">View on GitHub ↗</a>` : ""}
            </div>
            <h4>OTHER PROJECTS</h4>
            <div class="switch-row">
                ${PROJECTS.map((o) => `<button type="button" class="switch-pill ${o.id === p.id ? "active" : ""}" data-open-project="${o.id}">${o.title}</button>`).join("")}
            </div>
        `;
        projectModal.classList.add("open");
        projectModal.setAttribute("aria-hidden", "false");
        syncModalLock();
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove("open");
        projectModal.setAttribute("aria-hidden", "true");
        syncModalLock();
    }
    if (closeProjectModalBtn) closeProjectModalBtn.addEventListener("click", closeProjectModal);
    if (projectModal) projectModal.addEventListener("click", (e) => { if (e.target === projectModal) closeProjectModal(); });

    // =========================================================
    // CERTIFICATE MODAL
    // =========================================================

    const certModal = document.getElementById("certificateModal");
    const certPreview = document.getElementById("certificatePreview");
    const certMissing = document.getElementById("certificateMissing");
    const certMissingPath = document.getElementById("certificateMissingPath");
    const certTitle = document.getElementById("certModalTitle");
    const certIssuer = document.getElementById("certModalIssuer");
    const certMeta = document.getElementById("certModalMeta");

    if (certPreview) {
        certPreview.addEventListener("load", () => {
            if (certPreview.getAttribute("src")) { certPreview.hidden = false; certMissing.hidden = true; }
        });
        certPreview.addEventListener("error", () => {
            if (!certPreview.getAttribute("src")) return;
            certPreview.hidden = true;
            certMissing.hidden = false;
            certMissingPath.textContent = `Add file at: ${certPreview.getAttribute("src")}`;
        });
    }

    function openCertModal(id) {
        const c = CERTIFICATES.find((x) => x.id === id);
        if (!c || !certModal) return;
        certIssuer.textContent = c.issuer;
        certTitle.textContent = c.title;
        certMeta.textContent = `${c.date} · ${c.meta}`;
        certMissing.hidden = true;
        certPreview.hidden = false;
        certPreview.alt = c.title;
        certPreview.src = c.file;
        certModal.classList.add("open");
        certModal.setAttribute("aria-hidden", "false");
        syncModalLock();
    }

    function closeCertModal() {
        if (!certModal) return;
        certModal.classList.remove("open");
        certModal.setAttribute("aria-hidden", "true");
        certPreview.removeAttribute("src");
        syncModalLock();
    }
    document.getElementById("closeCertModal")?.addEventListener("click", closeCertModal);
    document.getElementById("closeCertBottom")?.addEventListener("click", closeCertModal);
    certModal?.addEventListener("click", (e) => { if (e.target === certModal) closeCertModal(); });

    document.addEventListener("click", (e) => {
        const p = e.target.closest("[data-open-project]");
        if (p) return openProjectModal(p.dataset.openProject);
        const c = e.target.closest("[data-open-cert]");
        if (c) openCertModal(c.dataset.openCert);
    });

    // =========================================================
    // RESUME MODAL & DOWNLOAD
    // =========================================================

    const resumeModal = document.getElementById("resumeModal");
    const resumePaper = document.getElementById("resumePaper");

    const RESUME_CONTENT = `
        <h1>ANBARASU R G</h1>
        <p class="paper-sub">B.Tech CSBS · Aspiring Data Analyst · CGPA 8.52</p>
        <p class="paper-contact">Karur, Tamil Nadu, India &nbsp;|&nbsp; anbarasug7777@gmail.com &nbsp;|&nbsp; linkedin.com/in/anbarasu-r-g-172497379 &nbsp;|&nbsp; github.com/Anbu7777</p>
        <h2>Objective</h2>
        <p>Aspiring Data Analyst pursuing B.Tech in Computer Science and Business Systems (CGPA: 8.52) with hands-on exposure to Python, Power BI, Microsoft Excel, and AI-enabled web applications.</p>
        <h2>Education</h2>
        <div class="paper-row"><strong>M. Kumarasamy College of Engineering, Karur — B.Tech (CSBS)</strong><strong>CGPA: 8.52</strong></div>
        <h2>Experience</h2>
        <div class="paper-row"><strong>Data Analytics Intern — Cybernaut EdTech Pvt. Ltd.</strong><span>10–24 Jun 2026</span></div>
        <p>Worked with data analytics workflows, Microsoft Excel data preparation, and Power BI reporting.</p>
        <h2>Projects</h2>
        <ul>
            <li><strong>HealthGuard (Hackathon 1st Prize):</strong> Smart IoT healthcare monitoring &amp; emergency alert system — Python, Flask, ESP32.</li>
            <li><strong>Udyam Guide (Live Website):</strong> Bilingual Tamil &amp; English AI government scheme finder on Vercel.</li>
            <li><strong>Power BI Dashboards &amp; Excel Sales Analysis:</strong> Interactive KPI dashboards and sales trend analysis.</li>
            <li><strong>AcademeX:</strong> AI-powered student planning and performance insight platform.</li>
        </ul>
        <h2>Skills</h2>
        <p><strong>Analytics:</strong> Power BI, Microsoft Excel, Data Cleaning, Visualization, KPI Reporting<br>
        <strong>Programming:</strong> Python, C, C++, Java &amp; J2EE<br>
        <strong>Web &amp; IoT:</strong> HTML5, CSS3, JavaScript, Flask, ESP32<br>
        <strong>Additional:</strong> Ethical Hacking (NPTEL), Corporate Communication, Typewriting English Junior (30 WPM)</p>
        <h2>Certifications</h2>
        <ul>
            <li>ADCP (C &amp; Graphics, C++, Python) — Cadd Cae Computers, Grade A++ (2022–2023)</li>
            <li>Java &amp; Advance Java — Gates Computer Education, Grade A (Aug 2025)</li>
            <li>Typewriting English Junior — Govt. of TN, First Class with Distinction (Aug 2025)</li>
            <li>NPTEL Ethical Hacking — IIT Kharagpur (Jul–Oct 2026)</li>
            <li>Corporate Communication Mastery — Evoreia Skills &amp; MKCE</li>
        </ul>
    `;

    if (resumePaper) resumePaper.innerHTML = RESUME_CONTENT;
    const openResume = () => { resumeModal.classList.add("open"); resumeModal.setAttribute("aria-hidden", "false"); syncModalLock(); };
    const closeResume = () => { resumeModal.classList.remove("open"); resumeModal.setAttribute("aria-hidden", "true"); syncModalLock(); };
    const downloadResume = () => {
        const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Anbarasu R G - Resume</title><style>body{font-family:Inter,Arial,sans-serif;max-width:780px;margin:40px auto;padding:0 24px;color:#0f172a;line-height:1.6}h1{margin:0;font-size:28px}.paper-sub{color:#0d9488;font-weight:600;margin:4px 0 8px}.paper-contact{font-size:12px;color:#475569;border-bottom:2px solid #0f172a;padding-bottom:12px;margin-bottom:16px}h2{font-size:11.5px;letter-spacing:1.5px;color:#0d9488;text-transform:uppercase;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin:16px 0 8px}.paper-row{display:flex;justify-content:space-between;gap:12px}ul{padding-left:18px}li,p{font-size:13px;color:#334155}</style></head><body>${RESUME_CONTENT}</body></html>`;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
        a.download = "Anbarasu_RG_Resume.html";
        a.click();
        URL.revokeObjectURL(a.href);
        showToast("Downloaded Anbarasu_RG_Resume.html");
    };

    document.getElementById("heroOpenResume")?.addEventListener("click", openResume);
    document.getElementById("openResumeModal")?.addEventListener("click", openResume);
    document.getElementById("closeResumeModal")?.addEventListener("click", closeResume);
    document.getElementById("printResumeBtn")?.addEventListener("click", () => window.print());
    document.getElementById("downloadResumeBtn")?.addEventListener("click", downloadResume);
    document.getElementById("downloadResumeModalBtn")?.addEventListener("click", downloadResume);

    // =========================================================
    // COPY EMAIL & CONTACT FORM
    // =========================================================

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText("anbarasug7777@gmail.com");
            showToast("Copied anbarasug7777@gmail.com");
        } catch {
            showToast("Email: anbarasug7777@gmail.com");
        }
    };
    document.getElementById("heroCopyEmail")?.addEventListener("click", copyEmail);
    document.getElementById("copyEmailBtn")?.addEventListener("click", copyEmail);

    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const msg = document.getElementById("contactMessage").value.trim();
        if (!name || !email || !msg) {
            status.textContent = "Please fill in all fields.";
            status.classList.add("error");
            return;
        }
        status.classList.remove("error");
        status.textContent = "Opening your email client...";
        window.location.href = `mailto:anbarasug7777@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`)}`;
    });

    // =========================================================
    // COMMAND PALETTE (CTRL+K)
    // =========================================================

    const cmdModal = document.getElementById("cmdModal");
    const cmdInput = document.getElementById("cmdInput");
    const cmdList = document.getElementById("cmdList");

    const CMD = [
        { label: "Overview — About Me", sub: "B.Tech CSBS · CGPA 8.52 · Data Analyst", kind: "SECTION", run: () => location.hash = "#about" },
        { label: "Selected Work — Projects", sub: "Filterable project grid", kind: "SECTION", run: () => location.hash = "#projects" },
        { label: "Skill Matrix", sub: "Data, Programming, Web & IoT", kind: "SECTION", run: () => location.hash = "#skills" },
        { label: "Milestones Timeline", sub: "Education, internship & events", kind: "SECTION", run: () => location.hash = "#journey" },
        { label: "Certificate Vault", sub: "12 verified credentials", kind: "SECTION", run: () => location.hash = "#credentials" },
        { label: "Open Printable Resume", sub: "ATS-ready white paper view", kind: "ACTION", run: openResume },
        { label: "Download Resume (HTML)", sub: "Save standalone file", kind: "ACTION", run: downloadResume },
        { label: "Copy Email", sub: "anbarasug7777@gmail.com", kind: "ACTION", run: copyEmail },
        { label: "Switch to Recruiter Mode", sub: "Resume & certs first", kind: "VIEW", run: () => setView("recruiter") },
        { label: "Switch to Data Lead Mode", sub: "Projects & skills first", kind: "VIEW", run: () => setView("analyst") },
        ...PROJECTS.map((p) => ({ label: p.title, sub: p.badge, kind: "PROJECT", run: () => openProjectModal(p.id) })),
        ...CERTIFICATES.map((c) => ({ label: c.title, sub: c.issuer, kind: "CERT", run: () => openCertModal(c.id) }))
    ];

    function renderCmd(q = "") {
        const s = q.trim().toLowerCase();
        const filtered = s ? CMD.filter((i) => `${i.label} ${i.sub} ${i.kind}`.toLowerCase().includes(s)) : CMD;
        cmdList.innerHTML = filtered.slice(0, 12).map((item, i) => `
            <button type="button" class="cmd-item" data-i="${i}">
                <div><strong>${item.label}</strong><small>${item.sub}</small></div>
                <span class="cmd-kind">${item.kind}</span>
            </button>
        `).join("") || `<p style="padding:18px;text-align:center;color:#64748b;font-size:13px">No results</p>`;
        cmdList.querySelectorAll(".cmd-item").forEach((el) => {
            el.addEventListener("click", () => { closeCmd(); filtered[Number(el.dataset.i)]?.run(); });
        });
    }

    const openCmd = () => { cmdModal.classList.add("open"); cmdModal.setAttribute("aria-hidden", "false"); syncModalLock(); cmdInput.value = ""; renderCmd(""); setTimeout(() => cmdInput.focus(), 40); };
    const closeCmd = () => { cmdModal.classList.remove("open"); cmdModal.setAttribute("aria-hidden", "true"); syncModalLock(); };

    document.getElementById("cmdTrigger")?.addEventListener("click", openCmd);
    cmdInput?.addEventListener("input", () => renderCmd(cmdInput.value));
    cmdModal?.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });

    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            cmdModal.classList.contains("open") ? closeCmd() : openCmd();
            return;
        }
        if (e.key === "Escape") {
            if (cmdModal.classList.contains("open")) closeCmd();
            else if (certModal.classList.contains("open")) closeCertModal();
            else if (projectModal.classList.contains("open")) closeProjectModal();
            else if (resumeModal.classList.contains("open")) closeResume();
            closeLens();
        }
    });

    // =========================================================
    // SUBTLE CUSTOM CURSOR
    // =========================================================

    const ring = document.getElementById("cursorRing");
    const dot = document.getElementById("cursorDot");
    const text = document.getElementById("cursorText");

    if (ring && dot && hasFinePointer && !prefersReducedMotion) {
        document.body.classList.add("cursor-on");
        let mx = -100, my = -100, rx = -100, ry = -100, init = false;
        const loop = () => {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.left = `${rx}px`;
            ring.style.top = `${ry}px`;
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);

        document.addEventListener("mousemove", (e) => {
            mx = e.clientX;
            my = e.clientY;
            if (!init) { rx = mx; ry = my; init = true; }
            document.body.classList.add("cursor-live");
            dot.style.left = `${mx}px`;
            dot.style.top = `${my}px`;
        });
        document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-live"));
        document.addEventListener("mouseover", (e) => {
            const lbl = e.target.closest("[data-cursor]");
            if (lbl) {
                ring.classList.add("label");
                text.textContent = lbl.dataset.cursor;
            } else {
                ring.classList.remove("label");
                text.textContent = "";
            }
        });
    }
})();
