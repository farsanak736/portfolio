/* =========================================================
   Farsana K – Portfolio  |  script.js
   PART 1: YOUR DATA  (edit this part to personalise the site)
   PART 2: THE FEATURES (you rarely need to change this)
   ========================================================= */

/* ---------- PART 1: YOUR DATA ---------- */

// Words shown in the typing animation
const typingWords = ["write clean code", "solve problems", "build websites", "grow every day"];

// Skills (remove any you haven't learned – or use the "Edit skills" button on the page)
const skills = [
  { group: "Programming Languages", icon: "💻", items: ["C", "Python", "Java", "JavaScript"] },
  { group: "Web Development", icon: "🌐", items: ["HTML", "CSS", "JavaScript"] },
  { group: "CS Fundamentals", icon: "🧠", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Operating Systems"] },
  { group: "Tools & Platforms", icon: "🛠️", items: ["Git & GitHub", "VS Code", "MySQL", "Linux basics"] }
];

// Achievements. All are SAMPLES – replace with real ones, or delete them.
// category must match one of the names in achCategories below.
const achCategories = ["Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];
const achievements = [
  { category: "Academic", title: "[Sample] Good Semester 1 Result", desc: "Replace with your real academic result, rank or award.", date: "2025-26", link: "" },
  { category: "Academic", title: "[Sample] Subject Topper / Department Recognition", desc: "Add only if this really happened.", date: "2025-26", link: "" },
  { category: "Programming", title: "[Sample] Solved 25 problems on HackerRank", desc: "Write your real number of solved problems and your profile link.", date: "2025", link: "https://www.hackerrank.com/" },
  { category: "Programming", title: "[Sample] Completed a Beginner Coding Challenge", desc: "Describe the challenge and what you learned.", date: "2025", link: "" },
  { category: "Project", title: "[Sample] Built My Personal Portfolio Website", desc: "Designed with HTML, CSS and JavaScript (this website!).", date: "2025-26", link: "" },
  { category: "Project", title: "[Sample] JavaScript Calculator", desc: "A small app that does basic maths in the browser.", date: "2025-26", link: "" },
  { category: "Technical Event", title: "[Sample] Attended a Technical Workshop", desc: "Write the workshop name, organiser and what you learned.", date: "2025-26", link: "" },
  { category: "Technical Event", title: "[Sample] Participated in a Coding Event or Hackathon", desc: "Mention your role and result only if genuine.", date: "2025-26", link: "" },
  { category: "Learning", title: "[Sample] Completed an Online Python Course", desc: "Add the platform name (NPTEL, Coursera, etc.) and your certificate link.", date: "2025", link: "" },
  { category: "Learning", title: "[Sample] Learned a New Language: JavaScript", desc: "Describe what you built to practise it.", date: "2025-26", link: "" },
  { category: "Leadership", title: "[Sample] Volunteered at a College Tech Event", desc: "Describe your responsibility.", date: "2025-26", link: "" },
  { category: "Leadership", title: "[Sample] Peer-Learning Session", desc: "Explain what you taught or organised.", date: "2025-26", link: "" }
];

// Projects (github / demo: put your real links; leave "" if not ready)
const projects = [
  { title: "Personal Portfolio Website", icon: "🎨", tech: ["HTML", "CSS", "JavaScript"], desc: "A responsive portfolio that shows my skills, projects and achievements.", github: "", demo: "" },
  { title: "Simple Calculator", icon: "🧮", tech: ["HTML", "CSS", "JavaScript"], desc: "A calculator that handles basic arithmetic with a clean interface.", github: "", demo: "" },
  { title: "Student Record Management System", icon: "🎓", tech: ["Python"], desc: "Add, view, search and delete student records from the terminal.", github: "", demo: "" },
  { title: "To-Do List Application", icon: "✅", tech: ["JavaScript"], desc: "Add, complete and remove daily tasks in the browser.", github: "", demo: "" },
  { title: "Library Management System", icon: "📚", tech: ["Python", "MySQL"], desc: "Track books and members using a MySQL database.", github: "", demo: "" },
  { title: "Number Guessing Game", icon: "🎲", tech: ["Python"], desc: "Guess the secret number with hints after every try.", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", icon: "⭕", tech: ["HTML", "CSS", "JavaScript"], desc: "A two-player game with win detection.", github: "", demo: "" }
];

// Certificates (all samples)
const certificates = [
  { icon: "💻", title: "[Sample] Programming Fundamentals", org: "Issuing organisation", date: "Month Year", link: "" },
  { icon: "🐍", title: "[Sample] Python Certification", org: "Issuing organisation", date: "Month Year", link: "" },
  { icon: "🌐", title: "[Sample] Web Development Certificate", org: "Issuing organisation", date: "Month Year", link: "" },
  { icon: "🗄️", title: "[Sample] Database (SQL) Certificate", org: "Issuing organisation", date: "Month Year", link: "" },
  { icon: "🎤", title: "[Sample] Technical Workshop Certificate", org: "College / organiser", date: "Month Year", link: "" },
  { icon: "🎓", title: "[Sample] Online Course Completion", org: "NPTEL / Coursera / etc.", date: "Month Year", link: "" }
];

// Workshops and activities timeline (samples)
const activities = [
  { when: "Month Year", title: "[Sample] College Workshop", text: "Name of the workshop and what you learned." },
  { when: "Month Year", title: "[Sample] Technical Seminar", text: "Topic and speaker." },
  { when: "Month Year", title: "[Sample] Coding Bootcamp", text: "Platform or organiser." },
  { when: "Month Year", title: "[Sample] Hackathon", text: "Team, theme and your contribution." },
  { when: "Month Year", title: "[Sample] Tech Fest / Department Activity", text: "Your role." },
  { when: "Month Year", title: "[Sample] Volunteering / Peer Learning", text: "What you helped with." }
];

/* ---------- PART 2: FEATURES ---------- */

// Small helper: find an element by id
const $ = (id) => document.getElementById(id);

// ----- Scroll reveal: fades items in when they appear on screen -----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
function watchReveals() {
  document.querySelectorAll(".reveal:not(.show)").forEach((el) => revealObserver.observe(el));
}

// ----- Skills: render, remove and add -----
function renderSkills() {
  const grid = $("skillsGrid");
  grid.innerHTML = "";
  skills.forEach((g, gi) => {
    const card = document.createElement("article");
    card.className = "card reveal show";
    card.innerHTML = `<h3>${g.icon} ${g.group}</h3><div class="chips"></div>
      <div class="add-skill"><input type="text" placeholder="Add a skill" aria-label="Add skill to ${g.group}"><button class="btn btn-primary small">Add</button></div>`;
    const chips = card.querySelector(".chips");
    g.items.forEach((name, ii) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = name;
      const x = document.createElement("button");
      x.textContent = "×";
      x.setAttribute("aria-label", "Remove " + name);
      x.onclick = () => { skills[gi].items.splice(ii, 1); renderSkills(); };
      chip.appendChild(x);
      chips.appendChild(chip);
    });
    const input = card.querySelector("input");
    card.querySelector(".add-skill button").onclick = () => {
      if (input.value.trim()) { skills[gi].items.push(input.value.trim()); renderSkills(); }
    };
    grid.appendChild(card);
  });
}
$("editSkills").onclick = function () {
  const on = $("skillsGrid").classList.toggle("editing");
  this.textContent = on ? "Done editing" : "Edit skills";
};

// ----- Achievements: render + category filter -----
function renderAchievements() {
  const filters = $("achFilters");
  ["All", ...achCategories].forEach((cat, i) => {
    const b = document.createElement("button");
    b.className = "filter" + (i === 0 ? " active" : "");
    b.textContent = cat;
    b.onclick = () => {
      document.querySelectorAll(".filter").forEach((f) => f.classList.remove("active"));
      b.classList.add("active");
      document.querySelectorAll(".ach").forEach((c) => c.classList.toggle("hide", cat !== "All" && c.dataset.cat !== cat));
    };
    filters.appendChild(b);
  });
  $("achGrid").innerHTML = achievements.map((a) => `
    <article class="card ach reveal" data-cat="${a.category}">
      <div class="ach-proof" role="img" aria-label="Certificate or proof placeholder">🏅 Proof image placeholder</div>
      <div class="ach-body">
        <span class="tag">${a.category}</span>
        <h3>${a.title}</h3><p>${a.desc}</p>
        <span class="date">${a.date}</span>
        ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View link</a>` : ""}
      </div>
    </article>`).join("");
}

// ----- Projects: flip cards -----
function renderProjects() {
  $("projGrid").innerHTML = projects.map((p) => `
    <article class="proj reveal" tabindex="0" role="button" aria-label="Flip card for ${p.title}">
      <div class="proj-inner">
        <div class="proj-face">
          <div class="proj-img" aria-hidden="true">${p.icon}</div>
          <div class="proj-info"><h3>${p.title}</h3><p>${p.tech.join(", ")}</p><p>Click to flip</p></div>
        </div>
        <div class="proj-face proj-back">
          <h3>${p.title}</h3><p>${p.desc}</p>
          <div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
          <div class="proj-actions">
            <a class="btn btn-outline small" data-link="${p.github}" href="#">GitHub</a>
            <a class="btn btn-primary small" data-link="${p.demo}" href="#">Live Demo</a>
          </div>
        </div>
      </div>
    </article>`).join("");

  document.querySelectorAll(".proj").forEach((card) => {
    const flip = () => card.classList.toggle("flipped");
    card.addEventListener("click", (e) => { if (!e.target.closest("a")) flip(); });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });
  // Buttons: open the link if you added one, otherwise explain what to do
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = a.dataset.link;
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else a.onclick = (e) => { e.preventDefault(); alert("Add your link for this project in script.js (the projects list)."); };
  });
}

// ----- Certificates: preview popup -----
function renderCertificates() {
  $("certGrid").innerHTML = certificates.map((c, i) => `
    <article class="card cert reveal">
      <div class="cert-icon" aria-hidden="true">${c.icon}</div>
      <h3>${c.title}</h3><p>${c.org}</p><p>${c.date}</p>
      <button class="btn btn-outline small" data-cert="${i}">View Certificate</button>
    </article>`).join("");
  document.querySelectorAll("[data-cert]").forEach((btn) => {
    btn.onclick = () => {
      const c = certificates[btn.dataset.cert];
      $("modalTitle").textContent = c.title;
      $("modalText").textContent = c.org + " · " + c.date;
      const link = $("modalLink");
      link.style.display = c.link ? "inline-block" : "none";
      link.href = c.link || "#";
      $("modal").hidden = false;
      $("modalClose").focus();
    };
  });
}
const closeModal = () => { $("modal").hidden = true; };
$("modalClose").onclick = closeModal;
$("modal").onclick = (e) => { if (e.target === $("modal")) closeModal(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ----- Activities timeline -----
function renderActivities() {
  $("activityTimeline").innerHTML = activities.map((a) =>
    `<li class="reveal"><span class="when">${a.when}</span><h3>${a.title}</h3><p>${a.text}</p></li>`).join("");
}

// ----- Typing animation in hero -----
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("typing").textContent = word.substring(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(typeLoop, delay);
}

// ----- Hamburger menu -----
const navLinks = $("navLinks"), burger = $("hamburger");
burger.onclick = () => {
  const open = navLinks.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "✕" : "☰";
};
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { navLinks.classList.remove("open"); burger.textContent = "☰"; burger.setAttribute("aria-expanded", false); }
});

// ----- Active nav link + back-to-top button (runs while scrolling) -----
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "home";
  sections.forEach((s) => { if (y >= s.offsetTop) current = s.id; });
  document.querySelectorAll(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("toTop").classList.toggle("visible", window.scrollY > 500);
});
$("toTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// ----- Dark / light mode (remembered between visits) -----
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("themeToggle").textContent = theme === "dark" ? "🌙" : "☀️";
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked: ignore */ }
}
$("themeToggle").onclick = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(savedTheme);

// ----- Contact form validation (no server: opens the visitor's email app) -----
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => $(id).value.trim();
  const errors = {
    name: v("name").length < 2 ? "Please enter your name." : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" : "Please enter a valid email address.",
    subject: v("subject") === "" ? "Please enter a subject." : "",
    message: v("message").length < 10 ? "Message should be at least 10 characters." : ""
  };
  Object.keys(errors).forEach((k) => { $(k + "Err").textContent = errors[k]; });
  if (Object.values(errors).some(Boolean)) return;
  // Change this to your own email address:
  const myEmail = "your-email@example.com";
  const body = encodeURIComponent(v("message") + "\n\nFrom: " + v("name") + " (" + v("email") + ")");
  window.location.href = `mailto:${myEmail}?subject=${encodeURIComponent(v("subject"))}&body=${body}`;
  $("formNote").textContent = "Thanks! Your email app should open. Nothing is stored on this website.";
});

// ----- Start everything -----
$("year").textContent = new Date().getFullYear();
renderSkills(); renderAchievements(); renderProjects(); renderCertificates(); renderActivities();
watchReveals(); typeLoop(); window.dispatchEvent(new Event("scroll"));
