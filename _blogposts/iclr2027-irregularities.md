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
tweet-id: https://x.com/nielstron/status/2134635201498378418
tldr: "We found significant numerical irregularities in 65 ICLR submissions, 12 of which are accepted. In 35 of them, randomly generated numbers are passed off as plotted results. 
Concerningly, such figures have become much more common since 2026, which we believe is caused by the growing use of LLMs during manuscript creation."
tldr-note: "As of December 27, 2026, 14 submissions have been withdrawn after our reporting."
excerpt: "We found significant numerical irregularities in 65 ICLR submissions, 12 of which are accepted. In 35 of them, randomly generated numbers are passed off as plotted results."
extracss:
  - /assets/blog/iclr2027-irregularities/iclr2027-irregularities.css
extrajs:
  - /assets/blog/iclr2027-irregularities/iclr2027-irregularities.js
---



We checked all 42,705 ICLR 2027 submissions with automated tests for irregularities. The main findings concern random numbers used for graph generation, results copied from other papers and apparently manipulated baselines. 

166 of 263 automatically detected cases concern figures generated from random numbers. Here, alleged results are actually generated using a random number generator. This means we could reproduce figures exactly using the Python or NumPy random number generator with a common seed (e.g. 42, or 2026).

Concerningly, such cases have become much more common in the last 2 years. We ran the same detector on all ICLR submissions from 2021 to 2027. Up to 2025, we confirmed about 1 to 2 papers per 1,000 papers. Since 2026, it has been about 7 to 9. Meanwhile, other irregularities, such as results copied from other papers and baselines with edited values, remain rare in every year.

<figure class="case-figure"><a href="/assets/blog/iclr2027-irregularities/trend_all_submissions.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-irregularities/trend_all_submissions.webp" alt="Confirmed ICLR submissions per 1,000 checkable papers from 2021 to 2027 for figures from random numbers, curves copied from other papers, and copied and edited baselines" loading="lazy" decoding="async" class="blogpost-img80"></a><figcaption class="case-caption">While graphs from random numbers rise sharply in 2026, similar signs of irregularities remain low among all ICLR submissions.</figcaption></figure>

<p>A plausible mechanism that links this rise to LLMs is illustrated by our finding for submission <a href="#case-4kWaRylmcv">#16787</a>: its main text describes the relevant figure as &quot;illustrat[ing] this failure mode&quot;, while the appendix analyzes the same figure as a real training run. We suspect that the authors asked a coding agent to create a figure that illustrates a training run, which the agent interpreted as permission to use randomly generated placeholder numbers. The authors did not notice this and later interpreted the plot as if it depicted the actual data.</p>

<p>Below we list <strong>65</strong> submissions that contain significant irregularities, which we manually reviewed. These represent cases that we believe invalidate the papers' results and were caused by gross negligence or malpractice. Of these, <strong>12</strong> were accepted at ICLR 2027. We also provide an extensive list of all flagged papers, and recommend authors of ICLR 2027 submissions to check whether their paper contains irregularities.</p>

<h3 id="search">Search ICLR submissions</h3>


<div class="sub-search" id="sub-search">
<div class="sub-q-wrap"><input type="search" id="sub-q" placeholder="Search by title, submission number, or year (e.g. 2026)" aria-label="Search ICLR submissions" autocomplete="off"><button type="button" class="sub-clear" id="sub-clear" aria-label="Clear search" hidden>&times;</button></div>
<div class="sub-info" id="sub-info">Loading the list of submissions...</div>
<div class="sub-table-wrap" id="sub-wrap" hidden><table class="sub-table"><thead><tr><th>Year</th><th>#</th><th>Title</th><th>Status</th><th>Our finding</th></tr></thead><tbody id="sub-body"></tbody></table></div>
</div>


{% include iclr2027-irregularities/cases.html %}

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

