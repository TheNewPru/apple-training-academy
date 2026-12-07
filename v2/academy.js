(() => {
  "use strict";
  const app = window.ACADEMY;
  const main = document.querySelector("main");
  const notice = document.querySelector("#notice");
  if (!app || !Array.isArray(app.activities)) {
    main.innerHTML =
      "<h1>Academy data unavailable</h1><p>Reload this page to retrieve your study materials.</p>";
    return;
  }
  const modules = app.modules || [];
  const activities = app.activities;
  const objectives = app.objectives || [];
  const references = app.references || [];
  const byId = (list) => new Map(list.map((item) => [String(item.id), item]));
  const activityIndex = byId(activities);
  const moduleIndex = byId(modules);
  const objectiveIndex = byId(objectives);
  const refIndex = byId(references);
  const refByUrl = new Map(references.map((r) => [r.url, r]));
  const kinds = {
    choice: "Multiple choice",
    multi: "Select all",
    boolean: "True or false",
    fill: "Fill in the blank",
    short: "Short answer",
    match: "Matching",
    sequence: "Sequence",
    ticket: "Support ticket",
    lab: "Hands-on lab",
    flashcard: "Flashcard",
  };
  const levels = [
    "Unrated",
    "Familiar",
    "Can explain",
    "Can apply",
    "Can troubleshoot",
    "Can teach",
  ];
  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const safeUrl = (url) => {
    try {
      const u = new URL(url);
      return u.protocol === "https:" ? u.href : "";
    } catch {
      return "";
    }
  };
  const href = (route, id) =>
    "#" + route + (id == null ? "" : "/" + encodeURIComponent(String(id)));
  const anchor = (route, id, label, cls = "") =>
    '<a class="' +
    escape(cls) +
    '" href="' +
    escape(href(route, id)) +
    '">' +
    escape(label) +
    "</a>";
  const textBlocks = (raw) =>
    (Array.isArray(raw) ? raw : [raw])
      .filter(Boolean)
      .map((s) => "<p>" + escape(s) + "</p>")
      .join("");
  const groupBy = (items, get) =>
    items.reduce((map, item) => {
      const key = get(item);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);
      return map;
    }, new Map());
  const unitActivities = groupBy(activities, (a) => String(a.module));
  const forModule = (m) => unitActivities.get(String(m.id)) || [];
  const mappedExercises = groupBy(
    activities.flatMap((a) =>
      (a.objectives || []).map((id) => ({ id: String(id), a })),
    ),
    (x) => x.id,
  );
  const lessonsForObjective = groupBy(
    modules.flatMap((m) =>
      (m.objectives || []).map((id) => ({ id: String(id), m })),
    ),
    (x) => x.id,
  );
  const fields = [
    "done",
    "notes",
    "mastery",
    "answers",
    "attempts",
    "review",
    "stage",
    "first",
  ];
  const legacyFields = fields.slice(0, 4);
  const storageKey = "academy-v2";
  const model = () => ({
    done: {},
    notes: {},
    mastery: {},
    answers: {},
    attempts: {},
    review: {},
    stage: {},
    first: {},
    read: {},
    readNotes: {},
    last: null,
    theme: "system",
  });
  const plain = (obj) => obj && typeof obj === "object" && !Array.isArray(obj);
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const validAnswer = (v) =>
    ["string", "number", "boolean"].includes(typeof v) ||
    (Array.isArray(v) &&
      v.every((x) => ["string", "number"].includes(typeof x)));
  function sanitize(raw, legacy = false) {
    if (!plain(raw) || !legacyFields.every((key) => plain(raw[key])))
      throw new Error("This file is missing Academy progress records.");
    const next = model();
    for (const field of legacy ? legacyFields : fields) {
      if (raw[field] == null) continue;
      if (!plain(raw[field])) throw new Error("Invalid progress records.");
      for (const [id, value] of Object.entries(raw[field])) {
        if (
          !activityIndex.has(id) ||
          (legacy && !/^(?:[0-9]|1[0-2])$/.test(id))
        )
          continue;
        let valid;
        switch (field) {
          case "done":
          case "review":
          case "first":
            valid = typeof value === "boolean";
            break;
          case "notes":
            valid = typeof value === "string";
            break;
          case "answers":
            valid = validAnswer(value);
            break;
          case "mastery":
            valid = Number.isInteger(value) && value >= 0 && value <= 5;
            break;
          case "attempts":
            valid = Number.isInteger(value) && value >= 0;
            break;
          case "stage":
            valid =
              Number.isInteger(value) &&
              value >= 0 &&
              value <= (activityIndex.get(id).stages || []).length;
            break;
        }
        if (!valid)
          throw new Error(
            "This file contains an invalid " + field + " record.",
          );
        next[field][id] = value;
      }
    }
    if (!legacy)
      for (const field of ["read", "readNotes"]) {
        if (raw[field] == null) continue;
        if (!plain(raw[field]))
          throw new Error("Invalid saved reading records.");
        for (const [id, value] of Object.entries(raw[field])) {
          if (!refIndex.has(id)) continue;
          if (
            (field === "read" && typeof value !== "boolean") ||
            (field === "readNotes" && typeof value !== "string")
          )
            throw new Error("Invalid reading backup.");
          next[field][id] = value;
        }
      }
    if (activityIndex.has(String(raw.last))) next.last = String(raw.last);
    if (["light", "dark", "system"].includes(raw.theme)) next.theme = raw.theme;
    return next;
  }
  let storageWarning = "";
  let state;
  function readStored() {
    const raw = localStorage.getItem(storageKey);
    if (raw) return sanitize(JSON.parse(raw));
    const legacy = localStorage.getItem("academy-v1");
    return legacy ? sanitize(JSON.parse(legacy), true) : model();
  }
  try {
    state = readStored();
  } catch {
    state = model();
    storageWarning =
      "Saved progress could not be read. You can import a backup in Progress.";
    notice.textContent = storageWarning;
  }
  function saveChanges(mutate) {
    let latest;
    try {
      latest = readStored();
    } catch {
      latest = state;
    }
    // Retain this session's changes if browser storage previously refused a write.
    if (storageWarning) latest = state;
    mutate(latest);
    state = latest;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      if (storageWarning) notice.textContent = "";
      storageWarning = "";
    } catch {
      storageWarning =
        "Your browser could not save this session. Export a backup in Progress before closing.";
      notice.textContent = storageWarning;
    }
  }
  function theme() {
    document.documentElement.dataset.theme = state.theme;
    const button = document.querySelector("#theme");
    button.title = "Color theme: " + state.theme + ". Change theme";
    button.setAttribute("aria-label", button.title);
  }
  theme();
  document.querySelector("#theme").addEventListener("click", () => {
    const cycle = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    saveChanges((s) => (s.theme = cycle[(cycle.indexOf(s.theme) + 1) % 3]));
    theme();
    notice.textContent = storageWarning || "Color theme: " + state.theme + ".";
  });
  const view = {
    route: "home",
    id: "",
    feedback: null,
    mode: "",
    query: "",
    filter: "",
    limit: 40,
    context: "",
    draft: null,
  };
  const done = (a) => !!state.done[a.id];
  const countDone = (list) => list.filter(done).length;
  function pct(count, total) {
    if (!total || !count) return 0;
    const percent = (count / total) * 100;
    return percent < 1 ? Number(percent.toFixed(1)) : Math.round(percent);
  }
  const meter = (used, total, label) =>
    '<span class="meter" role="meter" aria-label="' +
    escape(label) +
    '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
    pct(used, total) +
    '"><i style="width:' +
    pct(used, total) +
    '%"></i></span>';
  const stats = () => ({
    n: countDone(activities),
    review: activities.filter((a) => state.review[a.id]),
    rated: activities.filter((a) => state.mastery[a.id] > 0),
  });
  const pageHead = (title, desc = "", over = "") =>
    '<div class="page-head">' +
    (over ? '<span class="eyebrow">' + escape(over) + "</span>" : "") +
    "<h1>" +
    escape(title) +
    "</h1>" +
    (desc ? "<p>" + escape(desc) + "</p>" : "") +
    "</div>";
  const band = (title, link = "") =>
    '<div class="band"><h2>' + escape(title) + "</h2>" + link + "</div>";
  const linkList = (ids) => {
    const links = new Map();
    for (const entry of ids || []) {
      const r =
        typeof entry === "object"
          ? entry
          : refIndex.get(String(entry)) || refByUrl.get(entry);
      const url = safeUrl(r?.url || entry);
      if (url)
        links.set(
          url,
          r?.title ||
            decodeURIComponent(
              new URL(url).pathname
                .split("/")
                .filter(Boolean)
                .slice(-2)
                .join("/")
                .replace(/-/g, " "),
            ) ||
            "Apple reference",
        );
    }
    return [...links]
      .map(
        ([url, title]) =>
          '<a href="' +
          escape(url) +
          '" target="_blank" rel="noopener">' +
          escape(title) +
          "</a>",
      )
      .join("");
  };
  const sources = (ids) => {
    const s = linkList(ids);
    return s ? '<div class="source-links">' + s + "</div>" : "";
  };
  function rows(list) {
    if (!list.length)
      return '<p class="empty">No activities match this selection.</p>';
    return (
      '<ul class="list">' +
      list
        .map(
          (a) =>
            '<li class="itemrow"><div>' +
            anchor("activity", a.id, a.title, "row-title") +
            '<div class="meta">' +
            escape(kinds[a.kind] || a.kind) +
            " · " +
            escape(moduleIndex.get(String(a.module))?.title || a.module) +
            "</div></div>" +
            (done(a)
              ? '<span class="pill good">Completed</span>'
              : state.review[a.id]
                ? '<span class="pill warn">Review</span>'
                : "") +
            "</li>",
        )
        .join("") +
      "</ul>"
    );
  }
  const upcoming = () => activities.find((a) => !done(a)) || activities[0];
  function dayStudy() {
    const now = new Date(),
      units = activities.filter((a) => !done(a));
    const pool = stats().review.length
      ? stats().review
      : units.length
        ? units
        : activities;
    const day = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000,
    );
    return pool[day % pool.length];
  }
  function home() {
    const s = stats(),
      last = activityIndex.get(state.last),
      go = last && !done(last) ? last : upcoming(),
      daily = dayStudy();
    main.innerHTML =
      '<section class="hero"><div class="hero-text"><span class="eyebrow">SUP-2027 · Academy 2.0</span><h1>Apple Device Support</h1><p>' +
      escape(
        go
          ? (last && !done(last) ? "Continue studying" : "Next activity") +
              " · " +
              go.title
          : "Explore your curriculum.",
      ) +
      "</p>" +
      (go
        ? anchor(
            "activity",
            go.id,
            last && !done(last) ? "Resume activity →" : "Open activity →",
            "btn",
          )
        : "") +
      '</div><div class="blueprint" aria-hidden="true"><div class="devices"><div class="desktop-art"><div class="screen-art"><i></i><i></i><i></i><i></i><i></i></div></div><div class="tablet-art"></div><div class="phone-art"></div></div></div></section>' +
      band(
        "Your study desk",
        anchor("progress", null, "View progress →", "text-link"),
      ) +
      '<div class="cards">' +
      '<div class="card"><span class="glyph" aria-hidden="true">◫</span><h3>Curriculum map</h3><p>' +
      modules.length +
      " modules and " +
      objectives.length +
      ' mapped objectives. Open a module to study and practice.</p><div class="card-foot">' +
      anchor("curriculum", null, "Explore curriculum →") +
      "</div></div>" +
      '<div class="card"><span class="glyph warm" aria-hidden="true">◴</span><h3>Today’s practice</h3><p>' +
      escape(daily?.title || "Browse the practice activities.") +
      '</p><div class="card-foot">' +
      (daily ? anchor("activity", daily.id, "Start practice →") : "") +
      "</div></div>" +
      '<div class="card"><span class="glyph green" aria-hidden="true">↺</span><h3>Targeted review</h3><p>' +
      escape(
        s.review.length
          ? s.review.length + " activities are ready to revisit."
          : "Missed questions and self-marked activities appear here.",
      ) +
      '</p><div class="card-foot">' +
      anchor("review", null, "Open review →") +
      "</div></div></div>" +
      band("Your progress") +
      '<div class="panel"><div class="mini">' +
      [
        ["Completed", s.n + " / " + activities.length],
        ["Total completion", pct(s.n, activities.length) + "%"],
        ["Mastery ratings", s.rated.length],
      ]
        .map(
          ([l, n]) =>
            '<div class="stat"><strong>' +
            escape(n) +
            "</strong><small>" +
            escape(l) +
            "</small></div>",
        )
        .join("") +
      "</div>" +
      meter(s.n, activities.length, "Activity completion") +
      "</div>";
  }
  function moduleCard(m) {
    const list = forModule(m),
      n = countDone(list);
    return (
      '<article class="card"><h3>' +
      anchor("module", m.id, m.title) +
      "</h3><p>" +
      escape(m.summary || "") +
      '</p><div class="card-foot"><span class="meta">' +
      (list.length
        ? n + " / " + list.length + " activities completed"
        : "Reading") +
      "</span></div></article>"
    );
  }
  function moduleList(q = "") {
    const filtered = modules.filter((m) =>
      (
        m.title +
        " " +
        (m.summary || "") +
        " " +
        (m.officialTitle || "") +
        " " +
        (m.section || "") +
        " " +
        m.id
      )
        .toLowerCase()
        .includes(q),
    );
    const chapters = groupBy(filtered, (m) => m.section || "Study modules");
    return (
      [...chapters]
        .map(
          ([chapter, list]) =>
            '<section class="chapter"><h2>' +
            escape(chapter) +
            '</h2><div class="cards">' +
            list.map(moduleCard).join("") +
            "</div></section>",
        )
        .join("") || "<p>No matching modules.</p>"
    );
  }
  const scopeText = () =>
    typeof app.scope === "string" ? app.scope : app.scope?.text || "";
  function mappedObjective(o) {
    const lessons = (lessonsForObjective.get(String(o.id)) || []).map(
      (x) => x.m,
    );
    const drills = (mappedExercises.get(String(o.id)) || []).map((x) => x.a);
    const mapped = drills.length
      ? "<details><summary>Practice this objective (" +
        drills.length +
        ")</summary>" +
        rows(drills) +
        "</details>"
      : "";
    return (
      '<div class="objective"><h4>' +
      escape(o.title) +
      '</h4><p class="meta">' +
      (lessons.length
        ? lessons.map((m) => anchor("module", m.id, m.title)).join(" · ")
        : "") +
      (drills.length
        ? " · " +
          drills.length +
          " practice " +
          (drills.length === 1 ? "activity" : "activities")
        : " · Reading only") +
      "</p>" +
      sources(o.refs) +
      mapped +
      "</div>"
    );
  }
  function curriculum() {
    main.innerHTML =
      pageHead("Curriculum map", scopeText()) +
      '<div class="action-row curriculum-tabs" aria-label="Curriculum view"><button id="modules-tab" aria-pressed="true">Study modules (' +
      modules.length +
      ')</button><button id="objectives-tab" aria-pressed="false">Exam objectives (' +
      objectives.length +
      ")</button></div>" +
      '<section id="module-view"><label>Find a module<input type="search" class="field wide" id="module-find" placeholder="Search study modules"></label><div id="module-results" class="module-grid">' +
      moduleList() +
      "</div></section>" +
      '<section id="objective-view" hidden><label class="wide">Find an objective<input class="field wide" id="obj-find" type="search" placeholder="Search by objective or topic"></label><div id="obj-results" style="margin-top:14px"></div></section>';
    document.querySelector("#module-find").oninput = (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelector("#module-results").innerHTML = moduleList(q);
    };
    function toggle(objective) {
      document.querySelector("#objective-view").hidden = !objective;
      document.querySelector("#module-view").hidden = objective;
      document
        .querySelector("#objectives-tab")
        .setAttribute("aria-pressed", String(objective));
      document
        .querySelector("#modules-tab")
        .setAttribute("aria-pressed", String(!objective));
    }
    document.querySelector("#modules-tab").onclick = () => toggle(false);
    document.querySelector("#objectives-tab").onclick = () => toggle(true);
    const groups = groupBy(objectives, (o) => o.section || "Course objectives");
    function show(q) {
      const result = [];
      for (const [section, all] of groups) {
        const keep = all.filter((o) =>
          (o.title + " " + section + " " + o.id).toLowerCase().includes(q),
        );
        if (keep.length)
          result.push(
            '<details class="ref-group" ' +
              (q ? "open" : "") +
              "><summary>" +
              escape(section) +
              ' <span class="pill">' +
              keep.length +
              "</span></summary>" +
              keep.map(mappedObjective).join("") +
              "</details>",
          );
      }
      document.querySelector("#obj-results").innerHTML =
        result.join("") || "<p>No matching objectives.</p>";
    }
    show("");
    document.querySelector("#obj-find").oninput = (e) =>
      show(e.target.value.trim().toLowerCase());
  }
  function topicReadings(topics) {
    if (!topics?.length) return "";
    return (
      "<section><details><summary>Apple topic readings (" +
      topics.length +
      ')</summary><ul class="list">' +
      topics
        .map(
          (t) =>
            "<li>" +
            (safeUrl(t.url)
              ? '<a href="' +
                escape(t.url) +
                '" target="_blank" rel="noopener">' +
                escape(t.title) +
                "</a>"
              : escape(t.title)) +
            (t.refs?.length
              ? "<details><summary>Supporting references</summary>" +
                sources(t.refs) +
                "</details>"
              : "") +
            "</li>",
        )
        .join("") +
      "</ul></details></section>"
    );
  }
  function guideNotes(m) {
    if (!m.fieldNotes?.length) return "";
    return (
      "<section><h3>From the linked guides</h3>" +
      m.fieldNotes
        .map(
          (n, i) =>
            '<details class="guide-note" id="field-note-' +
            i +
            '"><summary>' +
            escape(n.title) +
            "</summary>" +
            textBlocks(n.detail) +
            (n.practice
              ? '<div class="evidence"><h4>Evidence check</h4>' +
                textBlocks(n.practice) +
                "</div>"
              : "") +
            sources(n.refs) +
            "</details>",
        )
        .join("") +
      "</section>"
    );
  }
  function modulePage(m) {
    const visuals = (m.visual || [])
      .map(
        (v) =>
          "<li><strong>" +
          escape(v.title || "") +
          "</strong><span>" +
          escape(v.text ?? v) +
          "</span></li>",
      )
      .join("");
    const objs = (m.objectives || [])
      .map((id) => objectiveIndex.get(String(id)))
      .filter(Boolean);
    main.innerHTML =
      '<div class="bread">' +
      anchor("curriculum", null, "← Curriculum") +
      "</div>" +
      pageHead(m.title, m.summary, m.section || "Study module") +
      '<article class="lesson">' +
      (m.lesson
        ? "<section><h2>Overview</h2>" + textBlocks(m.lesson) + "</section>"
        : "") +
      (m.example
        ? "<section><h3>At the help desk</h3>" +
          textBlocks(m.example) +
          "</section>"
        : "") +
      (visuals
        ? "<section><h3>" +
          escape(m.visualTitle || "Working through the problem") +
          '</h3><ol class="steps">' +
          visuals +
          "</ol></section>"
        : "") +
      (m.expert
        ? '<section class="expert"><h3>Expert Corner</h3>' +
          textBlocks(m.expert) +
          "</section>"
        : "") +
      (objs.length
        ? "<section><details><summary>Mapped objectives (" +
          objs.length +
          ")</summary><ul>" +
          objs.map((o) => "<li>" + escape(o.title) + "</li>").join("") +
          "</ul></details></section>"
        : "") +
      guideNotes(m) +
      "<section><h3>Module reading list</h3>" +
      anchor("references", m.id, "Open mapped readings →", "btn") +
      "</section>" +
      topicReadings(m.topics) +
      (m.refs?.length
        ? "<section><h3>Read at Apple</h3>" +
          (m.officialTitle
            ? '<p class="meta">Course article · ' +
              escape(m.officialTitle) +
              "</p>"
            : "") +
          sources(m.refs) +
          "</section>"
        : "") +
      "</article>" +
      (forModule(m).length
        ? band("Practice this module") +
          '<div class="panel">' +
          rows(forModule(m)) +
          "</div>"
        : "");
  }
  function practice(review = false) {
    const filter = (arr, format, unit, q) =>
      arr.filter(
        (a) =>
          (!format || a.kind === format) &&
          (!unit || String(a.module) === unit) &&
          (!q ||
            (
              a.title +
              " " +
              a.prompt +
              " " +
              (moduleIndex.get(String(a.module))?.title || "")
            )
              .toLowerCase()
              .includes(q)),
      );
    const base = review ? stats().review : activities;
    main.innerHTML =
      pageHead(
        review ? "Targeted review" : "Practice library",
        review
          ? "Revisit missed answers and the activities you marked for more practice."
          : "Choose a topic or question format. Each activity opens on its own.",
      ) +
      (review
        ? ""
        : '<div class="controls"><label>Search<input class="field" id="a-query" type="search" placeholder="Find an activity"></label><label>Format<select id="a-kind"><option value="">All formats</option>' +
          Object.entries(kinds)
            .map(([k, v]) => '<option value="' + k + '">' + v + "</option>")
            .join("") +
          '</select></label><label>Module<select id="a-module"><option value="">All modules</option>' +
          modules
            .map(
              (m) =>
                '<option value="' +
                escape(m.id) +
                '">' +
                escape(m.title) +
                "</option>",
            )
            .join("") +
          "</select></label></div>") +
      '<div class="panel"><div id="a-results"></div></div>';
    function show() {
      const list = review
        ? base
        : filter(
            base,
            document.querySelector("#a-kind").value,
            document.querySelector("#a-module").value,
            document.querySelector("#a-query").value.toLowerCase().trim(),
          );
      document.querySelector("#a-results").innerHTML =
        review && !list.length
          ? '<h2 class="compact-title">Your review list is clear</h2><p>' +
            anchor("practice", null, "Explore practice activities →") +
            "</p>"
          : '<p class="meta">' +
            list.length +
            " " +
            (list.length === 1 ? "activity" : "activities") +
            "</p>" +
            rows(list.slice(0, view.limit)) +
            (list.length > view.limit
              ? '<button id="a-more">Show more activities</button>'
              : "");
      const more = document.querySelector("#a-more");
      if (more)
        more.onclick = () => {
          view.limit += 40;
          show();
        };
    }
    show();
    main.querySelectorAll(".controls input,.controls select").forEach(
      (el) =>
        (el.oninput = () => {
          view.limit = 40;
          show();
        }),
    );
  }
  function scramble(array, seed) {
    const result = [...array];
    let n = [...String(seed)].reduce(
      (v, c) => (v * 31 + c.charCodeAt(0)) >>> 0,
      17,
    );
    for (let i = result.length - 1; i > 0; i--) {
      n = (Math.imul(1664525, n) + 1013904223) >>> 0;
      const j = n % (i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    if (result.length > 1 && result.every((x, i) => x === array[i]))
      result.push(result.shift());
    return result;
  }
  const selfKind = (a) =>
    !a.stages?.length &&
    (["short", "lab", "flashcard"].includes(a.kind) ||
      ((a.kind === "ticket" || a.kind === "fill") && a.answer == null));
  const keyFor = (a) => {
    if (a.kind === "match") return (a.pairs || []).map((_, i) => i);
    if (a.kind === "sequence")
      return a.answer || (a.options || []).map((_, i) => i);
    return a.answer;
  };
  function answerForm(a, val) {
    const options =
      a.options || (a.kind === "boolean" ? ["True", "False"] : []);
    if (
      ["choice", "boolean", "multi"].includes(a.kind) ||
      (a.kind === "ticket" && options.length)
    ) {
      const checkbox = a.kind === "multi";
      return (
        '<fieldset class="choices"><legend class="sr">' +
        (checkbox ? "Select all that apply" : "Choose one answer") +
        "</legend>" +
        options
          .map(
            (v, i) =>
              '<label class="option"><input type="' +
              (checkbox ? "checkbox" : "radio") +
              '" name="response" value="' +
              i +
              '" ' +
              ((checkbox ? Array.isArray(val) && val.includes(i) : val === i)
                ? "checked"
                : "") +
              "><span>" +
              escape(v) +
              "</span></label>",
          )
          .join("") +
        "</fieldset>"
      );
    }
    if (a.kind === "match" || a.kind === "sequence") {
      const match = a.kind === "match",
        items = match ? (a.pairs || []).map((p) => p[1]) : options;
      const order = scramble(
        items.map((_, i) => i),
        a.id,
      );
      const letter = (position) => String.fromCharCode(65 + position);
      const menu =
        '<ol type="A" class="word-bank">' +
        order.map((j) => "<li>" + escape(items[j]) + "</li>").join("") +
        "</ol>";
      return (
        '<fieldset class="choices"><legend>' +
        (match
          ? "Choose the matching term for each item."
          : "Choose one step for each position.") +
        "</legend>" +
        menu +
        items
          .map(
            (_, i) =>
              '<label class="match-row"><span>' +
              escape(match ? a.pairs[i][0] : "Step " + (i + 1)) +
              '</span><select name="response" data-slot="' +
              i +
              '"><option value="">Choose…</option>' +
              order
                .map(
                  (j, position) =>
                    '<option value="' +
                    j +
                    '" ' +
                    (Array.isArray(val) && val[i] === j ? "selected" : "") +
                    ">" +
                    letter(position) +
                    "</option>",
                )
                .join("") +
              "</select></label>",
          )
          .join("") +
        "</fieldset>"
      );
    }
    const props =
      ' name="response" aria-label="Your answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"';
    if (a.kind === "fill")
      return (
        '<label class="wide">Your answer<input type="text" class="field wide"' +
        props +
        ' value="' +
        escape(typeof val === "string" ? val : "") +
        '"></label>'
      );
    if (a.kind === "flashcard") return "";
    return (
      '<label class="wide">' +
      (a.kind === "lab" ? "Your observations" : "Your response") +
      "<textarea" +
      props +
      ">" +
      escape(typeof val === "string" ? val : "") +
      "</textarea></label>"
    );
  }
  function formValue(root) {
    const nodes = [...root.querySelectorAll("[name=response]")];
    if (!nodes.length) return null;
    const first = nodes[0];
    if (first.tagName === "SELECT")
      return nodes.map((s) => (s.value === "" ? -1 : Number(s.value)));
    if (first.type === "checkbox")
      return nodes.filter((n) => n.checked).map((n) => Number(n.value));
    if (first.type === "radio") {
      const selected = nodes.find((n) => n.checked);
      return selected ? Number(selected.value) : null;
    }
    return first.value;
  }
  const norm = (v) =>
    String(v).normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
  const isEmpty = (v) =>
    v == null ||
    (typeof v === "string" && !v.trim()) ||
    (Array.isArray(v) && (!v.length || v.includes(-1)));
  function correct(a, val) {
    const ans = keyFor(a);
    if (a.kind === "fill")
      return (Array.isArray(ans) ? ans : [ans]).some(
        (x) => norm(x) === norm(val),
      );
    if (a.kind === "multi")
      return (
        Array.isArray(ans) &&
        val.length === ans.length &&
        ans.every((x) => val.includes(x))
      );
    if (a.kind === "match" || a.kind === "sequence")
      return (
        Array.isArray(ans) &&
        val.length === ans.length &&
        ans.every((x, i) => x === val[i])
      );
    return typeof ans === "boolean" ? Number(!ans) === val : ans === val;
  }
  function correctText(a) {
    const key = keyFor(a),
      options = a.options || (a.kind === "boolean" ? ["True", "False"] : []);
    if (a.kind === "match")
      return (a.pairs || []).map((pair) => pair.join(" → ")).join(" · ");
    if (a.kind === "fill") return Array.isArray(key) ? key.join(" / ") : key;
    if (Array.isArray(key))
      return key
        .map((i) => options[i])
        .join(a.kind === "sequence" ? " → " : " · ");
    return options[typeof key === "boolean" ? Number(!key) : key];
  }
  function detailsFor(a) {
    const rationale = a.rationale || a.explanation || "";
    const explanation = a.explanations?.length
      ? "<details><summary>Why each option fits or misses</summary><ul>" +
        a.explanations
          .map(
            (e, i) =>
              "<li>" +
              (a.options?.[i]
                ? "<strong>" + escape(a.options[i]) + ". </strong>"
                : "") +
              escape(e) +
              "</li>",
          )
          .join("") +
        "</ul></details>"
      : "";
    return (
      textBlocks(rationale) +
      explanation +
      (a.memory
        ? "<p><strong>Memory cue</strong> · " + escape(a.memory) + "</p>"
        : "") +
      sources(a.refs)
    );
  }
  function feedback(content, style = "") {
    const area = document.querySelector("#response-feedback");
    if (!area) return;
    area.innerHTML =
      '<div class="feedback ' + style + '">' + content + "</div>";
    area.hidden = false;
    area.focus({ preventScroll: true });
  }
  function setGrade(a, pass) {
    saveChanges((s) => {
      if (!selfKind(a) && !has(s.first, a.id)) s.first[a.id] = pass;
      s.attempts[a.id] = (s.attempts[a.id] || 0) + 1;
      s.review[a.id] = !pass;
      if (pass) s.done[a.id] = true;
    });
    const stat = document.querySelector("#activity-state");
    if (stat) stat.textContent = done(a) ? "Completed" : "In progress";
    const btn = document.querySelector("#review-toggle");
    if (btn)
      btn.textContent = state.review[a.id]
        ? "Remove from review"
        : "Add to review";
  }
  function ticket(a) {
    const shell = document.querySelector("#exercise"),
      n = state.stage[a.id] || 0,
      total = a.stages.length;
    if (n >= total) {
      shell.innerHTML =
        '<div class="feedback right"><h3>Case resolved</h3>' +
        detailsFor(a) +
        '</div><div class="action-row"><button id="restart-case">Practice case again</button></div>';
      document.querySelector("#restart-case").onclick = () => {
        saveChanges((s) => {
          s.stage[a.id] = 0;
        });
        ticket(a);
      };
      return;
    }
    const stage = a.stages[n];
    shell.innerHTML =
      '<span class="pill">Decision ' +
      (n + 1) +
      " of " +
      total +
      '</span><p class="prompt">' +
      escape(stage.prompt) +
      "</p>" +
      answerForm({ ...stage, kind: "choice" }, null) +
      '<div class="action-row"><button class="primary" id="check">Check decision</button></div><div tabindex="-1" aria-live="polite" id="response-feedback" hidden></div>';
    const check = document.querySelector("#check");
    check.onclick = () => {
      const value = formValue(shell);
      if (isEmpty(value)) {
        feedback("<p>Choose a response first.</p>");
        return;
      }
      const pass = value === stage.answer;
      if (!pass) {
        setGrade(a, false);
        feedback(
          "<h3>Try another approach</h3>" +
            textBlocks(
              stage.explanations?.[value] ||
                "Review the evidence and choose again.",
            ),
          "wrong",
        );
        return;
      }
      saveChanges((s) => {
        s.stage[a.id] = n + 1;
      });
      if (n + 1 === total) setGrade(a, true);
      check.disabled = true;
      shell
        .querySelectorAll("[name=response]")
        .forEach((i) => (i.disabled = true));
      feedback(
        "<h3>Decision confirmed</h3>" +
          textBlocks(stage.explanations?.[value]) +
          '<button class="primary" id="advance-stage">' +
          (n + 1 === total ? "See case summary" : "Continue case →") +
          "</button>",
        "right",
      );
      document.querySelector("#advance-stage").onclick = () => ticket(a);
    };
  }
  function exercise(a) {
    const shell = document.querySelector("#exercise");
    if (a.stages?.length) {
      ticket(a);
      return;
    }
    const self = selfKind(a),
      flash = a.kind === "flashcard";
    shell.innerHTML =
      answerForm(a, state.answers[a.id]) +
      '<div class="action-row"><button class="primary" id="check">' +
      (flash
        ? "Reveal answer"
        : self
          ? "Compare with guidance"
          : "Check answer") +
      '</button></div><div tabindex="-1" aria-live="polite" id="response-feedback" hidden></div>';
    const editor = shell.querySelectorAll("[name=response]"),
      check = document.querySelector("#check");
    editor.forEach((el) =>
      el.addEventListener("input", () => {
        const val = formValue(shell);
        if (val != null) saveChanges((s) => (s.answers[a.id] = val));
        document.querySelector("#response-feedback").hidden = true;
        check.disabled = false;
      }),
    );
    check.onclick = () => {
      const val = formValue(shell);
      if (!self && isEmpty(val)) {
        feedback("<p>Complete your answer first.</p>");
        return;
      }
      if (
        (a.kind === "sequence" || a.kind === "match") &&
        new Set(val).size !== val.length
      ) {
        feedback("<p>Use each option once.</p>");
        return;
      }
      if (self) {
        feedback(
          "<h3>" +
            (flash ? "Answer" : "Compare your reasoning") +
            "</h3>" +
            (flash ? "<p><strong>" + escape(a.prompt) + "</strong></p>" : "") +
            detailsFor(a) +
            '<div class="action-row"><button class="primary" id="self-pass">Got it</button><button id="self-miss">Practice again</button></div>',
          "",
        );
        function rate(pass) {
          setGrade(a, pass);
          check.disabled = true;
          feedback(
            "<h3>" +
              (pass ? "Completed" : "Added to review") +
              "</h3>" +
              detailsFor(a),
            pass ? "right" : "wrong",
          );
        }
        document.querySelector("#self-pass").onclick = () => rate(true);
        document.querySelector("#self-miss").onclick = () => rate(false);
        return;
      }
      const pass = correct(a, val);
      setGrade(a, pass);
      check.disabled = true;
      feedback(
        "<h3>" +
          (pass ? "Correct" : "Added to review") +
          "</h3>" +
          (!pass
            ? "<p><strong>Answer</strong> · " + escape(correctText(a)) + "</p>"
            : "") +
          detailsFor(a),
        pass ? "right" : "wrong",
      );
    };
  }
  function activity(a) {
    const mod = moduleIndex.get(String(a.module));
    saveChanges((s) => (s.last = String(a.id)));
    const currentPool =
      view.context === "review"
        ? stats().review
        : forModule(mod || { id: a.module });
    const index = currentPool.findIndex((x) => String(x.id) === String(a.id));
    const next = currentPool[index + 1];
    main.innerHTML =
      '<div class="bread">' +
      (view.context === "review"
        ? anchor("review", null, "← Targeted review")
        : mod
          ? anchor("module", mod.id, "← " + mod.title)
          : anchor("practice", null, "← Practice library")) +
      "</div>" +
      pageHead(
        a.kind === "flashcard" && a.title === a.prompt
          ? "Recall practice"
          : a.title,
        "",
        kinds[a.kind] || a.kind,
      ) +
      '<article class="activity-box"><div class="itemrow"><span class="meta">' +
      escape(mod?.title || "Training activity") +
      '</span><span id="activity-state" class="pill">' +
      (done(a) ? "Completed" : "In progress") +
      '</span></div><p class="prompt" style="margin-top:16px">' +
      escape(a.prompt) +
      '</p><div id="exercise"></div>' +
      '<details class="note" ' +
      (state.notes[a.id] ? "open" : "") +
      '><summary>My study notes</summary><textarea id="user-note" aria-label="Study notes">' +
      escape(state.notes[a.id] || "") +
      "</textarea></details>" +
      '<div class="controls"><label>Self-assessed mastery<select id="rating">' +
      levels
        .map(
          (l, i) =>
            '<option value="' +
            i +
            '" ' +
            (Number(state.mastery[a.id] || 0) === i ? "selected" : "") +
            ">" +
            i +
            " · " +
            l +
            "</option>",
        )
        .join("") +
      '</select></label><button id="review-toggle">' +
      (state.review[a.id] ? "Remove from review" : "Add to review") +
      '</button></div></article><div class="action-row">' +
      (next
        ? anchor("activity", next.id, "Next activity →", "btn")
        : anchor(
            view.context === "review" ? "review" : "practice",
            null,
            view.context === "review"
              ? "Return to review"
              : "Return to practice",
            "btn",
          )) +
      "</div>";
    exercise(a);
    document.querySelector("#user-note").oninput = (e) =>
      saveChanges((s) => (s.notes[a.id] = e.target.value));
    document.querySelector("#rating").onchange = (e) =>
      saveChanges((s) => (s.mastery[a.id] = Number(e.target.value)));
    document.querySelector("#review-toggle").onclick = (e) => {
      saveChanges((s) => (s.review[a.id] = !s.review[a.id]));
      e.target.textContent = state.review[a.id]
        ? "Remove from review"
        : "Add to review";
    };
  }
  const rawParent = (r) => (r.parent == null ? "" : String(r.parent));
  // Sever one edge in any primary-parent cycle so every source has a browsable root.
  const primary = new Map(references.map((r) => [String(r.id), rawParent(r)])),
    visited = new Set();
  for (const r of references) {
    let id = String(r.id);
    const trail = [],
      indexes = new Map();
    while (refIndex.has(id) && !visited.has(id)) {
      if (indexes.has(id)) {
        const cut = trail.slice(indexes.get(id)).sort()[0];
        primary.set(cut, "");
        break;
      }
      indexes.set(id, trail.length);
      trail.push(id);
      id = primary.get(id);
    }
    trail.forEach((v) => visited.add(v));
  }
  const parentKey = (r) => primary.get(String(r.id));
  const childEntries = groupBy(
    references.flatMap((r) =>
      [...new Set([rawParent(r), ...(r.parents || []).map(String)])]
        .filter((id) => id && id !== String(r.id) && refIndex.has(id))
        .map((parent) => ({ parent, r })),
    ),
    (x) => x.parent,
  );
  const roots = references.filter((r) => !refIndex.has(parentKey(r)));
  const children = groupBy(
    references.filter((r) => refIndex.has(parentKey(r))),
    parentKey,
  );
  const sections = groupBy(roots, (r) => r.section || "Apple documentation");
  const lineage = (r) => {
    const names = [],
      visited = new Set([String(r.id)]);
    let p = refIndex.get(parentKey(r));
    while (p && !visited.has(String(p.id))) {
      names.unshift(p.title);
      visited.add(String(p.id));
      p = refIndex.get(parentKey(p));
    }
    return names;
  };
  const pathText = (r) =>
    Array.isArray(r.path) && r.path.length
      ? r.path.join(" › ")
      : lineage(r).join(" › ");
  const sourceRow = (r) =>
    "<li>" +
    anchor("reference", r.id, r.title, "row-title") +
    (r.status === "unavailable"
      ? ' <span class="pill warn">Unavailable at audit</span>'
      : "") +
    "</li>";
  const usageByRef = new Map();
  function mapUsage(item, ids, note = null) {
    const moduleId = String(item.id);
    for (const entry of ids || []) {
      const ref =
        refIndex.get(String(entry)) ||
        refByUrl.get(typeof entry === "object" ? entry.url : entry);
      if (!ref) continue;
      const key = String(ref.id);
      if (!usageByRef.has(key))
        usageByRef.set(key, { modules: new Set(), notes: new Map() });
      const usage = usageByRef.get(key);
      usage.modules.add(moduleId);
      if (note != null)
        usage.notes.set(moduleId + "/" + note, {
          moduleId,
          index: note,
          title: item.fieldNotes[note].title,
        });
    }
  }
  for (const m of modules) {
    mapUsage(m, m.refs);
    (m.topics || []).forEach((t) => mapUsage(m, [t.url, ...(t.refs || [])]));
    (m.fieldNotes || []).forEach((n, i) => mapUsage(m, n.refs, i));
    (m.objectives || []).forEach((id) =>
      mapUsage(m, objectiveIndex.get(String(id))?.refs),
    );
    forModule(m).forEach((a) => mapUsage(m, a.refs));
  }
  for (const r of references)
    for (const id of r.modules || []) {
      const m = moduleIndex.get(String(id));
      if (m) mapUsage(m, [r.id]);
    }
  const statusText = (r) =>
    ({
      opened: "Source retrieved",
      provider: "Exam provider resource",
      linked: "Linked resource · content unverified",
      unavailable: "Unavailable when checked",
      blocked: "Unavailable when checked",
    })[r.status] || r.status;
  function referenceDetail(r) {
    const usage = usageByRef.get(String(r.id)),
      mapped = usage ? [...usage.modules] : [],
      notes = usage ? [...usage.notes.values()] : [];
    const goals = (r.studyPoints || [])
      .map(
        (point) =>
          "<li>" +
          (safeUrl(point.url)
            ? '<a href="' +
              escape(point.url) +
              '" rel="noopener" target="_blank">' +
              escape(point.title) +
              "</a>"
            : escape(point.title || point)) +
          "</li>",
      )
      .join("");
    const myReading =
      '<section class="panel"><h2>My reading record</h2><div class="action-row"><button id="read-toggle" aria-pressed="' +
      !!state.read[r.id] +
      '">' +
      (state.read[r.id] ? "Reviewed ✓" : "Mark reading reviewed") +
      '</button></div><label for="read-note">Private reading notes</label><textarea id="read-note" spellcheck="true">' +
      escape(state.readNotes[r.id] || "") +
      '</textarea><p class="meta">Saved in this browser and included in your progress backup.</p></section>';
    const parentKeys = [
      ...new Set([rawParent(r), ...(r.parents || []).map(String)]),
    ].filter((id) => id !== String(r.id) && refIndex.has(id));
    const kids = (childEntries.get(String(r.id)) || []).map((v) => v.r);
    main.innerHTML =
      '<div class="bread">' +
      anchor("references", null, "← Reference library") +
      "</div>" +
      pageHead(r.title, pathText(r), r.section || "Apple reference") +
      '<section class="panel"><h2>Source document</h2>' +
      (safeUrl(r.url)
        ? '<a class="btn primary" href="' +
          escape(r.url) +
          '" target="_blank" rel="noopener">Open source document ↗</a>'
        : "") +
      '<div class="audit-tags">' +
      (r.section ? '<span class="pill">' + escape(r.section) + "</span>" : "") +
      (r.depth != null
        ? '<span class="pill">Link depth ' + escape(r.depth) + "</span>"
        : "") +
      (r.status
        ? '<span class="pill">' + escape(statusText(r)) + "</span>"
        : "") +
      (notes.length
        ? '<span class="pill good">Used in a study note</span>'
        : "") +
      "</div>" +
      (r.sectionCount
        ? '<p class="meta">Full reading · ' +
          escape(r.sectionCount) +
          " source " +
          (r.sectionCount === 1 ? "section" : "sections") +
          ". The Apple document contains the complete reading.</p>"
        : "") +
      (r.auditNote ? '<p class="meta">' + escape(r.auditNote) + "</p>" : "") +
      (goals ? "<h3>Sections to study</h3><ul>" + goals + "</ul>" : "") +
      (r.readingTask
        ? '<section class="expert"><h3>Reading exercise · ' +
          escape(r.readingTask.title) +
          "</h3>" +
          textBlocks(r.readingTask.prompt) +
          "</section>"
        : "") +
      (mapped.length
        ? '<p><strong>Mapped modules</strong></p><div class="source-links">' +
          mapped
            .map((id) => anchor("module", id, moduleIndex.get(id).title))
            .join("") +
          "</div>"
        : "") +
      (notes.length
        ? '<h3 style="margin-top:18px">Related study notes</h3><ul class="list">' +
          notes
            .map(
              (n) =>
                "<li>" +
                anchor("reading", n.moduleId + "/" + n.index, n.title) +
                "</li>",
            )
            .join("") +
          "</ul>"
        : "") +
      (parentKeys.length
        ? "<details><summary>Linked from " +
          parentKeys.length +
          " " +
          (parentKeys.length === 1 ? "page" : "pages") +
          '</summary><ul class="list">' +
          parentKeys.map((id) => sourceRow(refIndex.get(id))).join("") +
          "</ul></details>"
        : "") +
      "</section>" +
      myReading +
      (kids.length
        ? band("Linked pages") +
          '<div class="panel">' +
          (kids.length > 20
            ? [
                ...groupBy(
                  kids,
                  (child) =>
                    child.path?.join(" › ") ||
                    child.section ||
                    "Supporting documents",
                ),
              ]
                .map(
                  ([name, items]) =>
                    "<details><summary>" +
                    escape(name) +
                    " (" +
                    items.length +
                    ')</summary><ul class="list">' +
                    items.map(sourceRow).join("") +
                    "</ul></details>",
                )
                .join("")
            : '<ul class="list">' + kids.map(sourceRow).join("") + "</ul>") +
          "</div>"
        : "");
    document.querySelector("#read-toggle").onclick = (e) => {
      saveChanges((s) => (s.read[r.id] = !s.read[r.id]));
      e.target.textContent = state.read[r.id]
        ? "Reviewed ✓"
        : "Mark reading reviewed";
      e.target.setAttribute("aria-pressed", String(!!state.read[r.id]));
    };
    document.querySelector("#read-note").oninput = (e) =>
      saveChanges((s) => (s.readNotes[r.id] = e.target.value));
  }
  function referencePage() {
    const matches = references.map((r) => ({ r, trail: lineage(r) }));
    const counts = app.referenceStats || {},
      opened = references.filter((r) => r.status === "opened").length,
      reviewed = [...usageByRef.values()].filter((v) => v.notes.size).length,
      linked = references.filter((r) => r.status === "linked").length;
    const depthTable = Object.entries(counts.depths || {}).sort(
      (a, b) => Number(a[0]) - Number(b[0]),
    );
    const depthReport = depthTable.length
      ? '<details class="ref-group"><summary>How far the readings go · ' +
        escape(counts.maxDepth) +
        ' levels</summary><p>Level 0 contains course-assigned readings and Platform Support guide pages. Each higher level is one more link on the shortest recorded route to a distinct source.</p><table class="depth-table"><thead><tr><th scope="col">Link level</th><th scope="col">Unique sources</th></tr></thead><tbody>' +
        depthTable
          .map(
            ([d, n]) =>
              '<tr><th scope="row">' +
              escape(d) +
              "</th><td>" +
              escape(n) +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table></details>"
      : "";
    const audit =
      '<details class="ref-group"><summary>What the source inventory covers</summary>' +
      textBlocks(app.referenceScope) +
      '<p class="meta">' +
      opened +
      " sources retrieved · " +
      linked +
      " linked resources without verified article text · " +
      reviewed +
      " sources used in linked-guide notes.</p>" +
      (counts.guidePages
        ? '<p class="meta">' +
          escape(counts.guidePages) +
          " Apple Platform Support guide pages · " +
          escape(counts.maxDepth ?? "multiple") +
          " levels beyond the primary readings · " +
          references.filter((r) => r.status === "unavailable").length +
          " unavailable at audit. Use Reading level → Access exceptions to inspect them.</p>"
        : "") +
      "</details>";
    main.innerHTML =
      pageHead(
        "Reference library",
        "Browse Apple’s source documents by topic, or search a title and its parent topics.",
      ) +
      audit +
      depthReport +
      '<details class="ref-group"><summary>Follow a guided reading path</summary>' +
      (app.studyTrails || [])
        .map(
          (p) =>
            '<article class="objective"><h3>' +
            escape(p.title) +
            "</h3>" +
            textBlocks(p.scenario) +
            "<ol>" +
            p.resources
              .map(
                (id) =>
                  "<li>" +
                  anchor("reference", id, refIndex.get(id).title) +
                  "</li>",
              )
              .join("") +
            "</ol><p><strong>Try it</strong> · " +
            escape(p.prompt) +
            "</p></article>",
        )
        .join("") +
      "</details>" +
      '<p class="meta"><a href="v2/source-audit.json.gz" download>Download the source and link audit (.json.gz)</a></p>' +
      '<div class="controls"><label>Search Apple references<input type="search" class="field" id="ref-find" placeholder="Search references"></label><label>Module<select id="ref-module"><option value="">All modules</option>' +
      modules
        .map(
          (m) =>
            '<option value="' +
            escape(m.id) +
            '" ' +
            (view.id === String(m.id) ? "selected" : "") +
            ">" +
            escape(m.title) +
            "</option>",
        )
        .join("") +
      '</select></label><label>Reading level<select id="ref-tier"><option value="">Every level</option><option value="primary">Course and guide</option><option value="supporting">Supporting reading</option><option value="advanced">Deeper reference</option><option value="exception">Access exceptions</option></select></label><label>My reading<select id="read-status"><option value="">All readings</option><option value="new">To review</option><option value="read">Reviewed</option></select></label></div><div id="ref-results" style="margin-top:16px"></div>';
    const result = document.querySelector("#ref-results");

    const node = (r) => {
      const list = children.get(String(r.id)) || [];
      if (!list.length) return sourceRow(r);
      return (
        "<li>" +
        anchor("reference", r.id, r.title, "row-title") +
        '<details data-ref="' +
        escape(r.id) +
        '"><summary>' +
        list.length +
        " linked " +
        (list.length === 1 ? "reference" : "references") +
        "</summary></details></li>"
      );
    };
    const fill = (detail, items) => {
      if (detail.querySelector("ul")) return;
      const ul = document.createElement("ul");
      ul.className = "ref-tree";
      ul.innerHTML = items.map(node).join("");
      detail.append(ul);
    };
    result.addEventListener(
      "toggle",
      (e) => {
        const detail = e.target;
        if (!detail.open) return;
        if (detail.hasAttribute("data-ref"))
          fill(detail, children.get(detail.dataset.ref) || []);
        else if (detail.hasAttribute("data-section"))
          fill(detail, sections.get(detail.dataset.section) || []);
      },
      true,
    );
    function show() {
      const q = document.querySelector("#ref-find").value.toLowerCase().trim();
      const m = document.querySelector("#ref-module").value,
        status = document.querySelector("#read-status").value,
        tier = document.querySelector("#ref-tier").value;
      const tierOf = (r) =>
        r.kind === "course-article" ||
        r.kind === "course-reference" ||
        r.depth === 0
          ? "primary"
          : r.depth === 1
            ? "supporting"
            : "advanced";
      if (!q && !m && !status && !tier) {
        result.innerHTML =
          '<p class="meta">' +
          references.length +
          " reference entries</p>" +
          [...sections]
            .map(
              ([s, items]) =>
                '<details class="ref-group" data-section="' +
                escape(s) +
                '"><summary>' +
                escape(s) +
                ' <span class="pill">' +
                items.length +
                " topics</span></summary></details>",
            )
            .join("");
        return;
      }
      const filtered = matches.filter(
        ({ r, trail }) =>
          (!tier ||
            (tier === "exception"
              ? ["unavailable", "linked"].includes(r.status)
              : tierOf(r) === tier)) &&
          (!m || usageByRef.get(String(r.id))?.modules.has(m)) &&
          (!status || Boolean(state.read[r.id]) === (status === "read")) &&
          (!q ||
            (
              r.title +
              " " +
              (r.section || "") +
              " " +
              trail.join(" ") +
              " " +
              (r.path || []).join(" ")
            )
              .toLowerCase()
              .includes(q)),
      );
      result.innerHTML =
        '<p class="meta">' +
        filtered.length +
        ' matches</p><div class="panel"><ul class="list">' +
        filtered
          .slice(0, view.limit)
          .map(
            ({ r, trail }) =>
              "<li>" +
              anchor("reference", r.id, r.title, "row-title") +
              '<div class="meta">' +
              escape(pathText(r) || r.section || "Apple") +
              "</div></li>",
          )
          .join("") +
        "</ul>" +
        (filtered.length > view.limit
          ? '<button id="ref-more">Show more matches</button>'
          : "") +
        "</div>";
      const more = document.querySelector("#ref-more");
      if (more)
        more.onclick = () => {
          view.limit += 40;
          show();
        };
    }
    main.querySelectorAll(".controls input,.controls select").forEach(
      (el) =>
        (el.oninput = () => {
          view.limit = 40;
          show();
        }),
    );
    show();
  }
  function exportProgress() {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            application: "Apple Device Support Training Academy",
            version: 2,
            state,
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob),
      link = document.createElement("a");
    link.href = url;
    link.download = "academy-progress-v2.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  function mergeProgress(incoming) {
    saveChanges((s) => {
      for (const id of activityIndex.keys()) {
        if (incoming.done[id]) s.done[id] = true;
        if (incoming.review[id]) s.review[id] = true;
        if (!has(s.first, id) && has(incoming.first, id))
          s.first[id] = incoming.first[id];
        for (const field of ["attempts", "stage", "mastery"])
          if (has(incoming[field], id))
            s[field][id] = Math.max(s[field][id] || 0, incoming[field][id]);
        if (!has(s.answers, id) && has(incoming.answers, id))
          s.answers[id] = incoming.answers[id];
        const note = incoming.notes[id];
        if (note && !s.notes[id]) s.notes[id] = note;
        else if (
          note &&
          s.notes[id] !== note &&
          !s.notes[id].split("\n\nImported note\n").includes(note)
        )
          s.notes[id] += "\n\nImported note\n" + note;
      }
      for (const [id, value] of Object.entries(incoming.read))
        if (value) s.read[id] = true;
      for (const [id, note] of Object.entries(incoming.readNotes)) {
        if (!s.readNotes[id]) s.readNotes[id] = note;
        else if (
          note &&
          s.readNotes[id] !== note &&
          !s.readNotes[id].split("\n\nImported note\n").includes(note)
        )
          s.readNotes[id] += "\n\nImported note\n" + note;
      }
      if (!s.last) s.last = incoming.last;
    });
  }
  const file = document.querySelector("#file-input");
  file.onchange = async () => {
    const selected = file.files[0];
    file.value = "";
    if (!selected) return;
    try {
      const data = JSON.parse(await selected.text());
      let incoming;
      if (
        data.version === 2 &&
        data.application === "Apple Device Support Training Academy"
      )
        incoming = sanitize(data.state);
      else if (!has(data, "version")) incoming = sanitize(data, true);
      else throw new Error("This backup version is unsupported.");
      mergeProgress(incoming);
      notice.textContent =
        storageWarning ||
        "Progress imported. Your saved records have been combined.";
      progress();
    } catch {
      notice.textContent =
        "Import failed. Choose a valid version 1 or version 2 Academy progress JSON backup.";
    }
  };
  function progress() {
    const s = stats();
    const original = activities.filter((a) =>
      /^(?:[0-9]|1[0-2])$/.test(String(a.id)),
    );
    const graded = Object.values(state.first),
      firstCorrect = graded.filter(Boolean).length;
    const grade =
      '<section class="panel"><h2>First-attempt accuracy</h2>' +
      (graded.length
        ? "<strong>" +
          firstCorrect +
          " / " +
          graded.length +
          " correct · " +
          pct(firstCorrect, graded.length) +
          "%</strong>" +
          meter(firstCorrect, graded.length, "First-attempt accuracy") +
          '<p class="meta">' +
          (firstCorrect === graded.length
            ? "Every first response so far was correct. Try another module to test your range."
            : firstCorrect
              ? "You’re building practical knowledge. Revisit a missed decision to strengthen your recall."
              : "Your first attempts have identified a starting point. Revisit one question in targeted review.") +
          "</p>"
        : '<p class="meta">Complete a scored activity to see your first-attempt result here.</p>') +
      '<p class="meta">Includes scored version 2 responses. Flashcard and other self-assessments count toward completion.</p></section>';
    const chart = modules
      .map((m) => {
        const list = forModule(m),
          n = countDone(list);
        return (
          '<div class="chart-row">' +
          anchor("module", m.id, m.title) +
          (list.length
            ? meter(n, list.length, m.title + " completion") +
              "<b>" +
              n +
              "/" +
              list.length +
              "</b>"
            : '<span class="meta">Reading</span><span></span>') +
          "</div>"
        );
      })
      .join("");
    const levelChart = levels
      .map((l, i) => {
        const n = activities.filter(
          (a) => (state.mastery[a.id] || 0) === i,
        ).length;
        return (
          '<div class="chart-row"><span>' +
          escape(l) +
          "</span>" +
          meter(n, activities.length, l) +
          "<b>" +
          n +
          "</b></div>"
        );
      })
      .join("");
    main.innerHTML =
      pageHead(
        "Study progress",
        "Your completion, self-assessed mastery and backup tools.",
      ) +
      '<div class="split"><div><section class="panel"><h2>Activity completion</h2><div class="mini"><div class="stat"><strong>' +
      s.n +
      " / " +
      activities.length +
      '</strong><small>All activities</small></div><div class="stat"><strong>' +
      pct(s.n, activities.length) +
      '%</strong><small>Completed</small></div><div class="stat"><strong>' +
      countDone(original) +
      " / " +
      original.length +
      "</strong><small>Original activities</small></div></div>" +
      meter(s.n, activities.length, "Overall activity completion") +
      '<hr class="divider"><h3>By module</h3>' +
      chart +
      '</section><section class="panel"><h2>Self-assessed mastery</h2>' +
      levelChart +
      "</section></div>" +
      "<div>" +
      grade +
      '<section class="panel"><h2>Reading progress</h2><p>' +
      Object.values(state.read).filter(Boolean).length +
      " source" +
      (Object.values(state.read).filter(Boolean).length === 1 ? "" : "s") +
      " reviewed · " +
      Object.values(state.readNotes).filter(Boolean).length +
      " reading notes</p>" +
      anchor("references", null, "Open reading tracker →", "btn") +
      '</section><section class="panel"><h2>Targeted review</h2><p>' +
      s.review.length +
      " " +
      (s.review.length === 1 ? "activity needs" : "activities need") +
      " another pass.</p>" +
      anchor("review", null, "Open review →", "btn") +
      '</section><section class="panel"><h2>Progress backup</h2><p class="muted">Your browser stores your notes and activity results on this device. Export a backup to move them to another browser or device.</p><div class="backup"><button id="export">Export progress</button><button id="import">Import progress</button></div><p class="meta" style="margin-top:12px">Import accepts original Academy and version 2 backups. It combines completed activities and keeps both versions of a note if they differ.</p></section></div></div>';
    document.querySelector("#export").onclick = exportProgress;
    document.querySelector("#import").onclick = () => file.click();
  }
  function renderRoute(focus = false) {
    const raw = location.hash.slice(1),
      slash = raw.indexOf("/");
    let page = slash < 0 ? raw || "home" : raw.slice(0, slash),
      id;
    try {
      id = decodeURIComponent(slash < 0 ? "" : raw.slice(slash + 1));
    } catch {
      id = "";
    }
    const prev = view.route;
    view.route = page;
    view.id = id;
    view.limit = 40;
    if (page === "activity" && prev === "review") view.context = "review";
    else if (page !== "activity") view.context = "";
    const navPage =
      {
        reading: "curriculum",
        activity: view.context === "review" ? "practice" : "practice",
        module: "curriculum",
        review: "practice",
        reference: "references",
      }[page] || page;
    for (const a of document.querySelectorAll("nav a")) {
      if (a.hash === "#" + navPage) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    const a = activityIndex.get(id),
      m = moduleIndex.get(id);
    const notePath = page === "reading" ? id.match(/^(.+)\/(\d+)$/) : null;
    const noteModule = notePath ? moduleIndex.get(notePath[1]) : null;
    if (page === "activity" && a) activity(a);
    else if (page === "module" && m) modulePage(m);
    else if (
      page === "reading" &&
      noteModule?.fieldNotes?.[Number(notePath[2])]
    )
      modulePage(noteModule);
    else if (page === "curriculum") curriculum();
    else if (page === "practice" || page === "review")
      practice(page === "review");
    else if (page === "references") referencePage();
    else if (page === "reference" && refIndex.has(id))
      referenceDetail(refIndex.get(id));
    else if (page === "progress") progress();
    else if (page === "home" || page === "content") home();
    else
      main.innerHTML =
        pageHead("Page unavailable") +
        anchor("home", null, "Return to dashboard", "btn");
    document.title =
      (main.querySelector("h1")?.textContent || "Apple Device Support") +
      " · Training Academy";
    if (notePath && noteModule) {
      const target = document.querySelector(
        "#field-note-" + Number(notePath[2]),
      );
      if (target) {
        target.open = true;
        target.scrollIntoView({ block: "start" });
        target.querySelector("summary").focus({ preventScroll: true });
        return;
      }
    }
    if (focus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  document.querySelector(".skip").onclick = (e) => {
    e.preventDefault();
    main.focus();
  };
  window.addEventListener("hashchange", () => renderRoute(true));
  window.addEventListener("storage", (e) => {
    if (e.key !== storageKey && e.key !== "academy-v1") return;
    try {
      state = readStored();
      theme();
      if (!["activity", "reference"].includes(view.route)) renderRoute();
    } catch {}
  });
  renderRoute();
})();
