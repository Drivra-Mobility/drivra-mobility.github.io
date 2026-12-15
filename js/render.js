// HTML templates for each route. Pure functions: data in, markup out.

import { OFFICE, OFFERINGS, RIDE_TO_OWN, FLEET, MORE, MISSION, VISION, ENGINE } from "./data.js?v=20261215b";

const np = (text, cls = "np") => `<span class="${cls}" lang="ne">${text}</span>`;

// The one rider action on every page: come to the office.
function visitButton(cls = "btn btn-primary") {
  return `
    <a href="/contact" class="${cls} btn-bi">
      <span>Visit our office</span>
      ${np("हाम्रो कार्यालयमा आउनुहोस्")}
    </a>`;
}

function visitPoster(title = "Come and see us at Chandol Chowk.") {
  return `
    <section class="poster reveal">
      <div class="poster-inner">
        <div>
          <h2>${title}</h2>
          <p class="poster-sub">${OFFICE.address} ${np(OFFICE.addressNp)}</p>
        </div>
        ${visitButton("btn")}
      </div>
    </section>`;
}

function offeringRow(o, i) {
  return `
    <a href="${o.path}" class="venture-row venture-row-text reveal" style="transition-delay:${i * 60}ms">
      <span class="venture-row-index">${String(i + 1).padStart(2, "0")}</span>
      <div class="venture-row-main">
        <span class="card-kicker">${o.status}</span>
        <h3 class="card-title">${o.name}</h3>
        <p class="card-body">${o.tagline}</p>
        ${np(o.np, "np np-card")}
      </div>
      <span class="card-link">Learn more →</span>
    </a>`;
}

function steps(list) {
  return `
    <div class="mission-grid mission-grid-4">
      ${list
        .map(
          (s, i) => `
        <div class="mission-col reveal" style="transition-delay:${i * 60}ms">
          <span class="mission-index">${String(i + 1).padStart(2, "0")}</span>
          <h4>${s.title}</h4>
          <p>${s.body}</p>
        </div>`
        )
        .join("")}
    </div>`;
}

function sectionHead(kicker, title) {
  return `
      <div class="section-head reveal">
        <div class="section-head-text">
          <p class="kicker">${kicker}</p>
          <h2 class="section-title">${title}</h2>
        </div>
      </div>`;
}

function pageHero(o) {
  return `
    <section class="venture-hero reveal">
      <a href="/" class="back-link">← Home</a>
      <span class="status-label">${o.status}</span>
      <h1 class="venture-title">${o.name}</h1>
      <p class="hero-body">${o.tagline}</p>
      ${np(o.np, "np np-lead")}
    </section>`;
}

export function renderHome() {
  const r2o = RIDE_TO_OWN;
  return `
    <section class="home-hero">
      <div class="reveal">
        <p class="hero-kicker">RIDE-HAILING IN KATHMANDU</p>
        <h1 class="hero-title">Ride with Drivra. Own your two&#8209;wheeler.</h1>
        ${np("Drivra सँग राइड गर्नुहोस्, आफ्नै बाइकको मालिक बन्नुहोस्।", "np np-lead")}
        <p class="hero-body">We help people across Nepal earn a steadier income from ride-hailing, and own the two-wheeler they earn with.</p>
        <div class="hero-cta-row">
          ${visitButton()}
          <a href="/ride-to-own" class="btn btn-secondary btn-bi">
            <span>How Ride to Own works</span>
            ${np("राइड टु ओन कसरी काम गर्छ")}
          </a>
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
      ${sectionHead("What we offer", "Two ways to ride with Drivra.")}
      <div class="venture-list">
        ${OFFERINGS.map(offeringRow).join("")}
      </div>
    </section>

    <section class="section">
      ${sectionHead("Drivra Ride to Own", "From your first ride to owning the bike.")}
      ${steps(r2o.steps)}
    </section>

    <section class="section">
      <div class="venture-body-grid">
        <div class="reveal">
          <p class="kicker">Fair by design</p>
          <h2 class="section-title">A plan you can keep up with in a weak week.</h2>
          <p class="body-text body-text-spaced">${r2o.data[1]}</p>
        </div>
        <div class="reveal" style="transition-delay:70ms">
          ${r2o.fair.map((f) => `<p class="audience-item">${f}</p>`).join("")}
        </div>
      </div>
    </section>

    ${visitPoster()}`;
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
          ${r.problem.map((p) => `<p class="body-text">${p}</p>`).join("")}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Who it's for</h3>
          <p class="audience-item">Riders in our fleet and our Yango park who want a bike of their own</p>
          <p class="audience-item">People from across Nepal who come to Kathmandu for ride-hailing work</p>
          <p class="audience-item">Riders who cannot get a bank loan or pay a large down payment</p>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("How it works", "Ride, qualify, pick a plan, own it.")}
      ${steps(r.steps)}
    </section>

    <section class="section">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What's fair about it</h3>
          ${r.fair.map((f) => `<p class="audience-item">${f}</p>`).join("")}
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">How you pay</h3>
          ${r.pay.map((p) => `<p class="body-text"><strong>${p.title}.</strong> ${p.body}</p>`).join("")}
          <h3 class="subhead subhead-spaced">Your record, our tools</h3>
          ${r.data.map((p) => `<p class="body-text">${p}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <p class="kicker">${r.women.title}</p>
          ${np(r.women.np, "np np-lead")}
          <p class="body-text">${r.women.body}</p>
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Pilot from March 2027</h3>
          <p class="body-text">Our first riders start in March 2027. To join, come to our office and talk to our team.</p>
          <div class="cta-block">${visitButton()}</div>
        </div>
      </div>
    </section>`;
}

export function renderFleet() {
  const o = OFFERINGS.find((x) => x.id === "fleet");
  const f = FLEET;
  return `
    ${pageHero(o)}

    <section class="section">
      ${sectionHead("Two ways in", "Ride your own bike, or one of ours.")}
      <div class="mission-grid mission-grid-2">
        ${f.ways
          .map(
            (w, i) => `
          <div class="mission-col reveal" style="transition-delay:${i * 60}ms">
            <span class="mission-index">${String(i + 1).padStart(2, "0")}</span>
            <h4>${w.title}</h4>
            <p>${w.body}</p>
          </div>`
          )
          .join("")}
      </div>
    </section>

    <section class="section section-tight">
      <div class="venture-body-grid">
        <div class="reveal">
          <h3 class="subhead">What you get</h3>
          ${f.extras.map((e) => `<p class="audience-item">${e}</p>`).join("")}
          <p class="body-text body-text-spaced">${f.platforms}</p>
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Join the fleet</h3>
          <p class="body-text">Bring your licence and come to our office. Our team will register you and answer your questions.</p>
          <div class="cta-block">${visitButton()}</div>
        </div>
      </div>
    </section>`;
}

export function renderMore(m) {
  return `
    <section class="venture-hero reveal">
      <a href="/about" class="back-link">← About Drivra</a>
      <span class="hero-kicker">ALSO FROM DRIVRA</span>
      <h1 class="venture-title">${m.name}</h1>
      <p class="hero-body">${m.tagline}</p>
    </section>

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
          <h3 class="subhead">How we work</h3>
          <p class="body-text">${ENGINE}</p>
          <p class="body-text">On top of it we run <a href="/fleet" class="inline-link">Drivra Fleet</a> and are building <a href="/ride-to-own" class="inline-link">Drivra Ride to Own</a>.</p>
        </div>
        <div class="reveal" style="transition-delay:70ms">
          <h3 class="subhead">Also from Drivra</h3>
          ${MORE.map((m) => `<p class="audience-item"><a href="${m.path}" class="inline-link">${m.name}</a>: ${m.tagline.charAt(0).toLowerCase()}${m.tagline.slice(1)}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead("Who's building it", "Led by a woman CEO, in Kathmandu.")}
      <div class="team-list">
        ${team.map(teamCard).join("")}
      </div>
    </section>`;
}

export function renderCareers() {
  return `
    <section class="page-hero reveal">
      <h1 class="page-title">Work with us</h1>
      <p class="hero-body">We hire riders, fleet drivers and office staff in Kathmandu. Come to our office, or send us your CV.</p>
    </section>

    <section class="section section-tight">
      <div class="hero-cta-row reveal">
        ${visitButton()}
        <a href="mailto:${OFFICE.email}" class="btn btn-secondary">Send us your CV</a>
      </div>
    </section>`;
}

export function renderContact() {
  return `
    <section class="page-hero reveal">
      <h1 class="page-title">Visit our office</h1>
      ${np("हाम्रो कार्यालयमा आउनुहोस्", "np np-lead")}
      <p class="hero-body">To ride with Drivra or join Ride to Own, come and talk to our team.</p>
    </section>

    <section class="section">
      <div class="contact-grid">
        <div class="reveal">
          <h3 class="subhead">Office</h3>
          <p class="body-text">${OFFICE.address}</p>
          <p class="body-text">${np(OFFICE.addressNp)}</p>

          <h3 class="subhead subhead-spaced">Phone</h3>
          ${OFFICE.phones
            .map((p) => `<p class="body-text"><a href="tel:${p.replace(/-/g, "")}" class="inline-link">${p}</a></p>`)
            .join("")}

          <h3 class="subhead subhead-spaced">Email</h3>
          <p class="body-text"><a href="mailto:${OFFICE.email}" class="inline-link">${OFFICE.email}</a></p>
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
