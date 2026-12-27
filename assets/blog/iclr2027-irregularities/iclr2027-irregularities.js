// Two rows of buttons: categories, then the papers of the selected category. Only one case is shown.
document.addEventListener("DOMContentLoaded", function () {
  var root = document.getElementById("cases");
  var nav = document.getElementById("case-nav");
  var sections = Array.prototype.slice.call(root.querySelectorAll(".case-group"));
  // Sections with the same data-nav name share one category button.
  var groups = [];
  sections.forEach(function (sec) {
    var name = sec.getAttribute("data-nav");
    var g = groups.filter(function (x) { return x.name === name; })[0];
    if (!g) { g = { name: name, sections: [] }; groups.push(g); }
    g.sections.push(sec);
  });
  var groupOf = function (el) {
    var sec = el.closest(".case-group");
    return groups.filter(function (g) { return g.sections.indexOf(sec) >= 0; })[0];
  };
  var cats = document.createElement("div");
  var papers = document.createElement("div");
  cats.className = "case-nav-row case-nav-cats";
  papers.className = "case-nav-row case-nav-papers";
  nav.appendChild(cats);
  nav.appendChild(papers);
  root.classList.add("js-cases");

  var casesOf = function (g) {
    return [].concat.apply([], g.sections.map(function (sec) { return Array.prototype.slice.call(sec.querySelectorAll(".case-block")); }));
  };
  var current = null;
  var all = Array.prototype.slice.call(root.querySelectorAll(".case-block"));
  var pager = document.createElement("div");
  pager.className = "case-pager";

  // Previous / next paper and previous / next category, below the shown case.
  function pagerButton(row, c, cls, text) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.appendChild(document.createTextNode(text));
    b.addEventListener("click", function () {
      select(c, true);
      nav.scrollIntoView();
    });
    row.appendChild(b);
  }

  function select(caseEl, updateUrl) {
    var group = groupOf(caseEl);
    // In a merged button, show the heading of the case's own section.
    sections.forEach(function (sec) {
      sec.classList.toggle("show-heading", group.sections.length > 1 && sec.contains(caseEl));
    });
    if (current) current.classList.remove("active");
    caseEl.classList.add("active");
    current = caseEl;
    groups.forEach(function (g, i) { cats.children[i].classList.toggle("active", g === group); });
    papers.innerHTML = "";
    var others = [];
    casesOf(group).forEach(function (c) {
      if (!c.hasAttribute("data-accepted") && !c.hasAttribute("data-withdrawn-post") && !c.hasAttribute("data-representative")) {
        others.push(c);
        return;
      }
      var b = document.createElement("button");
      b.type = "button";
      var isWithdrawnPost = c.hasAttribute("data-withdrawn-post");
      b.textContent = c.getAttribute("data-label") + (isWithdrawnPost ? "*" : "");
      b.title = isWithdrawnPost ? "Withdrawn after our publication" : c.querySelector("h3, h4").textContent.replace(/#$/, "").trim();
      if (c.hasAttribute("data-accepted")) b.classList.add("accepted");
      if (isWithdrawnPost) b.classList.add("withdrawn-post");
      if (c.hasAttribute("data-representative")) b.classList.add("representative");
      if (c === caseEl) b.classList.add("active");
      b.addEventListener("click", function () { select(c, true); });
      papers.appendChild(b);
    });
    if (others.length) {
      var sel = document.createElement("select");
      sel.className = "case-nav-more";
      sel.setAttribute("aria-label", "Other submissions in " + group.name);
      var ph = document.createElement("option");
      ph.value = "";
      ph.disabled = true;
      ph.textContent = "Other submissions (" + others.length + ")";
      sel.appendChild(ph);
      others.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.getAttribute("data-label");
        sel.appendChild(opt);
      });
      if (others.indexOf(caseEl) >= 0) {
        sel.value = caseEl.id;
        sel.classList.add("active");
      } else {
        sel.value = "";
      }
      sel.addEventListener("change", function () {
        var target = document.getElementById(sel.value);
        if (target) select(target, true);
      });
      papers.appendChild(sel);
    }
    var i = all.indexOf(caseEl);
    pager.innerHTML = "";
    var paperRow = document.createElement("div");
    var catRow = document.createElement("div");
    paperRow.className = "case-pager-row";
    catRow.className = "case-pager-row case-pager-cats";
    pager.appendChild(paperRow);
    pager.appendChild(catRow);
    var label = function (c) { return c.getAttribute("data-label"); };
    // Single chevron: previous / next paper. Double chevron: previous / next category.
    if (i > 0) pagerButton(paperRow, all[i - 1], "prev", "‹ " + label(all[i - 1]));
    if (i < all.length - 1) pagerButton(paperRow, all[i + 1], "next", label(all[i + 1]) + " ›");
    var gi = groups.indexOf(group);
    if (gi > 0) pagerButton(catRow, casesOf(groups[gi - 1])[0], "prev", "« " + groups[gi - 1].name);
    if (gi < groups.length - 1) pagerButton(catRow, casesOf(groups[gi + 1])[0], "next", groups[gi + 1].name + " »");
    caseEl.appendChild(pager);
    if (updateUrl) history.replaceState(null, "", "#" + caseEl.id);
  }

  groups.forEach(function (g) {
    var b = document.createElement("button");
    var n = casesOf(g).length;
    b.type = "button";
    b.textContent = g.name;
    b.title = g.sections.map(function (sec) { return sec.querySelector("h2").textContent; }).join(" / ");
    var count = document.createElement("span");
    count.className = "count";
    count.textContent = n;
    b.appendChild(count);
    b.addEventListener("click", function () { select(casesOf(g)[0], true); });
    cats.appendChild(b);
  });

  // Links into the case list (case anchors, category links, citations inside a case) select that case.
  function followHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el || !root.contains(el)) return false;
    var sec = el.closest(".case-group");
    var caseEl = el.closest(".case-block") || sec.querySelector(".case-block");
    select(caseEl, false);
    if (el === caseEl || el.tagName === "H2" || el.classList.contains("case-alias")) {
      nav.scrollIntoView();
    } else {
      el.scrollIntoView();
    }
    return true;
  }
  window.addEventListener("hashchange", followHash);
  if (!followHash()) select(casesOf(groups[0])[0], false);
});

// Search over all ICLR 2027 submissions + confirmed ICLR 2021-2026 findings (iclr2027-submissions.json).
document.addEventListener("DOMContentLoaded", function () {
  var q = document.getElementById("sub-q"), info = document.getElementById("sub-info"), body = document.getElementById("sub-body");
  var wrap = document.getElementById("sub-wrap"), clr = document.getElementById("sub-clear");
  var rows = null, notes = {}, n2027 = 0, nPre = 0, MAX = 300;
  function cell(tr, html) { var td = document.createElement("td"); td.innerHTML = html; tr.appendChild(td); return td; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function render() {
    var s = q.value.trim(), hits, ym;
    clr.hidden = !q.value;
    if (!s) {
      body.innerHTML = ""; wrap.hidden = true;
      info.textContent = "Type to search all " + n2027.toLocaleString("en") + " ICLR 2027 submissions and " + nPre.toLocaleString("en") + " confirmed ICLR 2021 to 2026 findings.";
      return;
    }
    if ((ym = /^(?:iclr\s+)?(202[1-7])$/i.exec(s))) {
      var yr = parseInt(ym[1], 10);
      hits = rows.filter(function (r) { return r[6] === yr && (r[4] || r[5]); });
    } else if (/^#?\d+$/.test(s)) {
      var n = parseInt(s.replace("#", ""), 10);
      hits = rows.filter(function (r) { return r[0] === n; });
    } else {
      var toks = s.toLowerCase().split(/\s+/);
      hits = rows.filter(function (r) {
        if (r[1] === s) return true;
        var hay = r[7] || (r[7] = ("iclr " + r[6] + " " + r[2] + " " + r[5]).toLowerCase());
        return toks.every(function (t) { return hay.indexOf(t) >= 0; });
      });
    }
    body.innerHTML = "";
    wrap.hidden = hits.length === 0;
    hits.slice(0, MAX).forEach(function (r) {
      var tr = document.createElement("tr");
      if (r[4]) tr.className = "has-case";
      cell(tr, String(r[6]));
      cell(tr, "#" + r[0]);
      cell(tr, '<a href="https://openreview.net/forum?id=' + r[1] + '" target="_blank" rel="noopener">' + esc(r[2]) + "</a>");
      cell(tr, r[3] === "Withdrawn*" ? '<span class="status-badge status-withdrawn-post" title="Withdrawn after our publication">Withdrawn*</span>' : esc(r[3]));
      cell(tr, r[4] ? '<a href="#case-' + r[4] + '">See case</a>' : r[5] ? '<span class="sub-finding">' + esc(r[5]) + "</span>" : '<span class="sub-none">None</span>');
      body.appendChild(tr);
      if (notes[r[1]]) {  // optional note (trusted HTML from the JSON), shown as a row below the paper
        tr.classList.add("has-note");
        var nr = document.createElement("tr");
        nr.className = "sub-note-row" + (r[4] ? " has-case" : "");
        cell(nr, ""); cell(nr, "");
        cell(nr, '<span class="sub-note-label">Note</span> ' + notes[r[1]]).colSpan = 3;
        body.appendChild(nr);
      }
    });
    info.textContent = hits.length === 0 ? "No submission matches." : (hits.length > MAX ? "Showing " + MAX + " of " : "") + hits.length + " matching submission" + (hits.length === 1 ? "" : "s") + ".";
  }
  fetch("/assets/blog/iclr2027-irregularities/iclr2027-submissions.json").then(function (r) { return r.json(); }).then(function (d) {
    rows = d.rows; notes = d.notes || {};
    n2027 = rows.filter(function (r) { return r[6] === 2027; }).length;
    nPre = rows.length - n2027;
    render();
    var t = null;
    q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(render, 120); });
    clr.addEventListener("click", function () { q.value = ""; render(); q.focus(); });
  }).catch(function () { info.textContent = "Could not load the list of submissions."; });
});
