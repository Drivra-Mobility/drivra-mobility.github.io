// Small flat drawings for stages and flows. Ink hairlines, one green accent,
// colours from the CSS tokens (see "stage art" in style.css). Photos come first;
// these only explain steps. Motion: one dot on a path and a draw-in on reveal,
// both stopped under prefers-reduced-motion (main.js and style.css).

const GROUND = `<line class="a-sf" x1="8" y1="88" x2="152" y2="88"/>`;

function svg(body) {
  return `<svg class="art" viewBox="0 0 160 100" aria-hidden="true" focusable="false">${body}</svg>`;
}

function dot(path, dur = "3.6s") {
  return `<circle class="a-dot" r="3.5"><animateMotion dur="${dur}" repeatCount="indefinite" path="${path}"/></circle>`;
}

function building(x) {
  return `
    <path class="a-ln" d="M${x - 6},40 L${x + 16},26 L${x + 38},40"/>
    <rect class="a-ln a-bg" x="${x - 2}" y="40" width="36" height="48"/>
    <rect class="a-sf" x="${x + 3}" y="48" width="8" height="8"/>
    <rect class="a-sf" x="${x + 21}" y="48" width="8" height="8"/>
    <rect class="a-ac" x="${x + 11}" y="66" width="10" height="22"/>`;
}

const ART = {
  office: () =>
    svg(`${GROUND}
    <path class="a-ln" d="M40,38 L84,14 L128,38"/>
    <rect class="a-ln a-bg" x="48" y="38" width="72" height="50"/>
    <rect class="a-sf" x="58" y="48" width="14" height="12"/>
    <rect class="a-sf" x="96" y="48" width="14" height="12"/>
    <rect class="a-ac" x="77" y="62" width="14" height="26"/>
    <path class="a-sf a-dash" d="M10,80 H70"/>
    ${dot("M10,80 H70", "3s")}`),

  register: () =>
    svg(`${GROUND}
    <rect class="a-ln a-bg" x="20" y="50" width="34" height="24" rx="2"/>
    <circle class="a-sf" cx="30" cy="62" r="5"/>
    <path class="a-sf" d="M39,58 H49 M39,66 H46"/>
    <rect class="a-ln a-bg" x="70" y="8" width="42" height="80" rx="5"/>
    <path class="a-sf" d="M85,15 H97"/>
    <circle class="a-ac" cx="91" cy="44" r="13"/>
    <path class="a-tick a-draw" pathLength="1" d="M85,44 L89.5,48.5 L97.5,39.5"/>
    <path class="a-sf" d="M80,68 H102 M84,75 H98"/>`),

  ride: () => {
    const route = "M20,80 L60,80 L60,50 L100,50 L100,20 L140,20";
    return svg(`
    <path class="a-sf" d="M20,8 V92 M60,8 V92 M100,8 V92 M140,8 V92 M8,20 H152 M8,50 H152 M8,80 H152"/>
    <path class="a-ln a-draw" pathLength="1" d="${route}"/>
    <circle class="a-ln a-bg" cx="20" cy="80" r="4"/>
    <circle class="a-acl a-ring" cx="140" cy="20" r="10"/>
    <circle class="a-ac" cx="140" cy="20" r="4.5"/>
    ${dot(route, "4s")}`);
  },

  fares: () =>
    svg(`${GROUND}
    <rect class="a-ln a-bg" x="16" y="24" width="32" height="58" rx="4"/>
    <path class="a-sf" d="M27,31 H37 M23,52 H41 M23,59 H36"/>
    <path class="a-sf a-dash" d="M56,56 H100"/>
    <path class="a-ln" d="M95,51 L100,56 L95,61"/>
    ${dot("M56,56 H100", "2.6s")}
    ${building(112)}`),

  payout: () =>
    svg(`${GROUND}
    ${building(16)}
    <path class="a-sf a-dash" d="M60,62 H100"/>
    <path class="a-ln" d="M95,57 L100,62 L95,67"/>
    ${dot("M60,62 H100", "2.6s")}
    <path class="a-ln" d="M106,40 L128,27 L150,40 Z"/>
    <path class="a-ln" d="M112,44 V80 M123,44 V80 M134,44 V80 M145,44 V80 M104,84 H152"/>
    <circle class="a-ac" cx="128" cy="35" r="2.5"/>`),

  key: () =>
    svg(`${GROUND}
    <circle class="a-ac" cx="50" cy="50" r="19"/>
    <circle class="a-bgf" cx="50" cy="50" r="6.5"/>
    <path class="a-ln a-bg" d="M69,46 H134 V54 H124 V63 H115 V54 H105 V60 H96 V54 H69 Z"/>
    <path class="a-sf" d="M24,22 L29,27 M50,14 V21 M76,22 L71,27"/>`),

  team: () =>
    svg(`${GROUND}
    <path class="a-sf" d="M46,72 V88 M114,72 V88"/>
    <circle class="a-ln a-bg" cx="46" cy="36" r="8"/>
    <path class="a-ln a-bg" d="M30,72 C30,55 36,49 46,49 C56,49 62,55 62,72"/>
    <circle class="a-ln a-bg" cx="114" cy="36" r="8"/>
    <path class="a-ac" d="M98,72 C98,55 104,49 114,49 C124,49 130,55 130,72 Z"/>
    <path class="a-ln" d="M28,72 H132"/>
    <rect class="a-sf a-bg" x="66" y="20" width="28" height="16" rx="3"/>
    <circle class="a-ac" cx="73" cy="28" r="1.8"/>
    <circle class="a-ac" cx="80" cy="28" r="1.8"/>
    <circle class="a-ac" cx="87" cy="28" r="1.8"/>`),

  bike: () =>
    svg(`
    <line class="a-sf" x1="8" y1="88" x2="152" y2="88"/>
    <circle class="a-ln" cx="40" cy="70" r="17"/>
    <circle class="a-ln" cx="118" cy="70" r="17"/>
    <circle class="a-ink" cx="40" cy="70" r="2.5"/>
    <circle class="a-ink" cx="118" cy="70" r="2.5"/>
    <path class="a-ln a-draw" pathLength="1" d="M40,70 H70 L84,48 H108 L118,70 M108,48 L102,30 H92 M64,44 H88"/>
    <circle class="a-acl a-ring" cx="140" cy="18" r="10"/>
    <circle class="a-ac" cx="140" cy="18" r="4.5"/>`),

  help: () =>
    svg(`
    <rect class="a-ln a-bg" x="20" y="14" width="70" height="36" rx="4"/>
    <path class="a-ln a-bg" d="M34,50 L30,61 L46,50"/>
    <path class="a-ln" d="M50,26 C50,20 61,20 61,27 C61,32 55.5,32 55.5,37"/>
    <circle class="a-ink" cx="55.5" cy="42" r="1.4"/>
    <rect class="a-ac" x="66" y="46" width="76" height="32" rx="4"/>
    <path class="a-ac" d="M122,77 L128,88 L112,77 Z"/>
    <path class="a-onac" d="M76,57 H130 M76,66 H114"/>`),

  score: () => {
    const rows = ["1101110", "1111011", "0111110", "1110111"];
    let cells = "";
    rows.forEach((row, r) =>
      [...row].forEach((c, i) => {
        const x = 30 + i * 15;
        const y = 14 + r * 15;
        cells += `<rect class="${c === "1" ? "a-ac" : "a-sf a-bg"}" x="${x}" y="${y}" width="11" height="11"/>`;
      })
    );
    return svg(`${cells}<path class="a-ln a-draw" pathLength="1" d="M30,86 H131"/>`);
  },

  plan: () => {
    let blocks = "";
    [3, 6, 12].forEach((n, r) => {
      const y = 22 + r * 22;
      blocks += `<text class="a-tx" x="28" y="${y + 8.5}" text-anchor="end">${n}</text>`;
      for (let i = 0; i < n; i += 1) {
        blocks += `<rect class="${n === 6 ? "a-ac" : "a-sf a-bg"}" x="${34 + i * 10}" y="${y}" width="8" height="10"/>`;
      }
    });
    return svg(blocks);
  },
};

export function art(name) {
  return ART[name] ? ART[name]() : "";
}
