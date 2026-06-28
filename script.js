const groups = [
  { id: "A", teams: [["Mexico", "🇲🇽"], ["South Africa", "🇿🇦"], ["South Korea", "🇰🇷"], ["Czechia", "🇨🇿"]] },
  { id: "B", teams: [["Switzerland", "🇨🇭"], ["Canada", "🇨🇦"], ["Bosnia and Herzegovina", "🇧🇦"], ["Qatar", "🇶🇦"]] },
  { id: "C", teams: [["Brazil", "🇧🇷"], ["Morocco", "🇲🇦"], ["Scotland", "🏴󠁧󠁢󠁳󠁣󠁴󠁿"], ["Haiti", "🇭🇹"]] },
  { id: "D", teams: [["United States", "🇺🇸"], ["Australia", "🇦🇺"], ["Paraguay", "🇵🇾"], ["Türkiye", "🇹🇷"]] },
  { id: "E", teams: [["Germany", "🇩🇪"], ["Ivory Coast", "🇨🇮"], ["Ecuador", "🇪🇨"], ["Curacao", "🇨🇼"]] },
  { id: "F", teams: [["Netherlands", "🇳🇱"], ["Japan", "🇯🇵"], ["Sweden", "🇸🇪"], ["Tunisia", "🇹🇳"]] },
  { id: "G", teams: [["Belgium", "🇧🇪"], ["Egypt", "🇪🇬"], ["Iran", "🇮🇷"], ["New Zealand", "🇳🇿"]] },
  { id: "H", teams: [["Spain", "🇪🇸"], ["Cape Verde", "🇨🇻"], ["Uruguay", "🇺🇾"], ["Saudi Arabia", "🇸🇦"]] },
  { id: "I", teams: [["France", "🇫🇷"], ["Norway", "🇳🇴"], ["Senegal", "🇸🇳"], ["Iraq", "🇮🇶"]] },
  { id: "J", teams: [["Argentina", "🇦🇷"], ["Algeria", "🇩🇿"], ["Austria", "🇦🇹"], ["Jordan", "🇯🇴"]] },
  { id: "K", teams: [["Colombia", "🇨🇴"], ["Portugal", "🇵🇹"], ["Uzbekistan", "🇺🇿"], ["DR Congo", "🇨🇩"]] },
  { id: "L", teams: [["England", "🏴󠁧󠁢󠁥󠁮󠁧󠁿"], ["Croatia", "🇭🇷"], ["Ghana", "🇬🇭"], ["Panama", "🇵🇦"]] },
];

const rounds = [
  { id: "r32", title: "Round of 32" },
  { id: "r16", title: "Round of 16" },
  { id: "qf", title: "Quarterfinals" },
  { id: "sf", title: "Semifinals" },
  { id: "finals", title: "Final / Bronze" },
];

const matches = [
  m(73, "r32", "2026-06-28", "12PM", "PT", "Inglewood", ["2A"], ["2B"]),
  m(74, "r32", "2026-06-29", "4:30PM", "ET", "Foxborough", ["1E"], ["3D"]),
  m(75, "r32", "2026-06-29", "7PM", "MT", "Guadalupe", ["1F"], ["2C"]),
  m(76, "r32", "2026-06-29", "12PM", "CT", "Houston", ["1C"], ["2F"]),
  m(77, "r32", "2026-06-30", "5PM", "ET", "East Rutherford", ["1I"], ["3F"]),
  m(78, "r32", "2026-06-30", "12PM", "CT", "Arlington", ["2E"], ["2I"]),
  m(79, "r32", "2026-06-30", "7PM", "MT", "Mexico City", ["1A"], ["3CE"]),
  m(80, "r32", "2026-07-01", "12PM", "ET", "Atlanta", ["1L"], ["3IJK"]),
  m(81, "r32", "2026-07-01", "5PM", "PT", "Santa Clara", ["1D"], ["3B"]),
  m(82, "r32", "2026-07-01", "1PM", "PT", "Seattle", ["1G"], ["3AIJ"]),
  m(83, "r32", "2026-07-02", "7PM", "ET", "Toronto", ["2K"], ["2L"]),
  m(84, "r32", "2026-07-02", "12PM", "PT", "Inglewood", ["1H"], ["2J"]),
  m(85, "r32", "2026-07-02", "8PM", "PT", "Vancouver", ["1B"], ["3GJ"]),
  m(86, "r32", "2026-07-03", "6PM", "ET", "Miami Gardens", ["1J"], ["2H"]),
  m(87, "r32", "2026-07-03", "8:30PM", "CT", "Kansas City", ["1K"], ["3EIL"]),
  m(88, "r32", "2026-07-03", "1PM", "CT", "Arlington", ["2D"], ["2G"]),

  m(89, "r16", "2026-07-04", "5PM", "ET", "Philadelphia", ["W74"], ["W77"]),
  m(90, "r16", "2026-07-04", "12PM", "CT", "Houston", ["W73"], ["W75"]),
  m(91, "r16", "2026-07-05", "4PM", "ET", "East Rutherford", ["W76"], ["W78"]),
  m(92, "r16", "2026-07-05", "6PM", "MT", "Mexico City", ["W79"], ["W80"]),
  m(93, "r16", "2026-07-06", "2PM", "CT", "Arlington", ["W83"], ["W84"]),
  m(94, "r16", "2026-07-06", "5PM", "PT", "Seattle", ["W81"], ["W82"]),
  m(95, "r16", "2026-07-07", "12PM", "ET", "Atlanta", ["W86"], ["W88"]),
  m(96, "r16", "2026-07-07", "1PM", "PT", "Vancouver", ["W85"], ["W87"]),

  m(97, "qf", "2026-07-09", "4PM", "ET", "Foxborough", ["W89"], ["W90"]),
  m(98, "qf", "2026-07-10", "12PM", "PT", "Inglewood", ["W93"], ["W94"]),
  m(99, "qf", "2026-07-11", "5PM", "ET", "Miami Gardens", ["W91"], ["W92"]),
  m(100, "qf", "2026-07-11", "8PM", "CT", "Kansas City", ["W95"], ["W96"]),

  m(101, "sf", "2026-07-14", "2PM", "CT", "Arlington", ["W97"], ["W98"]),
  m(102, "sf", "2026-07-15", "3PM", "ET", "Atlanta", ["W99"], ["W100"]),

  m(103, "finals", "2026-07-18", "5PM", "ET", "Miami Gardens", ["L101"], ["L102"], "Third-place match"),
  m(104, "finals", "2026-07-19", "3PM", "ET", "East Rutherford", ["W101"], ["W102"], "Final"),
];

function m(number, round, date, time, timezone, city, left, right, label = "") {
  return { number, id: `M${number}`, round, date, time, timezone, city, left, right, label };
}

const matchByNumber = new Map(matches.map((match) => [match.number, match]));
const teamBySlot = new Map();
const teamSlots = new Map();
const resolvedSlots = new Set([
  "1A", "2A",
  "1B", "2B", "3B",
  "1C", "2C",
  "1D", "2D", "3D",
  "1E", "2E",
  "1F", "2F", "3F",
  "1G", "2G",
  "1H", "2H",
  "1I", "2I",
  "1J",
]);

groups.forEach((group) => {
  group.teams.forEach(([name, flag], index) => {
    const slot = `${index + 1}${group.id}`;
    const team = { name, flag, group: group.id, rank: index + 1, slot };
    teamBySlot.set(slot, team);
    teamSlots.set(name, [slot]);
  });
});

let selectedTeam = null;
let selectedMatch = null;
let groupsVisible = true;

const groupsGrid = document.querySelector("#groupsGrid");
const bracketEl = document.querySelector("#bracket");
const toggleGroups = document.querySelector("#toggleGroups");
const showGroups = document.querySelector("#showGroups");

renderGroups();
renderBracket();
wireControls();
applySelection();

function renderGroups() {
  groupsGrid.innerHTML = groups
    .map((group) => `
      <article class="group-card">
        <h3>Group ${group.id}</h3>
        <ol class="team-list">
          ${group.teams.map(([name, flag], index) => `
            <li>
              <button class="team-button" type="button" data-team="${name}">
                <span class="rank">${index + 1}</span>
                <span class="flag" aria-hidden="true">${flag}</span>
                <span class="country">${name}</span>
              </button>
            </li>
          `).join("")}
        </ol>
      </article>
    `)
    .join("");

  groupsGrid.querySelectorAll(".team-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTeam = selectedTeam === button.dataset.team ? null : button.dataset.team;
      selectedMatch = null;
      applySelection();
    });
  });
}

function renderBracket() {
  bracketEl.innerHTML = rounds
    .map((round) => `
      <div class="round" data-round="${round.id}">
        <h3 class="round-title">${round.title}</h3>
        ${matches.filter((match) => match.round === round.id).map(renderMatch).join("")}
      </div>
    `)
    .join("");

  bracketEl.querySelectorAll(".match-card").forEach((card) => {
    card.addEventListener("click", () => {
      const matchNumber = Number(card.dataset.match);
      selectedMatch = selectedMatch === matchNumber ? null : matchNumber;
      selectedTeam = null;
      applySelection();
    });
  });
}

function renderMatch(match) {
  const subtitle = match.label ? `<span>${match.label}</span>` : `<span>${formatDate(match.date)}</span>`;
  return `
    <button class="match-card" type="button" data-match="${match.number}">
      <div class="match-meta">
        <span class="match-number">Match ${match.number}</span>
        ${subtitle}
      </div>
      <div class="match-teams">
        ${renderSlot(match.left)}
        ${renderSlot(match.right)}
      </div>
      <div class="match-details">
        <span>${formatDate(match.date)} at ${match.time} ${match.timezone}</span>
        <span>${match.city}</span>
      </div>
    </button>
  `;
}

function renderSlot(slotTokens) {
  const label = labelForSlot(slotTokens);
  const directTeam = slotTokens.length === 1 && resolvedSlots.has(slotTokens[0]) ? teamBySlot.get(slotTokens[0]) : null;
  return `
    <div class="slot ${directTeam ? "" : "placeholder"}">
      <span class="flag" aria-hidden="true">${directTeam?.flag ?? "•"}</span>
      <span class="slot-name">${label}</span>
    </div>
  `;
}

function labelForSlot(slotTokens) {
  if (slotTokens.length === 1) {
    const token = slotTokens[0];
    const team = resolvedSlots.has(token) ? teamBySlot.get(token) : null;
    if (team) return team.name;
    if (token.startsWith("W")) return `Winner Match ${token.slice(1)}`;
    if (token.startsWith("L")) return `Loser Match ${token.slice(1)}`;
    return readableGroupSlot(token);
  }
  return slotTokens.map(readableGroupSlot).join(" / ");
}

function readableGroupSlot(token) {
  const rank = token[0];
  const groupsText = token.slice(1).split("").join("/");
  if (rank === "1") return `Winner Group ${groupsText}`;
  if (rank === "2") return `Runner-up Group ${groupsText}`;
  if (rank === "3") return `Third-place Group ${groupsText}`;
  return token;
}

function wireControls() {
  toggleGroups.addEventListener("click", collapseGroups);
  showGroups.addEventListener("click", expandGroups);
}

function collapseGroups() {
  groupsVisible = false;
  document.querySelector("#groupsPanel").classList.add("hidden");
  document.querySelector("#collapsedGroupsPanel").classList.remove("hidden");
  document.querySelector("#contentLayout").classList.add("groups-collapsed");
}

function expandGroups() {
  groupsVisible = true;
  document.querySelector("#groupsPanel").classList.remove("hidden");
  document.querySelector("#collapsedGroupsPanel").classList.add("hidden");
  document.querySelector("#contentLayout").classList.remove("groups-collapsed");
}

function applySelection() {
  const teamPath = selectedTeam ? getTeamPath(selectedTeam) : new Set();
  const selectedMatchPaths = selectedMatch ? getMatchPaths(selectedMatch) : null;
  const activeMatches = selectedTeam ? teamPath : selectedMatchPaths?.visible ?? new Set(matches.map((match) => match.number));

  document.querySelectorAll(".team-button").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.team === selectedTeam);
  });

  document.querySelectorAll(".match-card").forEach((card) => {
    const number = Number(card.dataset.match);
    card.classList.remove("path-team", "path-a", "path-b", "path-forward", "is-selected");
    card.classList.toggle("is-muted", (selectedTeam || selectedMatch) && !activeMatches.has(number));
    card.classList.toggle("is-selected", selectedMatch === number);

    if (selectedTeam && teamPath.has(number)) card.classList.add("path-team");
    if (selectedMatchPaths?.left.has(number)) card.classList.add("path-a");
    if (selectedMatchPaths?.right.has(number)) card.classList.add("path-b");
    if (selectedMatchPaths?.forward.has(number)) card.classList.add("path-forward");
  });

}

function getTeamPath(teamName) {
  const slots = teamSlots.get(teamName) ?? [];
  const path = new Set();
  matches.forEach((match) => {
    if (slotCanReachMatch(slots, match)) path.add(match.number);
  });
  return path;
}

function slotCanReachMatch(slots, match) {
  return slots.some((slot) => sideCanContainSlot(match.left, slot) || sideCanContainSlot(match.right, slot));
}

function sideCanContainSlot(sideTokens, teamSlot) {
  return sideTokens.some((token) => tokenCanContainSlot(token, teamSlot));
}

function tokenCanContainSlot(token, teamSlot) {
  if (token === teamSlot) return true;
  if (token.startsWith("3") && teamSlot.startsWith("3")) return token.slice(1).includes(teamSlot[1]);
  if (token.startsWith("W") || token.startsWith("L")) {
    const sourceMatch = matchByNumber.get(Number(token.slice(1)));
    return sourceMatch ? slotCanReachMatch([teamSlot], sourceMatch) : false;
  }
  return false;
}

function getMatchPaths(matchNumber) {
  const match = matchByNumber.get(matchNumber);
  const left = collectAncestors(match.left);
  const right = collectAncestors(match.right);
  const forward = collectForward(matchNumber);
  const visible = new Set([matchNumber, ...left, ...right, ...forward]);
  return { left, right, forward, visible };
}

function collectAncestors(tokens, bucket = new Set()) {
  tokens.forEach((token) => {
    if (!token.startsWith("W") && !token.startsWith("L")) return;
    const sourceNumber = Number(token.slice(1));
    const source = matchByNumber.get(sourceNumber);
    if (!source || bucket.has(sourceNumber)) return;
    bucket.add(sourceNumber);
    collectAncestors(source.left, bucket);
    collectAncestors(source.right, bucket);
  });
  return bucket;
}

function collectForward(matchNumber) {
  const forward = new Set();
  const queue = [matchNumber];
  while (queue.length) {
    const current = queue.shift();
    matches.forEach((match) => {
      const tokens = [...match.left, ...match.right];
      if (tokens.includes(`W${current}`) || tokens.includes(`L${current}`)) {
        if (!forward.has(match.number)) {
          forward.add(match.number);
          queue.push(match.number);
        }
      }
    });
  }
  return forward;
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
}
