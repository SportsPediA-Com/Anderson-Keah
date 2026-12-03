(function () {
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // Mobile menu
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    $all("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }); });
  }

  // Reveal on scroll
  var reveals = $all(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("in"); }); }

  // Active section in nav
  var links = $all(".navlinks a[data-sec]");
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute("data-sec")); }).filter(Boolean);
  if (secs.length && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-sec") === e.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { so.observe(s); });
  }

  // RISE AI workflow
  var AI = [
    ["Technician credentials and experience", "The learner brings certificates, licenses, training records, and descriptions of work experience, the starting point for recognizing what they already know."],
    ["Evidence and portfolio analysis", "Documents, work samples, and supervisor statements are organized into a structured portfolio so that each claim of competency is tied to evidence."],
    ["Knowledge and practical competency assessment", "The research would examine how technical knowledge and hands-on skills can be assessed consistently, through methods such as challenge exams, practical demonstrations, and structured interviews."],
    ["Engineering learning outcome mapping", "Demonstrated competencies are compared against the stated learning outcomes of specific engineering courses, recontextualizing workplace knowledge in academic terms."],
    ["Competency gap identification", "Where a technician's learning only partly meets a course's outcomes, the gap is made explicit, for example a missing theoretical foundation behind a well-practiced skill."],
    ["Faculty-validated credit recommendations", "The system would only recommend. Faculty review the evidence and mapping and make every credit decision under institutional policy."],
    ["Personalized engineering education pathways", "The result is a transparent plan showing which courses may be credited, which gaps remain, and the shortest valid path to an engineering degree."]
  ];
  var tabs = $all(".ai-steps button"), panel = document.getElementById("ai-panel");
  function showAI(i) {
    tabs.forEach(function (t, j) { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    panel.querySelector(".ai-step-n").textContent = "Step " + (i + 1) + " of 7";
    panel.querySelector(".ai-title").textContent = AI[i][0];
    panel.querySelector(".ai-text").textContent = AI[i][1];
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showAI(i); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); var n = (i + 1) % tabs.length; showAI(n); tabs[n].focus(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); var p = (i - 1 + tabs.length) % tabs.length; showAI(p); tabs[p].focus(); }
    });
  });
  if (tabs.length) showAI(0);

  // Generic chip filter
  function filterer(items, chips, attr, chipAttr, empty, limit, moreBtn) {
    var state = { f: "All", all: false };
    function update() {
      var m = items.filter(function (el) { return state.f === "All" || el.getAttribute(attr) === state.f; });
      items.forEach(function (el) { el.hidden = true; });
      m.forEach(function (el, i) { el.hidden = limit ? (!state.all && i >= limit) : false; });
      if (empty) empty.hidden = m.length > 0;
      if (moreBtn) { moreBtn.hidden = !limit || m.length <= limit; moreBtn.textContent = state.all ? "Show fewer" : "Show all " + m.length; }
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute(chipAttr) === state.f)); });
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { state.f = c.getAttribute(chipAttr); state.all = false; update(); }); });
    if (moreBtn) moreBtn.addEventListener("click", function () { state.all = !state.all; update(); });
    update();
    return function (f) { state.f = f; state.all = false; update(); };
  }
  var feed = document.getElementById("feed");
  var setFeed = feed ? filterer($all(".post", feed), $all("[data-filter]"), "data-kind", "data-filter", document.getElementById("feed-empty"), 6, document.getElementById("feed-more")) : null;
  var pl = document.getElementById("publist");
  if (pl) filterer($all(".pub", pl), $all("[data-pf]"), "data-cat", "data-pf", document.getElementById("pub-empty"), 0, null);
  $all("[data-jump]").forEach(function (a) { a.addEventListener("click", function () { if (setFeed) setFeed(a.getAttribute("data-jump")); }); });

  // Contact form confirmation
  if (/[?&]sent=1/.test(location.search)) { var ok = document.getElementById("form-ok"); if (ok) ok.hidden = false; }
})();
