/**
 * ASHVANI YADAV - PORTFOLIO INTERACTION LOGIC
 * Features:
 * 1. Dual Theme Engine (Dark / Light mode with LocalStorage persistence)
 * 2. Responsive Mobile Navigation with aria-expanded sync
 * 3. Hero Dynamic Typing Animation
 * 4. Expandable About Story Toggle
 * 5. 6 Imported GitHub Projects Spotlight Carousel + Category Filter + Lightbox
 * 6. Live Interactive TaskFlow Demo (LocalStorage, Categories, Filters)
 * 7. Contact Form Validation & Toast Notification Utility
 * 8. 1-Click Email Copy to Clipboard
 * 9. Scroll Progress Bar, Scrollspy Active Nav, Reveal Animations & Back-to-Top
 */

// ==========================================================================
// 1. THEME TOGGLE (DARK / LIGHT MODE)
// ==========================================================================
const STORAGE_THEME_KEY = 'ashvani_portfolio_theme';

function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
    const initialTheme = savedTheme || 'dark';
    applyTheme(initialTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

// ==========================================================================
// 2. MOBILE NAVIGATION MENU
// ==========================================================================
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const mobileToggle = document.getElementById('mobileToggle');
    if (!navMenu) return;
    const isOpen = navMenu.classList.toggle('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(isOpen));
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.getElementById('navMenu');
            const mobileToggle = document.getElementById('mobileToggle');
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.addEventListener('click', (event) => {
        const navMenu = document.getElementById('navMenu');
        const mobileToggle = document.getElementById('mobileToggle');
        if (navMenu && navMenu.classList.contains('open')) {
            if (!navMenu.contains(event.target) && (!mobileToggle || !mobileToggle.contains(event.target))) {
                navMenu.classList.remove('open');
                if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ==========================================================================
// 3. HERO DYNAMIC TYPING ANIMATION
// ==========================================================================
const roles = [
    "Full-Stack MERN Developer",
    "React & Node.js Builder",
    "Frontend UI Craftsman",
    "MongoDB & REST API Developer",
    "Computer Science Student"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeDynamicRole() {
    const el = document.getElementById("dynamicRole");
    if (!el) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        el.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        el.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
        delay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
    }

    setTimeout(typeDynamicRole, delay);
}

// ==========================================================================
// 4. ABOUT SECTION STORY TOGGLE
// ==========================================================================
function toggleAbout() {
    const aboutContent = document.getElementById("aboutContent");
    const toggleText = document.getElementById("toggleAboutText");
    const toggleIcon = document.getElementById("toggleAboutIcon");
    if (!aboutContent) return;

    const isCollapsed = aboutContent.classList.contains("collapsed");
    aboutContent.classList.toggle("collapsed", !isCollapsed);
    aboutContent.classList.toggle("expanded", isCollapsed);

    if (toggleText) toggleText.textContent = isCollapsed ? "Show Less" : "Read Full Story";
    if (toggleIcon) {
        toggleIcon.classList.toggle("fa-chevron-down", !isCollapsed);
        toggleIcon.classList.toggle("fa-chevron-up", isCollapsed);
    }
}

// ==========================================================================
// 5. IMPORTED GITHUB PROJECTS — SPOTLIGHT CAROUSEL, FILTER & LIGHTBOX
// ==========================================================================
const projectData = [
    {
        image: "project-ems.jpg",
        category: "Full-Stack MERN App",
        filterGroup: "fullstack",
        title: "Employee Management System",
        description: "A full-stack MERN Employee Management System featuring complete CRUD operations, real-time workforce statistics, department/status filtering, client and server validation, and a glassmorphic dark UI.",
        highlights: [
            "Full CRUD REST APIs with Node.js, Express & MongoDB",
            "Real-time KPI dashboard with department & status filters",
            "React + Vite UI with toast notifications & validation"
        ],
        techStack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose"],
        repoUrl: "https://github.com/ashvaniyadav22/Employee-Management-system-using-mern",
        liveUrl: ""
    },
    {
        image: "project-blog.jpg",
        category: "Full-Stack Platform",
        filterGroup: "fullstack",
        title: "MERN Blogging Platform",
        description: "A full-stack blogging platform built with the MERN stack where users register, write rich articles with TinyMCE, upload cover images via Cloudinary, bookmark posts, and browse by category or author.",
        highlights: [
            "JWT-based authentication & protected dashboard routes",
            "TinyMCE rich text editor with Cloudinary image uploads",
            "Zustand state management, categories & saved posts"
        ],
        techStack: ["React 19", "Zustand", "Node.js", "Express", "MongoDB", "Cloudinary"],
        repoUrl: "https://github.com/ashvaniyadav22/Blog-Plateform",
        liveUrl: ""
    },
    {
        image: "project-nexora.jpg",
        category: "Agency Website · Live",
        filterGroup: "frontend",
        title: "Nexora Digital Solutions",
        description: "A modern, responsive multi-page digital agency website featuring glassmorphic UI, services & pricing plans, testimonials, team showcase, business statistics, contact form, and Google Maps integration.",
        highlights: [
            "Deployed live on GitHub Pages with fast static delivery",
            "Multi-page architecture: Home, About, Services & Contact",
            "Glassmorphism styling, smooth hover & floating animations"
        ],
        techStack: ["HTML5", "CSS3", "JavaScript", "Font Awesome", "Responsive UI"],
        repoUrl: "https://github.com/ashvaniyadav22/Nexora-Digital",
        liveUrl: "https://ashvaniyadav22.github.io/Nexora-Digital/"
    },
    {
        image: "project-gridfs.jpg",
        category: "Cloud Storage App",
        filterGroup: "fullstack",
        title: "GridFS Vault — File Uploader",
        description: "A full-stack file storage web application powered by Node.js, Express, and MongoDB GridFS. Supports drag-and-drop uploads up to 50MB across images, PDFs, docs, audio, video, and ZIP archives.",
        highlights: [
            "Streams files directly from MongoDB using GridFS & Multer",
            "Search and filter uploaded assets by file category",
            "Clean dark-themed responsive UI with download & delete"
        ],
        techStack: ["Node.js", "Express", "MongoDB GridFS", "Multer", "Vanilla JS"],
        repoUrl: "https://github.com/ashvaniyadav22/File-Uploader",
        liveUrl: ""
    },
    {
        image: "project-notes.jpg",
        category: "React Productivity App",
        filterGroup: "frontend",
        title: "React Notes App",
        description: "A fast, lightweight notes application built with React 19 and Vite 8. Create, inline-edit, and delete notes with a 100-character counter, UUID identifiers, and automatic browser persistence.",
        highlights: [
            "Built with React 19, Vite 8 & UUID unique identifiers",
            "Inline note editing with live 100-character counter",
            "Persistent browser storage via LocalStorage API"
        ],
        techStack: ["React 19", "Vite 8", "UUID", "CSS3", "LocalStorage"],
        repoUrl: "https://github.com/ashvaniyadav22/Notes-App",
        liveUrl: ""
    },
    {
        image: "project-portfolio.png",
        category: "Developer Showcase",
        filterGroup: "frontend",
        title: "Personal Portfolio Website",
        description: "This responsive dual-theme developer portfolio engineered from scratch with semantic HTML5, custom CSS design tokens, GitHub project spotlight carousel, category filtering, lightbox modal, and live TaskFlow app.",
        highlights: [
            "Dual dark/light theme engine saved in LocalStorage",
            "Interactive project filter, carousel & keyboard lightbox",
            "Embedded TaskFlow app & validated contact form"
        ],
        techStack: ["HTML5", "CSS3", "JavaScript ES6+", "Design Tokens", "a11y"],
        repoUrl: "https://github.com/ashvaniyadav22/Personal-Portfolio-Website",
        liveUrl: ""
    }
];

let currentProjectIndex = 0;
let carouselAutoplayInterval = null;

function formatSlideNumber(num) {
    return String(num).padStart(2, '0');
}

function updateCarouselUI() {
    const project = projectData[currentProjectIndex];
    const sliderImg = document.getElementById("slider");
    const projectCategory = document.getElementById("projectCategory");
    const slideCounter = document.getElementById("slideCounter");
    const projectTitle = document.getElementById("projectTitle");
    const projectDesc = document.getElementById("projectDesc");
    const projectHighlights = document.getElementById("projectHighlights");
    const techStackContainer = document.getElementById("projectTechStack");
    const sourceBtn = document.getElementById("projectSourceBtn");
    const liveBtn = document.getElementById("projectLiveBtn");

    if (!sliderImg) return;

    sliderImg.style.opacity = "0.35";
    setTimeout(() => {
        sliderImg.src = project.image;
        sliderImg.alt = `${project.title} preview`;
        sliderImg.style.opacity = "1";
    }, 140);

    if (projectCategory) projectCategory.textContent = project.category;
    if (slideCounter) slideCounter.textContent = `${formatSlideNumber(currentProjectIndex + 1)} / ${formatSlideNumber(projectData.length)}`;
    if (projectTitle) projectTitle.textContent = project.title;
    if (projectDesc) projectDesc.textContent = project.description;

    if (projectHighlights) {
        projectHighlights.innerHTML = project.highlights
            .map(item => `<li><i class="fa-solid fa-check"></i> ${escapeHtml(item)}</li>`)
            .join("");
    }

    if (techStackContainer) {
        techStackContainer.innerHTML = project.techStack
            .map(tech => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
            .join("");
    }

    if (sourceBtn) sourceBtn.href = project.repoUrl;

    if (liveBtn) {
        if (project.liveUrl) {
            liveBtn.href = project.liveUrl;
            liveBtn.style.display = "inline-flex";
        } else {
            liveBtn.style.display = "none";
        }
    }

    document.querySelectorAll(".carousel-indicators .indicator").forEach((ind, index) => {
        ind.classList.toggle("active", index === currentProjectIndex);
    });
}

function nextImage() {
    currentProjectIndex = (currentProjectIndex + 1) % projectData.length;
    updateCarouselUI();
}

function previousImage() {
    currentProjectIndex = (currentProjectIndex - 1 + projectData.length) % projectData.length;
    updateCarouselUI();
}

function goToImage(index) {
    if (index < 0 || index >= projectData.length) return;
    currentProjectIndex = index;
    updateCarouselUI();
    const gallery = document.getElementById("gallery");
    if (gallery) {
        gallery.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Category filter for the 6-project grid
function filterProjects(category) {
    const cards = document.querySelectorAll("#projectsGrid .project-card");
    const pills = document.querySelectorAll("#projectFilterPills .project-filter-pill");
    const label = document.getElementById("visibleProjectsLabel");

    pills.forEach(pill => {
        const isActive = pill.getAttribute("data-category") === category;
        pill.classList.toggle("active", isActive);
        pill.setAttribute("aria-selected", String(isActive));
    });

    let visibleCount = 0;
    cards.forEach(card => {
        const cardCat = card.getAttribute("data-category");
        const shouldShow = category === "all" || cardCat === category;
        card.classList.toggle("hidden", !shouldShow);
        if (shouldShow) visibleCount++;
    });

    if (label) {
        label.textContent = `Showing ${visibleCount} of ${cards.length} repositories`;
    }
}

// Lightbox modal
function syncLightboxContent() {
    const project = projectData[currentProjectIndex];
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxRepoLink = document.getElementById("lightboxRepoLink");

    if (lightboxImg) {
        lightboxImg.src = project.image;
        lightboxImg.alt = `${project.title} enlarged preview`;
    }
    if (lightboxCaption) {
        lightboxCaption.textContent = `${project.title} — ${project.category}`;
    }
    if (lightboxRepoLink) {
        lightboxRepoLink.href = project.repoUrl;
    }
}

function openLightbox() {
    const lightbox = document.getElementById("imageLightbox");
    if (!lightbox) return;
    syncLightboxContent();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
    stopAutoplay();
}

function openProjectLightbox(index) {
    if (index >= 0 && index < projectData.length) {
        currentProjectIndex = index;
        updateCarouselUI();
    }
    openLightbox();
}

function navigateLightbox(delta, event) {
    if (event) event.stopPropagation();
    currentProjectIndex = (currentProjectIndex + delta + projectData.length) % projectData.length;
    updateCarouselUI();
    syncLightboxContent();
}

function closeLightbox(event) {
    const lightbox = document.getElementById("imageLightbox");
    if (!lightbox) return;

    if (!event || event.target.id === "imageLightbox" || event.target.classList.contains("lightbox-close")) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        startAutoplay();
    }
}

// Keyboard controls for lightbox
document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("imageLightbox");
    if (!lightbox || !lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") navigateLightbox(1);
    if (e.key === "ArrowLeft") navigateLightbox(-1);
});

function initCarouselAutoplay() {
    const carouselCard = document.querySelector(".carousel-card");
    startAutoplay();

    if (carouselCard) {
        carouselCard.addEventListener("mouseenter", stopAutoplay);
        carouselCard.addEventListener("mouseleave", startAutoplay);
    }
}

function startAutoplay() {
    stopAutoplay();
    carouselAutoplayInterval = setInterval(nextImage, 7000);
}

function stopAutoplay() {
    if (carouselAutoplayInterval) {
        clearInterval(carouselAutoplayInterval);
        carouselAutoplayInterval = null;
    }
}

// ==========================================================================
// 6. INTERACTIVE TASKFLOW (TO-DO APP SHOWCASE)
// ==========================================================================
const STORAGE_TASKS_KEY = "ashvani_portfolio_tasks_v2";
let currentFilter = "all";

const defaultInitialTasks = [
    { id: 1, text: "Explore Ashvani's 6 imported GitHub projects", category: "Project", completed: true },
    { id: 2, text: "Test JavaScript DOM & LocalStorage persistence", category: "Study", completed: false },
    { id: 3, text: "Connect via GitHub or LinkedIn for opportunities", category: "Work", completed: false }
];

function loadTasks() {
    const stored = localStorage.getItem(STORAGE_TASKS_KEY);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch {
            return defaultInitialTasks;
        }
    }
    return defaultInitialTasks;
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyTaskState");
    const taskCountEl = document.getElementById("taskCount");
    if (!taskList) return;

    const allTasks = loadTasks();
    const filteredTasks = currentFilter === "active"
        ? allTasks.filter(t => !t.completed)
        : currentFilter === "completed"
            ? allTasks.filter(t => t.completed)
            : allTasks;

    taskList.innerHTML = "";

    if (emptyState) {
        emptyState.classList.toggle("visible", filteredTasks.length === 0);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        const catClass = `cat-${task.category.toLowerCase()}`;

        li.innerHTML = `
            <div class="task-left" onclick="toggleTaskComplete(${task.id})">
                <div class="task-checkbox-custom" title="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}">
                    <i class="fa-solid fa-check"></i>
                </div>
                <span class="task-text">${escapeHtml(task.text)}</span>
            </div>
            <div class="task-right">
                <span class="task-cat-pill ${catClass}">${escapeHtml(task.category)}</span>
                <button class="task-delete-btn" onclick="deleteTask(${task.id})" title="Delete task" aria-label="Delete task">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });

    const activeCount = allTasks.filter(t => !t.completed).length;
    if (taskCountEl) {
        taskCountEl.textContent = `${activeCount} ${activeCount === 1 ? 'Task' : 'Tasks'} Remaining`;
    }
}

function addTask() {
    const input = document.getElementById("taskInput");
    const categorySelect = document.getElementById("taskCategorySelect");
    if (!input) return;

    const text = input.value.trim();
    if (!text) {
        showToast("Please enter a task description before adding.", "warning");
        input.focus();
        return;
    }

    const tasks = loadTasks();
    tasks.unshift({
        id: Date.now(),
        text,
        category: categorySelect ? categorySelect.value : "Work",
        completed: false
    });
    saveTasks(tasks);
    input.value = "";
    renderTasks();
    showToast("Task added successfully to TaskFlow!", "success");
}

function toggleTaskComplete(id) {
    const tasks = loadTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        renderTasks();
    }
}

function deleteTask(id) {
    const tasks = loadTasks().filter(t => t.id !== id);
    saveTasks(tasks);
    renderTasks();
    showToast("Task removed.", "info");
}

function setTaskFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll("#taskFilters .filter-pill").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-filter") === filter);
    });
    renderTasks();
}

function clearCompletedTasks() {
    const tasks = loadTasks();
    const remaining = tasks.filter(t => !t.completed);
    if (remaining.length === tasks.length) {
        showToast("No completed tasks to clear.", "info");
        return;
    }
    saveTasks(remaining);
    renderTasks();
    showToast("Completed tasks cleared.", "success");
}

function escapeHtml(string) {
    const div = document.createElement("div");
    div.textContent = string;
    return div.innerHTML;
}

// ==========================================================================
// 7. CONTACT FORM VALIDATION
// ==========================================================================
function setupContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    [nameInput, emailInput, messageInput].forEach(input => {
        if (!input) return;
        input.addEventListener("input", () => {
            const errorEl = document.getElementById(`${input.id}Error`);
            if (errorEl) errorEl.textContent = "";
        });
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        const nameError = document.getElementById("nameError");
        if (name.length < 3) {
            if (nameError) nameError.textContent = "Please enter your full name (minimum 3 characters).";
            isValid = false;
        }

        const emailError = document.getElementById("emailError");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            if (emailError) emailError.textContent = "Please enter a valid email address (e.g., name@domain.com).";
            isValid = false;
        }

        const messageError = document.getElementById("messageError");
        if (message.length < 10) {
            if (messageError) messageError.textContent = "Please enter a message with at least 10 characters.";
            isValid = false;
        }

        if (!isValid) return;

        const submitBtn = document.getElementById("submitBtn");
        const btnText = submitBtn.querySelector(".btn-text");
        const btnIcon = submitBtn.querySelector(".btn-icon");
        const spinner = submitBtn.querySelector(".spinner");

        if (btnText) btnText.textContent = "Sending...";
        if (btnIcon) btnIcon.style.display = "none";
        if (spinner) spinner.style.display = "inline-block";
        submitBtn.disabled = true;

        setTimeout(() => {
            if (btnText) btnText.textContent = "Send Message";
            if (btnIcon) btnIcon.style.display = "inline-block";
            if (spinner) spinner.style.display = "none";
            submitBtn.disabled = false;

            contactForm.reset();
            showToast("Thank you! Ashvani has received your message and will respond within 24 hours.", "success");
        }, 850);
    });
}

// ==========================================================================
// 8. TOAST NOTIFICATION UTILITY
// ==========================================================================
let toastTimer = null;

function showToast(message, type = "success") {
    const toast = document.getElementById("toastNotification");
    const toastTitle = document.getElementById("toastTitle");
    const toastMessage = document.getElementById("toastMessage");
    const toastIcon = document.getElementById("toastIcon");
    if (!toast || !toastMessage) return;

    if (toastTimer) clearTimeout(toastTimer);
    toastMessage.textContent = message;

    if (type === "success") {
        toastTitle.textContent = "Success";
        toastIcon.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i>';
        toast.style.borderLeftColor = "var(--accent-emerald)";
    } else if (type === "warning") {
        toastTitle.textContent = "Notice";
        toastIcon.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color: var(--accent-amber);"></i>';
        toast.style.borderLeftColor = "var(--accent-amber)";
    } else {
        toastTitle.textContent = "Info";
        toastIcon.innerHTML = '<i class="fa-solid fa-circle-info" style="color: var(--accent-cyan);"></i>';
        toast.style.borderLeftColor = "var(--accent-cyan)";
    }

    toast.classList.add("show");
    toastTimer = setTimeout(dismissToast, 4200);
}

function dismissToast() {
    const toast = document.getElementById("toastNotification");
    if (toast) toast.classList.remove("show");
}

// ==========================================================================
// 9. COPY EMAIL TO CLIPBOARD
// ==========================================================================
function copyEmailToClipboard() {
    const emailEl = document.getElementById("emailAddress");
    const email = emailEl ? emailEl.textContent.trim() : "ashvaniyadav@example.com";

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
            .then(() => showToast(`Email copied: ${email}`, "success"))
            .catch(() => fallbackCopyText(email));
    } else {
        fallbackCopyText(email);
    }
}

function fallbackCopyText(text) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showToast(`Email copied: ${text}`, "success");
}

// ==========================================================================
// 10. SCROLL PROGRESS, SCROLLSPY, BACK-TO-TOP & REVEAL ANIMATIONS
// ==========================================================================
function initScrollHandlers() {
    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("backToTop");
    const progressBar = document.getElementById("scrollProgressBar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const onScroll = () => {
        const scrollPos = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar && docHeight > 0) {
            progressBar.style.width = `${Math.min(100, (scrollPos / docHeight) * 100)}%`;
        }

        if (navbar) navbar.classList.toggle("scrolled", scrollPos > 36);
        if (backToTop) backToTop.classList.toggle("visible", scrollPos > 360);

        let currentSectionId = "";
        sections.forEach(section => {
            const top = section.offsetTop - 140;
            if (scrollPos >= top && scrollPos < top + section.offsetHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle("active", Boolean(currentSectionId) && link.getAttribute("href") === `#${currentSectionId}`);
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        targets.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    targets.forEach(el => observer.observe(el));
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// 11. INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    typeDynamicRole();
    updateCarouselUI();
    initCarouselAutoplay();
    renderTasks();
    setupContactForm();
    initScrollHandlers();
    initScrollReveal();

    const taskInput = document.getElementById("taskInput");
    if (taskInput) {
        taskInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                addTask();
            }
        });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});
