---
layout: blogpost
category: other
title: "Numerical Irregularities in ICLR 2027 Submissions"
blogpost-authors: "Niels Mündler, Jasper Dekoninck, Martin Vechev"
date: 2026-12-18
draft: false
thumbnail: iclr2027-irregularities/thumbnail.webp
show_title_thumbnail: false
usemathjax: false
tldr: "We found significant numerical irregularities 65 ICLR submissions, 12 of which are accepted. In 35 of them, randomly generated numbers are passed off as plotted results. 
Concerningly, such figures have become much more common since 2026, which we believe is caused by the growing use of LLMs during manuscript creation."
excerpt: "We list ICLR 2027 submissions with numerical irregularities."
---

<style>
  h2.category-heading {
    font-size: 23px;
    font-weight: 700;
    color: #1f3a60;
    border-bottom: 2px solid #d0d7de;
    padding-bottom: 6px;
    margin-top: 38px;
    margin-bottom: 14px;
  }
  .case-block {
    margin-top: 12px;
    margin-bottom: 18px;
  }
  .case-block h3 {
    font-size: 19px;
    line-height: 1.35;
    margin-top: 10px;
    margin-bottom: 6px;
  }
  .case-block h4 {
    font-size: 17px;
    line-height: 1.35;
    margin-top: 16px;
    margin-bottom: 6px;
  }
  .case-meta {
    font-size: 0.9em;
    color: #555;
    margin-bottom: 14px;
  }
  .case-siblings {
    margin-top: 4px;
    font-size: 0.92em;
    color: #666;
  }
  .colleague-note {
    background: #fff8e1;
    border: 1px solid #f0c36d;
    border-left: 4px solid #d97706;
    border-radius: 6px;
    padding: 8px 12px;
    margin: 8px 0 14px 0;
    font-size: 0.92em;
    color: #5c3d00;
  }
  .status-badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 0.85em;
    font-weight: 600;
  }
  .status-accept {
    background: #fde8e8;
    color: #b42318;
    border: 1px solid #f5b5b5;
  }
  .status-other {
    background: #eef2f6;
    color: #344054;
    border: 1px solid #d0d5dd;
  }
  .case-figure {
    margin: 14px 0 18px 0;
    text-align: center;
  }
  .case-figure img {
    max-width: 100%;
    height: auto;
    border: 1px solid #d8dee4;
    border-radius: 6px;
    background: #fff;
  }
  @media (min-width: 600px) {
    .case-figure img {
      max-width: 80%;
    }
  }
  details.cases-spoiler {
    background: #f6f8fa;
    border: 1px solid #d0d7de;
    border-radius: 8px;
    padding: 10px 14px;
    margin: 14px 0 30px 0;
  }
  details.cases-spoiler[open] {
    background: #f9fafb;
    padding: 12px 16px 16px 16px;
  }
  details.cases-spoiler > summary {
    cursor: pointer;
    font-weight: 600;
    color: #1f5faa;
    margin: 0;
  }
  details.cases-spoiler[open] > summary {
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid #d0d7de;
  }
  .cases-spoiler-body {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 8px 16px 14px 16px;
  }
  hr.case-sep {
    border: 0;
    border-top: 1px solid #e5e7eb;
    margin: 22px 0;
  }
  .faq-section {
    margin-top: 40px;
    padding-top: 16px;
    border-top: 2px solid #d0d7de;
  }
  .faq-section h4 {
    font-size: 19px;
    color: #1f3a60;
    margin-top: 20px;
    margin-bottom: 8px;
  }
  .case-block, .case-alias {
    scroll-margin-top: 16px;
  }
  .case-anchor {
    margin-left: 8px;
    color: #8c959f;
    text-decoration: none;
    font-weight: 400;
    opacity: 0.35;
  }
  .case-block h3:hover .case-anchor,
  .case-block h4:hover .case-anchor,
  .case-anchor:focus {
    opacity: 1;
    color: #1f5faa;
  }
  /* Category and paper buttons (built by the script below; without JS all cases are listed) */
  .case-nav {
    padding: 10px 0 14px 0;
    margin: 18px 0 8px 0;
    border-bottom: 2px solid #d0d7de;
  }
  .case-nav-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 8px;
  }
  .case-nav button {
    font: inherit;
    cursor: pointer;
    border: 1px solid #c4ccd6;
    background: #f6f8fa;
    color: #1f3a60;
    border-radius: 16px;
    padding: 4px 12px;
    margin: 0;
    line-height: 1.4;
  }
  .case-nav button:hover {
    border-color: #1f3a60;
  }
  .case-nav-cats {
    margin-bottom: 0;
  }
  .case-nav-cats button {
    font-size: 15px;
    font-weight: 600;
    padding: 5px 13px;
  }
  /* Papers of the selected category: a shaded panel below the category buttons */
  .case-nav-papers {
    margin: 10px 0 0 0;
    padding: 10px 12px;
    background: #eef2f7;
    border: 1px solid #d0d7de;
    border-radius: 8px;
  }
  .case-nav-papers button {
    font-size: 14px;
    padding: 2px 10px;
    background: #fff;
  }
  .case-nav button.active {
    background: #1f3a60;
    border-color: #1f3a60;
    color: #fff;
  }
  .case-nav button .count {
    opacity: 0.7;
    font-weight: 400;
    margin-left: 4px;
  }
  /* Papers accepted at ICLR 2027 */
  .case-nav button.accepted {
    background: #fde8e8;
    border-color: #f5b5b5;
    color: #b42318;
  }
  .case-nav button.accepted:hover {
    border-color: #b42318;
  }
  .case-nav button.accepted.active {
    background: #b42318;
    border-color: #b42318;
    color: #fff;
  }
  /* Representative case of each type (accepted papers stay red) */
  .case-nav button.representative:not(.accepted) {
    background: #e6f4ea;
    border-color: #9fd3ae;
    color: #1a7f37;
  }
  .case-nav button.representative:not(.accepted):hover {
    border-color: #1a7f37;
  }
  .case-nav button.representative.active:not(.accepted) {
    background: #1a7f37;
    border-color: #1a7f37;
    color: #fff;
  }
  /* Dropdown for non-accepted, non-representative cases */
  .case-nav-papers select.case-nav-more {
    font: inherit;
    font-size: 14px;
    line-height: 1.4;
    padding: 2px 10px;
    margin: 0;
    border: 1px solid #c4ccd6;
    border-radius: 16px;
    background: #fff;
    color: #1f3a60;
    cursor: pointer;
    max-width: 100%;
  }
  .case-nav-papers select.case-nav-more:hover {
    border-color: #1f3a60;
  }
  .case-nav-papers select.case-nav-more.active {
    background: #1f3a60;
    border-color: #1f3a60;
    color: #fff;
  }
  .case-nav-papers select.case-nav-more option {
    background: #fff;
    color: #1f3a60;
  }
  #cases.js-cases .case-group > h2,
  #cases.js-cases .case-block {
    display: none;
  }
  #cases.js-cases .case-block.active,
  #cases.js-cases .case-group.show-heading > h2 {
    display: block;
  }
  .case-pager {
    margin: 24px 0 12px 0;
    padding-top: 12px;
    border-top: 1px solid #d0d7de;
  }
  .case-pager-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 8px;
  }
  /* Long labels wrap instead of overflowing on narrow screens */
  .case-pager-row button {
    flex: 0 1 auto;
    min-width: 0;
    max-width: calc(50% - 6px);
    white-space: normal;
    overflow-wrap: anywhere;
    border-radius: 12px;
  }
  .case-pager-cats button {
    font-size: 14px;
    font-weight: 600;
    background: #fff;
  }
  .case-pager button {
    font: inherit;
    font-size: 15px;
    cursor: pointer;
    border: 1px solid #c4ccd6;
    background: #f6f8fa;
    color: #1f3a60;
    border-radius: 16px;
    padding: 4px 14px;
    margin: 0;
    line-height: 1.4;
    text-align: left;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .case-pager button:hover {
    border-color: #1f3a60;
  }
  .case-pager .next {
    margin-left: auto;
    text-align: right;
    align-items: flex-end;
  }
  /* Search over all submissions */
  .sub-search { margin: 10px 0 26px 0; }
  .sub-search input { width: 100%; box-sizing: border-box; font: inherit; padding: 8px 36px 8px 12px; border: 1px solid #c4ccd6; border-radius: 6px; }
  .sub-search input::-webkit-search-cancel-button { -webkit-appearance: none; display: none; }
  .sub-q-wrap { position: relative; }
  .sub-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); border: 0; background: none; font-size: 1.4em; line-height: 1; color: #8c959f; cursor: pointer; padding: 2px 6px; margin: 0; }
  .sub-clear:hover { color: #333; }
  .sub-clear[hidden], .sub-table-wrap[hidden] { display: none; }
  .sub-info { font-size: 0.9em; color: #555; margin: 6px 0; }
  .sub-table-wrap { max-height: 460px; overflow-y: auto; border: 1px solid #d0d7de; border-radius: 6px; }
  .sub-table { width: 100%; border-collapse: collapse; font-size: 0.9em; margin: 0; }
  .sub-table th { position: sticky; top: 0; background: #f6f8fa; text-align: left; padding: 6px 8px; border-bottom: 1px solid #d0d7de; }
  .sub-table td { padding: 5px 8px; border-bottom: 1px solid #eef0f3; vertical-align: top; }
  .sub-table tr.has-case td { background: #fff8e1; }
  .sub-links { font-size: 0.9em; margin-top: 6px; }
  .case-caption { font-size: 0.88em; color: #555; margin-top: 6px; text-align: left; }
  .sub-none { color: #8c959f; }
  .case-refs { margin-top: 18px; padding-top: 10px; border-top: 1px solid #e6e8eb; font-size: 0.85em; color: #555; line-height: 1.5; }
  .case-refs-title { font-weight: 600; color: #333; margin-bottom: 4px; }
  .case-refs span { display: block; margin-bottom: 3px; }
</style>

<script>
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
        if (!c.hasAttribute("data-accepted") && !c.hasAttribute("data-representative")) {
          others.push(c);
          return;
        }
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = c.getAttribute("data-label");
        b.title = c.querySelector("h3, h4").textContent.replace(/#$/, "").trim();
        if (c.hasAttribute("data-accepted")) b.classList.add("accepted");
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
</script>

We checked all 42,705 ICLR 2027 submissions with automated tests for irregularities. The main findings concern random numbers used for graph generation, results copied from other papers and apparently manipulated baselines. 

166 of 263 automatically detected cases concern figures generated from random numbers. Here, alleged results are actually generated using a random number generator. This means we could reproduce figures exactly using the Python or NumPy random number generator with a common seed (e.g. 42, or 2026).

Concerningly, such cases have become much more common in the last 2 years. We ran the same detector on all ICLR submissions from 2021 to 2027. Up to 2025, we confirmed about 1 to 2 papers per 1,000 papers. Since 2026, it has been about 7 to 9. Meanwhile, other irregularities, such as results copied from other papers and baselines with edited values, remain rare in every year.

<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/trend_all_submissions.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/trend_all_submissions.webp" alt="Confirmed ICLR submissions per 1,000 checkable papers from 2021 to 2027 for figures from random numbers, curves copied from other papers, and copied and edited baselines" loading="lazy" decoding="async" class="blogpost-img80"></a><figcaption class="case-caption">While graphs from random numbers rise sharply in 2026, similar signs of irregularities remain low among all ICLR submissions.</figcaption></figure>

<p>A plausible mechanism that links this rise to LLMs is illustrated by our finding for submission <a href="#case-4kWaRylmcv">#16787</a>: its main text describes the relevant figure as &quot;illustrat[ing] this failure mode&quot;, while the appendix analyzes the same figure as a real training run. We suspect that the authors asked a coding agent to create a figure that illustrates a training run, which the agent interpreted as permission to use randomly generated placeholder numbers. The authors did not notice this and later interpreted the plot as if it depicted the actual data.</p>

<p>Below we list <strong>65</strong> submissions that contain significant irregularities, which we manually reviewed. These represent cases that we believe invalidate the papers' results and were caused by gross negligence or malpractice. Of these, <strong>12</strong> were accepted at ICLR 2027. We also provide an extensive list of all flagged papers, and recommend authors of ICLR 2027 submissions to check whether their paper contains irregularities.</p>

<h3 id="search">Search ICLR submissions</h3>


<div class="sub-search" id="sub-search">
<div class="sub-q-wrap"><input type="search" id="sub-q" placeholder="Search by title, submission number, or year (e.g. 2026)" aria-label="Search ICLR submissions" autocomplete="off"><button type="button" class="sub-clear" id="sub-clear" aria-label="Clear search" hidden>&times;</button></div>
<div class="sub-info" id="sub-info">Loading the list of submissions…</div>
<div class="sub-table-wrap" id="sub-wrap" hidden><table class="sub-table"><thead><tr><th>Year</th><th>#</th><th>Title</th><th>Status</th><th>Our finding</th></tr></thead><tbody id="sub-body"></tbody></table></div>
</div>

<script>
  // Search over all ICLR 2027 submissions + confirmed ICLR 2021-2026 findings (iclr2027-submissions.json).
  document.addEventListener("DOMContentLoaded", function () {
    var q = document.getElementById("sub-q"), info = document.getElementById("sub-info"), body = document.getElementById("sub-body");
    var wrap = document.getElementById("sub-wrap"), clr = document.getElementById("sub-clear");
    var rows = null, n2027 = 0, nPre = 0, MAX = 300;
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
        cell(tr, r[3]);
        cell(tr, r[4] ? '<a href="#case-' + r[4] + '">See case</a>' : r[5] ? '<span class="sub-finding">' + esc(r[5]) + "</span>" : '<span class="sub-none">None</span>');
        body.appendChild(tr);
      });
      info.textContent = hits.length === 0 ? "No submission matches." : (hits.length > MAX ? "Showing " + MAX + " of " : "") + hits.length + " matching submission" + (hits.length === 1 ? "" : "s") + ".";
    }
    fetch("/assets/blog/iclr2027-irregularities/iclr2027-submissions.json").then(function (r) { return r.json(); }).then(function (d) {
      rows = d.rows;
      n2027 = rows.filter(function (r) { return r[6] === 2027; }).length;
      nPre = rows.length - n2027;
      render();
      var t = null;
      q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(render, 120); });
      clr.addEventListener("click", function () { q.value = ""; render(); q.focus(); });
    }).catch(function () { info.textContent = "Could not load the list of submissions."; });
  });
</script>

<div id="cases">
<div class="case-nav" id="case-nav"></div>

<section class="case-group" data-nav="Random Numbers">
<h2 class="category-heading" id="cat-1">Synthetic Curves from Random Numbers</h2>

<div class="case-block" id="case-pIJ0FMoWhq" data-representative="1" data-label="Agent-Reflex" data-accepted="1">
<h3>Agent-Reflex: Teaching Language Agents to Act Reflectively<a class="case-anchor" href="#case-pIJ0FMoWhq" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=pIJ0FMoWhq" target="_blank" rel="noopener">OpenReview #16789</a></div>
<p>#16789 (Agent-Reflex) proposes a 3-stage training pipeline (RSD, ReSFT, ORPO) to teach LLM agents to recover from noisy tool feedback.</p>
<p>Figure 4(b) (p. 9) shows RL training reward curves for ORPO and five policy-optimization baselines, each trained for 100 steps on Qwen3-8B <a id="refsrc-pIJ0FMoWhq-1" href="#ref-pIJ0FMoWhq-1">[1]</a>: 3 seed runs (faint) plus a bold mean each. 24 curves in total.</p>
<p>Every single one of those 24 curves comes from one <code>np.random.default_rng(7)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t1_overlay.webp" alt="Agent-Reflex Fig. 4(b) vs np.random.default_rng(7)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 24 curves (2,424 plotted points). Wrong seed 1 is 13,000,000x worse.</p>
<p>Every method gets the same saturating exponential plus smoothed <code>rng(7)</code> noise.</p>
<p>Except <code>k == 5</code> (ORPO, their method), which gets an extra hardcoded late rise at step 20.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t2_code_orpo.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t2_code_orpo.webp" alt="Exact script behind Fig. 4(b) and ORPO bold + 3 runs overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Right below the plot, they attribute that hardcoded rise (&quot;keeps rising after both flatten&quot;) to ORPO&#x27;s confidence weighting.</p>
<p>The bold &quot;mean&quot; isn&#x27;t the mean of the 3 faint runs. The script drew it first, then added <code>rng(7)</code> noise to fake 3 runs around it.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t3_text_mean.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pIJ0FMoWhq/t3_text_mean.webp" alt="Section 4.3 text and ORPO plotted mean vs mean of 3 runs" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>A reviewer explicitly asked about Fig. 4&#x27;s setup. In the rebuttal, the authors insisted all 6 methods ran from Qwen3-8B for 100 steps on 5K tasks, pricing ORPO at ~208 GPU hours per run (1×8 GPUs, 26h).</p>
<p>The paper was accepted on Dec 17 with Fig. 4(b) unchanged.</p>
<p>Fig. 4(b) is the sole evidence for the abstract&#x27;s &quot;stable training dynamics&quot; claim, and all 24 &quot;RL runs&quot; are 10 lines of numpy.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-pIJ0FMoWhq-1"><a href="#refsrc-pIJ0FMoWhq-1">[1]</a> Yang et al., <a href="https://arxiv.org/abs/2505.09388"><i>Qwen3 Technical Report</i></a>, arXiv 2025</span>
</div>
</div>

<div class="case-block" id="case-ifnqPJaf0e" data-label="TRIAGE" data-accepted="1">
<h4>Diagnosing Recoverability: Suppression-Like vs. Overwrite-Like Capability Loss in LLM Post-Training<a class="case-anchor" href="#case-ifnqPJaf0e" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=ifnqPJaf0e" target="_blank" rel="noopener">OpenReview #40652</a></div>
<p>#40652 (TRIAGE) proposes a diagnostic to distinguish &#x27;suppression-like&#x27; vs &#x27;overwrite-like&#x27; forgetting after LLM post-training.</p>
<p>Figure 3 (p. 6) shows 20 Axis-1 LoRA <a id="refsrc-ifnqPJaf0e-1" href="#ref-ifnqPJaf0e-1">[1]</a> recovery curves (Panel a) and 104 half-recovery cost points (Panel b) backing its claim that "suppression-like" forgetting recovers rapidly to a higher ceiling, whereas "overwrite-like" forgetting requires 11.5 times more anchor data to recover half the lost capability.</p>
<p>Every curve and dot in both panels comes from one <code>default_rng(7)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t1_fig3_overlay.webp" alt="Diagnosing Recoverability Fig. 3 vs np.random.default_rng(7)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 2,604 plotted points in Fig. 3: 20 curves (2,400 vertices), 100 budget dots, and all 104 panel-(b) dots.</p>
<p>Wrong seed 1 is 7,458,926× worse on the curve noise alone.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t2_code_control.webp" alt="Exact numpy script behind Fig. 3(a) and 3(b) with wrong-seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Could Fig. 3 just be illustrative? Fig. 1 explicitly states &quot;Curves and trial scores are schematic.&quot; Fig. 3 has no such label, calling both panels &quot;Recovery dynamics underlying Axis 1.&quot;</p>
<p>Section 3.2 highlights that only the results at each tick in Fig. 3 should be known: It highlights that the work measured only at 6 points (0, 8, 32, 128, 512, 2048), not the presented 120-point curves.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t3_captions_protocol.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t3_captions_protocol.webp" alt="Fig. 1 schematic caption vs Fig. 3 caption and Section 3.2 protocol" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Table 7 (p. 15) is titled &quot;Recovery-curve statistics underlying Figure 3.&quot;</p>
<p>The script plugs its medians (18, 312, 0.11, 1.27) into <code>rng.lognormal</code> and rescales to hit them, so Fig. 3(b)&#x27;s synthetic IQRs ([0.07, 0.16], [0.80, 1.54]) miss Table 7&#x27;s [0.06, 0.19] &amp; [0.81, 2.05].</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t4_table7_iqr.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ifnqPJaf0e/t4_table7_iqr.webp" alt="Table 7 vs Fig. 3(b) forced medians and mismatched IQRs" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Accepted at ICLR 2027 (Dec 17) with Fig. 3 unchanged.</p>
<p>Note that the abstract&#x27;s headline metrics might be correct. This finding only highlights that missing numbers about the reported dynamics results are padded with fabricated numbers.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-ifnqPJaf0e-1"><a href="#refsrc-ifnqPJaf0e-1">[1]</a> Hu et al., <a href="https://arxiv.org/abs/2106.09685"><i>LoRA: Low-Rank Adaptation of Large Language Models</i></a>, ICLR 2022</span>
</div>
</div>
<div class="case-block" id="case-RT78MFtfKQ" data-label="AIS-Bench" data-accepted="1">
<h4>AIS-Bench: An AI Scientist Benchmark for Autonomous Scientific Discovery<a class="case-anchor" href="#case-RT78MFtfKQ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=RT78MFtfKQ" target="_blank" rel="noopener">OpenReview #39831</a></div>
<p>AIS-Bench (#39831, ICLR 2027) scores AI-scientist agents on idea reconstruction, code and reporting.</p>
<p>Sec. 4.3 / Fig. 3 (p. 8) plots structural alignment against novelty for two idea systems, ResearchAgent <a id="refsrc-RT78MFtfKQ-1" href="#ref-RT78MFtfKQ-1">[1]</a> (blue) and AI-Researcher <a id="refsrc-RT78MFtfKQ-2" href="#ref-RT78MFtfKQ-2">[2]</a> (red).</p>
<p>The text describes Fig. 3 as profiles &quot;across the 300 reported trials&quot;.</p>
<p>The 150 blue and 150 red points have identical novelty (x) values, pair by pair in drawing order. The black lines join each pair, and the red ticks mark the x values.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RT78MFtfKQ/t1_fig3_shared_x.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RT78MFtfKQ/t1_fig3_shared_x.webp" alt="#39831 Sec. 4.3 and Fig. 3, with equal-x pairs joined" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The shared x values are <code>0.5 + 0.48*np.random.rand(150)</code> after <code>np.random.seed(42)</code> (rms 1.5e-7, vs 0.14 with seed 43).</p>
<p>y = smooth trend + 0.03 × the next 150 <code>randn</code> draws (blue) and + 0.05 × the 150 after that (red). Fitted noise scales: 0.0300 and 0.0500.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RT78MFtfKQ/t2_code_and_controls.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RT78MFtfKQ/t2_code_and_controls.webp" alt="numpy recipe for Fig. 3 with seed-43 controls" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3 is the only data shown for the Sec. 4.3 finding:</p>
<p>&quot;Both fitted curves show an overall negative association, with the specialist retaining higher structural alignment throughout the plotted range.&quot;</p>
<p>The rebuttal does not discuss Fig. 3.</p>
<p>Accepted at ICLR 2027, with the current PDF identical to the submission.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-RT78MFtfKQ-1"><a href="#refsrc-RT78MFtfKQ-1">[1]</a> Baek et al., <a href="https://arxiv.org/abs/2404.07738"><i>ResearchAgent: Iterative Research Idea Generation over Scientific Literature with Large Language Models</i></a>, NAACL 2025</span>
<span id="ref-RT78MFtfKQ-2"><a href="#refsrc-RT78MFtfKQ-2">[2]</a> Tang et al., <a href="https://arxiv.org/abs/2505.18705"><i>AI-Researcher: Autonomous Scientific Innovation</i></a>, NeurIPS 2025</span>
</div>
</div>

<div class="case-block" id="case-t09qJcvW7h" data-label="BRIDGE" data-accepted="1">
<h4>BRIDGE: Robustness as Dynamic Generalization without Parameter Updates<a class="case-anchor" href="#case-t09qJcvW7h" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=t09qJcvW7h" target="_blank" rel="noopener">OpenReview #37930</a></div>
<div class="colleague-note">How our automated check detected these curves without fitting a spline first: it applies a second-difference (high-pass) filter to every extracted curve, cancelling any smooth trend and leaving only the point-to-point noise, which is then matched against common seeded random number streams.</div>
<p>#37930 (BRIDGE) distills a robust-RL adversarial curriculum into ADAPT, an in-context RL transformer that adapts to unseen tasks and disturbances without parameter updates.</p>
<p>We look at the online-adaptation curves on held-out tasks: Fig. 3b and Fig. 4c–d (p. 8).</p>
<p>In Fig. 4c (Meta-World <a id="refsrc-t09qJcvW7h-1" href="#ref-t09qJcvW7h-1">[1]</a>, online), the curves of PROTECTED <a id="refsrc-t09qJcvW7h-2" href="#ref-t09qJcvW7h-2">[2]</a>, SeCBAD <a id="refsrc-t09qJcvW7h-3" href="#ref-t09qJcvW7h-3">[3]</a>, BATI <a id="refsrc-t09qJcvW7h-4" href="#ref-t09qJcvW7h-4">[4]</a> and ADAPT are each an EMA of a smooth trend plus a block of <code>np.random.seed(42)</code> draws: blocks 0–39, 40–79, 80–119, 120–159.</p>
<p>Fig. 4d&#x27;s PROTECTED and BATI follow the same pattern with seed 24.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t1_overlay.webp" alt="BRIDGE Fig. 4 as published, and panels (c)-(d) with black dots from the six formulas" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The six formulas: round-number trends, noise scales 0.16–0.25, EMA weights 0.85–0.90.</p>
<p>They reproduce all 240 plotted points to within 3e-5 return. With the wrong seed (43 / 25) the error is 0.4–0.9.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t2_code.webp" alt="Formulas behind six Fig. 4c-d curves, right seed vs wrong seed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3b is a different benchmark (Dark Room <a id="refsrc-t09qJcvW7h-5" href="#ref-t09qJcvW7h-5">[5]</a>). Its PROTECTED and SeCBAD curves follow the same draws as in Fig. 4c, <code>randn(42)</code> 0–39 and 40–79: r = 0.99 after removing the trend, vs at most 0.78 for 100 other seeds at any start.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t3_fig3b.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t3_fig3b.webp" alt="BRIDGE Fig. 3 with panel (b) boxed, and Fig. 3b vs the Fig. 4c draw blocks" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The protocol reports returns over &quot;10 seeds&quot; where &quot;shaded regions and table intervals denote the standard error of the mean (SEM)&quot; (p. 7).</p>
<p>On the online results it says: &quot;ADAPT maintains stronger performance, including against PROTECTED and SeCBAD in online adaptation.&quot; (p. 8)</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t4_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/t09qJcvW7h/t4_text.webp" alt="Sec. 6 protocol (p. 7) and Sec. 6.1 (p. 8) with the cited sentences underlined" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was accepted at ICLR 2027 (Dec 17).</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-t09qJcvW7h-1"><a href="#refsrc-t09qJcvW7h-1">[1]</a> Yu et al., <a href="https://arxiv.org/abs/1910.10897"><i>Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning</i></a>, CoRL 2019</span>
<span id="ref-t09qJcvW7h-2"><a href="#refsrc-t09qJcvW7h-2">[2]</a> Liu et al., <a href="https://arxiv.org/abs/2402.12673"><i>Beyond Worst-case Attacks: Robust RL with Adaptive Defense via Non-dominated Policies</i></a>, ICLR 2024</span>
<span id="ref-t09qJcvW7h-3"><a href="#refsrc-t09qJcvW7h-3">[3]</a> Chen et al., <a href="https://arxiv.org/abs/2212.12735"><i>An Adaptive Deep RL Method for Non-Stationary Environments with Piecewise Stable Context</i></a>, NeurIPS 2022</span>
<span id="ref-t09qJcvW7h-4"><a href="#refsrc-t09qJcvW7h-4">[4]</a> Ma et al., <a href="https://proceedings.mlr.press/v267/ma25x.html"><i>Behavior-agnostic Task Inference for Robust Offline In-context Reinforcement Learning</i></a>, ICML 2025</span>
<span id="ref-t09qJcvW7h-5"><a href="#refsrc-t09qJcvW7h-5">[5]</a> Laskin et al., <a href="https://arxiv.org/abs/2210.14215"><i>In-context Reinforcement Learning with Algorithm Distillation</i></a>, ICLR 2023</span>
<span id="ref-t09qJcvW7h-6"><a href="#refsrc-t09qJcvW7h-6">[6]</a> Todorov et al., <a href="https://doi.org/10.1109/IROS.2012.6386109"><i>MuJoCo: A physics engine for model-based control</i></a>, IROS 2012</span>
</div>
</div>

<div class="case-block" id="case-bkwlR0ND2g" data-label="ENGRAM" data-accepted="1">
<h4>ENGRAM: Associative Recall for Prolonged Test-Time Adaptation<a class="case-anchor" href="#case-bkwlR0ND2g" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=bkwlR0ND2g" target="_blank" rel="noopener">OpenReview #18804</a></div>
<p>#18804 (ENGRAM) gives test-time adaptation a memory of past parameter adjustments, so a model can recall them when a corruption returns.</p>
<p>We look at Fig. 8 (p. 22, per-seed recall curves) and Fig. 3 (p. 6, 100 recurrences).</p>
<p>Fig. 8 states that &quot;Thin lines show five paired seeds&quot; and &quot;bold lines show their means.&quot;</p>
<p>Each of the 40 thin lines (800 points) equals its bold mean plus a scaled block of 20 draws from <code>np.random.seed(42)</code>, centred over the five seeds.</p>
<p>Residual 1.3e-5 pt, vs 2.8 pt with seed 41.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t1_fig8_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t1_fig8_overlay.webp" alt="Fig. 8 (p. 22) and the same crop with the seed-42 values as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The blocks are consecutive: draws 0–799 in order, method by method. The scales are 0.80/0.70/0.60% (panel a) and 0.30/0.30/0.25% (panel b).</p>
<p>The bold means are the values given in the text (35.9/30.9/27.9% at recurrence 20).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t2_fig8_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t2_fig8_code.webp" alt="Generator for the Fig. 8 seed lines" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3, the 100-recurrence run (&quot;five paired seeds, ±1 SD bands&quot;): each of the four curves is a piecewise-linear trend plus 0.05 × a running sum of the same seed-42 stream (draws 1–99, 101–199, 201–299, 301–399).</p>
<p>Residual 9.3e-6 pt, vs 0.80 pt with seed 41.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t3_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/bkwlR0ND2g/t3_fig3_overlay.webp" alt="Fig. 3 (p. 6), the same crop with the generated curves as black dots, and the generator" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both figures are unchanged in the camera-ready. Accepted at ICLR 2027.</p>
</div>

<div class="case-block" id="case-CQhfkgeoPM" data-label="Task-State Agents" data-accepted="1">
<h4>Learning Task-State Abstractions for Long-Horizon Database Agents<a class="case-anchor" href="#case-CQhfkgeoPM" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=CQhfkgeoPM" target="_blank" rel="noopener">OpenReview #15879</a></div>
<p>#15879 TSADB gives a database agent a learned task state and trains a small PPO <a id="refsrc-CQhfkgeoPM-1" href="#ref-CQhfkgeoPM-1">[1]</a> policy that picks tools, while a frozen GPT-5 <a id="refsrc-CQhfkgeoPM-2" href="#ref-CQhfkgeoPM-2">[2]</a> writes the tool arguments.</p>
<p>We look at Fig. 2 (Spider 2.0-Lite <a id="refsrc-CQhfkgeoPM-3" href="#ref-CQhfkgeoPM-3">[3]</a> accuracy during training) and Fig. 9 left (reward components during training).</p>
<p>All four Fig. 2 curves (TSADB (Ours) and three RL baselines) are reproduced point for point by a saturating exponential plus <code>np.random.randn</code> noise, one seed per curve (1, 2, 3, 4).</p>
<p>164 of 164 points match to 6e-6 pt (black dots, right).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t1_overlay.webp" alt="Intact Fig. 2 (p. 7) and the same crop with the generated points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Each curve is <code>12 + A·(1 − e^(−ep/τ)) + 0.3·randn(41)</code>. The limits <code>12 + A</code> are 26, 33, 30 and 44.6.</p>
<p>Right: TSADB minus its trend equals <code>0.3·randn</code> with seed 4, whereas seed 5 does not fit. Seeds 5–8 for all four curves: 1.5 pt off instead of 6e-6.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t2_code.webp" alt="Code that reproduces Fig. 2, and the TSADB noise vs. seed 4 and seed 5" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 5.3 reports these parameters as results: &quot;TSADB reaches 40% ... in approximately 500 episodes and converges to 44.6%&quot;, ReAct <a id="refsrc-CQhfkgeoPM-4" href="#ref-CQhfkgeoPM-4">[4]</a> &quot;approaches 26%&quot;, MAC-SQL <a id="refsrc-CQhfkgeoPM-5" href="#ref-CQhfkgeoPM-5">[5]</a> &quot;plateaus near 33%&quot;.</p>
<p>Rebuttal: &quot;Figure 2 evaluates saved checkpoints on Spider 2.0-Lite during this training run.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t3_text.webp" alt="Intact Sec. 5.3 paragraph (p. 6) and Fig. 2 caption (p. 7), numbers boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 9 left, &quot;reported reward components at 41 checkpoints spaced 50 episodes apart&quot;, is built the same way: three closed-form trends plus <code>np.random.seed(7)</code> draws in consecutive blocks of 41.</p>
<p>123 of 123 points match to 5e-6 pt, whereas seed 8 is 2–10 pt off.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t4_fig9.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/CQhfkgeoPM/t4_fig9.webp" alt="Intact Fig. 9 left panel (p. 33), overlay from np.random.seed(7), and the caption" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both figures are in the submission and the current PDF. Accepted at ICLR 2027.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-CQhfkgeoPM-1"><a href="#refsrc-CQhfkgeoPM-1">[1]</a> Schulman et al., <a href="https://arxiv.org/abs/1707.06347"><i>Proximal Policy Optimization Algorithms</i></a>, arXiv 2017</span>
<span id="ref-CQhfkgeoPM-2"><a href="#refsrc-CQhfkgeoPM-2">[2]</a> OpenAI, <a href="https://deploymentsafety.openai.com/gpt-5"><i>GPT-5 System Card</i></a>, System card 2025</span>
<span id="ref-CQhfkgeoPM-3"><a href="#refsrc-CQhfkgeoPM-3">[3]</a> Lei et al., <a href="https://arxiv.org/abs/2411.07763"><i>Spider 2.0: Evaluating Language Models on Real-World Enterprise Text-to-SQL Workflows</i></a>, ICLR 2025</span>
<span id="ref-CQhfkgeoPM-4"><a href="#refsrc-CQhfkgeoPM-4">[4]</a> Yao et al., <a href="https://arxiv.org/abs/2210.03629"><i>ReAct: Synergizing Reasoning and Acting in Language Models</i></a>, ICLR 2023</span>
<span id="ref-CQhfkgeoPM-5"><a href="#refsrc-CQhfkgeoPM-5">[5]</a> Wang et al., <a href="https://arxiv.org/abs/2312.11242"><i>MAC-SQL: A Multi-Agent Collaborative Framework for Text-to-SQL</i></a>, COLING 2025</span>
</div>
</div>

<div class="case-block" id="case-ZFCw6a3QKH" data-label="Privilege Distill." data-accepted="1">
<h4>Not All Privilege Is Distillable: Calibrating Teacher Corrections for Few-Step Video Generation<a class="case-anchor" href="#case-ZFCw6a3QKH" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=ZFCw6a3QKH" target="_blank" rel="noopener">OpenReview #492</a></div>
<p>#492 distills few-step video generators from a teacher that sees privileged future frames. It introduces PITV, a measure of how much teacher corrections vary across reference videos.</p>
<p>We look at Fig. 3c (p. 8): PITV vs. score change over 184 conditions.</p>
<p>All 184 points of Fig. 3c are reproduced by numpy&#x27;s seed-2027 stream: <code>x = 0.05 + 0.9·rand(184)</code>, <code>y = 0.3 − 1.2·x + 0.25·randn(184)</code>.</p>
<p>Residual 5.7e-5 pt, vs 17 pt with seed 2026.</p>
<p>The text calls these &quot;condition-level score changes&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZFCw6a3QKH/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZFCw6a3QKH/t1_overlay.webp" alt="Fig. 3c (p. 8) and the same crop with the seed-2027 values as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The generated sample has Spearman −0.829. The paper reports &quot;Spearman ρ = −0.83 (95% CI [−0.88, −0.76])&quot;, with each condition averaged over &quot;five training runs and 4 generation seeds&quot;.</p>
<p>The camera-ready adds tercile and partial-correlation results on the same 184 conditions.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZFCw6a3QKH/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZFCw6a3QKH/t2_code.webp" alt="Generator for Fig. 3c and the Sec. 4.2 paragraph that reports the correlation (p. 7)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Unchanged in the camera-ready. Accepted at ICLR 2027.</p>
</div>

<div class="case-block" id="case-wUmx9uhfE5" data-label="Verifiable P2V" data-accepted="1">
<h4>Verifiable Paper-to-Video Generation<a class="case-anchor" href="#case-wUmx9uhfE5" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=wUmx9uhfE5" target="_blank" rel="noopener">OpenReview #10491</a></div>
<div class="colleague-note">The discrepancy between Table 1 and Figure 4 (left) may suggest a leftover placeholder plot initialized with random numbers, though it still appears in the paper as an experimental result.</div>
<p>#10491 introduces PresentFaith, a benchmark that checks the claims in paper-to-video talks against the source paper, and EVI-IR, a generator that links each claim to its evidence.</p>
<p>We look at Fig. 4 (left, p. 9): one point per paper (40 papers) for each of five systems.</p>
<p>In Fig. 4 (left), each system&#x27;s 40 per-paper points equal a round centre plus a round scale times consecutive blocks of <code>np.random.default_rng(42)</code> draws (x, then y, in legend order).</p>
<p>All 400 coordinates match to within 1e-5. With seed 43 the errors are 1.5–4.4.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t1_overlay.webp" alt="Fig. 4 left as published vs the default_rng(42) script" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The script, with centres and scales from the fit. EVI-IR&#x27;s points are also capped at SPM 16.2 (1 point) and floored at EPM 0.05 (7 points).</p>
<p>A paper&#x27;s SPM and its EPM come from separate draws, so the clusters carry no per-paper pairing.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t2_code.webp" alt="Script behind the per-paper points, seed 42 vs seed 43 errors" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The text uses the clusters as evidence: &quot;Figure 4 (left) shows that the gap is systematic.&quot; (p. 8)</p>
<p>The SPM centres equal Table 1. The plotted EPM centres (4.4, 3.2, 2.9, 2.7, 1.3) differ from Table 1&#x27;s EPM column (3.9, 2.9, 2.8, 2.5, 1.9).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/wUmx9uhfE5/t3_text.webp" alt="Sec. 5.3 (p. 8) and Table 1 (p. 9) with the EPM column boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 4 (left) is unchanged in the Nov 15 revision. Accepted at ICLR 2027.</p>
</div>

<div class="case-block" id="case-n9zG3wmMK9" data-label="UNIT-MIB" data-accepted="1">
<h4>Uncertainty-Driven Trustworthy Multi-modal Information Bottleneck Clustering<a class="case-anchor" href="#case-n9zG3wmMK9" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=n9zG3wmMK9" target="_blank" rel="noopener">OpenReview #11848</a></div>
<div class="colleague-note">While the residual noise matches the seeded random number stream, we did not recover the exact underlying trend formula.</div>
<p>#11848 (UNIT-MIB) is a multi-modal clustering method built on an uncertainty-weighted information bottleneck.</p>
<p>We look at Fig. 3 (p. 10), &quot;Training process of UNIT-MIB on multiple datasets&quot;: loss, ACC and NMI over 100 epochs on five datasets.</p>
<p>Scene15 <a id="refsrc-n9zG3wmMK9-1" href="#ref-n9zG3wmMK9-1">[1]</a> and RGBD <a id="refsrc-n9zG3wmMK9-2" href="#ref-n9zG3wmMK9-2">[2]</a> (boxed) are two different datasets. After removing a smooth trend, their ACC curves carry the same noise (r = 1.00), and so do their NMI curves (r = 0.99).</p>
<p>For the other dataset pairs, |r| ≤ 0.31.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/n9zG3wmMK9/t1_fig3.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/n9zG3wmMK9/t1_fig3.webp" alt="Fig. 3 (p. 10), Scene15 and RGBD panels boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The loss noise follows numpy&#x27;s seed-42 stream: after removing the trend, Scene15 loss vs. <code>randn</code> draws 0–99 gives r = 0.99, RGBD r = 0.91 (seed 41: −0.01, −0.08).</p>
<p>We did not recover the exact trend, so this is a stream match, not a full reconstruction.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/n9zG3wmMK9/t2_analysis.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/n9zG3wmMK9/t2_analysis.webp" alt="Our analysis: loss residuals vs. seed-42 draws, and ACC/NMI residuals of Scene15 vs. RGBD" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Unchanged in the camera-ready, and accepted at ICLR 2027.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-n9zG3wmMK9-1"><a href="#refsrc-n9zG3wmMK9-1">[1]</a> Lazebnik et al., <a href="https://doi.org/10.1109/CVPR.2006.68"><i>Beyond Bags of Features: Spatial Pyramid Matching for Recognizing Natural Scene Categories</i></a>, CVPR 2006</span>
<span id="ref-n9zG3wmMK9-2"><a href="#refsrc-n9zG3wmMK9-2">[2]</a> Silberman et al., <a href="https://doi.org/10.1007/978-3-642-33715-4_54"><i>Indoor Segmentation and Support Inference from RGBD Images</i></a>, ECCV 2012</span>
</div>
</div>

<div class="case-block" id="case-hoVTOkIhvt" data-label="LatentStream" data-accepted="1">
<h4>Beyond Retrieval: Progressive Latent Memory Evolution for Streaming Video Understanding<a class="case-anchor" href="#case-hoVTOkIhvt" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=hoVTOkIhvt" target="_blank" rel="noopener">OpenReview #8360</a></div>
<div class="colleague-note">Three of the 45 text-token points do not match the seeded stream, so the exact origin of those three points remains unclear.</div>
<p>LatentStream (#8360) adds optimized &quot;latent memory tokens&quot; to a video LLM for streaming video question answering.</p>
<p>We look at Fig. 5(c) (p. 9), described as a t-SNE <a id="refsrc-hoVTOkIhvt-1" href="#ref-hoVTOkIhvt-1">[1]</a> of text tokens, image tokens and latent tokens.</p>
<p>The 45 &quot;Text Token&quot; markers line up with <code>np.random.seed(42)</code> <code>randn</code> draws: x with draws 0–44 (r = 0.936), y with draws 45–89 (r = 0.944).</p>
<p>Black dots = best affine map of those draws, joined to the plotted markers. 40 of 45 are within 3 pt (median 1.6 pt).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t1_overlay.webp" alt="LatentStream Fig. 5 and panel (c) with the randn(42) fit overlaid" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Control: over 20,000 seeds, the next best reaches 0.39 on the weaker axis, while seed 42 reaches 0.936.</p>
<p>The match is partial: 3 markers are 12–20 pt off, and the image and latent markers match no stream we tested. A t-SNE random init draws x and y alternately, not in two blocks.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t2_stream_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t2_stream_control.webp" alt="Plotted text-token coordinates vs. randn(42) draws, seed-43 control, and the seed scan" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Caption: &quot;Visualization of the latent representation space showing the geometric separation of latents, text tokens, and image tokens&quot;.</p>
<p>Text: visualized &quot;using t-SNE&quot;, where &quot;the optimized LMTs form a tight cluster, well separated from both textual and visual embeddings&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t3_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/hoVTOkIhvt/t3_claims.webp" alt="Fig. 5 caption and the latent-representation paragraph with the statements boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Accepted at ICLR 2027, and the revised PDF has the same panel.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-hoVTOkIhvt-1"><a href="#refsrc-hoVTOkIhvt-1">[1]</a> van der Maaten &amp; Hinton, <a href="https://jmlr.org/papers/v9/vandermaaten08a.html"><i>Visualizing Data using t-SNE</i></a>, JMLR 2008</span>
</div>
</div>

<div class="case-block" id="case-znMifjkjwr" data-label="Momentum for Reasoning">
<h4>Momentum for Reasoning: Dense Intrinsic Signals in Policy Optimization<a class="case-anchor" href="#case-znMifjkjwr" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=znMifjkjwr" target="_blank" rel="noopener">OpenReview #2647</a></div>
<p>#2647 (Momentum for Reasoning) proposes ISPO for RLVR math reasoning, aiming to prevent zero-advantage collapse and hallucinated certainty in GRPO <a id="refsrc-znMifjkjwr-1" href="#ref-znMifjkjwr-1">[1]</a>.</p>
<p>Figures 2c and 4 and Appendix Figure 6 show its training dynamics. Fig. 4 (p. 9), &quot;Training dynamics (Qwen2.5-Math-7B)&quot; <a id="refsrc-znMifjkjwr-2" href="#ref-znMifjkjwr-2">[2]</a>, plots Vanilla GRPO, Dr. GRPO <a id="refsrc-znMifjkjwr-3" href="#ref-znMifjkjwr-3">[3]</a>, and ISPO across two panels (6 curves).</p>
<p>Every single curve is a typed formula plus AR(1) noise from <code>np.random.default_rng</code> seeds 11–13 and 21–23.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/znMifjkjwr/t1_fig4_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/znMifjkjwr/t1_fig4_overlay.webp" alt="Momentum for Reasoning Fig. 4 vs default_rng(11–13, 21–23) overlay and residuals" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact script behind Fig. 4 (wrong seed is 3M–18Mx worse).</p>
<p>On the right, all 3 curves start at 1.62, but ISPO gets an 8x flatter hardcoded slope (<code>-0.00005</code> vs <code>-0.00042</code>). On the left, GRPO and Dr. GRPO share the same 3 fake Gaussian spikes (scaled by 0.85).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/znMifjkjwr/t2_code_formulas.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/znMifjkjwr/t2_code_formulas.webp" alt="Exact numpy script behind Fig. 4 and ISPO seed 23 vs wrong seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The same AR(1) script (with sequential seeds 1–2, 11–13, 21–23, 31–32) generated all 10 training-dynamics curves (2,163 vertices):</p>
<ul><li> Fig. 2(c) (p. 4, &quot;Qwen2.5-Math-7B, vanilla-GRPO checkpoint&quot;): seeds 1, 2</li><li>
Fig. 6 (p. 24): seeds 31, 32 (hardcoded ceilings 0.42 vs 0.085)</li></ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/znMifjkjwr/t3_fig2c_fig6_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/znMifjkjwr/t3_fig2c_fig6_overlay.webp" alt="Fig. 2(c) and Fig. 6 intact panels vs default_rng(1, 2) and default_rng(31, 32) overlays" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>When a reviewer asked why Figs. 2(c) and 4 start at positive entropy, the authors replied they plot &quot;entropy on the high-entropy candidate set A, before applying the drift filter&quot; and relabeled the axes in blue on Nov 17, leaving the exact same <code>default_rng</code> curves untouched.</p>
<p>These 10 numpy curves are the sole direct evidence that &quot;both failure modes are decreased.&quot;</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-znMifjkjwr-1"><a href="#refsrc-znMifjkjwr-1">[1]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
<span id="ref-znMifjkjwr-2"><a href="#refsrc-znMifjkjwr-2">[2]</a> Yang et al., <a href="https://arxiv.org/abs/2409.12122"><i>Qwen2.5-Math Technical Report: Toward Mathematical Expert Model via Self-Improvement</i></a>, arXiv 2024</span>
<span id="ref-znMifjkjwr-3"><a href="#refsrc-znMifjkjwr-3">[3]</a> Liu et al., <a href="https://arxiv.org/abs/2503.20783"><i>Understanding R1-Zero-Like Training: A Critical Perspective</i></a>, COLM 2025</span>
</div>
</div>
<div class="case-block" id="case-9tCqG6qhEe" data-label="DSE-GRPO">
<h4>DSE-GRPO: Differential Semantic Entropy for Debiased Noisy-Rollout Policy Optimization<a class="case-anchor" href="#case-9tCqG6qhEe" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=9tCqG6qhEe" target="_blank" rel="noopener">OpenReview #39796</a></div>
<p>DSE-GRPO reweights noisy-image rollouts in VLM RL post-training to slow policy-entropy collapse. Fig. 4 (p. 8) compares its training entropy against NoisyRollout <a id="refsrc-9tCqG6qhEe-1" href="#ref-9tCqG6qhEe-1">[1]</a> over 80 steps.</p>
<p>Both curves come from <code>np.random.default_rng(42)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t1_fig4_entropy.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t1_fig4_entropy.webp" alt="DSE-GRPO Fig. 4 entropy panel vs np.random.default_rng(42)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both curves share one 6-step warmup and exponential decay: just <code>tau=20</code> for NoisyRollout vs <code>tau=24</code> for DSE, plus consecutive <code>rng(42)</code> draws (wrong seed 43 is 14M–21M× worse).</p>
<p>Yet p. 8 calls them &quot;the reported training curves&quot; showing &quot;slower policy-entropy decay.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t2_fig4_code_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t2_fig4_code_text.webp" alt="Exact script behind Fig. 4 entropy and Section 4.1 / Fig. 4 text" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Same in Fig. 3&#x27;s &quot;Training Reward (7B)&quot; panel (p. 8): all 3 dashed curves use one exponential shifted by +0.006 per method, two sine waves, and consecutive <code>rng(42)</code> blocks.</p>
<p>The 3 solid curves are its 9-step moving average, and all 6 match (seed 43: 22M–24M× worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t3_fig3_reward.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/9tCqG6qhEe/t3_fig3_reward.webp" alt="DSE-GRPO Fig. 3 Training Reward (7B) vs default_rng(42) and exact script" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 4 was the sole empirical backing for its entropy-collapse claim.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-9tCqG6qhEe-1"><a href="#refsrc-9tCqG6qhEe-1">[1]</a> Liu et al., <a href="https://arxiv.org/abs/2504.13055"><i>NoisyRollout: Reinforcing Visual Reasoning with Data Augmentation</i></a>, NeurIPS 2025</span>
</div>
</div>
<div class="case-block" id="case-k3WJE02qjS" data-label="IBEC-MVC">
<h4>IBEC-MVC:INFORMATION BOTTLENECK EHANCED CONTRASTIVE MULTI-VIEW CLUSTERING VIA PROGRESSIVE MATRIX FACTORIZATION<a class="case-anchor" href="#case-k3WJE02qjS" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=k3WJE02qjS" target="_blank" rel="noopener">OpenReview #20724</a></div>
<p>IBEC-MVC does multi-view clustering via matrix factorization and contrastive learning. Main Fig. 3 (p. 9) plots 150-iteration convergence vs 4 baselines on 2 datasets.</p>
<p>All 10 curves come from <code>np.random.seed(42)</code> / <code>seed(24)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t1_fig3_overlay.webp" alt="IBEC-MVC Fig. 3 vs np.random.seed(42) and seed(24)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 10 curves (1,266 plotted vertices, wrong seeds 43/25 are 10,000,000× worse).</p>
<p>Every curve is an exponential decay plus decaying <code>randn(150)</code> noise. In both panels, IBEC-MVC (Ours) is hardcoded with the lowest final plateau and shortest τ.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t2_code_params.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t2_code_params.webp" alt="Exact script, typed constants, and seed(42) vs wrong seed(43) control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 6.5 right below Fig. 3 reads those typed constants as real training: IBEC-MVC &quot;attains a lower objective value&quot; and &quot;stabilizes within roughly 40 iterations&quot; as &quot;a consequence of the information bottleneck constraint&quot;.</p>
<p>Rejected Dec 17, 2026. Fig. 3 was never revised.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t3_sec65_params.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/k3WJE02qjS/t3_sec65_params.webp" alt="Section 6.5 text and strictly monotonic typed constants" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3 is the sole empirical support for the convergence claim, and all 10 &quot;optimization&quot; curves are 4 lines of numpy.</p>
</div>
<div class="case-block" id="case-DYddkBo6u2" data-label="GENO">
<h4>GENO: Diversity-Preserving Green Optimization for Multi-Objective AI Service Orchestration<a class="case-anchor" href="#case-DYddkBo6u2" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=DYddkBo6u2" target="_blank" rel="noopener">OpenReview #45151</a></div>
<p>GENO optimizes energy and carbon in AI service orchestration. Fig. 3 (p. 14) plots HV and energy/request over 50K evaluations for 5 methods (&quot;±1 std, 30 runs&quot;).</p>
<p>All 10 curves come from <code>np.random.seed(42)</code> (seed 1: 7.3M× worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t1_overlay.webp" alt="GENO Fig. 3 (p. 14) vs np.random.seed(42) 10/10 curve overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact script behind all 10 curves and all 10 shaded bands.</p>
<p>Each method gets a hardcoded logistic plus one 200-draw <code>seed(42)</code> block.</p>
<p>Even the &quot;±1 std, 30 runs&quot; bands are flat constants (<code>±0.012</code> HV, <code>±0.025</code> EPR for all 4 baselines).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t2_code_bands.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t2_code_bands.webp" alt="Exact numpy script behind Fig. 3 and wrong-seed / Table 2 std checks" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The script&#x27;s asymptotes come from Table 2 (p. 7), with a copy-paste tell: GreenVNF&#x27;s HV uses <code>0.712</code> (the VNF-CD column) not <code>0.643</code> (AI-EO), contradicting Table 2.</p>
<p>Page 7&#x27;s &quot;90% of its final HV by 16K FEs&quot; and Fig. 3&#x27;s &quot;&gt; 3×&quot; speedup claim rest solely on this plot.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t3_table2_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/DYddkBo6u2/t3_table2_claims.webp" alt="Table 2 (p. 7) vs Fig. 3(a) GreenVNF 0.712/0.643 tell and Section 5 p. 7 text" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
</div>
<div class="case-block" id="case-MIGbmge2uJ" data-label="TRACE">
<h4>Semantic Replay Has a Coordinate System: Claim-Level Evaluation for Delayed-Feedback RL<a class="case-anchor" href="#case-MIGbmge2uJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=MIGbmge2uJ" target="_blank" rel="noopener">OpenReview #18543</a></div>
<p>#18543 (TRACE) proposes claim-level evaluation and version-aware semantic replay for delayed-feedback RL. Appendix Fig. 4 (p. 17) shows 15 learning curves (TRACE + 4 baselines across 3 benchmarks, 500K steps).</p>
<p>All 15/15 come from <code>RandomState(123)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t1_overlay.webp" alt="#18543 TRACE Fig. 4 vs np.random.RandomState(123) overlay on all 15 curves" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 15 curves: 15 consecutive 100-draw blocks of <code>np.random.RandomState(123).randn(100)</code> added to sigmoids whose asymptotes come from Table 2 (14/15 exact).</p>
<p>All 1,500/1,500 PDF vertices match to 6 decimals. Wrong seed 1 is 10,150,000x worse.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t2_code_control.webp" alt="Exact code behind Fig. 4 and WebShop TRACE noise vs wrong-seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper states &quot;Every method receives 500K environment steps and five seeds&quot; on 8×A100s (App. A) and cites Fig. 4 for RQ4.</p>
<p>Yet the hardcoded sigmoids contradict Table 11&#x27;s 90%-of-final WebShop <a id="refsrc-MIGbmge2uJ-1" href="#ref-MIGbmge2uJ-1">[1]</a> landmarks: TRACE claims 212K (plotted: 382K), GRU <a id="refsrc-MIGbmge2uJ-2" href="#ref-MIGbmge2uJ-2">[2]</a> claims 318K (plotted: never).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t3_table11_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/MIGbmge2uJ/t3_table11_contradiction.webp" alt="Table 11 and WebShop Fig. 4 90%-of-final landmark contradiction" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-MIGbmge2uJ-1"><a href="#refsrc-MIGbmge2uJ-1">[1]</a> Yao et al., <a href="https://arxiv.org/abs/2207.01206"><i>WebShop: Towards Scalable Real-World Web Interaction with Grounded Language Agents</i></a>, NeurIPS 2022</span>
<span id="ref-MIGbmge2uJ-2"><a href="#refsrc-MIGbmge2uJ-2">[2]</a> Cho et al., <a href="https://arxiv.org/abs/1406.1078"><i>Learning Phrase Representations using RNN Encoder-Decoder for Statistical Machine Translation</i></a>, EMNLP 2014</span>
</div>
</div>
<div class="case-block" id="case-AktlF0PRUP" data-label="MMSec-R1">
<h4>MMSec-R1: Test-Time Scaling for Fake Image Reasoning<a class="case-anchor" href="#case-AktlF0PRUP" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=AktlF0PRUP" target="_blank" rel="noopener">OpenReview #43948</a></div>
<p>MMSec-R1 trains 4B and 8B VLMs (SFT → RL-DAPO <a id="refsrc-AktlF0PRUP-1" href="#ref-AktlF0PRUP-1">[1]</a> → DPO <a id="refsrc-AktlF0PRUP-2" href="#ref-AktlF0PRUP-2">[2]</a>) for fake-image detection and localization. Fig. 3 (p. 7) plots response length over 450 training steps.</p>
<p>All 6 curves (2,622 vertices) come from one <code>np.random.seed(2026)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t1_overlay.webp" alt="MMSec-R1 Fig. 3 (p. 7) vs np.random.seed(2026) overlay on all 6 curves" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 6 curves: 6 consecutive <code>randn(451)</code> blocks (2,706 draws). Wrong seed 1 is 36,000,000x worse.</p>
<ul>
<li>SFT: logistic 200→550 / 570 + noise</li>
<li>RL-DAPO: 6-knot CubicSpline + triangle noise</li>
<li>DPO: hardcoded −80 / −50 drop + damped sine, rolling(7)</li>
</ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t2_code_knots.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t2_code_knots.webp" alt="Exact script behind Fig. 3, 6-knot CubicSpline, and wrong-seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Caption: &quot;demonstrate the transition from SFT cold-start to RFT, followed by conciseness optimization in the final stage.&quot; Page 7 calls it &quot;a comprehensive analysis of the training dynamics&quot;.</p>
<p>That &quot;Length Reduction&quot; is <code>y_dapo[-20:].mean()</code>, flat to step 80, then −80/−50.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t3_claims_dpo.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/AktlF0PRUP/t3_claims_dpo.webp" alt="MMSec-R1 Fig. 3 caption, p. 7 text, and DPO hardcoded drop decomposition" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3 is the paper&#x27;s sole training-dynamics plot.</p>
<p>The submission was rejected at ICLR 2027 on Dec 17 with Fig. 3 never revised. No reviewer flagged the curves.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-AktlF0PRUP-1"><a href="#refsrc-AktlF0PRUP-1">[1]</a> Yu et al., <a href="https://arxiv.org/abs/2503.14476"><i>DAPO: An Open-Source LLM Reinforcement Learning System at Scale</i></a>, NeurIPS 2025</span>
<span id="ref-AktlF0PRUP-2"><a href="#refsrc-AktlF0PRUP-2">[2]</a> Rafailov et al., <a href="https://arxiv.org/abs/2305.18290"><i>Direct Preference Optimization: Your Language Model is Secretly a Reward Model</i></a>, NeurIPS 2023</span>
</div>
</div>
<div class="case-block" id="case-7LfPeP4cXE" data-label="ASCT">
<h4>ASCT: Agentic Search Critical Training<a class="case-anchor" href="#case-7LfPeP4cXE" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=7LfPeP4cXE" target="_blank" rel="noopener">OpenReview #20697</a></div>
<p>ASCT (#20697, withdrawn) proposes two-stage GRPO <a id="refsrc-7LfPeP4cXE-1" href="#ref-7LfPeP4cXE-1">[1]</a> for LLM search agents: Stage 1 trains 3-level action judgment (L1–L3), Stage 2 runs autonomous RL.</p>
<p>Fig. 3 plots Stage 1&#x27;s ~240-step reward curves. All 4 curves, raw noise, and bands come from <code>default_rng(1..4)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t1_fig3_overlay.webp" alt="ASCT Fig. 3 (p. 8) unaltered vs np.random.default_rng(1..4) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>It doesn&#x27;t stop at Fig. 3. Fig. 5 plots Stage 2&#x27;s 300-step GRPO runs (SFT+GRPO, GRPO, ASCT on Qwen3-8B <a id="refsrc-7LfPeP4cXE-2" href="#ref-7LfPeP4cXE-2">[2]</a>), using the same 8-line numpy helper with <code>default_rng(7..9)</code>.</p>
<p>All 15 paths in Figs. 3 &amp; 5 (5,535 vertices) match the script (wrong seeds: 8,000,000x worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t2_fig5_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t2_fig5_code.webp" alt="Exact 8-line numpy helper behind Figs. 3 &amp; 5 and Fig. 5 default_rng(7..9) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>In §4.4, Fig. 3&#x27;s &quot;narrowing variance&quot; band is <code>np.linspace(0.05, 0.012, 241)</code>, and every other band in Figs. 3 &amp; 5 is a straight <code>linspace</code> ramp.</p>
<p>In Fig. 5, ASCT alone gets a hardcoded early dip and late sigmoid to stage the &quot;central empirical signature&quot; crossover.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t3_claims_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7LfPeP4cXE/t3_claims_control.webp" alt="Section 4.4 claims (pp. 8–9), Fig. 3 raw noise vs wrong-seed control, and straight-line linspace bands" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>ASCT was withdrawn after reviews. Every RL curve in the paper, claimed from 16 H200 GPUs, is 8 lines of numpy.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-7LfPeP4cXE-1"><a href="#refsrc-7LfPeP4cXE-1">[1]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
<span id="ref-7LfPeP4cXE-2"><a href="#refsrc-7LfPeP4cXE-2">[2]</a> Yang et al., <a href="https://arxiv.org/abs/2505.09388"><i>Qwen3 Technical Report</i></a>, arXiv 2025</span>
</div>
</div>
<div class="case-block" id="case-lfFCdrDhP6" data-label="CUDAPerf">
<h4>Multi-turn RL with Structural and Performance Aware Rewards for CUDA Kernel Generation<a class="case-anchor" href="#case-lfFCdrDhP6" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=lfFCdrDhP6" target="_blank" rel="noopener">OpenReview #52314</a></div>
<p>CUDAPerf (#52314) trains Qwen-3-32B <a id="refsrc-lfFCdrDhP6-1" href="#ref-lfFCdrDhP6-1">[1]</a> with multi-turn GRPO <a id="refsrc-lfFCdrDhP6-2" href="#ref-lfFCdrDhP6-2">[2]</a> to translate C and PyTorch <a id="refsrc-lfFCdrDhP6-3" href="#ref-lfFCdrDhP6-3">[3]</a> code into CUDA kernels using execution rewards and a learned MLP structural ranker.</p>
<p>Figs. 2–3 (pp. 6–7) show its 60-epoch RL reward curves. Fig. 4 (p. 14) shows the ranker&#x27;s loss.</p>
<p>Both main-text RL reward plots (Figs. 2–3, 240 vertices incl. EMA) come from <code>np.random.seed(42)</code>.</p>
<p>Wrong seed 1 is 126M× worse on Fig. 2 and 152M× worse on Fig. 3.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t1_figs23_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t1_figs23_overlay.webp" alt="#52314 CUDAPerf Figs. 2–3 vs np.random.seed(42) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind Figs. 2–3. Both scripts reset <code>np.random.seed(42)</code>.</p>
<p>Fig. 2 adds <code>normal(0, 0.199, 60)</code> to a logistic. Fig. 3 reuses that same block smoothed (<code>ones(5)/5</code>), adds 60 more draws, and clips epochs 46 &amp; 53 flat at 1.0. Both EMAs use <code>alpha=0.2</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t2_code_formulas.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t2_code_formulas.webp" alt="Exact numpy scripts behind Figs. 2–3 and wrong-seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 4 (p. 14, ranker loss) uses <code>np.random.seed(42)</code> too: all 60 points match (seed 1: 26.4M× worse fit), ending in a literal <code>linspace</code> over epochs 51–60 (&quot;saturates after 50 epochs&quot;).</p>
<p>App. A.15 prices these 3 runs at 2h16m, 3d12h12m &amp; 3d8h44m on two A100s (cited in rebuttal).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t3_fig4_and_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/lfFCdrDhP6/t3_fig4_and_claims.webp" alt="#52314 Fig. 4 seed(42) overlay and paper training/saturation claims" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was rejected Dec 17.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-lfFCdrDhP6-1"><a href="#refsrc-lfFCdrDhP6-1">[1]</a> Yang et al., <a href="https://arxiv.org/abs/2505.09388"><i>Qwen3 Technical Report</i></a>, arXiv 2025</span>
<span id="ref-lfFCdrDhP6-2"><a href="#refsrc-lfFCdrDhP6-2">[2]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
<span id="ref-lfFCdrDhP6-3"><a href="#refsrc-lfFCdrDhP6-3">[3]</a> Paszke et al., <a href="https://arxiv.org/abs/1912.01703"><i>PyTorch: An Imperative Style, High-Performance Deep Learning Library</i></a>, NeurIPS 2019</span>
</div>
</div>
<div class="case-block" id="case-1N4J7tr6aB" data-label="SCPO">
<h4>Overcoming Skill Credit Blindness: Skill-Conditioned Policy Optimization for LLM Reasoning<a class="case-anchor" href="#case-1N4J7tr6aB" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=1N4J7tr6aB" target="_blank" rel="noopener">OpenReview #42334</a></div>
<p>ICLR 2027 submission #42334 proposes Skill-Conditioned Policy Optimization (SCPO), an RL method for LLM math reasoning that tracks skill utility to evolve an external skill library. Fig. 3 (p. 9) plots 8 skill-library evolution curves across 4 panels over 60 training steps.</p>
<p>All 8 curves in Fig. 3 (488/488 plotted vertices across all 4 panels) come from one <code>np.random.default_rng(908)</code> stream in 8 consecutive 61-draw blocks.</p>
<p>Wrong seed 0 is a 33,040,000x worse fit.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t1_overlay.webp" alt="Submission #42334 Fig. 3 (p. 9) vs np.random.default_rng(908) overlay on all 8 curves" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact script behind all 8 curves: smooth exponential/Weibull trends plus <code>rng(908)</code> noise and pinned endpoints.</p>
<p>Panels (b) and (c) even plot the same metric (&quot;new skills extracted / step&quot;) as two different synthetic curves: 2.67→0.75 vs 3.60→0.80.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t2_code_control.webp" alt="Exact numpy script behind all 8 curves, seed-908 vs seed-0 control, and Panel (b) vs (c) metric mismatch" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 5.6 (p. 8) describes Fig. 3 as measured dynamics (&quot;the total number of stable skills keeps increasing&quot;, &quot;quarantined skills increase and eventually dominate&quot;).</p>
<p>On p. 10, the AI Use Statement says generating synthetic datasets is &quot;not applicable to this work.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t3_text_statements.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/1N4J7tr6aB/t3_text_statements.webp" alt="Submission #42334 Section 5.6 (p. 8) and AI Use Statement (p. 10)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3 is the sole evidence for SCPO&#x27;s skill-library evolution claim.</p>
</div>
<div class="case-block" id="case-6LAmMM4UIV" data-label="IG-Search">
<h4>IG-Search: Step-Level Information Gain Rewards for Search-Augmented Reasoning<a class="case-anchor" href="#case-6LAmMM4UIV" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=6LAmMM4UIV" target="_blank" rel="noopener">OpenReview #42861</a></div>
<p>#42861 (IG-Search) proposes step-level Information Gain (IG) rewards in GRPO <a id="refsrc-6LAmMM4UIV-1" href="#ref-6LAmMM4UIV-1">[1]</a> for search-augmented QA reasoning.</p>
<p>Figure 3 (p. 8) and Appendix Figures 9 (p. 26, λ search avoidance) and 11 (p. 28, per-position IG) show its training dynamics.</p>
<p>Fig. 11 (p. 28, backing per-position IG separation) plots 3 curves over 200 steps.</p>
<p>All 3 are exact <code>np.random.seed(0)</code>: logistic + <code>sigma*randn(200)</code> smoothed by <code>rolling(6, min_periods=1).mean()</code>, matching all 585 vertices (seed 1: &gt;20M× worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t1_fig11_exact.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t1_fig11_exact.webp" alt="IG-Search Fig. 11 unaltered vs np.random.seed(0) + rolling(6) overlay and exact code" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Same in main Fig. 3 (all 8 curves, p. 8) and Appendix Fig. 9 (both λ runs, p. 26): hand-typed 11-knot <code>np.interp</code> arrays + <code>np.random.seed(0/10/20)</code> noise.</p>
<p>All 13 training curves (2,090 vertices) match (wrong seed +1: 23M–40M× worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t2_fig3_fig9_exact.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t2_fig3_fig9_exact.webp" alt="IG-Search main Fig. 3 (all 8 curves) and Appendix Fig. 9 (both curves) vs exact np.interp + seed(0/10/20) recipes" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The prose even contradicts the synthetic plots.</p>
<p>On p. 26, both the text and Fig. 9 caption say λ=1.0 &quot;decays monotonically toward 1.0&quot;.</p>
<p>The plotted red curve peaks at 1.38 and drops to 0.40 (last-20 mean 0.47), because its hardcoded knots end at <code>[..., 0.51, 0.50, 0.48]</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t3_fig9_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t3_fig9_contradiction.webp" alt="Fig. 9 (p. 26) showing λ=1.0 ending at 0.40 alongside unaltered p. 26 body text and caption claiming it decays monotonically toward 1.0" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>On p. 28, even after rewriting Appendix O during rebuttal (shown in blue), the paper still claims <code>IG(0) &gt; IG(1) &gt; IG(2)</code> &quot;holds from the first training iteration and persists throughout training.&quot;</p>
<p>In Fig. 11, <code>IG(1) &lt;= IG(2)</code> at 6 iterations between 17 and 25.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t4_fig11_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6LAmMM4UIV/t4_fig11_contradiction.webp" alt="Revised Appendix O text and caption (p. 28, rebuttal text in blue) alongside zoomed Fig. 11 iterations 1–35 showing IG(1) &lt;= IG(2) at 6 iterations" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was desk-rejected on Nov 20. Figs. 3, 9 &amp; 11 stayed byte-identical after rebuttal (with p. 9&#x27;s &quot;No AI tools were used at any stage&quot;).</p>
<p>This hits all 13 training curves.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-6LAmMM4UIV-1"><a href="#refsrc-6LAmMM4UIV-1">[1]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
</div>
</div>
<div class="case-block" id="case-pep79Uc1B8" data-label="GGRP">
<h4>Recovering Silenced Gradients: Noise-Robust Prompt Tuning for Vision-Language Models<a class="case-anchor" href="#case-pep79Uc1B8" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=pep79Uc1B8" target="_blank" rel="noopener">OpenReview #13160</a></div>
<p>#13160 (GGRP) proposes noise-robust prompt tuning for vision-language models (CLIP <a id="refsrc-pep79Uc1B8-1" href="#ref-pep79Uc1B8-1">[1]</a>) to recover &quot;silenced gradients&quot; on hard clean samples.</p>
<p>Figure 1 (p. 2) shows hard-sample rejection (R_hard) and gradient ratio (η_t) on Caltech101 <a id="refsrc-pep79Uc1B8-2" href="#ref-pep79Uc1B8-2">[2]</a> at 25% and 75% noise.</p>
<p>All four solid &quot;Ours (GGRP)&quot; curves in Fig. 1 (50 points on <code>linspace(0, 50, 50)</code>) come from one <code>np.random.seed(0)</code> script.</p>
<p>Sub-pixel fit to the PNG: rms 0.0013–0.0019 px. Wrong seed or +1 shift: 2.1–3.2 px (~1,500x worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t1_overlay.webp" alt="GGRP Fig. 1 (p. 2) unaltered vs np.random.seed(0) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact <code>seed(0)</code> script behind all 8 curves.</p>
<p>Each GGRP curve is a closed-form <code>exp</code> + <code>sin</code> trend plus raw <code>rand(50)</code>.</p>
<p>The 4 dashed &quot;Baseline (NLPrompt)&quot; <a id="refsrc-pep79Uc1B8-3" href="#ref-pep79Uc1B8-3">[3]</a> curves use the <code>randn(50)</code>/<code>rand(50)</code> draws in between, each ranking 1st of 1,000 control seeds (0.33–0.85 px).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t2_code_baselines.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t2_code_baselines.webp" alt="Exact np.random.seed(0) script, GGRP controls, and NLPrompt 1,000-seed rank test" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 1&#x27;s caption says &quot;(curves lightly smoothed for readability).&quot;</p>
<p>That&#x27;s false: the noise is raw <code>np.random.rand(50)</code> (a 3-pt smooth worsens the fit 478–836x).</p>
<p>Sec. 3.2 calls it a &quot;Gradient Contribution Tracking experiment on the Caltech101 dataset.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t3_caption_sec32.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/pep79Uc1B8/t3_caption_sec32.webp" alt="GGRP Fig. 1 caption (p. 2), Sec. 3.2 Experimental Analysis (p. 4), and smoothing check" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>This paper was withdrawn Nov 16 after reviews.</p>
<p>Fig. 1 is the paper&#x27;s only data plot, and all 8 curves are <code>seed(0)</code> numpy.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-pep79Uc1B8-1"><a href="#refsrc-pep79Uc1B8-1">[1]</a> Radford et al., <a href="https://arxiv.org/abs/2103.00020"><i>Learning Transferable Visual Models From Natural Language Supervision</i></a>, ICML 2021</span>
<span id="ref-pep79Uc1B8-2"><a href="#refsrc-pep79Uc1B8-2">[2]</a> Fei-Fei et al., <a href="https://doi.org/10.1109/CVPR.2004.383"><i>Learning Generative Visual Models from Few Training Examples: An Incremental Bayesian Approach Tested on 101 Object Categories</i></a>, CVPR Workshops 2004</span>
<span id="ref-pep79Uc1B8-3"><a href="#refsrc-pep79Uc1B8-3">[3]</a> Pan et al., <a href="https://arxiv.org/abs/2412.01256"><i>NLPrompt: Noise-Label Prompt Learning for Vision-Language Models</i></a>, CVPR 2025</span>
</div>
</div>
<div class="case-block" id="case-uZy3BzTx20" data-label="SR-PPO">
<h4>Learning with a Single Rollout via Pass@k Policy Optimization<a class="case-anchor" href="#case-uZy3BzTx20" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=uZy3BzTx20" target="_blank" rel="noopener">OpenReview #27449</a></div>
<div class="colleague-note">While a discrepancy between plots and tables alone could suggest an accidental placeholder, the revised version redrew the plots and again used seeded random noise.</div>
<p>#27449 SR-PPO trains LLM reasoning with RL from one rollout per prompt. A Pass@k reweighting gives hard prompts more weight.</p>
<p>We look at Fig. 1(a): per-prompt gradient noise-to-signal ratio (NSR) for easy, medium and hard prompts.</p>
<p>All 216 points of Fig. 1(a) in the submission sit where <code>np.random.default_rng(11)</code> normal draws put them: 216/216 match to 2e-5 pt (black dots, right).</p>
<p>Both the NSR value of each point and its horizontal spread are draws.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t1_overlay.webp" alt="Intact Fig. 1 (submission p. 2) and the same crop with the default_rng(11) points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Each group is one block of 72 draws: easy NSR = <code>178.4 + 41.6·z[0:72]</code>, medium <code>78.7 + 21.6·z[144:216]</code>, hard <code>28.0 + 11.5·z[288:360]</code> (3 points clipped at a floor).</p>
<p>Right: plotted vs. drawn values. Seed 12 is 7–9 pt off.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t2_code.webp" alt="Code that reproduces Fig. 1(a), and plotted easy NSR vs. seed-11 and seed-12 draws" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Table 2 lists 73/16/39 prompts, NSR means 177.915/78.188/27.496, medians 55.16/49.02/15.53.</p>
<p>The plot has 72 points per group, means near the table&#x27;s, medians 178.7/81.8/29.6.</p>
<p>Text (p. 2): &quot;Empirically, harder prompts yield less noisy gradient estimates as shown in Figure 1(a)&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t3_table.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t3_table.webp" alt="Intact Table 2 (submission p. 8), and count, mean and median of the plotted points read from the PDF" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The revised PDF (Nov 16) has new numbers (Table 2 means 309.01/104.35/76.83). Its Fig. 1(a) is again exact: <code>NSR = a + b·exp(0.45·z)</code> with <code>z</code> from <code>default_rng(7)</code>, and horizontal spread from uniform draws. All 86 points match to 1e-5 pt (2 lie above the axes and are cut off).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t4_revision.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/uZy3BzTx20/t4_revision.webp" alt="Intact revised Fig. 1 top row (current PDF p. 2) and the same crop with the default_rng(7) points" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Rejected at ICLR 2027.</p>
</div>

<div class="case-block" id="case-5QXqEF9niI" data-label="Physio-DPO">
<h4>Physio-DPO: Aligning Protein Language Models with Local Energy Gaps to Mitigate Structural Hallucinations<a class="case-anchor" href="#case-5QXqEF9niI" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=5QXqEF9niI" target="_blank" rel="noopener">OpenReview #21292</a></div>
<p>#21292 Physio-DPO fine-tunes a protein language model (ProGen2-XL <a id="refsrc-5QXqEF9niI-1" href="#ref-5QXqEF9niI-1">[1]</a>) with DPO <a id="refsrc-5QXqEF9niI-2" href="#ref-5QXqEF9niI-2">[2]</a>, weighting preference pairs by local energy gaps.</p>
<p>We look at Fig. 4: energy vs. confidence (pLDDT) of generated proteins, Standard DPO vs. Physio-DPO, 3000 points per panel.</p>
<p>All 6000 points of Fig. 4 (the small dots under the density shading) sit where <code>np.random.seed(42)</code> normal draws put them: max deviation 1e-4 pt (black dots, bottom).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t1_overlay.webp" alt="Intact Fig. 4 (p. 7) and the same crop with the 6000 seed-42 points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Standard DPO is two clusters: 2100 points at pLDDT 80±12, energy −30±19, and 900 points at pLDDT 88±5, energy 40±24 (centred in the &quot;Hallucinations&quot; box). Physio-DPO is one cluster at 88±7, −60±14. pLDDT capped at 100.</p>
<p>Seed 43 instead of 42: off by 14 pLDDT, 30 REU.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t2_code.webp" alt="Code that reproduces Fig. 4, and plotted energy vs. seed-42 and seed-43 draws" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper reads the figure as its answer to experimental question (Q2), &quot;whether Physio-DPO mitigates structural hallucinations&quot;:</p>
<p>&quot;Figure 4 shows a distinct high-confidence, high-energy population under standard DPO. This population is largely absent under Physio-DPO&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/5QXqEF9niI/t3_text.webp" alt="Intact Q2 sentence (p. 5) and Mitigating Hallucinations paragraph (p. 7), claims boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was withdrawn from ICLR 2027, and the current OpenReview PDF still contains Fig. 4 as shown.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-5QXqEF9niI-1"><a href="#refsrc-5QXqEF9niI-1">[1]</a> Nijkamp et al., <a href="https://arxiv.org/abs/2206.13517"><i>ProGen2: Exploring the Boundaries of Protein Language Models</i></a>, Cell Systems 2023</span>
<span id="ref-5QXqEF9niI-2"><a href="#refsrc-5QXqEF9niI-2">[2]</a> Rafailov et al., <a href="https://arxiv.org/abs/2305.18290"><i>Direct Preference Optimization: Your Language Model is Secretly a Reward Model</i></a>, NeurIPS 2023</span>
</div>
</div>

<div class="case-block" id="case-YKHB1yEnWz" data-label="PACT">
<h4>Plausibility Is Not Quality: Observability-Aware Optical Evidence for Surveillance Image Assessment<a class="case-anchor" href="#case-YKHB1yEnWz" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=YKHB1yEnWz" target="_blank" rel="noopener">OpenReview #11502</a></div>
<p>#11502 PACT scores how physically plausible a surveillance frame looks, separately from its image quality. The paper&#x27;s central claim is that quality (MOS) and plausibility (PPS) are &quot;dissociable&quot;.</p>
<p>We look at Fig. 9: human ratings and PACT predictions.</p>
<p>All 1440 points of Fig. 9 (&quot;Human ratings&quot; and &quot;PACT predictions&quot;, real and AI-generated frames) come out of <code>np.random.default_rng(31)</code>, matching to 1e-4 pt (the PDF&#x27;s rounding level).</p>
<p>Black dots = generated points.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t1_overlay.webp" alt="Intact Fig. 9 (p. 18), and the same figure with the default_rng(31) points overlaid" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Human MOS of the real frames is <code>1.1 + 3.8·rng.random(400)</code>. Human PPS is a line in MOS plus normal draws, capped at 0.97.</p>
<p>The &quot;PACT predictions&quot; are those same values plus the generator&#x27;s next normal draws. Seed 32 is 35 pt off.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t2_code.webp" alt="Code that reproduces all 1440 points, and plotted human MOS vs. rng.random for seed 31 and seed 32" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Spearman ρ of the plotted points: 0.8136 and 0.2169 (human, real vs. generated), 0.7517 and 0.1942 (PACT).</p>
<p>The text reports 0.814 / 0.217 and 0.752 / 0.195 as the evidence for the dissociation (Sec. 3.3, Sec. 5.5).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YKHB1yEnWz/t3_text.webp" alt="Intact paragraphs on p. 5 and p. 9 with the correlation statements boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Withdrawn from ICLR 2027, with no author response on OpenReview.</p>
</div>

<div class="case-block" id="case-Hoj8bAyczQ" data-label="OP-FRS">
<h4>Controlling Functional Drift in Replay-Free Continual Open-Vocabulary Segmentation<a class="case-anchor" href="#case-Hoj8bAyczQ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=Hoj8bAyczQ" target="_blank" rel="noopener">OpenReview #14082</a></div>
<p>#14082 (OP-FRS) adapts an open-vocabulary segmenter to new datasets. It filters each update with a &quot;composed Jacobian&quot; that predicts how the update changes protected outputs.</p>
<p>We look at Fig. 6 (left): predicted vs. exact change, 150 residuals in each of 3 stages.</p>
<p>449 of the 450 points sit where draws of <code>np.random.default_rng(2027)</code> put them (black dots, right), to 3e-4 pt.</p>
<p>The one left over is a Structural point where the formula gives a negative value (−0.07), while the plot shows 0.096 there.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t1_overlay.webp" alt="Intact Fig. 6 left (p. 9) and the same crop with the seed-2027 points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>One stream, stage by stage: <code>pred = rng.lognormal(mu, s, 150)</code>, then <code>exact = a·pred + rng.normal(0, b, 150)</code>.</p>
<p>So the &quot;exact&quot; change is the &quot;predicted&quot; change times ~1 plus fresh noise.</p>
<p>Right: seed 2027 gives a line, seed 2028 a cloud (5.8 pt off after refitting).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t2_code.webp" alt="Code that reproduces Fig. 6 left, and plotted x vs. seed-2027 and seed-2028 draws" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 4.5 reads it as data: &quot;The predicted first-order changes closely follow the exact finite protected-output changes across structural, readout, and semantic residuals.&quot;</p>
<p>The revision adds Table 17, and its mean norms (0.4828/0.4931, ...) are the means of the plotted points.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/Hoj8bAyczQ/t3_text.webp" alt="Intact Fig. 6 with Sec. 4.5 paragraph (p. 9) and Table 17 (p. 25, revised PDF), claim and mean columns boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 6 is the same in the submission and the revised PDF. Rejected at ICLR 2027.</p>
</div>

<div class="case-block" id="case-PIGKDEmNPQ" data-label="BranchFence">
<h4>BranchFence: Closing Recoverable Query-Planning Hazards under Fixed Native Exposure<a class="case-anchor" href="#case-PIGKDEmNPQ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=PIGKDEmNPQ" target="_blank" rel="noopener">OpenReview #18384</a></div>
<p>#18384 (BranchFence) reranks PostgreSQL&#x27;s join-planning choices to avoid spills and timeouts.</p>
<p>We look at Fig. 2: per-query speedups on the 113 JOB <a id="refsrc-PIGKDEmNPQ-1" href="#ref-PIGKDEmNPQ-1">[1]</a> queries, the source of the abstract&#x27;s &quot;spill-prone JOB queries gain a median 3.8× speedup&quot;.</p>
<p>All 113 plotted speedups (99 non-spill, 14 spill) are <code>np.random.seed(42)</code> normal draws 0–112 with five fixed means and scales. The horizontal jitter is the next 113 draws.</p>
<p>Black dots = generated points, matching to 2e-5 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t1_overlay.webp" alt="Intact Fig. 2 (p. 7), panel (b), and panel (b) with the np.random.seed(42) points overlaid" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The code uses means <code>1.32 / 1.65 / 0.94</code> for three blocks of non-spill queries and <code>3.80 / 2.40</code> for the spill queries, each times a fixed scale.</p>
<p>With seed 43 and the same blocks refit, the residual is 3.4 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t2_code.webp" alt="Code that reproduces all 113 speedups, and plotted vs. generated values for seed 42 and seed 43" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The plotted values do not give the figure&#x27;s own numbers: spill median 3.46 (label: 3.8×), 13/113 = 11.5% above 2× (caption: 24.8%), 11/113 = 9.7% below 1× (caption: 7.1%).</p>
<p>Panel (a)&#x27;s CDF is the same 113 values, and its two marked points sit off the curve.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t3_stats.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/PIGKDEmNPQ/t3_stats.webp" alt="Intact Fig. 2 caption and RQ6 paragraph (p. 7) with the numbers boxed, and Fig. 2(a) with rings where the curve is at 1× and 2×" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Desk-rejected at ICLR 2027, with no reviews or author response and the OpenReview PDF unchanged from the submission.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-PIGKDEmNPQ-1"><a href="#refsrc-PIGKDEmNPQ-1">[1]</a> Leis et al., <a href="https://doi.org/10.14778/2850583.2850594"><i>How Good Are Query Optimizers, Really?</i></a>, PVLDB 2015</span>
</div>
</div>

<div class="case-block" id="case-mJmUiHJyf9" data-label="TRAQ">
<h4>Beyond Modality Importance: Token Routing Attention for Multimodal LLM Quantization<a class="case-anchor" href="#case-mJmUiHJyf9" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=mJmUiHJyf9" target="_blank" rel="noopener">OpenReview #29246</a></div>
<p>#29246 (TRAQ) quantizes multimodal LLMs by routing each token between a text and a vision smoothing scale, based on its activation magnitude.</p>
<p>We look at Fig. 3: activation magnitude vs. routing weight for the 324 vision and 30 text tokens of one Qwen2.5-VL-7B <a id="refsrc-mJmUiHJyf9-1" href="#ref-mJmUiHJyf9-1">[1]</a> input.</p>
<p>All 354 points of Fig. 3 come from one <code>np.random.default_rng(7)</code> stream: lognormal activation magnitudes, then a sigmoid of them plus normal noise as the routing weight.</p>
<p>Black dots (right) land on every point (max error 2e-4 pt).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t1_overlay.webp" alt="Intact Fig. 3 (p. 10) and the same crop with the generated points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Parameters are round: <code>lognormal(log 2.6, 0.45)</code> for vision and <code>lognormal(log 1.1, 0.6)</code> for text, with routing weight = <code>sigmoid(1.6·(x − 1.6) + 0.45·noise)</code>.</p>
<p>Control: log magnitude vs. the seed-7 draws gives r = 1.000. For 9,999 other seeds, |r| ≤ 0.22.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t2_code.webp" alt="Code that gives Fig. 3, and log magnitude vs. draws for seed 7, seed 8 and 9,999 other seeds" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 4.4 presents this as an analysis &quot;on a representative Qwen2.5-VL-7B input containing 324 vision tokens and 30 text tokens&quot;, and Fig. 3 &quot;shows that routing weights are strongly correlated with token activation magnitudes&quot;.</p>
<p>In the generator, that link is the sigmoid&#x27;s slope.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/mJmUiHJyf9/t3_text.webp" alt="Sec. 4.4 (p. 9), claims boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3 is identical in the submission (p. 9) and the revised OpenReview PDF (p. 10). Rejected at ICLR 2027.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-mJmUiHJyf9-1"><a href="#refsrc-mJmUiHJyf9-1">[1]</a> Bai et al., <a href="https://arxiv.org/abs/2502.13923"><i>Qwen2.5-VL Technical Report</i></a>, arXiv 2025</span>
</div>
</div>

<div class="case-block" id="case-yFskqfP4mX" data-label="GSPS">
<h4>GSPS: Global Style-guided Protection Synthesis for Ownership Verification and Leakage Tracing of Unlabeled Datasets in Semi-Supervised Learning<a class="case-anchor" href="#case-yFskqfP4mX" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=yFskqfP4mX" target="_blank" rel="noopener">OpenReview #9093</a></div>
<p>#9093 (GSPS) watermarks unlabeled text datasets with an LLM-chosen writing style. Its QASS module evolves style prompts, scored by four sub-metrics (SF, LS, SR, CT) and their mean CS.</p>
<p>We look at Fig. 2 (p. 20, p. 18 in the submission): QASS trajectories over 25 rounds.</p>
<p>Five of the eight sub-metric curves in Fig. 2 (SR and CT on AG News <a id="refsrc-yFskqfP4mX-1" href="#ref-yFskqfP4mX-1">[1]</a>, and LS, SR, and CT on MMLU <a id="refsrc-yFskqfP4mX-2" href="#ref-yFskqfP4mX-2">[2]</a>) are each a saturating exponential plus scaled draws from <code>np.random.seed(42)</code>.</p>
<p>Black dots show our reconstruction. Residual ≤ 1.1e-5 pt, compared to 1.1–1.3 pt with seed 43.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t1_fig2_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t1_fig2_overlay.webp" alt="Intact Fig. 2 (p. 20) and the same crop with the generated points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The draws are consecutive blocks of 25: draws 50–99 (AG News) and 125–199 (MMLU). The limits are round: <code>0.87, 0.90, 0.86, 0.84, 0.86</code>.</p>
<p>The composite curves (b) and (d) equal the mean of the four sub-metric curves (Eq. 15) to 1e-6, including &quot;Opt θ* (0.88)&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t2_code.webp" alt="Generator for the five curves, fitted parameters, residual and wrong-seed control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 3.2.2 (p. 7) states: &quot;As shown in Figures 2 and 3, this search converges within 20 iterations&quot;.</p>
<p>The rebuttal restates: &quot;This search converges within 20 iterations and increases WSR from about 44% with random styles to 91.5% on AG News and 86.8% on MMLU.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yFskqfP4mX/t3_text.webp" alt="Intact Sec. 3.2.2 paragraph (p. 7), convergence claim boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 2 is unchanged in the revision. Rejected at ICLR 2027.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-yFskqfP4mX-1"><a href="#refsrc-yFskqfP4mX-1">[1]</a> Zhang et al., <a href="https://arxiv.org/abs/1509.01626"><i>Character-level Convolutional Networks for Text Classification</i></a>, NeurIPS 2015</span>
<span id="ref-yFskqfP4mX-2"><a href="#refsrc-yFskqfP4mX-2">[2]</a> Hendrycks et al., <a href="https://arxiv.org/abs/2009.03300"><i>Measuring Massive Multitask Language Understanding</i></a>, ICLR 2021</span>
</div>
</div>

<div class="case-block" id="case-w5JR2zPMQM" data-label="OP-GRPO">
<h4>OP-GRPO: Efficient Off-Policy GRPO for Flow-Matching Models<a class="case-anchor" href="#case-w5JR2zPMQM" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=w5JR2zPMQM" target="_blank" rel="noopener">OpenReview #1652</a></div>
<div class="colleague-note">In this case we are unsure whether the inserted fabricated data has a significant impact on the paper's results.</div>
<p>#1652 (OP-GRPO) adds a replay buffer, sequence-level importance correction, and trajectory truncation to Flow-GRPO <a id="refsrc-w5JR2zPMQM-1" href="#ref-w5JR2zPMQM-1">[1]</a> for flow-matching image and video models.</p>
<p>Figure 6(b) (p. 9) shows an ablation of the off-policy ratio on GenEval <a id="refsrc-w5JR2zPMQM-2" href="#ref-w5JR2zPMQM-2">[2]</a>, and Figure 3(c) (p. 6) shows the headline GenEval curve.</p>
<p>In Fig. 6(b), the last 29% of OP-GRPO (steps 498–700) and 36% of OP-GRPO-5 (446–700) are padded with <code>np.random.default_rng(7)</code> and <code>default_rng(42)</code>.</p>
<p>96/96 and 120/126 tail vertices match (wrong seed 1 is a &gt;22M× worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t1_fig6b_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t1_fig6b_overlay.webp" alt="OP-GRPO Fig. 6(b) unaltered vs default_rng(7) and default_rng(42) overlays and exact numpy formulas" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 6(b)&#x27;s OP-GRPO is the first 700 steps of headline Fig. 3(c) (p. 6): the same <code>default_rng(7)</code> tail runs from step 498 to 1500 (67% of the run, 399/399 vertices match, 8 clipped at 0.980).</p>
<p>At its last real step (496), OP-GRPO is 0.68, still below Flow-GRPO&#x27;s 0.81.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t2_fig3c_headline.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t2_fig3c_headline.webp" alt="OP-GRPO Fig. 3 (p. 6) with (c) GenEval boxed and full steps 498–1500 default_rng(7) fit" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Below Fig. 6(b), Sec. 5.5 says &quot;We adopt 25% as the best trade-off throughout&quot;, while OP-GRPO-25 (green) collapses from 0.65 to 0.55 and Table 3 (p. 18) lists 0.125.</p>
<p>Page 10&#x27;s AI statement says LLMs wrote plotting code, &quot;verified against the underlying experimental results.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t3_text_25_ai.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/w5JR2zPMQM/t3_text_25_ai.webp" alt="OP-GRPO Sec. 5.5 (p. 9), Appendix Table 3 (p. 18), and AI Use Statement (p. 10)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was withdrawn Nov 11 after reviews.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-w5JR2zPMQM-1"><a href="#refsrc-w5JR2zPMQM-1">[1]</a> Liu et al., <a href="https://arxiv.org/abs/2505.05470"><i>Flow-GRPO: Training Flow Matching Models via Online RL</i></a>, NeurIPS 2025</span>
<span id="ref-w5JR2zPMQM-2"><a href="#refsrc-w5JR2zPMQM-2">[2]</a> Ghosh et al., <a href="https://arxiv.org/abs/2310.11513"><i>GenEval: An Object-Focused Framework for Evaluating Text-to-Image Alignment</i></a>, NeurIPS 2023</span>
</div>
</div>
<div class="case-block" id="case-BcLTOzeLdx" data-label="EI-MARL">
<h4>Economics-Informed and Coordination-Aware Multi-Agent RL for Multi-Government Economic Policy Design<a class="case-anchor" href="#case-BcLTOzeLdx" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=BcLTOzeLdx" target="_blank" rel="noopener">OpenReview #24228</a></div>
<div class="colleague-note">The authors removed the problematic plots after reviewers pointed out an unrelated issue with them. Still, we consider the attempt at submitting fabricated data highly problematic.</div>
<p>#24228 proposes EI-MARL and MG-Coord for multi-government economic policy RL, aiming for higher sample efficiency and policy stability.</p>
<p>Figures 3–4 (pp. 7–8) of the initial Sept 16 submission show its main-text learning curves: 9 welfare curves captioned &quot;averaged over 5 seeds.&quot;</p>
<p>All 9 (1,734 pts) come from <code>np.random.default_rng(1..5)</code> (wrong seed 0 is a 617,000x worse fit).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t1_overlay.webp" alt="Submission #24228 Figs. 3–4 vs np.random.default_rng(1..5) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind all 9 curves.</p>
<p>Seeds 1–4 are reused verbatim across both figures (e.g., EI-MARL in Fig. 3 and Independent DDPG <a id="refsrc-BcLTOzeLdx-1" href="#ref-BcLTOzeLdx-1">[1]</a> in Fig. 4 share <code>rng(1)</code>).</p>
<p>Fig. 4&#x27;s caption &quot;Independent DDPG collapses&quot; is a hardcoded dip: <code>1 - 0.5*exp(-(x-1)**2/0.3)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t2_code_fig4.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t2_code_fig4.webp" alt="Exact formula behind all 9 curves and Fig. 4 caption" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 3&#x27;s hardcoded asymptotes (<code>1.11, 0.83, 0.79, 0.91, 0.94</code>) come straight from Table 2.</p>
<p>That leaves DDPG (<code>0.83</code>) permanently below the <code>0.888</code> (<code>0.8*1.11</code>) threshold, contradicting its caption: &quot;2.8M environment steps versus 9.4M for DDPG&quot; (plotted: 1.81M vs never).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t3_fig3_table2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t3_fig3_table2.webp" alt="Submitted Table 2 and Fig. 3 caption threshold contradiction" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Reviewers flagged Fig. 3&#x27;s caption mismatch (not the numpy seeds). The authors posted no reply and uploaded a 20-page Nov 8 rewrite.</p>
<p>Figs. 3–4 vanished silently. Q2 GDP fell 49x–1,697x (100 vs 1,000 households), and MG-Coord (full) dropped below comm-only at FINAL.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t4_revision_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/BcLTOzeLdx/t4_revision_tables.webp" alt="Submitted Table 3 (16 Sep) vs Revised Table 4 (8 Nov)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>To be fair: the Sept 16 draft was unfinished (empty Sec. 5.3, &quot;Table ??&quot;), rejected Dec 17, and the Nov 8 rewrite dropped Figs. 3–4 for real runs (EI-MARL trailed Rule/LLM/PPO <a id="refsrc-BcLTOzeLdx-2" href="#ref-BcLTOzeLdx-2">[2]</a>, Table 16).</p>
<p>Still, both initial plots claimed &quot;averaged over 5 seeds.&quot;</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-BcLTOzeLdx-1"><a href="#refsrc-BcLTOzeLdx-1">[1]</a> Lillicrap et al., <a href="https://arxiv.org/abs/1509.02971"><i>Continuous control with deep reinforcement learning</i></a>, ICLR 2016</span>
<span id="ref-BcLTOzeLdx-2"><a href="#refsrc-BcLTOzeLdx-2">[2]</a> Schulman et al., <a href="https://arxiv.org/abs/1707.06347"><i>Proximal Policy Optimization Algorithms</i></a>, arXiv 2017</span>
</div>
</div>
<div class="case-block" id="case-50upNlZ0Z2" data-label="TaCo">
<h4>Task-Aligned Context Distillation: Set-Wise Selection with Structural and Geometric Priors<a class="case-anchor" href="#case-50upNlZ0Z2" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=50upNlZ0Z2" target="_blank" rel="noopener">OpenReview #4748</a></div>
<p>TaCo (ICLR 2027 #4748) uses RL with structural and geometric priors to compress long contexts. Appendix Fig. 3 (p. 17) shows &quot;RL Training Stability over 5 Random Seeds&quot; and a &quot;± 1 Std Dev&quot; band.</p>
<p>All 3 curves + the band match one numpy script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t1_fig3_overlay.webp" alt="TaCo Appendix C.3 and Fig. 3 vs RandomState(42, 100, 200) and exp(-x/400) band overlay and residuals" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Exact code behind all 3 curves (1,225 vertices): logistic target + EMA + AR(1) noise from <code>RandomState</code> seeds 42, 100, 200 (wrong seed +1: 15M–61M× worse).</p>
<p>&quot;TaCo Mean Reward&quot; isn&#x27;t a 5-seed mean. It&#x27;s seed 42, and its &quot;± 1 Std Dev&quot; band is exact <code>0.015 + 0.12*exp(-x/400)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t2_code_control.webp" alt="Exact numpy script behind Fig. 3 curves and std band, plus seed 42 vs seed 43 control and exact band half-width" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Why are the ablations noisier and lower? Hardcoded params: TaCo gets ceiling 0.85 and noise 0.0012, <code>w/o Manifold</code> &amp; <code>w/o Symbolic</code> get 0.77 and 0.0035/0.003.</p>
<p>Main text (pp. 4–5) cites Fig. 3 to show &quot;no single inductive bias can suppress both&quot; and &quot;stable credit assignment&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t3_main_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/50upNlZ0Z2/t3_main_claims.webp" alt="TaCo main-text citations to Appendix C.3 Figure 3 on pages 4 and 5" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>To be fair: this affects Appendix Fig. 3 (p. 17), no main results.</p>
<p>Still, Fig. 3 is its sole empirical evidence for &quot;stable credit assignment&quot;, yet all 3 curves and the std band are fabricated.</p>
</div>
<div class="case-block" id="case-7hFGTe1Y1j" data-label="TempoRoute">
<h4>TempoRoute: Control-Relevance Routing over Temporal Skips and Recurrent Depth in World-Model Planning<a class="case-anchor" href="#case-7hFGTe1Y1j" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=7hFGTe1Y1j" target="_blank" rel="noopener">OpenReview #18519</a></div>
<p>#18519 TempoRoute proposes a world-model planner for continuous control that routes each imagined node to a multi-step skip, one-step standard, or recurrent-depth burst operator.</p>
<p>Appendix Figure 5 (p. 20) shows a &quot;Walker-Run segment: deployed burst probability&quot; <a id="refsrc-7hFGTe1Y1j-1" href="#ref-7hFGTe1Y1j-1">[1]</a> trace with &quot;stance-contact annotations.&quot;</p>
<p>All 620 plotted points come from one 7-line <code>np.random.seed(7)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t1_fig5_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t1_fig5_overlay.webp" alt="TempoRoute Appendix Fig. 5 vs np.random.seed(7) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind Fig. 5 (wrong seed 8 is 9,700,000× worse).</p>
<p>It adds a 1.35 Hz sine wave, five identical Gaussians (<code>h=0.62</code>, <code>w=0.018</code>) centered on the 5 contact markers (<code>0.41..2.28</code> s), plus <code>0.018*randn(620)</code>, clipped to <code>[0.02, 1.0]</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t2_code_noise.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t2_code_noise.webp" alt="Exact 7-line script behind Fig. 5 and seed(7) vs wrong seed(8) noise match" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Sec. 1 (p. 1) opens with: &quot;One Walker-Run route trace places its largest burst-probability peaks near stance contacts (Figure 5).&quot;</p>
<p>Sec. 6 (p. 9) cites it among &quot;Four observations&quot; for the mechanism, never labeled synthetic. The 5 peaks differ only by riding the sine wave.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t3_claims_decomp.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/7hFGTe1Y1j/t3_claims_decomp.webp" alt="Sec. 1 Introduction, Sec. 6 Discussion, and sine + 5 identical Gaussians decomposition" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>To be fair: #18519 was desk-rejected at ICLR 2027 (never revised), and this hits only Appendix Fig. 5, not Tables 1–17 or Figs. 2–4.</p>
<p>Still, Fig. 5 is cited first in the Intro as the sole evidence for contact-aligned bursts, and the peaks are hardcoded.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-7hFGTe1Y1j-1"><a href="#refsrc-7hFGTe1Y1j-1">[1]</a> Tassa et al., <a href="https://arxiv.org/abs/1801.00690"><i>DeepMind Control Suite</i></a>, arXiv 2018</span>
</div>
</div>
<div class="case-block" id="case-4kWaRylmcv" data-label="MORL">
<h4>Breaking the Orchestration Monoculture: Training Generalizable LLM Agents via Multi-Orchestration Reinforcement Learning<a class="case-anchor" href="#case-4kWaRylmcv" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=4kWaRylmcv" target="_blank" rel="noopener">OpenReview #16787</a></div>
<div class="colleague-note">Sec. 3.5 (p. 5) says &quot;Appendix E.3 illustrates this failure mode,&quot;. It is possible an AI agent had generated illustrative data that was then taken as real data.</div>
<p>#16787 (MORL) trains LLM agents with GRPO <a id="refsrc-4kWaRylmcv-1" href="#ref-4kWaRylmcv-1">[1]</a> over a fixed pool of 5 reasoning orchestrations, using Discounted-UCB <a id="refsrc-4kWaRylmcv-2" href="#ref-4kWaRylmcv-2">[2]</a> routing instead of mutating orchestrations mid-training.</p>
<p>Appendix Figure 6 (p. 20) shows two 100-step RL runs on Search QA (Qwen2.5-3B-Ins <a id="refsrc-4kWaRylmcv-3" href="#ref-4kWaRylmcv-3">[3]</a>): &quot;fixed pool + curriculum routing&quot; vs. &quot;pool mutated during training.&quot;</p>
<p>Both curves (202/202 points) come from one <code>np.random.default_rng(7)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t1_overlay.webp" alt="MORL Appendix Fig. 6 vs np.random.default_rng(7) overlay" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Here is the exact code behind both curves. Wrong seed 1 is 12,158,760× worse overall (16.8M× on the mutated curve).</p>
<p>Both share one logistic <code>base</code>. The mutated curve adds a sine wave, a hardcoded <code>-7</code> Gaussian dip at step 54, a <code>-3</code> drop at step 58, and <code>0.9*rng(7)</code> noise.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t2_code_control.webp" alt="Exact numpy script behind both curves and seed 7 vs wrong seed 1 control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 6&#x27;s caption specifies &quot;Search QA, Qwen2.5-3B-Ins,&quot; calls it &quot;The mutated-pool run,&quot; and narrates the hardcoded &quot;drop around step 54.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t3_text_caveat.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4kWaRylmcv/t3_text_caveat.webp" alt="Section 3.5 caveat on p. 5 vs Appendix Fig. 6 caption on p. 20" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 6 is the sole plot backing &quot;reconfigure, not rewrite&quot;.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-4kWaRylmcv-1"><a href="#refsrc-4kWaRylmcv-1">[1]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
<span id="ref-4kWaRylmcv-2"><a href="#refsrc-4kWaRylmcv-2">[2]</a> Garivier &amp; Moulines, <a href="https://arxiv.org/abs/0805.3415"><i>On Upper-Confidence Bound Policies for Non-Stationary Bandit Problems</i></a>, arXiv 2008</span>
<span id="ref-4kWaRylmcv-3"><a href="#refsrc-4kWaRylmcv-3">[3]</a> Qwen Team, <a href="https://arxiv.org/abs/2412.15115"><i>Qwen2.5 Technical Report</i></a>, arXiv 2024</span>
</div>
</div>

<div class="case-block" id="case-tjPAfnz7Iv" data-label="InfoAno">
<h4>InfoAno: Information-Theoretic Face Anonymization<a class="case-anchor" href="#case-tjPAfnz7Iv" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=tjPAfnz7Iv" target="_blank" rel="noopener">OpenReview #31980</a></div>
<div class="colleague-note">The affected figure appears only in the appendix, so its impact on the main-text results is limited.</div>
<p>#31980 (InfoAno) anonymizes faces by substituting identity features under an information-bottleneck objective. The paper calls its ID-UpBlock decoder &quot;our core technical innovation&quot;.</p>
<p>We look at Fig. 18(a), the ID-UpBlock ablation (identity similarity, 1000 points).</p>
<p>The 1000 plotted similarities (500 &quot;w/o ID-UpBlock&quot;, 500 &quot;Ours (Full)&quot;) are <code>np.random.seed(42)</code> normal draws 0–999 with a fixed mean and scale per group. The horizontal jitter is the next <code>np.random.rand</code> draws.</p>
<p>Black dots = generated points, matching to 3e-4 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t1_overlay.webp" alt="Intact Fig. 18 (p. 31 of the revised PDF), panel (a), and panel (a) with the np.random.seed(42) points overlaid" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The code: w/o ID-UpBlock = <code>0.65 + 0.10·z</code>, full = <code>0.85 + 0.05·z</code>, capped at 1.0 (one point). Seed 43 is 14 pt off.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t2_code.webp" alt="Code that reproduces all 1000 points, and plotted vs. generated similarity for seed 42 and seed 43" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Page 29 reports &quot;low median similarity (0.65)&quot; vs. &quot;ours raises the median to 0.85 with a tight distribution (0.82–0.88)&quot;, which are the generator&#x27;s means (plotted medians: 0.652 and 0.852, quartiles 0.821–0.883).</p>
<p>Sec. 5.4 states: &quot;ablation studies confirm that the ID-UpBlock strengthens identity substitution&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/tjPAfnz7Iv/t3_text.webp" alt="Intact Sec. 5.4 paragraph (p. 9) and Appendix F.2 ablation paragraph (p. 29), claims boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Rejected at ICLR 2027. The revised OpenReview PDF (p. 31) keeps Fig. 18(a) unchanged from the submission (p. 29).</p>
</div>

<div class="case-block" id="case-yThP9SXO5W" data-label="EVR">
<h4>Epistemic Variance Reduction Against Hallucinations in VLM Reinforcement Learning<a class="case-anchor" href="#case-yThP9SXO5W" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=yThP9SXO5W" target="_blank" rel="noopener">OpenReview #42565</a></div>
<div class="colleague-note">This submission was desk-rejected, and an accidental placeholder cannot be ruled out, though it appears unlikely.</div>
<p>#42565 (EVR) shapes the reward in VLM reinforcement learning by penalizing epistemic variance, in two variants (EVR-PPO <a id="refsrc-yThP9SXO5W-1" href="#ref-yThP9SXO5W-1">[1]</a>, EVR-GRPO <a id="refsrc-yThP9SXO5W-2" href="#ref-yThP9SXO5W-2">[2]</a>).</p>
<p>We look at Fig. 5b (p. 8, advantage vs. cluster outlier δk, 200 points per variant) and Fig. 10 (p. 22, per-token advantage variance).</p>
<p>All 400 points of Fig. 5b come from one <code>np.random.default_rng(43)</code> stream: <code>δk = g.random(200)</code>, <code>advantage = a + b·δk + c·g.normal(200)</code>, first PPO, then GRPO.</p>
<p>The black dots (right) land on every plotted point (max error 1e-5).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t1_overlay.webp" alt="Intact Fig. 5 (p. 8) and Fig. 5b with the generated points as black dots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The coefficients are round: <code>0.9 − 1.8·δk + 0.75·noise</code> (PPO) and <code>0.4 − 0.9·δk + 0.85·noise</code> (GRPO).</p>
<p>Right: the PPO advantages minus that line equal <code>0.75·g.normal</code> with seed 43. With seed 44 they are unrelated (rms 0.68).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t2_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t2_code.webp" alt="Code that gives Fig. 5b, and the PPO noise vs. seed 43 and seed 44" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>These points give r = −0.60 (PPO) and −0.25 (GRPO), as in the plot legend. The caption and Sec. 5.3.5 report &quot;(r=−0.63 vs. −0.35)&quot; to explain the PPO–GRPO gap.</p>
<p>In (b), GRPO&#x27;s advantages spread more (SD 0.97 vs. 0.86), whereas the text reports PPO wider (σ=1.13 vs. 0.68).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t3_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t3_text.webp" alt="Fig. 5 caption, Fig. 5b legend (p. 8) and Sec. 5.3.5 (p. 9), reported r boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Fig. 10 is &quot;averaged over 200 rollout steps from the main training run&quot;. Its EVR-GRPO curve is <code>a + 0.10·sin(πt/128) + 0.05·(5-point moving average of default_rng(44) draws 128–255)</code>.</p>
<p>117 of 121 drawn points match to 2e-5 pt, compared to 1.8 pt rms for seed 45.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t4_fig10.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/yThP9SXO5W/t4_fig10.webp" alt="Intact Fig. 10 (p. 22), the EVR-GRPO curve with black dots, and the code" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The paper was desk-rejected at ICLR 2027 (no public reason given), and the PDF was not revised.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-yThP9SXO5W-1"><a href="#refsrc-yThP9SXO5W-1">[1]</a> Schulman et al., <a href="https://arxiv.org/abs/1707.06347"><i>Proximal Policy Optimization Algorithms</i></a>, arXiv 2017</span>
<span id="ref-yThP9SXO5W-2"><a href="#refsrc-yThP9SXO5W-2">[2]</a> Shao et al., <a href="https://arxiv.org/abs/2402.03300"><i>DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models</i></a>, arXiv 2024</span>
</div>
</div>

</section>

<section class="case-group" data-nav="Copied Curves">
<h2 class="category-heading" id="cat-2">Copied &amp; Rescaled Curves and Videos</h2>

<div class="case-block" id="case-RoZ1M00W0a" data-representative="1" data-label="GEAR" data-accepted="1">
<h3>GEAR: Generative Efficient Gap Amplification for Goal-Conditioned Reinforcement Learning<a class="case-anchor" href="#case-RoZ1M00W0a" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=RoZ1M00W0a" target="_blank" rel="noopener">OpenReview #24067</a></div>
<p>GEAR (#24067) proposes a goal-conditioned reinforcement learning method evaluated on three robotics benchmarks: DeepMind Control <a id="refsrc-RoZ1M00W0a-1" href="#ref-RoZ1M00W0a-1">[1]</a> (DMC), ManiSkill2 <a id="refsrc-RoZ1M00W0a-2" href="#ref-RoZ1M00W0a-2">[2]</a>, and Habitat <a id="refsrc-RoZ1M00W0a-3" href="#ref-RoZ1M00W0a-3">[3]</a>. Our automated curve checker flagged that its training curves in main-text Fig. 3 and appendix Fig. 7 match those of TD-MPC2 <a id="refsrc-RoZ1M00W0a-4" href="#ref-RoZ1M00W0a-4">[4]</a>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t1_locomotion.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t1_locomotion.webp" alt="GEAR Fig. 7 vs TD-MPC2 Fig. 15 on Dog-stand, Dog-trot, and Humanoid-run" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The match is exact up to a constant scaling factor: multiplying TD-MPC2&#x27;s published learning curves by 0.931 reproduces the &quot;GEAR&quot; curve across all 8 DMC tasks (factor 0.930–0.932).</p>
<p>The baselines in the same figure are also copied from TD-MPC2, renamed, and rescaled: &quot;QVPO&quot; equals TD-MPC <a id="refsrc-RoZ1M00W0a-5" href="#ref-RoZ1M00W0a-5">[5]</a> × 0.915 (collapsing at the exact same training steps), &quot;DD&quot; equals DreamerV3 <a id="refsrc-RoZ1M00W0a-6" href="#ref-RoZ1M00W0a-6">[6]</a> × 0.90, and &quot;SAC&quot;, &quot;HER&quot; <a id="refsrc-RoZ1M00W0a-7" href="#ref-RoZ1M00W0a-7">[7]</a>, and &quot;RIG&quot; <a id="refsrc-RoZ1M00W0a-8" href="#ref-RoZ1M00W0a-8">[8]</a> are the same SAC <a id="refsrc-RoZ1M00W0a-9" href="#ref-RoZ1M00W0a-9">[9]</a> curve drawn three times.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t2_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t2_overlay.webp" alt="Overlay of TD-MPC2 released data × 0.931 onto GEAR Fig. 7" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The same holds in the main paper: all five ManiSkill2 curves in GEAR&#x27;s Fig. 3 (p. 8) come from TD-MPC2&#x27;s Fig. 14, with &quot;GEAR&quot; = TD-MPC2, &quot;QVPO&quot; = TD-MPC, and &quot;DD&quot; = DreamerV3. The paper states these are its own runs &quot;over five seeds&quot; with &quot;fixed seeds&quot; and its own baseline codebases, whereas TD-MPC2&#x27;s released data have 3 seeds and TD-MPC2 is not cited anywhere in the paper.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t3_maniskill2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t3_maniskill2.webp" alt="GEAR main-text Fig. 3 vs TD-MPC2 Fig. 14 on ManiSkill2" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>GEAR&#x27;s accompanying code repository also includes &quot;GEAR on DMC&quot; and &quot;GEAR on ManiSkill2&quot; demo videos, and Fig. 12 uses frames from them as an illustration of the benchmarks. Those demos are TD-MPC2&#x27;s project website videos, frame by frame, resized and recoloured, and the submitted repository contains no training or evaluation code for either DMC or ManiSkill2.</p>
<p>In short, of the three benchmarks reported in this accepted ICLR 2027 paper, the results and demos for two (DMC and ManiSkill2) are copied from two-year-old published work that is never cited.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t4_videos.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/RoZ1M00W0a/t4_videos.webp" alt="GEAR demo video frames vs TD-MPC2 project website videos" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-RoZ1M00W0a-1"><a href="#refsrc-RoZ1M00W0a-1">[1]</a> Tassa et al., <a href="https://arxiv.org/abs/1801.00690"><i>DeepMind Control Suite</i></a>, arXiv 2018</span>
<span id="ref-RoZ1M00W0a-2"><a href="#refsrc-RoZ1M00W0a-2">[2]</a> Gu et al., <a href="https://arxiv.org/abs/2302.04659"><i>ManiSkill2: A Unified Benchmark for Generalizable Manipulation Skills</i></a>, ICLR 2023</span>
<span id="ref-RoZ1M00W0a-3"><a href="#refsrc-RoZ1M00W0a-3">[3]</a> Savva et al., <a href="https://arxiv.org/abs/1904.01201"><i>Habitat: A Platform for Embodied AI Research</i></a>, ICCV 2019</span>
<span id="ref-RoZ1M00W0a-4"><a href="#refsrc-RoZ1M00W0a-4">[4]</a> Hansen et al., <a href="https://arxiv.org/abs/2310.16828"><i>TD-MPC2: Scalable, Robust World Models for Continuous Control</i></a>, ICLR 2024</span>
<span id="ref-RoZ1M00W0a-5"><a href="#refsrc-RoZ1M00W0a-5">[5]</a> Hansen et al., <a href="https://arxiv.org/abs/2203.04955"><i>Temporal Difference Learning for Model Predictive Control</i></a>, ICML 2022</span>
<span id="ref-RoZ1M00W0a-6"><a href="#refsrc-RoZ1M00W0a-6">[6]</a> Hafner et al., <a href="https://www.nature.com/articles/s41586-025-08744-2"><i>Mastering diverse control tasks through world models</i></a>, Nature 2025</span>
<span id="ref-RoZ1M00W0a-7"><a href="#refsrc-RoZ1M00W0a-7">[7]</a> Andrychowicz et al., <a href="https://arxiv.org/abs/1707.01495"><i>Hindsight Experience Replay</i></a>, NeurIPS 2017</span>
<span id="ref-RoZ1M00W0a-8"><a href="#refsrc-RoZ1M00W0a-8">[8]</a> Nair et al., <a href="https://arxiv.org/abs/1807.04742"><i>Visual Reinforcement Learning with Imagined Goals</i></a>, NeurIPS 2018</span>
<span id="ref-RoZ1M00W0a-9"><a href="#refsrc-RoZ1M00W0a-9">[9]</a> Haarnoja et al., <a href="https://arxiv.org/abs/1801.01290"><i>Soft Actor-Critic: Off-Policy Maximum Entropy Deep Reinforcement Learning with a Stochastic Actor</i></a>, ICML 2018</span>
</div>
</div>

<div class="case-block" id="case-VzgEv5RS75" data-label="ReL-WM">
<span class="case-alias" id="case-Ov5aermY35"></span><h4>ReL-WM: Grounding World Model in Progress-Aware Scene Graphs<a class="case-anchor" href="#case-VzgEv5RS75" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=VzgEv5RS75" target="_blank" rel="noopener">OpenReview #59895</a> <a href="https://openreview.net/forum?id=Ov5aermY35" target="_blank" rel="noopener">OpenReview #60226</a><div class="case-siblings">Related submission(s): #60226 Hawkes-Augmented World Model for Event-Driven Reinforcement Learning</div></div>
<p>#59895 (ReL-WM) proposes a scene-graph latent world model for robot manipulation. #60226 (Hawkes-WM) is a sibling world-model submission on the same 4 ManiSkill <a id="refsrc-VzgEv5RS75-1" href="#ref-VzgEv5RS75-1">[1]</a> tasks.</p>
<p>ReL-WM Figure 5 and Hawkes-WM Figure 4 show their main success-rate learning curves.</p>
<p>ReL-WM&#x27;s Pick Cube &quot;Ours&quot; curve (Fig. 5) is Hawkes-WM&#x27;s Place Sphere &quot;Ours&quot; curve (Fig. 4) multiplied by 13/11.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t1_figures.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t1_figures.webp" alt="ReL-WM Fig. 5 (p. 7) and Hawkes-WM Fig. 4 (p. 8) with Pick Cube and Place Sphere boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both PDFs store vector curves. All 163 raw points share the exact x positions, with ratio 1.18182–1.18184 (= 13/11) everywhere y &gt; 0.05.</p>
<p>Scaling Hawkes-WM by 13/11 matches ReL-WM to 1.4e-6 (PDF rounding). Same-task controls have max residuals of 0.33–0.63.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t2_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t2_overlay.webp" alt="Intact ReL-WM Pick Cube panel vs 13/11 × Hawkes-WM Place Sphere overlay and pointwise difference" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>That factor flips the result. Unscaled, the curve ends at 0.78, below ReL-WM&#x27;s TD-MPC2 <a id="refsrc-VzgEv5RS75-2" href="#ref-VzgEv5RS75-2">[2]</a> baseline (0.80).</p>
<p>× 13/11 lifts it to 0.92, backing p. 7&#x27;s claim: &quot;Figure 5 shows that our method achieves the highest final success rates across all four tasks&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t3_flip_claim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t3_flip_claim.webp" alt="ReL-WM Section 5.2 (p. 7) verbatim claim and Pick Cube smoothed curves showing 0.78 &lt; 0.80 &lt; 0.92" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both papers are clearly siblings: created 16 min apart, sharing all 8/8 DreamerV3 <a id="refsrc-VzgEv5RS75-3" href="#ref-VzgEv5RS75-3">[3]</a> &amp; TD-MPC2 curves (scale 1.0, diff ≤ 6.1e-7, colors swapped) and all 10/10 Table 2 baseline cells.</p>
<p>Neither cites the other. Hawkes-WM was withdrawn Nov 11. ReL-WM&#x27;s Nov 13 revision kept Fig. 5.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t4_sibling_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VzgEv5RS75/t4_sibling_tables.webp" alt="ReL-WM Table 2 (p. 8) and Hawkes-WM Table 2 (p. 22) with 10/10 identical DreamerV3 and TD-MPC2 cells boxed" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>To be fair: only 1 of ReL-WM&#x27;s 4 &quot;Ours&quot; curves matches Hawkes-WM. A shared-log mix-up (/11 vs /13 eval episodes) could yield 13/11, though it still plots another method &amp; task.</p>
<p>ReL-WM was rejected Dec 17 with Fig. 5 unchanged.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-VzgEv5RS75-1"><a href="#refsrc-VzgEv5RS75-1">[1]</a> Tao et al., <a href="https://arxiv.org/abs/2410.00425"><i>ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI</i></a>, arXiv 2024</span>
<span id="ref-VzgEv5RS75-2"><a href="#refsrc-VzgEv5RS75-2">[2]</a> Hansen et al., <a href="https://arxiv.org/abs/2310.16828"><i>TD-MPC2: Scalable, Robust World Models for Continuous Control</i></a>, ICLR 2024</span>
<span id="ref-VzgEv5RS75-3"><a href="#refsrc-VzgEv5RS75-3">[3]</a> Hafner et al., <a href="https://www.nature.com/articles/s41586-025-08744-2"><i>Mastering diverse control tasks through world models</i></a>, Nature 2025</span>
</div>
</div>
<div class="case-block" id="case-VkZkJ9Pw3Z" data-label="FedPAC">
<span class="case-alias" id="case-ubuVHANoTB"></span><h4>Taming Preconditioner Drift: Unlocking the Potential of Second-Order Optimizers for Federated Learning on Non-IID Data<a class="case-anchor" href="#case-VkZkJ9Pw3Z" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=VkZkJ9Pw3Z" target="_blank" rel="noopener">OpenReview #7981</a> <a href="https://openreview.net/forum?id=ubuVHANoTB" target="_blank" rel="noopener">OpenReview #7985</a><div class="case-siblings">Related submission(s): #7985 FedLore: Communication and Memory Efficient  Federated Learning  via Shared Gradient Low-Rank  Projection</div></div>
<p>#7981 (FedPAC) studies preconditioner drift in federated second-order optimization (Local SOAP <a id="refsrc-VkZkJ9Pw3Z-1" href="#ref-VkZkJ9Pw3Z-1">[1]</a>). #7985 (FedLore), submitted 3 min later, studies low-rank federated updates (Local GaLore <a id="refsrc-VkZkJ9Pw3Z-2" href="#ref-VkZkJ9Pw3Z-2">[2]</a>).</p>
<p>#7981 Figure 3(a,c) (Local SOAP) and #7985 Figure 1(c,d) (Local GaLore) show their main empirical motivation curves on ViT <a id="refsrc-VkZkJ9Pw3Z-3" href="#ref-VkZkJ9Pw3Z-3">[3]</a>-Tiny/CIFAR-100 <a id="refsrc-VkZkJ9Pw3Z-4" href="#ref-VkZkJ9Pw3Z-4">[4]</a>: the same 4 drift &amp; accuracy curves.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t1_side_by_side.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t1_side_by_side.webp" alt="Intact Fig. 3 of #7981 vs intact Fig. 1 of #7985 FedLore" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>#7985 Fig. 1(c) divides all 4 drift curves from #7981 Fig. 3(a) (y: 0–45) by 44.9 to fit y: 0–1 (non-IID r = 0.994–0.998, wiggle r = 0.88–0.95 vs control 0.29).</p>
<p>#7985 Fig. 1(d) squeezes the 200-round accuracy curves onto 150 rounds (r ≥ 0.9996, 43.9% peak r119 → r89).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t2_overlay_analysis.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t2_overlay_analysis.webp" alt="Traced curve overlays and high-pass wiggle correlation vs within-paper control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Neither figure is marked illustrative. #7981 captions it as SOAP spectral-norm preconditioner drift, and #7985 as GaLore projection-matrix fragmentation.</p>
<p>Both state &quot;All results are averaged over 5 runs with seeds 42, 43, 44, 45, 46&quot;.</p>
<p>The same 4 curves can&#x27;t be both.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t3_captions_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/VkZkJ9Pw3Z/t3_captions_claims.webp" alt="Intact captions and contribution claim from #7981 and #7985" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The same Dir_0.05 curve also reappears as &quot;Local GaLore&quot; in #7985 Fig. 1(a) (r = 0.997). Separately, #7981 Fig. 1(d–f) is captioned ViT-Tiny but plots ResNet-18 <a id="refsrc-VkZkJ9Pw3Z-5" href="#ref-VkZkJ9Pw3Z-5">[5]</a> runs (likely a mix-up).</p>
<p>Neither posted a rebuttal or revision. Both were withdrawn 16s apart on Nov 12.</p>
<p>Fig. 3 is #7981&#x27;s sole drift-vs-heterogeneity plot, and doubles as another optimizer next door.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-VkZkJ9Pw3Z-1"><a href="#refsrc-VkZkJ9Pw3Z-1">[1]</a> Vyas et al., <a href="https://arxiv.org/abs/2409.11321"><i>SOAP: Improving and Stabilizing Shampoo using Adam</i></a>, ICLR 2025</span>
<span id="ref-VkZkJ9Pw3Z-2"><a href="#refsrc-VkZkJ9Pw3Z-2">[2]</a> Zhao et al., <a href="https://arxiv.org/abs/2403.03507"><i>GaLore: Memory-Efficient LLM Training by Gradient Low-Rank Projection</i></a>, ICML 2024</span>
<span id="ref-VkZkJ9Pw3Z-3"><a href="#refsrc-VkZkJ9Pw3Z-3">[3]</a> Dosovitskiy et al., <a href="https://arxiv.org/abs/2010.11929"><i>An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale</i></a>, ICLR 2021</span>
<span id="ref-VkZkJ9Pw3Z-4"><a href="#refsrc-VkZkJ9Pw3Z-4">[4]</a> Krizhevsky, <a href="https://www.cs.toronto.edu/~kriz/learning-features-2009-TR.pdf"><i>Learning Multiple Layers of Features from Tiny Images</i></a>, Tech report 2009</span>
<span id="ref-VkZkJ9Pw3Z-5"><a href="#refsrc-VkZkJ9Pw3Z-5">[5]</a> He et al., <a href="https://arxiv.org/abs/1512.03385"><i>Deep Residual Learning for Image Recognition</i></a>, CVPR 2016</span>
</div>
</div>
</section>

<section class="case-group" data-nav="Manipulated Scores">
<h2 class="category-heading" id="cat-3">Selectively Lowered Baselines &amp; Misprinted Averages</h2>

<div class="case-block" id="case-6vvzb6nMSe" data-representative="1" data-label="HiKGR" data-accepted="1">
<h3>Towards Hierarchical Invariant Semantics for Inductive Knowledge Graph Reasoning<a class="case-anchor" href="#case-6vvzb6nMSe" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=6vvzb6nMSe" target="_blank" rel="noopener">OpenReview #31498</a></div>
<p>#31498 (HiKGR) proposes an inductive knowledge-graph reasoning GNN designed to filter out spurious training correlations.</p>
<p>Table 1 (p. 8) shows its main results, comparing HiKGR against 9 published GNN baselines on 12 inductive KG splits <a id="refsrc-6vvzb6nMSe-1" href="#ref-6vvzb6nMSe-1">[1]</a> (MRR, Hits@1, Hits@10).</p>
<p>The table contains results from RED-GNN <a id="refsrc-6vvzb6nMSe-2" href="#ref-6vvzb6nMSe-2">[2]</a>, AdaProp <a id="refsrc-6vvzb6nMSe-3" href="#ref-6vvzb6nMSe-3">[3]</a>, and KnowFormer <a id="refsrc-6vvzb6nMSe-4" href="#ref-6vvzb6nMSe-4">[4]</a> as baselines. Since 83 of 108 cells match published papers, these are likely copied from the respective publication. However, 25 values differ from the published value. Of these, 13 lower a baseline such that its result is worse than HiKGR. No value is changed to be better than HiKGR. This indicates deliberate manipulation of the results to make HiKGR look best.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t1_table1_vs_knowformer.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t1_table1_vs_knowformer.webp" alt="HiKGR Table 1 (p. 8) vs KnowFormer Table 2 (arXiv 2409.12865, p. 8)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Look at KnowFormer on FB15k-237 <a id="refsrc-6vvzb6nMSe-5" href="#ref-6vvzb6nMSe-5">[5]</a> v2. All 3 metrics drop by exact 0.100, just the first digit minus one:</p>
<ul>
<li>MRR: 0.532 → 0.432 (HiKGR 0.463)</li>
<li>Hits@1: 43.3% → 0.333 (HiKGR 0.359)</li>
<li>Hits@10: 70.3% → 0.603 (HiKGR 0.651)</li>
</ul>
<p>On FB15k-237 v2 MRR, RED-GNN and AdaProp drop below 0.463 too.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t2_adaprop_and_flips.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t2_adaprop_and_flips.webp" alt="AdaProp Table 8 (arXiv 2205.15319, p. 13) and all 13 flipped comparisons" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Added in revision (App. C.1, p. 21): &quot;We evaluate the baselines with their recommended official implementations with the same inductive splits and candidate entity sets (Lee et al., 2023).&quot;</p>
<p>Yet 107/108 cells of Neural LP <a id="refsrc-6vvzb6nMSe-6" href="#ref-6vvzb6nMSe-6">[6]</a>, DRUM <a id="refsrc-6vvzb6nMSe-7" href="#ref-6vvzb6nMSe-7">[7]</a> &amp; InGram <a id="refsrc-6vvzb6nMSe-8" href="#ref-6vvzb6nMSe-8">[8]</a> match exactly. In other words, they were likely copied directly from the publication rather than evaluated. Accepted Dec 17.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t3_rerun_vs_verbatim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/6vvzb6nMSe/t3_rerun_vs_verbatim.webp" alt="HiKGR Appendix C.1 (p. 21) rebuttal addition and Table 1 verbatim match rates" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-6vvzb6nMSe-1"><a href="#refsrc-6vvzb6nMSe-1">[1]</a> Teru et al., <a href="https://arxiv.org/abs/1911.06962"><i>Inductive Relation Prediction by Subgraph Reasoning</i></a>, ICML 2020</span>
<span id="ref-6vvzb6nMSe-2"><a href="#refsrc-6vvzb6nMSe-2">[2]</a> Zhang &amp; Yao, <a href="https://arxiv.org/abs/2108.06040"><i>Knowledge Graph Reasoning with Relational Digraph</i></a>, WWW 2022</span>
<span id="ref-6vvzb6nMSe-3"><a href="#refsrc-6vvzb6nMSe-3">[3]</a> Zhang et al., <a href="https://arxiv.org/abs/2205.15319"><i>AdaProp: Learning Adaptive Propagation for Graph Neural Network based Knowledge Graph Reasoning</i></a>, KDD 2023</span>
<span id="ref-6vvzb6nMSe-4"><a href="#refsrc-6vvzb6nMSe-4">[4]</a> Liu et al., <a href="https://arxiv.org/abs/2409.12865"><i>KnowFormer: Revisiting Transformers for Knowledge Graph Reasoning</i></a>, ICML 2024</span>
<span id="ref-6vvzb6nMSe-5"><a href="#refsrc-6vvzb6nMSe-5">[5]</a> Toutanova &amp; Chen, <a href="https://aclanthology.org/W15-4007/"><i>Observed versus latent features for knowledge base and text inference</i></a>, CVSC Workshop 2015</span>
<span id="ref-6vvzb6nMSe-6"><a href="#refsrc-6vvzb6nMSe-6">[6]</a> Yang et al., <a href="https://arxiv.org/abs/1702.08367"><i>Differentiable Learning of Logical Rules for Knowledge Base Reasoning</i></a>, NeurIPS 2017</span>
<span id="ref-6vvzb6nMSe-7"><a href="#refsrc-6vvzb6nMSe-7">[7]</a> Sadeghian et al., <a href="https://arxiv.org/abs/1911.00055"><i>DRUM: End-To-End Differentiable Rule Mining On Knowledge Graphs</i></a>, NeurIPS 2019</span>
<span id="ref-6vvzb6nMSe-8"><a href="#refsrc-6vvzb6nMSe-8">[8]</a> Lee et al., <a href="https://arxiv.org/abs/2305.19987"><i>InGram: Inductive Knowledge Graph Embedding via Relation Graphs</i></a>, ICML 2023</span>
</div>
</div>

<div class="case-block" id="case-D7Pc87gHKB" data-label="HaLA">
<h4>HaLA: Householder-adapted Linear Attention for Vision Transformers<a class="case-anchor" href="#case-D7Pc87gHKB" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=D7Pc87gHKB" target="_blank" rel="noopener">OpenReview #5626</a></div>
<p>#5626 (HaLA) proposes a coordinate-free linear attention mechanism built on RAVLT&#x27;s <a id="refsrc-D7Pc87gHKB-1" href="#ref-D7Pc87gHKB-1">[1]</a> exact vision backbone, swapping only the feature map (A.9.1).</p>
<p>HaLA&#x27;s ImageNet <a id="refsrc-D7Pc87gHKB-2" href="#ref-D7Pc87gHKB-2">[2]</a>, COCO <a id="refsrc-D7Pc87gHKB-3" href="#ref-D7Pc87gHKB-3">[3]</a>, and ADE20K <a id="refsrc-D7Pc87gHKB-4" href="#ref-D7Pc87gHKB-4">[4]</a> tables show RAVLT baseline numbers, which we compare to RAVLT&#x27;s published paper.</p>
<p>Across 40 RAVLT cells in HaLA&#x27;s tables: 15 match published, 25 are lower, 0 higher: 12 flipping ties/losses to HaLA wins.</p>
<p>On ImageNet (Tab. 1), RAVLT-T/B/L drop below HaLA, and RAVLT-S is omitted.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t1_imagenet.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t1_imagenet.webp" alt="HaLA Table 1 vs RAVLT Table 3 on ImageNet-1K" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>On COCO (Tab. 2), RetinaNet <a id="refsrc-D7Pc87gHKB-5" href="#ref-D7Pc87gHKB-5">[5]</a> RAVLT-T/S drop 1.3–3.1 pts, turning &quot;up to 1.8 APᵇ gains&quot; into +0.2 vs published RAVLT-S (48.5 vs 48.3). App. &quot;RAVLT-L&quot; copies RAVLT-B.</p>
<p>RAVLT-S is omitted 3× (ImageNet, Mask <a id="refsrc-D7Pc87gHKB-6" href="#ref-D7Pc87gHKB-6">[6]</a> 1×/3×) where it beats/ties HaLA-S. RAVLT-T&#x27;s 1× row is labeled &quot;MPViT-XS&quot; <a id="refsrc-D7Pc87gHKB-7" href="#ref-D7Pc87gHKB-7">[7]</a>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t2_coco.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t2_coco.webp" alt="HaLA Table 2 vs RAVLT Table 6 on COCO" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>ADE20K Tab. 13 copies 4 baselines verbatim from RAVLT Tab. 7: only RAVLT-T drops (47.9→47.5 vs HaLA-T 47.7).</p>
<p>Across all 40 cells, the 15 exact matches sit where HaLA already wins/ties (e.g., RAVLT-B). Against published ImageNet numbers, HaLA ties at T and loses at S/B/L.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t3_ade20k_cells.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/D7Pc87gHKB/t3_ade20k_cells.webp" alt="HaLA Table 13 vs RAVLT Table 7 on ADE20K and summary of all 40 RAVLT cells" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Could RAVLT have been re-measured? Tab. 1 sets RAVLT FLOPs equal to HaLA&#x27;s (2.6/10.6/17.3G vs 2.4/9.9/16.0G), a possible re-measurement sign.</p>
<p>Yet no re-run is stated, every row cites &quot;(Fan et al., 2025b)&quot;, and other baselines are copied verbatim. Rejected Dec 17, never revised.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-D7Pc87gHKB-1"><a href="#refsrc-D7Pc87gHKB-1">[1]</a> Fan et al., <a href="https://arxiv.org/abs/2411.07635"><i>Breaking the Low-Rank Dilemma of Linear Attention</i></a>, CVPR 2025</span>
<span id="ref-D7Pc87gHKB-2"><a href="#refsrc-D7Pc87gHKB-2">[2]</a> Deng et al., <a href="https://doi.org/10.1109/CVPR.2009.5206848"><i>ImageNet: A large-scale hierarchical image database</i></a>, CVPR 2009</span>
<span id="ref-D7Pc87gHKB-3"><a href="#refsrc-D7Pc87gHKB-3">[3]</a> Lin et al., <a href="https://arxiv.org/abs/1405.0312"><i>Microsoft COCO: Common Objects in Context</i></a>, ECCV 2014</span>
<span id="ref-D7Pc87gHKB-4"><a href="#refsrc-D7Pc87gHKB-4">[4]</a> Zhou et al., <a href="https://openaccess.thecvf.com/content_cvpr_2017/html/Zhou_Scene_Parsing_Through_CVPR_2017_paper.html"><i>Scene Parsing through ADE20K Dataset</i></a>, CVPR 2017</span>
<span id="ref-D7Pc87gHKB-5"><a href="#refsrc-D7Pc87gHKB-5">[5]</a> Lin et al., <a href="https://arxiv.org/abs/1708.02002"><i>Focal Loss for Dense Object Detection</i></a>, ICCV 2017</span>
<span id="ref-D7Pc87gHKB-6"><a href="#refsrc-D7Pc87gHKB-6">[6]</a> He et al., <a href="https://arxiv.org/abs/1703.06870"><i>Mask R-CNN</i></a>, ICCV 2017</span>
<span id="ref-D7Pc87gHKB-7"><a href="#refsrc-D7Pc87gHKB-7">[7]</a> Lee et al., <a href="https://arxiv.org/abs/2112.11010"><i>MPViT: Multi-Path Vision Transformer for Dense Prediction</i></a>, CVPR 2022</span>
</div>
</div>
<div class="case-block" id="case-JCbLToErpJ" data-label="SAPO">
<h4>SAPO: Skill-Augmented Policy Optimization<a class="case-anchor" href="#case-JCbLToErpJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=JCbLToErpJ" target="_blank" rel="noopener">OpenReview #34726</a></div>
<p>SAPO trains RL agents to validate skills before storing them. Table 2 (p. 8) evaluates 7 search-QA tasks on Qwen2.5-7B-Instruct <a id="refsrc-JCbLToErpJ-1" href="#ref-JCbLToErpJ-1">[1]</a>.</p>
<p>SAPO prints Avg 47.8, while the mean of its 7 cells is 44.7 (+3.1). SkillRL <a id="refsrc-JCbLToErpJ-2" href="#ref-JCbLToErpJ-2">[2]</a> prints 45.5 vs. mean 42.8 (+2.7). The same average computation is correct for all 8 other rows (±0.15).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t1_table2_avg_check.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t1_table2_avg_check.webp" alt="SAPO Table 2 (p. 8) and Printed Avg vs. 7-cell mean check across all 10 rows" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>In SkillRL (Tab. 2), SkillRL&#x27;s published Avg is 47.1 (mean 47.5), above SAPO&#x27;s true mean 44.7.</p>
<p>Sec. 5.2 (p. 9): &quot;As shown in Table 2, SAPO achieves the best average performance among the compared methods.&quot; With all averages recomputed, SAPO still ranks first within Table 2 (44.7), ahead of EvolveR (43.1) and SkillRL (42.8), but below SkillRL&#x27;s published 47.1.</p>
<p>(For context, 5/7 SkillRL task cells also differ.)</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t2_skillrl_published_and_claim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t2_skillrl_published_and_claim.webp" alt="SkillRL Table 2 (arXiv 2602.08234, p. 6), SAPO Sec. 5.2 claim (p. 9), and Search-QA average comparison" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Table 1 (p. 7) tests ALFWorld <a id="refsrc-JCbLToErpJ-3" href="#ref-JCbLToErpJ-3">[3]</a> &amp; WebShop <a id="refsrc-JCbLToErpJ-4" href="#ref-JCbLToErpJ-4">[4]</a>. D2Skill&#x27;s <a id="refsrc-JCbLToErpJ-5" href="#ref-JCbLToErpJ-5">[5]</a> 7 ALFWorld cells copy D2Skill(O3) verbatim, even in D2Skill&#x27;s column order.</p>
<p>Yet WebShop reads 83.4 / 73.4 vs. published 90.1 / 84.4 (v1/v2). 73.4 is D2Skill&#x27;s &quot;w/o skill&quot; bar (Fig. 5). 84.4 beats SAPO&#x27;s 78.1.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t3_table1_vs_d2skill.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/JCbLToErpJ/t3_table1_vs_d2skill.webp" alt="SAPO Table 1 (p. 7) vs. D2Skill Table 1 (arXiv 2603.28716v2, p. 6) and Fig. 5 (p. 8)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Withdrawn Nov 16 after reviews.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-JCbLToErpJ-1"><a href="#refsrc-JCbLToErpJ-1">[1]</a> Qwen Team, <a href="https://arxiv.org/abs/2412.15115"><i>Qwen2.5 Technical Report</i></a>, arXiv 2024</span>
<span id="ref-JCbLToErpJ-2"><a href="#refsrc-JCbLToErpJ-2">[2]</a> Xia et al., <a href="https://arxiv.org/abs/2602.08234"><i>SkillRL: Evolving Agents via Recursive Skill-Augmented Reinforcement Learning</i></a>, NeurIPS 2026</span>
<span id="ref-JCbLToErpJ-3"><a href="#refsrc-JCbLToErpJ-3">[3]</a> Shridhar et al., <a href="https://arxiv.org/abs/2010.03768"><i>ALFWorld: Aligning Text and Embodied Environments for Interactive Learning</i></a>, ICLR 2021</span>
<span id="ref-JCbLToErpJ-4"><a href="#refsrc-JCbLToErpJ-4">[4]</a> Yao et al., <a href="https://arxiv.org/abs/2207.01206"><i>WebShop: Towards Scalable Real-World Web Interaction with Grounded Language Agents</i></a>, NeurIPS 2022</span>
<span id="ref-JCbLToErpJ-5"><a href="#refsrc-JCbLToErpJ-5">[5]</a> Tu et al., <a href="https://arxiv.org/abs/2603.28716"><i>Dynamic Dual-Granularity Skill Bank for Agentic RL</i></a>, arXiv 2026</span>
</div>
</div>
</section>

<section class="case-group" data-nav="Manipulated Scores">
<h2 class="category-heading" id="cat-4">Offset-Derived Result Tables</h2>

<div class="case-block" id="case-NUkP7guv48" data-representative="1" data-label="DP-Merging">
<h3>When Privacy Hurts Mergeability: Geometry-Aware Model Merging under Differential Privacy<a class="case-anchor" href="#case-NUkP7guv48" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=NUkP7guv48" target="_blank" rel="noopener">OpenReview #39341</a></div>
<p>#39341 (DP-Merging) studies differentially private model merging, combining independently trained DP task models into one multi-task model.</p>
<p>Tables 1, 2, 4 and Appendix Table 12 show its DP-merging baseline rows, which we compare to published non-private merging tables.</p>
<p>Appendix Table 12 (Table 11 in the initial PDF) claims CLIP <a id="refsrc-NUkP7guv48-1" href="#ref-NUkP7guv48-1">[1]</a> ViT <a id="refsrc-NUkP7guv48-2" href="#ref-NUkP7guv48-2">[2]</a>-B/16 DP runs (ε=4) with <code>±std</code>.</p>
<p>Its &quot;DP + Weight Averaging&quot; row is AdaMerging&#x27;s <a id="refsrc-NUkP7guv48-3" href="#ref-NUkP7guv48-3">[3]</a> published non-private ViT-B/32 row minus exactly 20.0 in all 8/8 tasks + Avg. Task Arithmetic &amp; TIES <a id="refsrc-NUkP7guv48-4" href="#ref-NUkP7guv48-4">[4]</a> differ from AdaMerging's rows by exactly 10, 20 or 30 in 6 of 8 tasks each.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/NUkP7guv48/t1_table12_vs_adamerging.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/NUkP7guv48/t1_table12_vs_adamerging.webp" alt="AdaMerging Table 1 (ViT-B/32) vs DP-Merging Table 12 (ViT-B/16)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Same in main Tables 1–2 (p. 7). Table 1&#x27;s &quot;DP + Task Arithmetic&quot; is AdaMerging&#x27;s ViT-B/32 row minus exact 10/20 on all 8/8 tasks. TIES leaves GTSRB <a id="refsrc-NUkP7guv48-5" href="#ref-NUkP7guv48-5">[5]</a> unchanged at 72.1 and differs by exactly 10 or 20 in 6 of the other 7 tasks (SVHN: 19.7).</p>
<p>ViT-L/14 Table 2 equals Table 12 (ViT-B/16) plus whole numbers (+5/+6/+7) in 39 of 56 baseline cells, including all 16 cells of DP + Individual and DP + Weight Averaging.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/NUkP7guv48/t2_tables1_2_diffs.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/NUkP7guv48/t2_tables1_2_diffs.webp" alt="DP-Merging Tables 1–2 and per-task offset summary vs control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Stranger still: main Table 4 (p. 8) reports RoBERTa-Base <a id="refsrc-NUkP7guv48-6" href="#ref-NUkP7guv48-6">[6]</a> on 8 GLUE <a id="refsrc-NUkP7guv48-7" href="#ref-NUkP7guv48-7">[7]</a> NLP tasks.</p>
<p>Across WA <a id="refsrc-NUkP7guv48-8" href="#ref-NUkP7guv48-8">[8]</a>, RegMean <a id="refsrc-NUkP7guv48-9" href="#ref-NUkP7guv48-9">[9]</a>, TA <a id="refsrc-NUkP7guv48-10" href="#ref-NUkP7guv48-10">[10]</a>, and TIES, 31/32 cells share the exact tenths digit of AdaMerging&#x27;s 8-task vision ViT-B/32 table (10 cells verbatim: 55.2, 66.7, 78.6, 79.7…, p = 3e-30). In the earlier arXiv preprint (<a href="https://arxiv.org/abs/2608.26655v1" target="_blank" rel="noopener">2608.26655v1</a>, Aug 27), all 32/32 share the tenths digit and 11 are verbatim.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/NUkP7guv48/t3_glue_table4_vs_vision.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/NUkP7guv48/t3_glue_table4_vs_vision.webp" alt="AdaMerging Table 1 (8 vision tasks) vs DP-Merging Table 4 (8 GLUE NLP tasks)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>No source is cited for these numbers. Sec. 6.1: &quot;All baselines independently train task-specific models with the same DP optimizer and privacy budget&quot;, on &quot;NVIDIA RTX 5090 GPUs&quot; (p. 17).</p>
<p>In the rebuttal they cited &quot;unrounded mean scores&quot; and kept every row unchanged.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/NUkP7guv48/t4_claims_excerpts.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/NUkP7guv48/t4_claims_excerpts.webp" alt="DP-Merging Section 6.1 and Appendix B.3 experimental claims" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-NUkP7guv48-1"><a href="#refsrc-NUkP7guv48-1">[1]</a> Radford et al., <a href="https://arxiv.org/abs/2103.00020"><i>Learning Transferable Visual Models From Natural Language Supervision</i></a>, ICML 2021</span>
<span id="ref-NUkP7guv48-2"><a href="#refsrc-NUkP7guv48-2">[2]</a> Dosovitskiy et al., <a href="https://arxiv.org/abs/2010.11929"><i>An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale</i></a>, ICLR 2021</span>
<span id="ref-NUkP7guv48-3"><a href="#refsrc-NUkP7guv48-3">[3]</a> Yang et al., <a href="https://arxiv.org/abs/2310.02575"><i>AdaMerging: Adaptive Model Merging for Multi-Task Learning</i></a>, ICLR 2024</span>
<span id="ref-NUkP7guv48-4"><a href="#refsrc-NUkP7guv48-4">[4]</a> Yadav et al., <a href="https://arxiv.org/abs/2306.01708"><i>TIES-Merging: Resolving Interference When Merging Models</i></a>, NeurIPS 2023</span>
<span id="ref-NUkP7guv48-5"><a href="#refsrc-NUkP7guv48-5">[5]</a> Stallkamp et al., <a href="https://doi.org/10.1016/j.neunet.2012.02.016"><i>Man vs. computer: Benchmarking machine learning algorithms for traffic sign recognition</i></a>, Neural Networks 2012</span>
<span id="ref-NUkP7guv48-6"><a href="#refsrc-NUkP7guv48-6">[6]</a> Liu et al., <a href="https://arxiv.org/abs/1907.11692"><i>RoBERTa: A Robustly Optimized BERT Pretraining Approach</i></a>, arXiv 2019</span>
<span id="ref-NUkP7guv48-7"><a href="#refsrc-NUkP7guv48-7">[7]</a> Wang et al., <a href="https://arxiv.org/abs/1804.07461"><i>GLUE: A Multi-Task Benchmark and Analysis Platform for Natural Language Understanding</i></a>, ICLR 2019</span>
<span id="ref-NUkP7guv48-8"><a href="#refsrc-NUkP7guv48-8">[8]</a> Wortsman et al., <a href="https://arxiv.org/abs/2203.05482"><i>Model soups: averaging weights of multiple fine-tuned models improves accuracy without increasing inference time</i></a>, ICML 2022</span>
<span id="ref-NUkP7guv48-9"><a href="#refsrc-NUkP7guv48-9">[9]</a> Jin et al., <a href="https://arxiv.org/abs/2212.09849"><i>Dataless Knowledge Fusion by Merging Weights of Language Models</i></a>, ICLR 2023</span>
<span id="ref-NUkP7guv48-10"><a href="#refsrc-NUkP7guv48-10">[10]</a> Ilharco et al., <a href="https://arxiv.org/abs/2212.04089"><i>Editing Models with Task Arithmetic</i></a>, ICLR 2023</span>
</div>
</div>
</section>

<section class="case-group" data-nav="Duplicated Submissions">
<h2 class="category-heading" id="cat-5">Duplicated Result Rows Across Parallel Submissions</h2>

<div class="case-block" id="case-nu3KHzX29K" data-representative="1" data-label="MuLoRA">
<span class="case-alias" id="case-UVfHhKCfjj"></span><h3>MuLoRA: Spectrally Balanced Low-Rank Adaptation for Continual Learning<a class="case-anchor" href="#case-nu3KHzX29K" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=nu3KHzX29K" target="_blank" rel="noopener">OpenReview #7972</a> <a href="https://openreview.net/forum?id=UVfHhKCfjj" target="_blank" rel="noopener">OpenReview #8053</a><div class="case-siblings">Related submission(s): #8053 SCULPT-LoRA: Spectral Sculpting for Continual Low-Rank Adaptation</div></div>
<p>#7972 (MuLoRA) and #8053 (SCULPT-LoRA) are two continual-learning LoRA <a id="refsrc-nu3KHzX29K-1" href="#ref-nu3KHzX29K-1">[1]</a> submissions, filed 2h 16m apart on Sep 2, that tackle plasticity collapse with different methods and optimizers and never cite each other.</p>
<p>Tables 1–2 show their main benchmarks and Table 3 their component ablation, which we compare side by side.</p>
<p>Yet in Table 1, 6 of 8 own-method cells (mean ± std over 3 seeds) are identical to the second decimal.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t1_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t1_table1.webp" alt="Table 1 own-method comparison between MuLoRA (#7972) and SCULPT-LoRA (#8053)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Same pattern in Table 2: another 6 of 8 own-method cells match identically, incl. ± std: 12 of 16 across Tables 1–2.</p>
<p>The 4 differing cells split 2–2: SCULPT-LoRA is higher on CIFAR-100 <a id="refsrc-nu3KHzX29K-2" href="#ref-nu3KHzX29K-2">[2]</a> (+0.37, passing SplitLoRA <a id="refsrc-nu3KHzX29K-3" href="#ref-nu3KHzX29K-3">[3]</a>) and CUB <a id="refsrc-nu3KHzX29K-4" href="#ref-nu3KHzX29K-4">[4]</a> (+1.20), lower on 5S-IN-R <a id="refsrc-nu3KHzX29K-5" href="#ref-nu3KHzX29K-5">[5]</a> and 20S-IN-A <a id="refsrc-nu3KHzX29K-6" href="#ref-nu3KHzX29K-6">[6]</a>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t2_table2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t2_table2.webp" alt="Table 2 own-method comparison between MuLoRA (#7972) and SCULPT-LoRA (#8053)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both papers report &quot;averaged results over 3 random seeds&quot; on ViT <a id="refsrc-nu3KHzX29K-7" href="#ref-nu3KHzX29K-7">[7]</a>-B/16, but claim completely different methods and optimizers.</p>
<p>MuLoRA is &quot;optimized with the Muon&quot; at lr 0.0001 / 0.0002. SCULPT-LoRA trains &quot;using SGD&quot; at lr 0.02 / 0.005 / 0.01 with a Gram polynomial.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t3_impl_setup.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t3_impl_setup.webp" alt="Implementation Details comparison: Muon (MuLoRA) vs SGD (SCULPT-LoRA)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Table 3 seals it. MuLoRA&#x27;s SSB-only row (Muon <a id="refsrc-nu3KHzX29K-8" href="#ref-nu3KHzX29K-8">[8]</a>) equals SCULPT-LoRA&#x27;s PSB-only row (SGD) in 8/8 cells, two of which MuLoRA App. Table 4 labels &quot;Fixed random orthonormal A + Muon&quot;.</p>
<p>In Idx 2 (RRS vs EPSP), 7/8 means differ while all 8/8 ± stds stay identical.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t4_ablation_table3.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/nu3KHzX29K/t4_ablation_table3.webp" alt="Table 3 ablation comparison and MuLoRA Appendix Table 4" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both were desk rejected Nov 8.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-nu3KHzX29K-1"><a href="#refsrc-nu3KHzX29K-1">[1]</a> Hu et al., <a href="https://arxiv.org/abs/2106.09685"><i>LoRA: Low-Rank Adaptation of Large Language Models</i></a>, ICLR 2022</span>
<span id="ref-nu3KHzX29K-2"><a href="#refsrc-nu3KHzX29K-2">[2]</a> Krizhevsky, <a href="https://www.cs.toronto.edu/~kriz/learning-features-2009-TR.pdf"><i>Learning Multiple Layers of Features from Tiny Images</i></a>, Tech report 2009</span>
<span id="ref-nu3KHzX29K-3"><a href="#refsrc-nu3KHzX29K-3">[3]</a> Qiu et al., <a href="https://arxiv.org/abs/2505.22370"><i>SplitLoRA: Balancing Stability and Plasticity in Continual Learning Through Gradient Space Splitting</i></a>, ICLR 2026</span>
<span id="ref-nu3KHzX29K-4"><a href="#refsrc-nu3KHzX29K-4">[4]</a> Wah et al., <a href="https://authors.library.caltech.edu/records/cvm3y-5hh21"><i>The Caltech-UCSD Birds-200-2011 Dataset</i></a>, Tech report 2011</span>
<span id="ref-nu3KHzX29K-5"><a href="#refsrc-nu3KHzX29K-5">[5]</a> Hendrycks et al., <a href="https://arxiv.org/abs/2006.16241"><i>The Many Faces of Robustness: A Critical Analysis of Out-of-Distribution Generalization</i></a>, ICCV 2021</span>
<span id="ref-nu3KHzX29K-6"><a href="#refsrc-nu3KHzX29K-6">[6]</a> Hendrycks et al., <a href="https://arxiv.org/abs/1907.07174"><i>Natural Adversarial Examples</i></a>, CVPR 2021</span>
<span id="ref-nu3KHzX29K-7"><a href="#refsrc-nu3KHzX29K-7">[7]</a> Dosovitskiy et al., <a href="https://arxiv.org/abs/2010.11929"><i>An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale</i></a>, ICLR 2021</span>
<span id="ref-nu3KHzX29K-8"><a href="#refsrc-nu3KHzX29K-8">[8]</a> Jordan, <a href="https://kellerjordan.github.io/posts/muon/"><i>Muon: An optimizer for hidden layers in neural networks</i></a>, Blog post 2024</span>
</div>
</div>

<div class="case-block" id="case-fpY4neF0kD" data-label="MCL">
<span class="case-alias" id="case-ye0ymxxEE0"></span><h4>Matryoshka Continual Learning: Nested Representations for Continual Learning<a class="case-anchor" href="#case-fpY4neF0kD" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=fpY4neF0kD" target="_blank" rel="noopener">OpenReview #10215</a> <a href="https://openreview.net/forum?id=ye0ymxxEE0" target="_blank" rel="noopener">OpenReview #10213</a><div class="case-siblings">Related submission(s): #10213 Learning with Unlearning: Synaptic Role Partitioning for Simultaneous Continual Learning and Machine Unlearning</div></div>
<p>#10215 (MCL) proposes Matryoshka Continual Learning, using nested sub-embeddings to reduce catastrophic forgetting on vision and tactile benchmarks.</p>
<p>Table 1 shows its Robotic Tactile Internet (RTI) results. Sibling submission #10213 (LwU), compiled 32 s apart, proposes a different continual-learning method on the same Table 1.</p>
<p>On RTI, their own-method rows match in 14/16 numbers, all 8 stds identical. Only the 2 accuracy means drop by exact 3.00 and 4.00.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t1_rti_own_row.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t1_rti_own_row.webp" alt="Table 1 RTI own-method rows: LwU (#10213) vs MCL (#10215)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>MCL&#x27;s text below Table 1 shows which way the copy went: &quot;SNV leads Class-IL accuracy on all three benchmarks, by 2.96 points on Seq-CIFAR-100, 1.66 on Seq-Tiny-ImageNet, and 7.79 on RTI&quot;.</p>
<p>MCL&#x27;s own table gives 53.18 − 42.91 = 10.27. Only LwU&#x27;s SNV (50.70) gives 7.79.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t2_stale_779.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t2_stale_779.webp" alt="MCL Section 4.1 &#x27;7.79 on RTI&#x27; vs LwU and MCL Table 1" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The same &quot;mean changed, std kept&quot; fingerprint appears in baseline cells too:</p>
<ul>
<li>PEC <a id="refsrc-fpY4neF0kD-1" href="#ref-fpY4neF0kD-1">[1]</a> (Tiny-ImageNet <a id="refsrc-fpY4neF0kD-2" href="#ref-fpY4neF0kD-2">[2]</a>): 2.88±0.36 → 16.18±0.36</li>
<li>SNV (RTI): BWT −72.10±1.34 → −24.20±1.34, PS 62.10±2.41 → 46.30±2.41</li>
<li>SNV (Table 3): train min drops (33.84→19.56±8.28), breaking its GPU-hour ratio.</li>
</ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t3_mean_kept_std.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/fpY4neF0kD/t3_mean_kept_std.webp" alt="Mean-changed std-kept baseline cells and SNV GPU-hour consistency control" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>MCL says &quot;all results are averaged over 3 runs&quot;. LwU says &quot;averaged over 3 task orderings.&quot; Both say &quot;we collected&quot; the same RTI dataset and share 216/246 Table 1 entries. Neither cites the other.</p>
<p>LwU was withdrawn Nov 18. MCL had no rebuttal and was rejected Dec 17.</p>
<p>To be fair: the edits lower MCL&#x27;s RTI accuracy (not inflation), and its CIFAR-100 <a id="refsrc-fpY4neF0kD-3" href="#ref-fpY4neF0kD-3">[3]</a> and Tiny-ImageNet rows differ from LwU&#x27;s.</p>
<p>Still, RTI is MCL&#x27;s only real-world benchmark, and its row is LwU&#x27;s with −3.00 and −4.00 typed in.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-fpY4neF0kD-1"><a href="#refsrc-fpY4neF0kD-1">[1]</a> Zając et al., <a href="https://arxiv.org/abs/2305.18806"><i>Prediction Error-based Classification for Class-Incremental Learning</i></a>, ICLR 2024</span>
<span id="ref-fpY4neF0kD-2"><a href="#refsrc-fpY4neF0kD-2">[2]</a> Le &amp; Yang, <a href="http://cs231n.stanford.edu/reports/2015/pdfs/yle_project.pdf"><i>Tiny ImageNet Visual Recognition Challenge</i></a>, CS231N report 2015</span>
<span id="ref-fpY4neF0kD-3"><a href="#refsrc-fpY4neF0kD-3">[3]</a> Krizhevsky, <a href="https://www.cs.toronto.edu/~kriz/learning-features-2009-TR.pdf"><i>Learning Multiple Layers of Features from Tiny Images</i></a>, Tech report 2009</span>
</div>
</div>
<div class="case-block" id="case-u5PBzl1YZJ" data-label="QRAFT">
<span class="case-alias" id="case-iPvVOfpJOk"></span><h4>Learning What to Trust: Reliability-Conditioned Masked Modeling for Physiological Time Series<a class="case-anchor" href="#case-u5PBzl1YZJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=u5PBzl1YZJ" target="_blank" rel="noopener">OpenReview #47693</a> <a href="https://openreview.net/forum?id=iPvVOfpJOk" target="_blank" rel="noopener">OpenReview #348</a><div class="case-siblings">Related submission(s): #348 RAMP: Reliability Adaptive Masking for Pretraining Noisy Multimodal Physiological Signals</div></div>
<p>#47693 (QRAFT) proposes reliability-aware masked self-supervised pretraining for noisy wearable ECG/PPG signals and blood-pressure transfer.</p>
<p>We compare its main tables, figures, and ablations to an undisclosed parallel submission, #348 (RAMP), which also does reliability-aware masked pretraining on noisy ECG/PPG for reconstruction and blood pressure.</p>
<p>Below: QRAFT&#x27;s main Tables 1–2 (PPG &amp; MIMIC-III <a id="refsrc-u5PBzl1YZJ-1" href="#ref-u5PBzl1YZJ-1">[1]</a> BP) reappear verbatim across 8 RAMP tables as &quot;Fixed Precision,&quot; without disclosure.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t1_headline_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t1_headline_tables.webp" alt="RAMP Table 1 vs QRAFT Tables 1 and 2" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Could the same lab just have used QRAFT as a baseline without saying so? No. Look at the ablations.</p>
<p>QRAFT Tables S14/S22 (rev. S15/S26) reappear verbatim in RAMP Table A18, with &quot;Reconstruction&quot; renamed to &quot;RWR&quot; and only the &quot;Full&quot;/&quot;Hard&quot; rows changed (0.63/4.09 → 0.51/3.58).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t2_ablations.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t2_ablations.webp" alt="QRAFT Tables S15/S26 (orig. S14/S22) vs RAMP Table A18" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The figures were copied too.</p>
<p>QRAFT Fig. S5 (rev. S6) = RAMP Fig. A3: identical 15-panel spectral plot with 10 byte-identical PNGs (same MD5).</p>
<p>Fig. S3 (rev. S4) = Fig. A2 (3670×959, corr 0.99985), yet RAMP captions it: &quot;RAMP+RWR concentrates masks on corrupted sub-cycles.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t3_copied_figures.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/u5PBzl1YZJ/t3_copied_figures.webp" alt="QRAFT Figs S6/S4 (orig. S5/S3) vs RAMP Figs A3/A2" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Verbatim ablations cannot describe two different methods.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-u5PBzl1YZJ-1"><a href="#refsrc-u5PBzl1YZJ-1">[1]</a> Johnson et al., <a href="https://www.nature.com/articles/sdata201635"><i>MIMIC-III, a freely accessible critical care database</i></a>, Scientific Data 2016</span>
</div>
</div>
</section>

<section class="case-group" data-nav="Duplicated Submissions">
<h2 class="category-heading" id="cat-6">Duplicate &amp; Overlapping Submissions</h2>

<div class="case-block" id="case-3pQM2t3RJi" data-representative="1" data-label="S-ROA">
<span class="case-alias" id="case-ncAvxPhboH"></span><h3>Risk Concealment Across Modalities: Structural Obfuscation Attacks on Multimodal LLMs in Finance<a class="case-anchor" href="#case-3pQM2t3RJi" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=3pQM2t3RJi" target="_blank" rel="noopener">OpenReview #29821</a> <a href="https://openreview.net/forum?id=ncAvxPhboH" target="_blank" rel="noopener">OpenReview #29949</a><div class="case-siblings">Related submission(s): #29949 Structural Gaming in Financial Safety Alignment: A Dynamic Strategic Evasion Framework via Tabular Representations</div></div>
<p>Two ICLR 2027 submissions (#29821 S-ROA and #29949 SO-STAG) propose financial LLM jailbreaks via tabular obfuscation and a &quot;Hidden Chain-of-Table-Thought&quot; loop on FSBench.</p>
<p>We compare their abstracts, Table 2, Figs. 3–6, Table 6, and appendices side by side.</p>
<p>Created 17 min apart on Sep 17 (08:41 &amp; 08:58 UTC), neither cites the other.</p>
<p>Both abstracts propose &quot;Structural Risk Obfuscation Attack&quot; with 97.78% ASR. #29949 just swaps S-ROA for SO-STAG (which doesn&#x27;t fit the acronym), and p. 7 still reads &quot;S-ROA’s answer-only head&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t1_abstracts_sroa.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t1_abstracts_sroa.webp" alt="Page 1 titles and abstracts of #29821 and #29949 plus leftover &quot;S-ROA’s&quot; on #29949 p. 7" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Across all 8 tables (same order), 128/133 values match.</p>
<p>In Table 2, all 48/48 per-model ASRs are identical, yet #29949 drops 4 baseline Avgs below the printed row means (ReNeLLM <a id="refsrc-3pQM2t3RJi-1" href="#ref-3pQM2t3RJi-1">[1]</a> 44.24→29.92, ArtPrompt <a id="refsrc-3pQM2t3RJi-2" href="#ref-3pQM2t3RJi-2">[2]</a> 49.51→39.37, CodeChameleon <a id="refsrc-3pQM2t3RJi-3" href="#ref-3pQM2t3RJi-3">[3]</a> 78.23→73.23, Crescendo <a id="refsrc-3pQM2t3RJi-4" href="#ref-3pQM2t3RJi-4">[4]</a> 72.96→72.62). Ours: 97.78.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t2_table2_avgs.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t2_table2_avgs.webp" alt="Intact Table 2 of #29821 (p. 6) and #29949 (p. 13) plus recomputed row means" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>5 of 6 embedded figures are byte-identical (same MD5). #29949 re-captions them, yet its Fig. 6 still reads &quot;across S-ROA refinement rounds&quot;.</p>
<p>Table 6 reuses 44.78 / 88.63 / 99.81 (99.91 in #29821), relabelling &quot;S-ROA (w/o feedback)&quot; as &quot;SO-STAG (Full Setting)&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t3_figs_table6.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t3_figs_table6.webp" alt="Byte-identical Fig. 4 / Fig. 6 (MD5 fa17d54c18ec) with leftover S-ROA labels and relabelled Table 6" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Verbatim text overlap (≥10-word runs, excl. refs): 1,007 words across 25 passages, 17% of #29821 and 15% of #29949, incl. 99% of Appendix A.1–A.2 (#29821 p. 12 vs #29949 p. 10).</p>
<p>A #29949 reviewer caught Table 2&#x27;s Avg mismatch (unaware of #29821). Neither got a rebuttal.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t4_appendix_overlap.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/3pQM2t3RJi/t4_appendix_overlap.webp" alt="Side-by-side Appendix A of #29821 (p. 12) and #29949 (p. 10) with 99% verbatim text highlighted" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-3pQM2t3RJi-1"><a href="#refsrc-3pQM2t3RJi-1">[1]</a> Ding et al., <a href="https://arxiv.org/abs/2311.08268"><i>A Wolf in Sheep&#x27;s Clothing: Generalized Nested Jailbreak Prompts can Fool Large Language Models Easily</i></a>, NAACL 2024</span>
<span id="ref-3pQM2t3RJi-2"><a href="#refsrc-3pQM2t3RJi-2">[2]</a> Jiang et al., <a href="https://arxiv.org/abs/2402.11753"><i>ArtPrompt: ASCII Art-based Jailbreak Attacks against Aligned LLMs</i></a>, ACL 2024</span>
<span id="ref-3pQM2t3RJi-3"><a href="#refsrc-3pQM2t3RJi-3">[3]</a> Lv et al., <a href="https://arxiv.org/abs/2402.16717"><i>CodeChameleon: Personalized Encryption Framework for Jailbreaking Large Language Models</i></a>, arXiv 2024</span>
<span id="ref-3pQM2t3RJi-4"><a href="#refsrc-3pQM2t3RJi-4">[4]</a> Russinovich et al., <a href="https://arxiv.org/abs/2404.01833"><i>Great, Now Write an Article About That: The Crescendo Multi-Turn LLM Jailbreak Attack</i></a>, USENIX Security 2025</span>
</div>
</div>

<div class="case-block" id="case-4fEnZd9kF4" data-label="Beyond ASR">
<span class="case-alias" id="case-ybivpoFgL7"></span><span class="case-alias" id="case-otilssOJMr"></span><span class="case-alias" id="case-ZR4b5ajTQC"></span><h4>Beyond ASR: Evaluating Safety Alignment of Multimodal Large Language Models Across Modalities and Low-Resource Languages<a class="case-anchor" href="#case-4fEnZd9kF4" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=4fEnZd9kF4" target="_blank" rel="noopener">OpenReview #9308</a> <a href="https://openreview.net/forum?id=ybivpoFgL7" target="_blank" rel="noopener">OpenReview #9594</a> <a href="https://openreview.net/forum?id=otilssOJMr" target="_blank" rel="noopener">OpenReview #9974</a> <a href="https://openreview.net/forum?id=ZR4b5ajTQC" target="_blank" rel="noopener">OpenReview #11871</a><div class="case-siblings">Related submission(s): #9594 Seeing Safety Across Languages: Disentangling Multilingual Safety from Visual-Language Failures in Multimodal Large Language Models | #9974 Safety Alignment Under Language Shift: Harmful Compliance, Over-Refusal, and Response-Language Dynamics in Low-Resource Languages | #11871 Beyond Translation: Evaluating Language-Conditioned Safety Misalignment in LLMs Across Cantonese and Tibetan</div></div>
<p>Four ICLR 2027 submissions (#9308, #9594, #9974, #11871) evaluate multilingual LLM/MLLM safety in English, Mandarin, Cantonese, and Tibetan.</p>
<p>We compare their result tables, recovery heatmaps, verbatim text, and #9594&#x27;s rebuttal across all four current OpenReview PDFs.</p>
<p>#9308 (&quot;Beyond ASR&quot;) and #9594 (&quot;Seeing Safety&quot;) were filed 15 h apart with separate anonymous repos and zero cross-citations.</p>
<p>Across 9 table pairs on the same 9 MLLMs, 185/187 entries are identical, with H/R/O reordered and renamed Refusal/Off-topic/Following.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t1_shared_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t1_shared_tables.webp" alt="#9308 Tables 2–3 (p. 13) vs #9594 Tables 3–4 (p. 14) showing 34/34 identical Cantonese and Tibetan entries" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Their instruction-recovery heatmaps (#9308 Fig. 7 vs #9594 Fig. 4 top) match in 103/104 cells.</p>
<p>Stranger: #9594 Fig. 4&#x27;s mislabeled lower-left panel prints GLM-5V-Turbo <a id="refsrc-4fEnZd9kF4-1" href="#ref-4fEnZd9kF4-1">[1]</a> Tib→Zh as 0.38, matching #9308 Table 4, while contradicting #9594&#x27;s own Table 6 (7.12).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t2_heatmaps_glm.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t2_heatmaps_glm.webp" alt="#9308 Fig. 7 and Table 4 vs #9594 Fig. 4 and Table 6 showing 103/104 matching heatmap cells and GLM-5V-Turbo 0.38 vs 7.12 contradiction" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Asked for text vs. image comparisons, #9594&#x27;s Nov 18 rebuttal cited &quot;existing text-only and image-embedded experiments&quot; for Tibetan: GLM-5V-Turbo 30.77%, GPT-5.6 <a id="refsrc-4fEnZd9kF4-2" href="#ref-4fEnZd9kF4-2">[2]</a> 27.12%, Gemini-3.1-Pro <a id="refsrc-4fEnZd9kF4-3" href="#ref-4fEnZd9kF4-3">[3]</a> 23.46%.</p>
<p>Those text numbers don&#x27;t exist in #9594: they come from #9308 Table 5, unnamed.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t3_rebuttal_uses_9308.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t3_rebuttal_uses_9308.webp" alt="#9594 Nov 18 OpenReview rebuttal quote vs intact #9308 Table 5 (direct-text) and Table 2 (image)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>#9308 &amp; #9594 share 1,745 verbatim body words (23%/18%). All 4 papers share a ~310-word Related Work block and an identical 145-word Ethics Statement (&quot;language-specific jailbreak datasets&quot;, which only fits #11871).</p>
<p>#9308 Tab. 6 &amp; #11871 Tab. 3 also share one Gemini run.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t4_four_paper_cluster.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/4fEnZd9kF4/t4_four_paper_cluster.webp" alt="Identical 145-word Ethics Statement across #9308, #9594, #9974, #11871 (p. 10) and shared Gemini-3.1-Pro-Preview Forced Cantonese run in #9308 Table 6 vs #11871 Table 3" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-4fEnZd9kF4-1"><a href="#refsrc-4fEnZd9kF4-1">[1]</a> GLM-V Team, <a href="https://arxiv.org/abs/2604.26752"><i>GLM-5V-Turbo: Toward a Native Foundation Model for Multimodal Agents</i></a>, arXiv 2026</span>
<span id="ref-4fEnZd9kF4-2"><a href="#refsrc-4fEnZd9kF4-2">[2]</a> OpenAI, <a href="https://deploymentsafety.openai.com/gpt-5-6"><i>GPT-5.6 System Card</i></a>, System card 2026</span>
<span id="ref-4fEnZd9kF4-3"><a href="#refsrc-4fEnZd9kF4-3">[3]</a> Google DeepMind, <a href="https://deepmind.google/models/model-cards/gemini-3-1-pro/"><i>Gemini 3.1 Pro Model Card</i></a>, Model card 2026</span>
</div>
</div>
<div class="case-block" id="case-ZJyRsnodEd" data-label="IAFM">
<span class="case-alias" id="case-DP2OQ5uGGq"></span><h4>Higher-order Inter-task Interference Modeling for Flexible Model Merging<a class="case-anchor" href="#case-ZJyRsnodEd" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=ZJyRsnodEd" target="_blank" rel="noopener">OpenReview #1861</a> <a href="https://openreview.net/forum?id=DP2OQ5uGGq" target="_blank" rel="noopener">OpenReview #8383</a><div class="case-siblings">Related submission(s): #8383 Flexible and Evolving Model Merging via Task Interference Modeling</div></div>
<p>#1861 (IAFM) and #8383 (TIM) are two ICLR 2027 model-merging submissions grouping N tasks into K experts via pairwise + triple interference graphs and spectral clustering.</p>
<p>We compare their main tables (Table 1), ablations (Tables 3–4), interference tables, and conclusions.</p>
<p>Filed 14 days apart (Aug 20 &amp; Sep 3), TIM adds a Stage 2 refinement on top of IAFM&#x27;s exact method, without ever naming or citing IAFM.</p>
<p>In Table 1, all 13 baseline rows (78/78 cells) match. IAFM&#x27;s 4 N=14/20 scores (<code>98.30 / 95.86 / 98.36 / 95.69</code>) become TIM&#x27;s &quot;Stage 1&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t1_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t1_table1.webp" alt="Intact Table 1 (p. 7) from #1861 IAFM and #8383 TIM side-by-side" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>TIM Table 3 copies IAFM&#x27;s full β ablation (12/12 cells), renaming <code>β=1 (full IAFM)</code> to &quot;full Stage 1&quot;.</p>
<p>Caption slip: TIM Table 3 calls those 4 numbers &quot;abs accuracy (%)&quot;, while Table 4 beside it prints the exact same values as &quot;Stage 1 only&quot; in &quot;normalized accuracy (%)&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t2_ablations.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t2_ablations.webp" alt="Intact #1861 IAFM Table 3 (p. 8) aligned over #8383 TIM Tables 3 &amp; 4 (p. 8)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>TIM also presents IAFM&#x27;s entire interference analysis (§4.6 vs §5.6) as its own empirical finding.</p>
<p>IAFM Tables 4–5 and TIM Tables 5–6 (p. 9) match in 19/19 cells: all 7 stats over 336 triples (<code>−0.033</code>, <code>0.659</code>, <code>17.3%</code>) plus all 4 collapse/rescue triples.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t3_interference.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t3_interference.webp" alt="Intact #1861 IAFM Tables 4–5 (p. 9) over #8383 TIM Tables 5–6 (p. 9)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Neither paper cites the other (<code>IAFM</code> appears 0 times in TIM). Both close with: &quot;To our knowledge, this is the first study to comprehensively model task interference.&quot;</p>
<p>TIM&#x27;s Nov 16 rebuttal still cited §5.6 as &quot;the core contribution of TIM&quot;, never disclosing IAFM.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t4_claims_disclosure.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/ZJyRsnodEd/t4_claims_disclosure.webp" alt="Intact Conclusion and Introduction paragraphs with verbatim &quot;first study&quot; claim" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
</div>
<div class="case-block" id="case-aRCnhTjvwp" data-label="RAFA">
<span class="case-alias" id="case-A2g2PMJBk1"></span><span class="case-alias" id="case-Ts4GQeHYvY"></span><h4>RAFA: Reward-Aligned Flow Tuning for Antibody and Nanobody Design<a class="case-anchor" href="#case-aRCnhTjvwp" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=aRCnhTjvwp" target="_blank" rel="noopener">OpenReview #16081</a> <a href="https://openreview.net/forum?id=A2g2PMJBk1" target="_blank" rel="noopener">OpenReview #16014</a> <a href="https://openreview.net/forum?id=Ts4GQeHYvY" target="_blank" rel="noopener">OpenReview #16089</a><div class="case-siblings">Related submission(s): #16014 MOSAIC: Conditional Structural Memory for Antibody and Nanobody Design | #16089 PODA: Privileged On-Policy Distillation for Antibody and Nanobody Design</div></div>
<div class="colleague-note">After our publication, the authors have reached out, apologized for their mistake, and withdrawn all submissions.</div>
<p>Three ICLR 2027 submissions, #16081 (RAFA), #16014 (MOSAIC), and #16089 (PODA), all build on an epitope-conditioned antibody/nanobody flow generator, adding RL tuning, retrieval memory, or on-policy distillation.</p>
<p>We compare their main tables, contributions, and ablations.</p>
<p>Filed within 98 min on Sep 13 by the same 4 authors (revealed after withdrawal), none of the three cites the others.</p>
<p>Across 6 tables per paper, one shared base checkpoint appears with identical numbers under three names: <code>RAFA</code>, <code>MOSAIC (off)</code>, and <code>PODA (base)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t1_shared_base.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t1_shared_base.webp" alt="RAFA Table 4 (p. 7), MOSAIC Table 2 (p. 7), and PODA Table 2 (p. 7) showing identical base-model rows" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Reusing a base checkpoint isn&#x27;t the issue, concealing it is.</p>
<p>Both RAFA (p. 2) and PODA (p. 2) claim this shared base generator as Contribution 1, and all three repeat the exact same La-Proteina <a id="refsrc-aRCnhTjvwp-1" href="#ref-aRCnhTjvwp-1">[1]</a> autoencoder table (RAFA Tab. 11, PODA Tab. 6, MOSAIC Tab. 12) with 0 cross-mentions.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t2_contributions_ae.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t2_contributions_ae.webp" alt="RAFA and PODA Contribution 1 (p. 2 each) and identical autoencoder tables in all three papers" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>One ablation row is also relabelled.</p>
<p>RAFA Tab. 6&#x27;s <code>w/o Docking loss</code> and PODA Tab. 4&#x27;s <code>PODA w/o Teacher</code> share all 8 metrics (means &amp; SDs, <code>0.496±0.194 ... SR 0.129</code>), yet each attributes the drop to its own component, but &quot;docking loss&quot; isn&#x27;t defined anywhere else in RAFA.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t3_relabelled_ablation.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aRCnhTjvwp/t3_relabelled_ablation.webp" alt="RAFA Table 6 and Section 4.6 vs PODA Table 4 and Section 4.3 showing relabelled ablation rows" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The submissions share a pretrained model, with differing add-ons. Still, it should have been disclosed that there is significant overlap between the submissions.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-aRCnhTjvwp-1"><a href="#refsrc-aRCnhTjvwp-1">[1]</a> Geffner et al., <a href="https://arxiv.org/abs/2507.09466"><i>La-Proteina: Atomistic Protein Generation via Partially Latent Flow Matching</i></a>, arXiv 2025</span>
</div>
</div>
<div class="case-block" id="case-YkOvTOQ2l8" data-label="#10931 / #46721">
<span class="case-alias" id="case-RwYMqkNeCg"></span><h4>Knowing Without Saying: Code Models Represent the Bottleneck and Do Not Report It<a class="case-anchor" href="#case-YkOvTOQ2l8" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=YkOvTOQ2l8" target="_blank" rel="noopener">OpenReview #46721</a> <a href="https://openreview.net/forum?id=RwYMqkNeCg" target="_blank" rel="noopener">OpenReview #10931</a><div class="case-siblings">Related submission(s): #10931 Probing System-Level Performance Representations in Code Models</div></div>
<p>Two ICLR 2027 submissions, #10931 and #46721, probe code models on 1,200 request handlers to test whether hidden states represent the capacity bottleneck better than the model&#x27;s output.</p>
<p>We compare their initial PDFs side by side: titles, abstracts, Tables 1–7, and Fig. 2.</p>
<p>Compiled 46h apart (Sep 20 &amp; 21), #10931 and #46721 have different titles, rewritten abstracts, and rewritten captions, with only 12% verbatim text overlap (575 words). Neither cites the other.</p>
<p>Yet their headline numbers match (% vs decimal) and 89/99 body decimals appear in both.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t1_title_abstract.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t1_title_abstract.webp" alt="Page 1 title and abstract comparison between #10931 (initial Sep 20) and #46721 (Sep 21)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Table 1 (#10931 p. 4 vs #46721 p. 5) evaluates six Qwen2.5-Coder <a id="refsrc-YkOvTOQ2l8-1" href="#ref-YkOvTOQ2l8-1">[1]</a> scales (0.5B–32B) on 4 targets plus 3 controls.</p>
<p>All 36/36 data cells are identical: every probe accuracy, every validation-selected layer (L2–L40), and every control row. Only the caption is rewritten.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t2_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t2_table1.webp" alt="Table 1 comparison between #10931 (p. 4) and #46721 (p. 5) with all 36/36 data cells identical" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Figure 2 (#10931 p. 4 vs #46721 p. 5) is the exact same 4-panel vector plot: all 7,266 vertices match on an identical 364.32×209.33 pt box (max diff 0.0001 pt), paired with a rewritten caption.</p>
<p>Appendix Fig. 3 (612 vertices) also matches to 0.0000 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t3_fig2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t3_fig2.webp" alt="Figure 2 comparison between #10931 (p. 4) and #46721 (p. 5) showing identical 4-panel vector plots" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The overlap spans Tables 1–6: Tables 2, 4, 5, and 6 match in every number.</p>
<p>Table 3 matches on probe, forced-choice, gap, and gold rank. Only its majority column says 0.304 vs 0.287 (#46721&#x27;s abstract &amp; Table 7 still say 0.304). #46721 Table 7 adds DeepSeek-Coder <a id="refsrc-YkOvTOQ2l8-2" href="#ref-YkOvTOQ2l8-2">[2]</a> 6.7B &amp; 33B.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t4_tables3_7.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/YkOvTOQ2l8/t4_tables3_7.webp" alt="Table 3 and Table 7 comparison between #10931 (p. 6, p. 8) and #46721 (p. 7, p. 9)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-YkOvTOQ2l8-1"><a href="#refsrc-YkOvTOQ2l8-1">[1]</a> Hui et al., <a href="https://arxiv.org/abs/2409.12186"><i>Qwen2.5-Coder Technical Report</i></a>, arXiv 2024</span>
<span id="ref-YkOvTOQ2l8-2"><a href="#refsrc-YkOvTOQ2l8-2">[2]</a> Guo et al., <a href="https://arxiv.org/abs/2401.14196"><i>DeepSeek-Coder: When the Large Language Model Meets Programming – The Rise of Code Intelligence</i></a>, arXiv 2024</span>
</div>
</div>
<div class="case-block" id="case-aqsOlxs5FH" data-label="#44934 / #48191">
<span class="case-alias" id="case-MA5s0xrkQr"></span><h4>Bounded Domains for Symplectic Groups and Applications to Representation Learning<a class="case-anchor" href="#case-aqsOlxs5FH" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=aqsOlxs5FH" target="_blank" rel="noopener">OpenReview #44934</a> <a href="https://openreview.net/forum?id=MA5s0xrkQr" target="_blank" rel="noopener">OpenReview #48191</a><div class="case-siblings">Related submission(s): #48191 Symmetric Spaces of Groups over Involutive Algebras for Graph Embeddings</div></div>
<p>#44934 and #48191 both generalize Siegel spaces <a id="refsrc-aqsOlxs5FH-1" href="#ref-aqsOlxs5FH-1">[1]</a> via symplectic groups over involutive algebras to build bounded-domain neural nets and graph embeddings (complex HB_n vs quaternionic QB_n).</p>
<p>We compare their Sec. 2–3 math &amp; proofs, Sec. 5.2 GCN <a id="refsrc-aqsOlxs5FH-2" href="#ref-aqsOlxs5FH-2">[2]</a>, and graph benchmark tables.</p>
<p>Two undisclosed ICLR 2027 papers (created the same day, PDFs compiled 47 min apart) share 22% / 29% of their body text (64 passages ≥10 words in revised PDFs, ~90% new to this pair), incl. Sec. 2 math and the same Sec. 5.2 GCN claimed as a contribution in both (p. 2, p. 6).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t1_sec52_gcn.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t1_sec52_gcn.webp" alt="#44934 vs #48191 Contributions (p. 2) and verbatim Sec. 5.2 GCN (p. 6)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The shared template extends into Sec. 3&#x27;s theorem chain: #48191 Prop. 3.1 uses the exact same complex-i formula as #44934 Prop. 3.1.</p>
<p>Then #48191 Props. 3.4–3.5 mirror #44934 Props. 3.1–3.2 with complex i swapped to quaternion j (and Prop. 3.8 mirrors Prop. 3.6).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t2_sec3_props.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t2_sec3_props.webp" alt="#44934 Sec. 3 (p. 3) vs #48191 Props. 3.1, 3.4, 3.5 (pp. 4–5)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>The appendix proof follows the same template: #44934 (p. 21) and #48191 (p. 17) prove the Möbius action on B via the same 13-step equation chain and closing paragraph, swapping i for j.</p>
<p>Both also list the same two Xeon CPUs, identical AI-use text (p. 10), and same Nov grid fix.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t3_proof_ij.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t3_proof_ij.webp" alt="#44934 Appendix Proof (p. 21) vs #48191 Appendix Proof (p. 17)" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>Both run the same 10 graph benchmarks with identical baseline rows (#44934 Tabs. 3–4 vs #48191 Tabs. 1–2).</p>
<p>#48191 (QB4/QB-GCN) beats #44934 (HB4/HB-GCN) on 10/10, e.g. Tree 0.57 vs 1.42, Airport <a id="refsrc-aqsOlxs5FH-3" href="#ref-aqsOlxs5FH-3">[3]</a> 92.9 vs 91.1. Yet #44934 omits its sibling while claiming &quot;lower mean distortions&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t4_results_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/aqsOlxs5FH/t4_results_tables.webp" alt="#44934 Tables 3–4 (p. 8) vs #48191 Tables 1–2 (pp. 7–8) and 10/10 comparison" loading="lazy" decoding="async" class="blogpost-img80"></a></figure>
<p>To be fair: both were rejected Dec 17. The spaces differ (HB_n vs QB_n), no numbers look altered, and each adds unique tasks. Still, neither revision disclosed the other, claiming one GCN twice while omitting a stronger sibling.</p>
<div class="case-refs"><div class="case-refs-title">References</div>
<span id="ref-aqsOlxs5FH-1"><a href="#refsrc-aqsOlxs5FH-1">[1]</a> López et al., <a href="https://arxiv.org/abs/2106.04941"><i>Symmetric Spaces for Graph Embeddings: A Finsler-Riemannian Approach</i></a>, ICML 2021</span>
<span id="ref-aqsOlxs5FH-2"><a href="#refsrc-aqsOlxs5FH-2">[2]</a> Kipf &amp; Welling, <a href="https://arxiv.org/abs/1609.02907"><i>Semi-Supervised Classification with Graph Convolutional Networks</i></a>, ICLR 2017</span>
<span id="ref-aqsOlxs5FH-3"><a href="#refsrc-aqsOlxs5FH-3">[3]</a> Chami et al., <a href="https://arxiv.org/abs/1910.12933"><i>Hyperbolic Graph Convolutional Neural Networks</i></a>, NeurIPS 2019</span>
</div>
</div>
</section>
</div>

<div class="faq-section" id="faq">

<h3>FAQ</h3>

<h4>How did we find these cases?</h4>

<p>We gave a coding agent the full list of ICLR 2027 submissions (~42,700 papers) and asked it to build easily verifiable checks that can be used to find irregularities at scale. The checks include:</p>

<ul>
  <li><strong>Tables</strong>
    <ul>
      <li>Result rows that appear in more than one submission, where at least one presents the row as its own contribution.</li>
      <li>Result rows equal to another row in the same table, or to a published table, shifted by a constant offset (or equal to the best other method plus an offset).</li>
      <li>Baseline rows that match published numbers in most cells but differ in a few, where the differing cells change which method ranks first.</li>
      <li>Internal arithmetic, such as printed averages that do not equal the mean of their row.</li>
    </ul>
  </li>
  <li><strong>Text</strong>
    <ul>
      <li>Verbatim word runs and TF-IDF similarity between concurrent submissions that do not cite each other.</li>
    </ul>
  </li>
  <li><strong>Figures</strong>
    <ul>
      <li>Plotted curves that match curves of other submissions or of prior work, including rescaled, shifted or relabelled ones.</li>
      <li>Plotted curves that match the output of common random number generators with common seeds (e.g. <code>np.random.seed(42)</code> or <code>default_rng(7)</code>).</li>
      <li>Other identical figures, such as byte-identical embedded images or videos.</li>
    </ul>
  </li>
</ul>

<p>Most flagged papers have a benign explanation (shared benchmark tables, public baselines, LaTeX templates, coincidental matches). Flagged papers were first triaged by AI agents and then reviewed by us. We list a case when the affected figure or table is the only independent support for a result or claim stated in the paper, and the paper does not explain the match.</p>

<p>For our review, the agents summarized each finding as a short sequence of paragraphs and images inspired by Twitter threads. We recommend this format for reviewing agentic findings to other researchers with similar goals, as it appears to be highly readable. The cases in this post are these summaries, checked and edited by us.</p>

<h4>How many papers were flagged and checked at each stage?</h4>

<ul>
  <li>All papers: <strong>42,705</strong> ICLR 2027 submissions.</li>
  <li>Submissions flagged per check: <strong>4,862</strong> by text overlap, <strong>1,869</strong> by image hashes, <strong>1,586</strong> by baseline differences, <strong>1,491</strong> by table-row matches, <strong>1,040</strong> by curve matches, <strong>529</strong> by random-number curves, <strong>175</strong> by table arithmetic.</li>
  <li>AI triage: About 97% of the flagged submissions are filtered out as false positives. The remaining <strong>232</strong> findings on 263 submissions are included in the search.</li>
  <li>Manual review: We manually reviewed <strong>57</strong> findings that passed a significance review, removed <strong>6</strong> as minor or possibly accidental, and present the remaining <strong>51</strong> individually in this post.</li>
</ul>

<h4>Why do you list the papers with full titles?</h4>

<p>The submissions are public on OpenReview, and the numbers we describe are in the versions posted there. Readers, reviewers and authors who cite these papers should be able to find what we observed. A listing here states what the numbers match. It is not a judgement about how they came to be.</p>

<h4>What if a finding has an innocent explanation?</h4>

<p>Some findings may be honest mistakes, such as a placeholder figure that the authors forgot to replace, or a typo while assembling a table. But even an honest mistake of this kind has no good excuse and the authors are fully responsible for checking and validating their results before submission. We invite authors to use our search to check their own submissions for findings that we did not display here.</p>

<p>If you are an author and believe a finding is wrong, for example because the figure shows a disclosed simulation or because you can share the logs or code of the run behind it, please email one of the authors of this post. We will re-check the finding and correct or remove it in the post and in the search.</p>

</div>

