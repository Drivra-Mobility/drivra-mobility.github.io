import { TEAM, MORE } from "./data.js?v=20261216a";
import {
  renderHome,
  renderRideToOwn,
  renderFleet,
  renderAggregator,
  renderMore,
  renderAbout,
  renderCareers,
  renderContact,
} from "./render.js?v=20261216a";

const app = document.getElementById("app");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

const SITE_NAME = "Drivra Mobility";
const BASE = "https://www.drivra.com.np";

// Old links from the earlier site keep working.
const LEGACY = {
  finance: "ride-to-own",
  fleet: "fleet",
  logistics: "express",
};

const PAGES = {
  home: {
    path: "/",
    title: `${SITE_NAME} | Ride with Drivra. Own your two-wheeler.`,
    description:
      "Three ways to ride with Drivra in Kathmandu: Drivra Fleet, Drivra Aggregator with Yango, and Drivra Ride to Own, a fair way to own the two-wheeler you earn with.",
    render: () => renderHome(),
  },
  fleet: {
    path: "/fleet",
    title: `Drivra Fleet | ${SITE_NAME}`,
    description:
      "No bike? Drive a Drivra two-wheeler as a salaried driver in Kathmandu. We look after the bike, its GPS tracking and its upkeep.",
    render: () => renderFleet(),
  },
  aggregator: {
    path: "/aggregator",
    title: `Drivra Aggregator, with Yango | ${SITE_NAME}`,
    description:
      "Have a two-wheeler? Ride on Yango through Drivra's fleet park in Kathmandu. Yango pays your fares to Drivra, and we pay you by bank transfer through ConnectIPS.",
    render: () => renderAggregator(),
  },
  "ride-to-own": {
    path: "/ride-to-own",
    title: `Drivra Ride to Own | ${SITE_NAME}`,
    description:
      "Ride one of our two-wheelers from day one and own it through fixed instalments sized for your weak weeks. Small deposit, fixed price, no late fees. Pilot from March 2027.",
    render: () => renderRideToOwn(),
  },
  about: {
    path: "/about",
    title: `About | ${SITE_NAME}`,
    description:
      "Our mission: to help people across Nepal earn a steadier income from ride-hailing and own the two-wheeler they earn with.",
    render: () => renderAbout(TEAM),
  },
  careers: {
    path: "/careers",
    title: `Careers | ${SITE_NAME}`,
    description: "Drivra hires fleet drivers, riders and office staff in Kathmandu. Bring your CV to our office.",
    render: () => renderCareers(),
  },
  contact: {
    path: "/contact",
    title: `Visit our office | ${SITE_NAME}`,
    description: "Visit Drivra at Chandol Chowk, Kathmandu, to ride with us or join Ride to Own.",
    render: () => renderContact(),
  },
};

for (const m of MORE) {
  PAGES[m.id] = {
    path: m.path,
    title: `${m.name} | ${SITE_NAME}`,
    description: `${m.tagline} ${m.body}`,
    render: () => renderMore(m),
  };
}

function parseLocation() {
  const parts = location.pathname.split("/").filter(Boolean);
  if (parts[0] === "ventures") return LEGACY[parts[1]] || "home";
  return PAGES[parts[0]] ? parts[0] : "home";
}

function closeMenus() {
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

function observeReveals() {
  app.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

function setActiveNav(page) {
  document.querySelectorAll("[data-page]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.page === page);
  });
  const active = document.querySelector(".nav-links .is-active");
  if (active) moveNavIndicator(active);
}

function render() {
  const id = parseLocation();
  const page = PAGES[id];
  if (location.pathname.startsWith("/ventures")) history.replaceState(null, "", page.path);

  app.innerHTML = page.render();
  document.title = page.title;
  document.getElementById("meta-description").setAttribute("content", page.description);
  document.getElementById("canonical-link").setAttribute("href", `${BASE}${page.path}`);
  setActiveNav(id);
  closeMenus();
  window.scrollTo(0, 0);
  observeReveals();
  if (reduceMotion.matches) app.querySelectorAll("svg.art").forEach((s) => s.pauseAnimations());
}

function navigate(path) {
  if (location.pathname === path) return;
  history.pushState(null, "", path);
  render();
}

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.hidden;
  mobileMenu.hidden = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a");
  if (!link || link.target === "_blank") return;
  const href = link.getAttribute("href");
  if (!href || /^(#|https?:|mailto:|tel:)/.test(href)) return;
  event.preventDefault();
  navigate(href);
});

window.addEventListener("popstate", render);

document.documentElement.classList.add("js-reveal");

const siteHeader = document.querySelector(".site-header");
const scrollProgress = document.getElementById("scroll-progress");
function updateHeaderScrollState() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  scrollProgress.style.width = `${pct}%`;
}
window.addEventListener("scroll", updateHeaderScrollState, { passive: true });

const navIndicator = document.getElementById("nav-indicator");
const navLinksEl = document.querySelector(".nav-links");
function moveNavIndicator(target) {
  if (!target) return;
  const navRect = navLinksEl.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  navIndicator.style.width = `${rect.width}px`;
  navIndicator.style.transform = `translateX(${rect.left - navRect.left}px)`;
}
navLinksEl.querySelectorAll(":scope > a").forEach((el) => {
  el.addEventListener("mouseenter", () => moveNavIndicator(el));
});
navLinksEl.addEventListener("mouseleave", () => {
  const active = navLinksEl.querySelector(".is-active");
  if (active) moveNavIndicator(active);
  else navIndicator.style.opacity = "0";
});

render();
updateHeaderScrollState();
