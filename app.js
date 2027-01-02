export const projects = [
  { slug: "exposure-claim-review", title: "Exposure Claim Review", category: "operations", categoryLabel: "SECURITY OPERATIONS", featured: true, description: "A local review queue for fictional exposure claims. It does not search breach data or validate real accounts.", stack: ["Python", "Synthetic data", "Offline"], architecture: "Synthetic claim → review queue → analyst disposition", detail: "A small, local-only workflow that keeps every claim clearly marked as synthetic and unverified. No breach corpus, account lookup or external source is connected." },
  { slug: "synthetic-ioc-normalizer", title: "Synthetic IOC Normalizer", category: "data", categoryLabel: "THREAT INTELLIGENCE", featured: true, description: "Validates and normalizes synthetic indicator rows from CSV without fetching remote feeds.", stack: ["Python", "CSV", "ipaddress"], architecture: "CSV row → type validation → normalized record", detail: "The demo uses fictional domains and documentation-safe values. It has no live feed ingestion, threat database or customer indicator set." },
  { slug: "soc-health-board", title: "SOC Health Board", category: "operations", categoryLabel: "SOC OPERATIONS", featured: true, description: "A loopback-only dashboard and JSON endpoint for fictional collection-health records.", stack: ["Python", "HTTP", "HTML / CSS"], architecture: "Synthetic assets → in-memory summary → local dashboard / JSON", detail: "The small demo server binds to 127.0.0.1, stores no data and has no tenant or SIEM integration." },
  { slug: "explainable-alert-triage", title: "Explainable Alert Triage", category: "operations", categoryLabel: "SECURITY AUTOMATION", featured: true, description: "Deterministic priority scoring for fictional alerts with short, readable reasons.", stack: ["Python", "Rule-based scoring"], architecture: "Synthetic alert → transparent checks → priority + reasons", detail: "This is a deterministic offline example. It does not use an LLM, customer detection rules or an operational SIEM connection." },
  { slug: "event-timeline-analyzer", title: "Event Timeline Analyzer", category: "data", categoryLabel: "LOG ANALYSIS", featured: false, description: "Reads generic JSONL events and sorts them into a simple time-ordered view.", stack: ["Python", "JSONL", "Standard library"], architecture: "JSONL input → parse records → sort by time", detail: "A compact file-based utility with fictional example events. It contains no vendor query language or production event data." },
  { slug: "security-review-note-builder", title: "Security Review Note Builder", category: "data", categoryLabel: "DOCUMENTATION", featured: false, description: "Formats caller-supplied generic findings as a concise Markdown review note.", stack: ["Python", "Markdown"], architecture: "Finding records → Markdown formatter → local note", detail: "The bundled example is synthetic. Generated output stays local and is excluded from Git." },
  { slug: "capacity-threshold-calculator", title: "Capacity Threshold Calculator", category: "engineering", categoryLabel: "CAPACITY PLANNING", featured: false, description: "Calculates a usage percentage and evaluates a caller-supplied demonstration threshold.", stack: ["Python", "Standard library"], architecture: "Usage + limit → percentage → threshold state", detail: "This generic calculator has no licensing endpoint, license key or vendor usage collector." },
  { slug: "jsonrpc-interface-lab", title: "JSON-RPC Interface Lab", category: "engineering", categoryLabel: "API ENGINEERING", featured: false, description: "Checks JSON-RPC 2.0 request envelopes and builds a local example response.", stack: ["Python", "JSON-RPC 2.0"], architecture: "Local request object → envelope check → local response", detail: "This is an interface exercise only. It does not connect to a service or remote tool server." },
  { slug: "local-report-summarizer", title: "Local Report Summarizer", category: "data", categoryLabel: "REPORTING", featured: false, description: "Counts generic categories in caller-provided report rows without retaining the data.", stack: ["Python", "In-memory"], architecture: "Rows → category counts → summary", detail: "The demo uses a few synthetic dictionaries and performs no file upload or database storage." },
  { slug: "generic-threshold-evaluator", title: "Generic Threshold Evaluator", category: "detection", categoryLabel: "DETECTION ENGINEERING", featured: false, description: "Evaluates simple caller-authored equality and greater-than-or-equal checks on event dictionaries.", stack: ["Python", "Generic rules"], architecture: "Event + caller rule → supported operator → boolean result", detail: "It includes no transferred or customer-specific detection content and does not generate SIEM queries." },
  { slug: "detection-draft-validator", title: "Detection Draft Validator", category: "detection", categoryLabel: "DETECTION ENGINEERING", featured: false, description: "Checks required fields and severity values in a tiny generic detection draft schema.", stack: ["Python", "Schema checks"], architecture: "Draft object → field checks → validation messages", detail: "This validates a generic draft shape only. It does not contain vendor rules, internal logic or a production rule engine." },
  { slug: "detection-metadata-linter", title: "Detection Metadata Linter", category: "detection", categoryLabel: "DETECTION ENGINEERING", featured: false, description: "Reports missing metadata fields in a newly authored generic rule draft.", stack: ["Python", "Metadata validation"], architecture: "Rule draft → metadata checklist → missing-field report", detail: "The linter contains no detection examples beyond an intentionally incomplete synthetic draft." },
  { slug: "synthetic-alert-pipeline", title: "Synthetic Alert Pipeline", category: "operations", categoryLabel: "ALERT HANDLING", featured: false, description: "Normalizes a generic alert dictionary and formats a short console summary.", stack: ["Python", "Standard library"], architecture: "Generic alert → bounded normalization → console summary", detail: "A minimal offline example with no vendor-specific analyzers, external calls or customer alerts." }
];

export const skills = [
  { title: "SIEM & SOAR", icon: "S", tags: ["FortiSIEM", "FortiSOAR", "Integrations", "Dashboards"] },
  { title: "SOC operations", icon: "O", tags: ["Monitoring", "Triage", "Log analysis", "EPS"] },
  { title: "Detection engineering", icon: "D", tags: ["Correlation", "Sigma translation", "Tuning", "Validation"] },
  { title: "Threat intelligence", icon: "T", tags: ["IOC normalization", "Advisory review", "Synthetic testing"] },
  { title: "AI & automation", icon: "A", tags: ["Python", "FastAPI", "LLM workflows", "Read-only tools"] },
  { title: "Infrastructure engineering", icon: "I", tags: ["Linux", "HA / DR", "PostgreSQL", "Patroni", "etcd", "ClickHouse"] },
  { title: "Programming & APIs", icon: "{ }", tags: ["Python", "SQL", "REST", "JSON-RPC", "Regex"] },
  { title: "Technical delivery", icon: "↗", tags: ["Documentation", "Troubleshooting", "Coordination", "Handover"] }
];

export const terminalCommands = ["help", "whoami", "about", "skills", "projects", "experience", "contact", "clear"];

const terminalResponses = {
  help: "Available commands: help, whoami, about, skills, projects, experience, contact, clear",
  whoami: "Sanyam Soni — Cybersecurity Engineer focused on security operations and platform delivery.",
  about: "SIEM/SOAR implementation, detection engineering, platform reliability and practical security automation.",
  skills: "SIEM/SOAR · SOC operations · detection engineering · threat intelligence · Python/APIs · infrastructure · technical delivery",
  projects: "13 independent offline prototypes. Their repositories are private; this page does not expose source or demos.",
  experience: "SOC Analyst at TechOwl InfoSec (Sep 2024–present). Android Developer at Prelax Infotech (Jul–Dec 2023).",
  contact: "GitHub: github.com/MrSoNi05. LinkedIn, professional email and public resume are not supplied here."
};

export function getTerminalReply(input) {
  const command = String(input).trim().toLowerCase();
  if (!terminalCommands.includes(command)) return "Unknown command. Type help to see the available commands.";
  if (command === "clear") return "";
  return terminalResponses[command];
}

export function filterProjects(category = "all", query = "") {
  const term = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === "all" || project.category === category;
    const haystack = `${project.title} ${project.categoryLabel} ${project.description} ${project.detail} ${project.stack.join(" ")}`.toLowerCase();
    return matchesCategory && (!term || haystack.includes(term));
  });
}

function makeProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = `project-card${project.featured ? " featured-project" : ""}`;
  card.dataset.category = project.category;
  card.dataset.slug = project.slug;

  const top = document.createElement("div");
  top.className = "project-card-top";
  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;
  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = project.categoryLabel;
  top.append(number, category);

  const title = document.createElement("h3");
  title.textContent = project.title;
  const summary = document.createElement("p");
  summary.textContent = project.description;
  const stack = document.createElement("div");
  stack.className = "project-stack";
  for (const item of project.stack) {
    const tag = document.createElement("span");
    tag.textContent = item;
    stack.append(tag);
  }

  const details = document.createElement("details");
  const summaryLine = document.createElement("summary");
  summaryLine.textContent = "Project details";
  const detail = document.createElement("p");
  detail.textContent = project.detail;
  const architecture = document.createElement("span");
  architecture.className = "architecture-line";
  architecture.textContent = `FLOW  ${project.architecture}`;
  details.append(summaryLine, detail, architecture);

  const privateLabel = document.createElement("span");
  privateLabel.className = "private-label";
  const lock = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  lock.setAttribute("viewBox", "0 0 16 16");
  lock.setAttribute("aria-hidden", "true");
  const body = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  body.setAttribute("x", "3"); body.setAttribute("y", "7"); body.setAttribute("width", "10"); body.setAttribute("height", "7"); body.setAttribute("rx", "1.5");
  const shackle = document.createElementNS("http://www.w3.org/2000/svg", "path");
  shackle.setAttribute("d", "M5.5 7V5a2.5 2.5 0 0 1 5 0v2");
  lock.append(body, shackle);
  privateLabel.append(lock, document.createTextNode("PRIVATE REPOSITORY · OFFLINE PROTOTYPE · NO PUBLIC DEMO"));
  card.append(top, title, summary, stack, details, privateLabel);
  return card;
}

function renderProjects(category = "all", query = "") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;
  const visible = filterProjects(category, query);
  if (visible.length) {
    grid.replaceChildren(...visible.map(project => makeProjectCard(project, projects.indexOf(project))));
  } else {
    const empty = document.createElement("p");
    empty.className = "project-empty";
    const heading = document.createElement("strong");
    heading.textContent = "NO MATCHING TOOLS";
    empty.append(heading, document.createTextNode("Try another project name, technology or category."));
    grid.replaceChildren(empty);
  }
  const count = document.querySelector("#project-count");
  if (count) count.textContent = `${visible.length} / ${projects.length} PROJECT${projects.length === 1 ? "" : "S"}`;
}

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  if (!grid) return;
  const fragment = document.createDocumentFragment();
  skills.forEach((skill, index) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    const top = document.createElement("div");
    top.className = "skill-card-top";
    const indexNode = document.createElement("span");
    indexNode.className = "skill-index";
    indexNode.textContent = `AREA / ${String(index + 1).padStart(2, "0")}`;
    const icon = document.createElement("span");
    icon.className = "skill-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = skill.icon;
    top.append(indexNode, icon);
    const heading = document.createElement("h3");
    heading.textContent = skill.title;
    const tags = document.createElement("div");
    tags.className = "skill-tags";
    for (const item of skill.tags) {
      const tag = document.createElement("span");
      tag.textContent = item;
      tags.append(tag);
    }
    card.append(top, heading, tags);
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector("#theme-toggle");
  if (!button) return;
  let saved = "dark";
  try { saved = localStorage.getItem("portfolio-theme") || "dark"; } catch { /* storage may be unavailable */ }
  root.dataset.theme = saved === "light" ? "light" : "dark";
  const updateLabel = () => {
    const light = root.dataset.theme === "light";
    button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    button.setAttribute("aria-pressed", String(light));
  };
  updateLabel();
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch { /* theme still works for this visit */ }
    updateLabel();
  });
}

function initNavigation() {
  const toggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        nav.querySelectorAll("a").forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    }, { rootMargin: "-28% 0px -58% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
}

function initScrollProgress() {
  const bar = document.querySelector("#scroll-progress-bar");
  if (!bar) return;
  let scheduled = false;
  const update = () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    scheduled = false;
  };
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();
}

function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  document.documentElement.classList.add("js-ready");
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        current.unobserve(entry.target);
      }
    });
  }, { threshold: .1 });
  items.forEach((item) => observer.observe(item));
}

function initProjectFilters() {
  const search = document.querySelector("#project-search");
  const activeCategory = () => document.querySelector(".filter-button.is-active")?.dataset.filter || "all";
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.dataset.filter || "all", search?.value || "");
    });
  });
  search?.addEventListener("input", () => renderProjects(activeCategory(), search.value));
  document.querySelector("#project-reset")?.addEventListener("click", () => {
    if (search) search.value = "";
    document.querySelector('.filter-button[data-filter="all"]')?.click();
    search?.focus();
  });
}

function initTerminal() {
  const form = document.querySelector("#terminal-form");
  const input = document.querySelector("#terminal-input");
  const output = document.querySelector("#terminal-output");
  if (!form || !input || !output) return;
  const history = [];
  let cursor = 0;
  let draft = "";
  const run = (value) => {
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (history.at(-1) !== command) history.push(command);
    if (history.length > 50) history.shift();
    cursor = history.length;
    draft = "";
    if (command === "clear") {
      output.textContent = "";
      input.value = "";
      return;
    }
    const line = `visitor@portfolio › ${command}\n${getTerminalReply(command)}\n\n`;
    output.textContent = `${output.textContent}${line}`.slice(-4000);
    output.scrollTop = output.scrollHeight;
    input.value = "";
  };
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (!history.length) return;
      event.preventDefault();
      if (cursor === history.length) draft = input.value;
      cursor = Math.max(0, Math.min(history.length, cursor + (event.key === "ArrowUp" ? -1 : 1)));
      input.value = cursor === history.length ? draft : history[cursor];
    } else if (event.key === "Tab" && !event.shiftKey && input.value.trim()) {
      const matches = terminalCommands.filter(command => command.startsWith(input.value.trim().toLowerCase()));
      if (matches.length === 1 && matches[0] !== input.value) {
        event.preventDefault();
        input.value = matches[0];
      }
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run(input.value);
  });
  document.querySelectorAll(".terminal-hints [data-command]").forEach((button) => {
    button.addEventListener("click", () => run(button.dataset.command || ""));
  });
}

function initPointerGlow() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    });
  });
}

function initNetwork() {
  const canvas = document.querySelector("#network-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let points = [];
  let pointer = { x: -1000, y: -1000 };
  let frame = 0;
  let running = false;
  let visible = !("IntersectionObserver" in window);
  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(75, Math.max(24, Math.floor(width / 19)));
    points = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16 }));
    draw();
  };
  const draw = () => {
    context.clearRect(0, 0, width, height);
    const isLight = document.documentElement.dataset.theme === "light";
    const rgb = isLight ? "8, 123, 67" : "115, 245, 165";
    for (let i = 0; i < points.length; i += 1) {
      const point = points[i];
      if (!reduced) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;
      }
      const dx = point.x - pointer.x;
      const dy = point.y - pointer.y;
      const distanceToPointer = Math.hypot(dx, dy);
      if (!reduced && distanceToPointer < 95 && distanceToPointer > 0) {
        point.x += (dx / distanceToPointer) * .65;
        point.y += (dy / distanceToPointer) * .65;
      }
      for (let j = i + 1; j < points.length; j += 1) {
        const other = points[j];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 105) {
          context.strokeStyle = `rgba(${rgb}, ${.12 * (1 - distance / 105)})`;
          context.lineWidth = .7;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
      context.fillStyle = `rgba(${rgb}, .58)`;
      context.beginPath();
      context.arc(point.x, point.y, 1.15, 0, Math.PI * 2);
      context.fill();
    }
  };
  const tick = () => {
    if (reduced || !visible || document.hidden) {
      running = false;
      return;
    }
    draw();
    frame = window.requestAnimationFrame(tick);
  };
  const start = () => {
    draw();
    if (reduced || !visible || document.hidden || running) return;
    running = true;
    frame = window.requestAnimationFrame(tick);
  };
  const pause = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    running = false;
  };
  const section = canvas.parentElement;
  section.addEventListener("pointermove", (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }, { passive: true });
  section.addEventListener("pointerleave", () => { pointer = { x: -1000, y: -1000 }; });
  window.addEventListener("resize", resize, { passive: true });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
      else pause();
    }, { threshold: 0 });
    observer.observe(section);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else start();
  });
  resize();
  if (!reduced && visible) start();
}

function init() {
  document.documentElement.classList.add("js-ready");
  renderProjects();
  renderSkills();
  initTheme();
  initNavigation();
  initScrollProgress();
  initReveal();
  initProjectFilters();
  initTerminal();
  initPointerGlow();
  initNetwork();
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
  const roles = ["SIEM / SOAR delivery", "Detection engineering", "Platform reliability", "Security automation"];
  const role = document.querySelector("#role-rotator");
  if (role && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let current = 0;
    window.setInterval(() => {
      current = (current + 1) % roles.length;
      role.textContent = roles[current];
    }, 2800);
  }
}

if (typeof document !== "undefined") init();
