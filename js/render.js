// HTML templates for each route. Pure functions: data in, markup out.

import {
  OFFICE,
  PARTNERS,
  PARTNER_NOTE,
  OFFERINGS,
  HOW_IT_WORKS,
  WHY,
  HOME_FAQ,
  FLEET,
  AGGREGATOR,
  RIDE_TO_OWN,
  MORE,
  MISSION,
  VISION,
  HOW_WE_WORK,
  VALUES,
  CAREERS,
} from "./data.js?v=20261216b";
import { art } from "./art.js?v=20261216b";

const pad = (i) => String(i + 1).padStart(2, "0");
const lower = (t) => t.charAt(0).toLowerCase() + t.slice(1);

function photoSlot(alt, photo, extraClass = "reveal") {
  return `
    <section class="venture-photo-section">
      <div class="photo-slot photo-slot-filled ${extraClass}">
        <img src="${photo}" alt="${alt}" loading="lazy">
      </div>
    </section>`;
}

function partnerLogo(id, cls = "partner-logo") {
  const p = PARTNERS[id];
  return p ? `<img src="${p.logo}" alt="${p.name}" class="${cls}" width="88" height="36">` : "";
}

// The one rider action on every page: come to the office.
function visitButton(cls = "btn btn-primary") {
  return `
    <a href="/contact" class="${cls}">Visit our office</a>`;
}

function visitPoster(title = "Come and see us at Chandol Chowk.") {
  return `
    <section class="poster reveal">
      <div class="poster-inner">
        <div>
          <h2>${title}</h2>
          <p class="poster-sub">${OFFICE.address}</p>
        </div>
        ${visitButton("btn")}
      </div>
    </section>`;
}

function offeringRow(o, i) {
  const badge = o.partner ? `<span class="row-partner">with ${partnerLogo(o.partner, "partner-logo partner-logo-sm")}</span>` : "";
  return `
    <a href="${o.path}" class="venture-row${o.photo ? "" : " venture-row-text"} reveal" style="transition-delay:${i * 60}ms">
      <span class="venture-row-index">${pad(i)}</span>
      <div class="venture-row-main">
        <span class="card-kicker">${o.status}</span>
        <h3 class="card-title">${o.name}</h3>
        <p class="card-body">${o.tagline}</p>
        ${badge}
      </div>
      ${o.photo ? `<div class="venture-row-media"><img src="${o.photo}" alt="${o.name}" loading="lazy"></div>` : ""}
      <span class="card-link">Learn more →</span>
    </a>`;
}

// A row of stages, each with a drawing from art.js.
function stages(list) {
  return `
    <ol class="stages stages-${list.length}">
      ${list
        .map(
          (s, i) => `
        <li class="stage reveal" style="transition-delay:${i * 70}ms">
          <div class="stage-art">${art(s.art)}</div>
          <div class="stage-body">
            <span class="stage-index">${pad(i)}</span>
            <h4>${s.title}</h4>
            <p>${s.body}</p>
          </div>
        </li>`
        )
        .join("")}
    </ol>`;
}

function points(list, cls = "") {
  return `
    <div class="mission-grid ${cls}">
      ${list
        .map(
          (p, i) => `
        <div class="mission-col point reveal" style="transition-delay:${(i % 3) * 60}ms">
          <h4>${p.title}</h4>
          <p>${p.body}</p>
        </div>`
        )
        .join("")}
    </div>`;
}

const items = (list) => list.map((x) => `<p class="audience-item">${x}</p>`).join("");
const paras = (list) => list.map((x) => `<p class="body-text">${x}</p>`).join("");

function sectionHead(kicker, title) {
  return `
      <div class="section-head reveal">
        <div class="section-head-text">
          <p class="kicker">${kicker}</p>
          <h2 class="section-title">${title}</h2>
        </div>
      </div>`;
}

function faq(list, title = "Questions riders ask.") {
  return `
    <section class="section">
      <div class="faq-grid">
        <div class="reveal">
          <p class="kicker">FAQ</p>
          <h2 class="section-title">${title}</h2>
        </div>
        <div class="faq reveal" style="transition-delay:70ms">
          ${list
            .map(
              (f) => `
          <details class="faq-item">
            <summary>${f.q}</summary>
            <p>${f.a}</p>
          </details>`
            )
            .join("")}
        </div>
      </div>
    </section>`;
}

function otherWays(id) {
  const rest = OFFERINGS.filter((o) => o.id !== id);
  return `
    <section class="section">
      ${sectionHead("More ways to ride", "Not the right fit? Try another way.")}
      <div class="venture-list">
        ${rest.map((o) => offeringRow(o, OFFERINGS.indexOf(o))).join("")}
      </div>
    </section>`;
}

function pageHero(o) {
  const partner = o.partner
    ? `<p class="hero-partner">In partnership with ${partnerLogo(o.partner)}</p>`
    : "";
  return `
    <section class="venture-hero reveal">
      <a href="/" class="back-link">← Home</a>
      <span class="status-label">${o.status}</span>
      <h1 class="venture-title">${o.name}</h1>
      <p class="hero-body">${o.tagline}</p>
      ${partner}
    </section>
    ${o.photo ? photoSlot(o.name, o.photo) : ""}`;
}

function joinBlock(title, body) {
  return `
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">${title}</h3>
          <p class="body-text">${body}</p>
          <div class="cta-block">${visitButton()}</div>
        </div>`;
}

export function renderHome() {
  return `
    <section class="home-hero">
      <div class="reveal">
        <p class="hero-kicker">RIDE-HAILING IN KATHMANDU</p>
        <h1 class="hero-title">Ride with Drivra. Own your two&#8209;wheeler.</h1>
        <p class="hero-body">We help people across Nepal earn a steadier income from ride-hailing, and own the two-wheeler they earn with.</p>
        <div class="hero-cta-row">
          ${visitButton()}
          <a href="#offer" class="btn btn-secondary">See the three ways</a>
        </div>
      </div>
      <div class="hero-visual reveal">
        <svg class="hero-graphic" viewBox="0 0 600 460" role="img" aria-hidden="true">
          <style>
            .hg-grid { stroke: var(--color-divider); stroke-width: 1; }
            .hg-route { stroke: var(--color-faint); stroke-width: 1.5; fill: none; }
            .hg-node { fill: var(--color-bg); stroke: var(--color-text); stroke-width: 1.5; }
            .hg-hub { fill: var(--color-accent); }
            .hg-hub-major { fill: var(--color-accent-700); }
            .hg-ring { stroke: var(--color-accent); stroke-width: 1; stroke-dasharray: 2 6; fill: none; }
          </style>
          <g class="hg-grid">
            <line x1="20" y1="0" x2="20" y2="460"></line>
            <line x1="80" y1="0" x2="80" y2="460"></line>
            <line x1="140" y1="0" x2="140" y2="460"></line>
            <line x1="200" y1="0" x2="200" y2="460"></line>
            <line x1="260" y1="0" x2="260" y2="460"></line>
            <line x1="320" y1="0" x2="320" y2="460"></line>
            <line x1="380" y1="0" x2="380" y2="460"></line>
            <line x1="440" y1="0" x2="440" y2="460"></line>
            <line x1="500" y1="0" x2="500" y2="460"></line>
            <line x1="560" y1="0" x2="560" y2="460"></line>
            <line x1="0" y1="20" x2="600" y2="20"></line>
            <line x1="0" y1="80" x2="600" y2="80"></line>
            <line x1="0" y1="140" x2="600" y2="140"></line>
            <line x1="0" y1="200" x2="600" y2="200"></line>
            <line x1="0" y1="260" x2="600" y2="260"></line>
            <line x1="0" y1="320" x2="600" y2="320"></line>
            <line x1="0" y1="380" x2="600" y2="380"></line>
            <line x1="0" y1="440" x2="600" y2="440"></line>
          </g>
          <path class="hg-route" d="M80,380 L80,260 L200,260 L200,140 L320,140 L320,80 L440,80 L440,200 L560,200"></path>
          <path class="hg-route" d="M200,260 L200,340"></path>
          <path class="hg-route" d="M320,140 L320,220"></path>
          <path class="hg-route" d="M80,260 L20,260"></path>
          <circle class="hg-ring" cx="440" cy="80" r="32"></circle>
          <circle class="hg-node" cx="80" cy="380" r="4"></circle>
          <circle class="hg-node" cx="80" cy="260" r="4"></circle>
          <circle class="hg-node" cx="20" cy="260" r="3"></circle>
          <circle class="hg-hub" cx="200" cy="260" r="7"></circle>
          <circle class="hg-node" cx="200" cy="340" r="3"></circle>
          <circle class="hg-node" cx="200" cy="140" r="4"></circle>
          <circle class="hg-node" cx="320" cy="140" r="4"></circle>
          <circle class="hg-node" cx="320" cy="220" r="3"></circle>
          <circle class="hg-node" cx="320" cy="80" r="4"></circle>
          <circle class="hg-hub-major" cx="440" cy="80" r="9"></circle>
          <circle class="hg-node" cx="440" cy="200" r="4"></circle>
          <circle class="hg-hub" cx="560" cy="200" r="6"></circle>
        </svg>
      </div>
    </section>

    <section class="section" id="offer">
      ${sectionHead("What we offer", "Three ways to ride with Drivra.")}
      <div class="venture-list">
        ${OFFERINGS.map(offeringRow).join("")}
      </div>
    </section>

    <section class="section">
      ${sectionHead("How it works", "From your first visit to a bike of your own.")}
      ${stages(HOW_IT_WORKS)}
    </section>

    <section class="section">
      ${sectionHead("Why Drivra", "Why ride with Drivra.")}
      ${points(WHY)}
    </section>

    <section class="section section-tight">
      <div class="partner-band reveal">
        <p class="kicker">Our partner</p>
        <div class="partner-band-main">
          ${partnerLogo("yango", "partner-logo partner-logo-lg")}
          <div>
            <p class="body-text">Drivra is a Yango fleet park in Kathmandu. Riders sign up on Yango through us, and we pay them their fares.</p>
            <p class="body-text text-muted">${PARTNER_NOTE}</p>
          </div>
        </div>
      </div>
    </section>

    ${faq(HOME_FAQ)}

    ${visitPoster()}`;
}

export function renderFleet() {
  const o = OFFERINGS.find((x) => x.id === "fleet");
  const f = FLEET;
  return `
    ${pageHero(o)}

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What it is</h3>
          ${paras(f.intro)}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Who it's for</h3>
          ${items(f.who)}
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("How to join", "Four steps to your first ride.")}
      ${stages(f.join)}
    </section>

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What you get</h3>
          ${items(f.get)}
        </div>
        ${joinBlock("Join the fleet", "Bring your driving licence to our office. Our team will answer your questions and get you on the road.")}
      </div>
    </section>

    ${faq(f.faq)}

    ${otherWays(o.id)}`;
}

export function renderAggregator() {
  const o = OFFERINGS.find((x) => x.id === "aggregator");
  const a = AGGREGATOR;
  return `
    ${pageHero(o)}

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What it is</h3>
          ${paras(a.intro)}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Who it's for</h3>
          ${items(a.who)}
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("How you get paid", "You ride. Yango pays Drivra. We pay you.")}
      ${stages(a.flow)}
    </section>

    <section class="section">
      ${sectionHead("How to join", "Four steps to your first ride.")}
      ${stages(a.join)}
    </section>

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What you get</h3>
          ${items(a.get)}
        </div>
        ${joinBlock("Ride with us", "Come to our office with your driving licence and your two-wheeler. We will sign you up on Yango.")}
      </div>
    </section>

    ${faq(a.faq)}

    ${otherWays(o.id)}`;
}

export function renderRideToOwn() {
  const o = OFFERINGS.find((x) => x.id === "ride-to-own");
  const r = RIDE_TO_OWN;
  return `
    ${pageHero(o)}

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">The problem we solve</h3>
          ${paras(r.problem)}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Who it's for</h3>
          ${items([
            "Riders in Drivra Fleet and Drivra Aggregator who want a bike of their own",
            "People from across Nepal who come to Kathmandu for ride-hailing work",
            "Riders who cannot get a bank loan or pay a large down payment",
          ])}
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("How it works", "Ride, qualify, pick a plan, own it.")}
      ${stages(r.steps)}
    </section>

    <section class="section">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What's fair about it</h3>
          ${items(r.fair)}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">How you pay</h3>
          ${r.pay.map((p) => `<p class="body-text"><strong>${p.title}.</strong> ${p.body}</p>`).join("")}
          <h3 class="subhead subhead-spaced">Your record</h3>
          ${paras(r.care)}
        </div>
      </div>
    </section>

    ${faq(r.faq)}

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">Pilot from March 2027</h3>
          <p class="body-text">Our first riders start in March 2027. To join, come to our office and talk to our team.</p>
          <div class="cta-block">${visitButton()}</div>
        </div>
      </div>
    </section>

    ${otherWays(o.id)}`;
}

export function renderMore(m) {
  return `
    <section class="venture-hero reveal">
      <a href="/about" class="back-link">← About Drivra</a>
      <span class="hero-kicker">ALSO FROM DRIVRA</span>
      <h1 class="venture-title">${m.name}</h1>
      <p class="hero-body">${m.tagline}</p>
    </section>
    ${m.photo ? photoSlot(m.name, m.photo) : ""}

    <section class="section section-tight">
      <div class="reveal">
        <h3 class="subhead">What it is</h3>
        <p class="body-text">${m.body}</p>
      </div>
    </section>`;
}

function teamCard(member, i) {
  return `
    <div class="team-row reveal" style="transition-delay:${i * 60}ms">
      <div>
        <h3 class="team-name">${member.name}</h3>
        <p class="team-role">${member.role}</p>
      </div>
      <p class="team-bio">${member.bio}</p>
    </div>`;
}

export function renderAbout(team = []) {
  return `
    <section class="page-hero reveal">
      <p class="hero-kicker">OUR MISSION</p>
      <h1 class="page-title">${MISSION.replace("two-wheeler", "two&#8209;wheeler")}</h1>
      <p class="hero-body"><strong>Our vision:</strong> ${VISION}</p>
    </section>

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What we do</h3>
          <p class="body-text">Drivra is a ride-hailing fleet company in Kathmandu. We offer three ways to ride:</p>
          ${OFFERINGS.map((o) => `<p class="audience-item"><a href="${o.path}" class="inline-link">${o.name}</a>: ${lower(o.tagline)}</p>`).join("")}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">How we work</h3>
          ${paras(HOW_WE_WORK)}
          <h3 class="subhead subhead-spaced">Also from Drivra</h3>
          ${MORE.map((m) => `<p class="audience-item"><a href="${m.path}" class="inline-link">${m.name}</a>: ${lower(m.tagline)}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("What we stand for", "Fair terms, decided by people.")}
      ${points(VALUES, "mission-grid-4")}
    </section>

    <section class="section">
      ${sectionHead("Our team", "The people behind Drivra.")}
      <div class="team-list">
        ${team.map(teamCard).join("")}
      </div>
    </section>

    ${visitPoster()}`;
}

export function renderCareers() {
  return `
    <section class="page-hero reveal">
      <h1 class="page-title">Work with us</h1>
      <p class="hero-body">We hire fleet drivers, riders and office staff in Kathmandu. Bring your CV to our office and talk to our team.</p>
    </section>

    <section class="section section-tight">
      ${sectionHead("Who we hire", "Three ways to work with Drivra.")}
      ${points(CAREERS)}
    </section>

    <section class="section section-tight">
      <div class="hero-cta-row reveal">
        ${visitButton()}
      </div>
    </section>`;
}

export function renderContact() {
  return `
    <section class="page-hero reveal">
      <h1 class="page-title">Visit our office</h1>
      <p class="hero-body">To ride with Drivra, ask about Ride to Own or work with us, come and talk to our team.</p>
    </section>

    <section class="section">
      <div class="contact-grid">
        <div class="reveal">
          <h3 class="subhead">Office</h3>
          <p class="body-text">${OFFICE.address}</p>

          <h3 class="subhead subhead-spaced">Phone</h3>
          ${OFFICE.phones
            .map((p) => `<p class="body-text"><a href="tel:${p.replace(/-/g, "")}" class="inline-link">${p}</a></p>`)
            .join("")}
        </div>
        <div class="map-container reveal" style="transition-delay:70ms">
          <iframe
            src="${OFFICE.map}"
            title="Map of the Drivra office"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="embed-frame map-frame"></iframe>
        </div>
      </div>
    </section>`;
}
