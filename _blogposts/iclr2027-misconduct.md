---
layout: blogpost
category: other
title: "Suspected cases of Misconduct in ICLR 2027"
blogpost-authors: "Niels Mündler, Jasper Dekoninck, Martin Vechev"
date: 2026-12-18
thumbnail: iclr2027-misconduct/thumbnail.webp
show_title_thumbnail: false
usemathjax: false
tldr: "We document 36 ICLR 2027 submissions (including 4 accepted papers) showing strong signs of deliberate academic misconduct, across copied curves and videos to plots generated from random numbers, selectively lowered baselines, and duplicate submissions."
excerpt: "This article lists submissions to ICLR 2027 that we suspect were the product of deliberate academic misconduct."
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
    font-size: 17px;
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
</style>

<script>
  (function () {
    // Open the collapsed list that contains the URL target (a case, or a list itself).
    function openTarget() {
      var id = decodeURIComponent(location.hash.slice(1));
      var el = id && document.getElementById(id);
      if (!el) return;
      var d = el.closest("details");
      if (d && !d.open) {
        d.open = true;
      }
      el.scrollIntoView();
    }
    // Keep the URL in sync: opening a list sets #more-cat-N, closing it clears that again.
    function trackToggles() {
      document.querySelectorAll("details.cases-spoiler").forEach(function (d) {
        d.addEventListener("toggle", function () {
          var cur = decodeURIComponent(location.hash.slice(1));
          var curEl = cur && document.getElementById(cur);
          var inside = curEl && d.contains(curEl);
          if (d.open && !inside) {
            history.replaceState(null, "", "#" + d.id);
          } else if (!d.open && inside) {
            history.replaceState(null, "", location.pathname + location.search);
          }
        });
      });
    }
    window.addEventListener("hashchange", openTarget);
    document.addEventListener("DOMContentLoaded", function () {
      trackToggles();
      openTarget();
    });
  })();
</script>


This article lists submissions to ICLR 2027 that we suspect were the product of deliberate academic misconduct. To obtain these results, we used AI assistance to generate heuristics for overlaps in figures, numbers or text that were systematically applied to all submissions. All presented results are flagged by this process and then reviewed by two authors for significance. More details about the process can be found in the [FAQ](#faq).

<p>Below, we highlight one representative case for each of the 6 heuristics, covering <strong>36 submissions</strong> in total, including <strong>4 accepted at ICLR 2027</strong>. All remaining cases are expandable within each category:</p>
<ul>
<li><a href="#cat-1">Synthetic Curves from Random Numbers</a> (19 cases, 2 accepted)</li>
<li><a href="#cat-2">Copied &amp; Rescaled Curves and Videos</a> (3 cases, 1 accepted)</li>
<li><a href="#cat-3">Selectively Lowered Baselines &amp; Misprinted Averages</a> (3 cases, 1 accepted)</li>
<li><a href="#cat-4">Offset-Derived Result Tables</a> (1 case)</li>
<li><a href="#cat-5">Duplicated Result Rows Across Parallel Submissions</a> (4 cases)</li>
<li><a href="#cat-6">Duplicate &amp; Overlapping Submissions</a> (6 cases)</li>
</ul>

<h2 class="category-heading" id="cat-1">Synthetic Curves from Random Numbers</h2>

<div class="case-block case-featured" id="case-pIJ0FMoWhq">
<h3>Agent-Reflex: Teaching Language Agents to Act Reflectively<a class="case-anchor" href="#case-pIJ0FMoWhq" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=pIJ0FMoWhq" target="_blank" rel="noopener">OpenReview #16789</a></div>
<p>#16789 (Agent-Reflex) proposes a 3-stage training pipeline (RSD, ReSFT, ORPO) to teach LLM agents to recover from noisy tool feedback.</p>
<p>Figure 4(b) (p. 9) shows RL training reward curves for ORPO and five policy-optimization baselines, each trained for 100 steps on Qwen3-8B: 3 seed runs (faint) plus a bold mean each. 24 curves in total.</p>
<p>Every single one of those 24 curves comes from one <code>np.random.default_rng(7)</code> script, matched to 3e-7 pt, the exact PDF rounding floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t1_overlay.webp" alt="Agent-Reflex Fig. 4(b) vs np.random.default_rng(7)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 24 curves (2,424 plotted points). Wrong seed 1 is 13,000,000x worse.</p>
<p>Every method gets the same saturating exponential plus smoothed <code>rng(7)</code> noise.</p>
<p>Except <code>k == 5</code> (ORPO, their method), which gets an extra hardcoded late rise at step 20.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t2_code_orpo.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t2_code_orpo.webp" alt="Exact script behind Fig. 4(b) and ORPO bold + 3 runs overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Right below the plot, they attribute that hardcoded rise (&quot;keeps rising after both flatten&quot;) to ORPO&#x27;s confidence weighting.</p>
<p>The bold &quot;mean&quot; isn&#x27;t the mean of the 3 faint runs. The script drew it first, then added <code>rng(7)</code> noise to fake 3 runs around it.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t3_text_mean.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pIJ0FMoWhq/t3_text_mean.webp" alt="Section 4.3 text and ORPO plotted mean vs mean of 3 runs" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>A reviewer explicitly asked about Fig. 4&#x27;s setup. In the rebuttal, the authors insisted all 6 methods ran from Qwen3-8B for 100 steps on 5K tasks, pricing ORPO at ~208 GPU hours per run (1×8 GPUs, 26h).</p>
<p>The paper was accepted on Dec 17 with Fig. 4(b) unchanged.</p>
<p>Fig. 4(b) is the sole evidence for the abstract&#x27;s &quot;stable training dynamics&quot; claim, and all 24 &quot;RL runs&quot; are 10 lines of numpy.</p>
</div>

<details class="cases-spoiler" id="more-cat-1">
<summary>Show 18 more synthetic curves from random numbers cases (including 1 accepted)</summary>
<div class="cases-spoiler-body">
<div class="case-block case-spoiler-item" id="case-ifnqPJaf0e">
<h4>Diagnosing Recoverability: Suppression-Like vs. Overwrite-Like Capability Loss in LLM Post-Training<a class="case-anchor" href="#case-ifnqPJaf0e" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=ifnqPJaf0e" target="_blank" rel="noopener">OpenReview #40652</a></div>
<p>#40652 (TRIAGE) proposes a diagnostic to distinguish &#x27;suppression-like&#x27; vs &#x27;overwrite-like&#x27; forgetting after LLM post-training.</p>
<p>Figure 3 (p. 6) shows 20 Axis-1 LoRA recovery curves (Panel a) and 104 half-recovery cost points (Panel b) backing its claim that "suppression-like" forgetting recovers rapidly to a higher ceiling, whereas "overwrite-like" forgetting requires 11.5 times more anchor data to recover half the lost capability.</p>
<p>Every curve and dot in both panels comes from one <code>default_rng(7)</code> script.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t1_fig3_overlay.webp" alt="Diagnosing Recoverability Fig. 3 vs np.random.default_rng(7)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 2,604 plotted points in Fig. 3: 20 curves (2,400 vertices, rms 2.8e-7 pt, the 6-decimal PDF floor), 100 budget dots (4.5e-11 pt), and all 104 panel-(b) dots (7.2e-11 pt).</p>
<p>Wrong seed 1 is 7,458,926× worse on the curve noise alone.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t2_code_control.webp" alt="Exact numpy script behind Fig. 3(a) and 3(b) with wrong-seed control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Could Fig. 3 just be illustrative? Fig. 1 explicitly states &quot;Curves and trial scores are schematic.&quot; Fig. 3 has no such label, calling both panels &quot;Recovery dynamics underlying Axis 1.&quot;</p>
<p>Section 3.2 highlights that only the results at each tick in Fig. 3 should be known: It highlights that the work measured only at 6 points (0, 8, 32, 128, 512, 2048), not the presented 120-point curves.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t3_captions_protocol.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t3_captions_protocol.webp" alt="Fig. 1 schematic caption vs Fig. 3 caption and Section 3.2 protocol" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Table 7 (p. 15) is titled &quot;Recovery-curve statistics underlying Figure 3.&quot;</p>
<p>The script plugs its medians (18, 312, 0.11, 1.27) into <code>rng.lognormal</code> and rescales to hit them, so Fig. 3(b)&#x27;s synthetic IQRs ([0.07, 0.16], [0.80, 1.54]) miss Table 7&#x27;s [0.06, 0.19] &amp; [0.81, 2.05].</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t4_table7_iqr.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ifnqPJaf0e/t4_table7_iqr.webp" alt="Table 7 vs Fig. 3(b) forced medians and mismatched IQRs" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Accepted at ICLR 2027 (Dec 17) with Fig. 3 unchanged.</p>
<p>Note that the abstract&#x27;s headline metrics might be correct. This finding only highlights that missing numbers about the reported dynamics results are padded with fabricated numbers.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-znMifjkjwr">
<h4>Momentum for Reasoning: Dense Intrinsic Signals in Policy Optimization<a class="case-anchor" href="#case-znMifjkjwr" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=znMifjkjwr" target="_blank" rel="noopener">OpenReview #2647</a></div>
<p>#2647 (Momentum for Reasoning) proposes ISPO for RLVR math reasoning, aiming to prevent zero-advantage collapse and hallucinated certainty in GRPO.</p>
<p>Figures 2c and 4 and Appendix Figure 6 show its training dynamics. Fig. 4 (p. 9), &quot;Training dynamics (Qwen2.5-Math-7B)&quot;, plots Vanilla GRPO, Dr. GRPO, and ISPO across two panels (6 curves).</p>
<p>Every single curve is a typed formula plus AR(1) noise from <code>np.random.default_rng</code> seeds 11–13 and 21–23.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/znMifjkjwr/t1_fig4_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/znMifjkjwr/t1_fig4_overlay.webp" alt="Momentum for Reasoning Fig. 4 vs default_rng(11–13, 21–23) overlay and residuals" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact script behind Fig. 4 (wrong seed is 3M–18Mx worse).</p>
<p>On the right, all 3 curves start at 1.62, but ISPO gets an 8x flatter hardcoded slope (<code>-0.00005</code> vs <code>-0.00042</code>). On the left, GRPO and Dr. GRPO share the same 3 fake Gaussian spikes (scaled by 0.85).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/znMifjkjwr/t2_code_formulas.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/znMifjkjwr/t2_code_formulas.webp" alt="Exact numpy script behind Fig. 4 and ISPO seed 23 vs wrong seed control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The same AR(1) script (with sequential seeds 1–2, 11–13, 21–23, 31–32) generated all 10 training-dynamics curves (2,163 vertices):</p>
<ul><li> Fig. 2(c) (p. 4, &quot;Qwen2.5-Math-7B, vanilla-GRPO checkpoint&quot;): seeds 1, 2</li><li>
Fig. 6 (p. 24): seeds 31, 32 (hardcoded ceilings 0.42 vs 0.085)</li></ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/znMifjkjwr/t3_fig2c_fig6_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/znMifjkjwr/t3_fig2c_fig6_overlay.webp" alt="Fig. 2(c) and Fig. 6 intact panels vs default_rng(1, 2) and default_rng(31, 32) overlays" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>When a reviewer asked why Figs. 2(c) and 4 start at positive entropy, the authors replied they plot &quot;entropy on the high-entropy candidate set A, before applying the drift filter&quot; and relabeled the axes in blue on Nov 17, leaving the exact same <code>default_rng</code> curves untouched.</p>
<p>These 10 numpy curves are the sole direct evidence that &quot;both failure modes are decreased.&quot;</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-9tCqG6qhEe">
<h4>DSE-GRPO: Differential Semantic Entropy for Debiased Noisy-Rollout Policy Optimization<a class="case-anchor" href="#case-9tCqG6qhEe" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=9tCqG6qhEe" target="_blank" rel="noopener">OpenReview #39796</a></div>
<p>DSE-GRPO reweights noisy-image rollouts in VLM RL post-training to slow policy-entropy collapse. Fig. 4 (p. 8) compares its training entropy against NoisyRollout over 80 steps.</p>
<p>Both curves come from <code>np.random.default_rng(42)</code>, exact to 1.8e-10, the PDF rounding floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t1_fig4_entropy.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t1_fig4_entropy.webp" alt="DSE-GRPO Fig. 4 entropy panel vs np.random.default_rng(42)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Both curves share one 6-step warmup and exponential decay: just <code>tau=20</code> for NoisyRollout vs <code>tau=24</code> for DSE, plus consecutive <code>rng(42)</code> draws (wrong seed 43 is 14M–21M× worse).</p>
<p>Yet p. 8 calls them &quot;the reported training curves&quot; showing &quot;slower policy-entropy decay.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t2_fig4_code_text.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t2_fig4_code_text.webp" alt="Exact script behind Fig. 4 entropy and Section 4.1 / Fig. 4 text" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Same in Fig. 3&#x27;s &quot;Training Reward (7B)&quot; panel (p. 8): all 3 dashed curves use one exponential shifted by +0.006 per method, two sine waves, and consecutive <code>rng(42)</code> blocks.</p>
<p>The 3 solid curves are its 9-step moving average, all 6 exact to 5e-10 (seed 43: 22M–24M× worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t3_fig3_reward.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/9tCqG6qhEe/t3_fig3_reward.webp" alt="DSE-GRPO Fig. 3 Training Reward (7B) vs default_rng(42) and exact script" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this only hits the 2 continuous curves (Fig. 3 reward, Fig. 4 entropy), not the sparse eval plots or Tables 1–2. It was rejected Dec 17 (no rebuttal).</p>
<p>Still, Fig. 4 was the sole empirical backing for its entropy-collapse claim.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-k3WJE02qjS">
<h4>IBEC-MVC:INFORMATION BOTTLENECK EHANCED CONTRASTIVE MULTI-VIEW CLUSTERING VIA PROGRESSIVE MATRIX FACTORIZATION<a class="case-anchor" href="#case-k3WJE02qjS" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=k3WJE02qjS" target="_blank" rel="noopener">OpenReview #20724</a></div>
<p>IBEC-MVC does multi-view clustering via matrix factorization and contrastive learning. Main Fig. 3 (p. 9) plots 150-iteration convergence vs 4 baselines on 2 datasets.</p>
<p>All 10 curves come from <code>np.random.seed(42)</code> / <code>seed(24)</code>, matched to 2.8e-7 pt, the PDF rounding floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t1_fig3_overlay.webp" alt="IBEC-MVC Fig. 3 vs np.random.seed(42) and seed(24)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 10 curves (1,266 plotted vertices, wrong seeds 43/25 are 10,000,000× worse).</p>
<p>Every curve is an exponential decay plus decaying <code>randn(150)</code> noise. In both panels, IBEC-MVC (Ours) is hardcoded with the lowest final plateau and shortest τ.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t2_code_params.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t2_code_params.webp" alt="Exact script, typed constants, and seed(42) vs wrong seed(43) control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Sec. 6.5 right below Fig. 3 reads those typed constants as real training: IBEC-MVC &quot;attains a lower objective value&quot; and &quot;stabilizes within roughly 40 iterations&quot; as &quot;a consequence of the information bottleneck constraint&quot;.</p>
<p>Rejected Dec 17, 2026. Fig. 3 was never revised.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t3_sec65_params.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/k3WJE02qjS/t3_sec65_params.webp" alt="Section 6.5 text and strictly monotonic typed constants" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this only hits Fig. 3 (Sec. 6.5), not the headline clustering tables (Tables 2–3) or Fig. 2&#x27;s sensitivity surfaces.</p>
<p>Still, Fig. 3 is the sole empirical support for the convergence claim, and all 10 &quot;optimization&quot; curves are 4 lines of numpy.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-DYddkBo6u2">
<h4>GENO: Diversity-Preserving Green Optimization for Multi-Objective AI Service Orchestration<a class="case-anchor" href="#case-DYddkBo6u2" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=DYddkBo6u2" target="_blank" rel="noopener">OpenReview #45151</a></div>
<p>GENO optimizes energy and carbon in AI service orchestration. Fig. 3 (p. 14) plots HV and energy/request over 50K evaluations for 5 methods (&quot;±1 std, 30 runs&quot;).</p>
<p>All 10 curves come from <code>np.random.seed(42)</code>, matched to 2.9e-7 pt, the PDF rounding floor (seed 1: 7.3M× worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t1_overlay.webp" alt="GENO Fig. 3 (p. 14) vs np.random.seed(42) 10/10 curve overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact script behind all 10 curves and all 10 shaded bands.</p>
<p>Each method gets a hardcoded logistic plus one 200-draw <code>seed(42)</code> block.</p>
<p>Even the &quot;±1 std, 30 runs&quot; bands are flat constants (<code>±0.012</code> HV, <code>±0.025</code> EPR for all 4 baselines), matched to 2.2e-7 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t2_code_bands.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t2_code_bands.webp" alt="Exact numpy script behind Fig. 3 and wrong-seed / Table 2 std checks" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The script&#x27;s asymptotes come from Table 2 (p. 7), with a copy-paste tell: GreenVNF&#x27;s HV uses <code>0.712</code> (the VNF-CD column) not <code>0.643</code> (AI-EO), contradicting Table 2.</p>
<p>Page 7&#x27;s &quot;90% of its final HV by 16K FEs&quot; and Fig. 3&#x27;s &quot;&gt; 3×&quot; speedup claim rest solely on this plot.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t3_table2_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/DYddkBo6u2/t3_table2_claims.webp" alt="Table 2 (p. 7) vs Fig. 3(a) GreenVNF 0.712/0.643 tell and Section 5 p. 7 text" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: the paper was rejected Dec 17 (no rebuttal or revision), and this only checks Fig. 3, not the headline tables (Tables 1–4) or other figures.</p>
<p>Still, all 10 &quot;30-run&quot; curves behind p. 7&#x27;s 16K-FE / &gt;3× speedup claim are <code>np.random.seed(42)</code>.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-MIGbmge2uJ">
<h4>Semantic Replay Has a Coordinate System: Claim-Level Evaluation for Delayed-Feedback RL<a class="case-anchor" href="#case-MIGbmge2uJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=MIGbmge2uJ" target="_blank" rel="noopener">OpenReview #18543</a></div>
<p>#18543 (TRACE) proposes claim-level evaluation and version-aware semantic replay for delayed-feedback RL. Appendix Fig. 4 (p. 17) shows 15 learning curves (TRACE + 4 baselines across 3 benchmarks, 500K steps).</p>
<p>All 15/15 come from <code>RandomState(123)</code>, exact to 1.8e-7 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t1_overlay.webp" alt="#18543 TRACE Fig. 4 vs np.random.RandomState(123) overlay on all 15 curves" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 15 curves: 15 consecutive 100-draw blocks of <code>np.random.RandomState(123).randn(100)</code> added to sigmoids whose asymptotes come from Table 2 (14/15 exact).</p>
<p>All 1,500/1,500 PDF vertices match to 6 decimals. Wrong seed 1 is 10,150,000x worse.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t2_code_control.webp" alt="Exact code behind Fig. 4 and WebShop TRACE noise vs wrong-seed control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The paper states &quot;Every method receives 500K environment steps and five seeds&quot; on 8×A100s (App. A) and cites Fig. 4 for RQ4.</p>
<p>Yet the hardcoded sigmoids contradict Table 11&#x27;s 90%-of-final WebShop landmarks: TRACE claims 212K (plotted: 382K), GRU claims 318K (plotted: never).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t3_table11_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/MIGbmge2uJ/t3_table11_contradiction.webp" alt="Table 11 and WebShop Fig. 4 90%-of-final landmark contradiction" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #18543 was desk rejected at ICLR 2027 (no reviews or revision), and this only hits Fig. 4. The headline WebShop replay (0.340/0.398/0.402) and ALFWorld claims rest on tables.</p>
<p>Still, all 15 &quot;500K-step&quot; curves are pure numpy.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-AktlF0PRUP">
<h4>MMSec-R1: Test-Time Scaling for Fake Image Reasoning<a class="case-anchor" href="#case-AktlF0PRUP" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=AktlF0PRUP" target="_blank" rel="noopener">OpenReview #43948</a></div>
<p>MMSec-R1 trains 4B and 8B VLMs (SFT → RL-DAPO → DPO) for fake-image detection and localization. Fig. 3 (p. 7) plots response length over 450 training steps.</p>
<p>All 6 curves (2,622 vertices) come from one <code>np.random.seed(2026)</code> script, matched to 5.5e-8 pt, the exact PDF floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t1_overlay.webp" alt="MMSec-R1 Fig. 3 (p. 7) vs np.random.seed(2026) overlay on all 6 curves" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 6 curves: 6 consecutive <code>randn(451)</code> blocks (2,706 draws). Wrong seed 1 is 36,000,000x worse.</p>
<ul>
<li>SFT: logistic 200→550 / 570 + noise</li>
<li>RL-DAPO: 6-knot CubicSpline + triangle noise</li>
<li>DPO: hardcoded −80 / −50 drop + damped sine, rolling(7)</li>
</ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t2_code_knots.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t2_code_knots.webp" alt="Exact script behind Fig. 3, 6-knot CubicSpline, and wrong-seed control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Caption: &quot;demonstrate the transition from SFT cold-start to RFT, followed by conciseness optimization in the final stage.&quot; Page 7 calls it &quot;a comprehensive analysis of the training dynamics&quot;.</p>
<p>That &quot;Length Reduction&quot; is <code>y_dapo[-20:].mean()</code>, flat to step 80, then −80/−50.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t3_claims_dpo.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/AktlF0PRUP/t3_claims_dpo.webp" alt="MMSec-R1 Fig. 3 caption, p. 7 text, and DPO hardcoded drop decomposition" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this only hits Fig. 3 (the paper&#x27;s sole training-dynamics plot), not its benchmark or ablation tables (Tables 1–8).</p>
<p>The submission was rejected at ICLR 2027 on Dec 17 with Fig. 3 never revised. No reviewer flagged the curves.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-7LfPeP4cXE">
<h4>ASCT: Agentic Search Critical Training<a class="case-anchor" href="#case-7LfPeP4cXE" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=7LfPeP4cXE" target="_blank" rel="noopener">OpenReview #20697</a></div>
<p>ASCT (#20697, withdrawn) proposes two-stage GRPO for LLM search agents: Stage 1 trains 3-level action judgment (L1–L3), Stage 2 runs autonomous RL.</p>
<p>Fig. 3 plots Stage 1&#x27;s ~240-step reward curves. All 4 curves, raw noise, and bands come from <code>default_rng(1..4)</code> to 2.9e-7 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t1_fig3_overlay.webp" alt="ASCT Fig. 3 (p. 8) unaltered vs np.random.default_rng(1..4) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>It doesn&#x27;t stop at Fig. 3. Fig. 5 plots Stage 2&#x27;s 300-step GRPO runs (SFT+GRPO, GRPO, ASCT on Qwen3-8B), using the same 8-line numpy helper with <code>default_rng(7..9)</code>.</p>
<p>All 15 paths in Figs. 3 &amp; 5 (5,535 vertices) match to the 6-decimal PDF floor (wrong seeds: 8,000,000x worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t2_fig5_code.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t2_fig5_code.webp" alt="Exact 8-line numpy helper behind Figs. 3 &amp; 5 and Fig. 5 default_rng(7..9) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>In §4.4, Fig. 3&#x27;s &quot;narrowing variance&quot; band is <code>np.linspace(0.05, 0.012, 241)</code>, and every other band in Figs. 3 &amp; 5 is a straight <code>linspace</code> ramp.</p>
<p>In Fig. 5, ASCT alone gets a hardcoded early dip and late sigmoid to stage the &quot;central empirical signature&quot; crossover.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t3_claims_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7LfPeP4cXE/t3_claims_control.webp" alt="Section 4.4 claims (pp. 8–9), Fig. 3 raw noise vs wrong-seed control, and straight-line linspace bands" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: ASCT was withdrawn after reviews (no rebuttal), and this only affects the training-curve plots (Figs. 3 &amp; 5), not Fig. 4 or Tables 1–3.</p>
<p>Still, every RL curve in the paper, claimed from 16 H200 GPUs, is 8 lines of numpy.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-lfFCdrDhP6">
<h4>Multi-turn RL with Structural and Performance Aware Rewards for CUDA Kernel Generation<a class="case-anchor" href="#case-lfFCdrDhP6" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=lfFCdrDhP6" target="_blank" rel="noopener">OpenReview #52314</a></div>
<p>CUDAPerf (#52314) trains Qwen-3-32B with multi-turn GRPO to translate C and PyTorch code into CUDA kernels using execution rewards and a learned MLP structural ranker.</p>
<p>Figs. 2–3 (pp. 6–7) show its 60-epoch RL reward curves. Fig. 4 (p. 14) shows the ranker&#x27;s loss.</p>
<p>Both main-text RL reward plots (Figs. 2–3, 240 vertices incl. EMA) come from <code>np.random.seed(42)</code>, matched to ~3e-7 pt, the exact 6-decimal PDF rounding floor.</p>
<p>Wrong seed 1 is 126M× worse on Fig. 2 and 152M× worse on Fig. 3.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t1_figs23_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t1_figs23_overlay.webp" alt="#52314 CUDAPerf Figs. 2–3 vs np.random.seed(42) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind Figs. 2–3. Both scripts reset <code>np.random.seed(42)</code>.</p>
<p>Fig. 2 adds <code>normal(0, 0.199, 60)</code> to a logistic. Fig. 3 reuses that same block smoothed (<code>ones(5)/5</code>), adds 60 more draws, and clips epochs 46 &amp; 53 flat at 1.0. Both EMAs use <code>alpha=0.2</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t2_code_formulas.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t2_code_formulas.webp" alt="Exact numpy scripts behind Figs. 2–3 and wrong-seed control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Fig. 4 (p. 14, ranker loss) uses <code>np.random.seed(42)</code> too: 60/60 pts to 3.1e-7 pt (seed 1: 26.4M× worse), ending in a literal <code>linspace</code> over epochs 51–60 (&quot;saturates after 50 epochs&quot;).</p>
<p>App. A.15 prices these 3 runs at 2h16m, 3d12h12m &amp; 3d8h44m on two A100s (cited in rebuttal).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t3_fig4_and_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/lfFCdrDhP6/t3_fig4_and_claims.webp" alt="#52314 Fig. 4 seed(42) overlay and paper training/saturation claims" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: the paper was rejected Dec 17 (PDF unchanged), Figs. 5a–b show no <code>seed(42)</code> match, and headline speedup/correctness numbers rest on Tables 1–4.</p>
<p>Still, all three vector training curves (Figs. 2–4) are <code>np.random.seed(42)</code> scripts.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-1N4J7tr6aB">
<h4>Overcoming Skill Credit Blindness: Skill-Conditioned Policy Optimization for LLM Reasoning<a class="case-anchor" href="#case-1N4J7tr6aB" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=1N4J7tr6aB" target="_blank" rel="noopener">OpenReview #42334</a></div>
<p>ICLR 2027 submission #42334 proposes Skill-Conditioned Policy Optimization (SCPO), an RL method for LLM math reasoning that tracks skill utility to evolve an external skill library. Fig. 3 (p. 9) plots 8 skill-library evolution curves across 4 panels over 60 training steps.</p>
<p>All 8 curves in Fig. 3 (488/488 plotted vertices across all 4 panels) come from one <code>np.random.default_rng(908)</code> stream in 8 consecutive 61-draw blocks.</p>
<p>They match to 8.35e-8 pt, the exact 6-decimal PDF rounding floor. Wrong seed 0 is 33,040,000x worse.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t1_overlay.webp" alt="Submission #42334 Fig. 3 (p. 9) vs np.random.default_rng(908) overlay on all 8 curves" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact script behind all 8 curves: smooth exponential/Weibull trends plus <code>rng(908)</code> noise and pinned endpoints.</p>
<p>Panels (b) and (c) even plot the same metric (&quot;new skills extracted / step&quot;) as two different synthetic curves: 2.67→0.75 vs 3.60→0.80.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t2_code_control.webp" alt="Exact numpy script behind all 8 curves, seed-908 vs seed-0 control, and Panel (b) vs (c) metric mismatch" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Sec. 5.6 (p. 8) describes Fig. 3 as measured dynamics (&quot;the total number of stable skills keeps increasing&quot;, &quot;quarantined skills increase and eventually dominate&quot;).</p>
<p>On p. 10, the AI Use Statement says generating synthetic datasets is &quot;not applicable to this work.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t3_text_statements.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/1N4J7tr6aB/t3_text_statements.webp" alt="Submission #42334 Section 5.6 (p. 8) and AI Use Statement (p. 10)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this affects Fig. 3, not Tables 1–2 or Figs. 2 &amp; 4, and #42334 was desk rejected Nov 20, 2026 (no rebuttal, PDF unchanged).</p>
<p>Still, Fig. 3 is the sole evidence for SCPO&#x27;s skill-library evolution claim.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-6LAmMM4UIV">
<h4>IG-Search: Step-Level Information Gain Rewards for Search-Augmented Reasoning<a class="case-anchor" href="#case-6LAmMM4UIV" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=6LAmMM4UIV" target="_blank" rel="noopener">OpenReview #42861</a></div>
<p>#42861 (IG-Search) proposes step-level Information Gain (IG) rewards in GRPO for search-augmented QA reasoning.</p>
<p>Figure 3 (p. 8) and Appendix Figures 9 (p. 26, λ search avoidance) and 11 (p. 28, per-position IG) show its training dynamics.</p>
<p>Fig. 11 (p. 28, backing per-position IG separation) plots 3 curves over 200 steps.</p>
<p>All 3 are exact <code>np.random.seed(0)</code>: logistic + <code>sigma*randn(200)</code> smoothed by <code>rolling(6, min_periods=1).mean()</code>, matching 585 vertices to 0.99–1.03× PDF floor (seed 1: &gt;20M× worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t1_fig11_exact.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t1_fig11_exact.webp" alt="IG-Search Fig. 11 unaltered vs np.random.seed(0) + rolling(6) overlay and exact code" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Same in main Fig. 3 (all 8 curves, p. 8) and Appendix Fig. 9 (both λ runs, p. 26): hand-typed 11-knot <code>np.interp</code> arrays + <code>np.random.seed(0/10/20)</code> noise.</p>
<p>All 13 training curves (2,090 vertices) match at 0.84–1.03× PDF floor (wrong seed +1: 23M–40M× worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t2_fig3_fig9_exact.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t2_fig3_fig9_exact.webp" alt="IG-Search main Fig. 3 (all 8 curves) and Appendix Fig. 9 (both curves) vs exact np.interp + seed(0/10/20) recipes" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The prose even contradicts the synthetic plots.</p>
<p>On p. 26, both the text and Fig. 9 caption say λ=1.0 &quot;decays monotonically toward 1.0&quot;.</p>
<p>The plotted red curve peaks at 1.38 and drops to 0.40 (last-20 mean 0.47), because its hardcoded knots end at <code>[..., 0.51, 0.50, 0.48]</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t3_fig9_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t3_fig9_contradiction.webp" alt="Fig. 9 (p. 26) showing λ=1.0 ending at 0.40 alongside unaltered p. 26 body text and caption claiming it decays monotonically toward 1.0" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>On p. 28, even after rewriting Appendix O during rebuttal (shown in blue), the paper still claims <code>IG(0) &gt; IG(1) &gt; IG(2)</code> &quot;holds from the first training iteration and persists throughout training.&quot;</p>
<p>In Fig. 11, <code>IG(1) &lt;= IG(2)</code> at 6 iterations between 17 and 25.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t4_fig11_contradiction.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6LAmMM4UIV/t4_fig11_contradiction.webp" alt="Revised Appendix O text and caption (p. 28, rebuttal text in blue) alongside zoomed Fig. 11 iterations 1–35 showing IG(1) &lt;= IG(2) at 6 iterations" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The paper was desk-rejected on Nov 20. Figs. 3, 9 &amp; 11 stayed byte-identical after rebuttal (with p. 9&#x27;s &quot;No AI tools were used at any stage&quot;).</p>
<p>To be fair: this hits all 13 training curves, not Tables 1–3 (EM) or Fig. 10 (5–7 pts/panel).</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-pep79Uc1B8">
<h4>Recovering Silenced Gradients: Noise-Robust Prompt Tuning for Vision-Language Models<a class="case-anchor" href="#case-pep79Uc1B8" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=pep79Uc1B8" target="_blank" rel="noopener">OpenReview #13160</a></div>
<p>#13160 (GGRP) proposes noise-robust prompt tuning for vision-language models (CLIP) to recover &quot;silenced gradients&quot; on hard clean samples.</p>
<p>Figure 1 (p. 2) shows hard-sample rejection (R_hard) and gradient ratio (η_t) on Caltech101 at 25% and 75% noise.</p>
<p>All four solid &quot;Ours (GGRP)&quot; curves in Fig. 1 (50 points on <code>linspace(0, 50, 50)</code>) come from one <code>np.random.seed(0)</code> script.</p>
<p>Sub-pixel fit to the PNG: rms 0.0013–0.0019 px (at the 0.0014–0.0018 px raster floor). Wrong seed or +1 shift: 2.1–3.2 px (~1,500x worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t1_overlay.webp" alt="GGRP Fig. 1 (p. 2) unaltered vs np.random.seed(0) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact <code>seed(0)</code> script behind all 8 curves.</p>
<p>Each GGRP curve is a closed-form <code>exp</code> + <code>sin</code> trend plus raw <code>rand(50)</code>.</p>
<p>The 4 dashed &quot;Baseline (NLPrompt)&quot; curves use the <code>randn(50)</code>/<code>rand(50)</code> draws in between, each ranking 1st of 1,000 control seeds (0.33–0.85 px).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t2_code_baselines.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t2_code_baselines.webp" alt="Exact np.random.seed(0) script, GGRP controls, and NLPrompt 1,000-seed rank test" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Fig. 1&#x27;s caption says &quot;(curves lightly smoothed for readability).&quot;</p>
<p>That&#x27;s false: the noise is raw <code>np.random.rand(50)</code> (a 3-pt smooth worsens the fit 478–836x).</p>
<p>Sec. 3.2 calls it a &quot;Gradient Contribution Tracking experiment on the Caltech101 dataset.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t3_caption_sec32.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/pep79Uc1B8/t3_caption_sec32.webp" alt="GGRP Fig. 1 caption (p. 2), Sec. 3.2 Experimental Analysis (p. 4), and smoothing check" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this only hits Fig. 1 (p. 2), not the benchmark tables (Tables 1–10), and it was withdrawn Nov 16 after reviews (no rebuttal, PDF unchanged).</p>
<p>Still, Fig. 1 is the paper&#x27;s only data plot, and all 8 curves are <code>seed(0)</code> numpy.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-w5JR2zPMQM">
<h4>OP-GRPO: Efficient Off-Policy GRPO for Flow-Matching Models<a class="case-anchor" href="#case-w5JR2zPMQM" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=w5JR2zPMQM" target="_blank" rel="noopener">OpenReview #1652</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Obviously problematic, but unclear what the influence on results is (also wonder if the curve before the step can be fitted similarly but with a different function or so? Feels very strange that this only occurs from step N)</div>
<p>#1652 (OP-GRPO) adds a replay buffer, sequence-level importance correction, and trajectory truncation to Flow-GRPO for flow-matching image and video models.</p>
<p>Figure 6(b) (p. 9) shows an ablation of the off-policy ratio on GenEval, and Figure 3(c) (p. 6) shows the headline GenEval curve.</p>
<p>In Fig. 6(b), the last 29% of OP-GRPO (steps 498–700) and 36% of OP-GRPO-5 (446–700) are padded with <code>np.random.default_rng(7)</code> and <code>default_rng(42)</code>.</p>
<p>96/96 and 120/126 tail vertices match at the 6-decimal PDF floor (1.3e-9 &amp; 1.1e-9, wrong seed 1 is &gt;22M× worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t1_fig6b_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t1_fig6b_overlay.webp" alt="OP-GRPO Fig. 6(b) unaltered vs default_rng(7) and default_rng(42) overlays and exact numpy formulas" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Fig. 6(b)&#x27;s OP-GRPO is the first 700 steps of headline Fig. 3(c) (p. 6): the same <code>default_rng(7)</code> tail runs from step 498 to 1500 (67% of the run, 399/399 verts at 1.01× floor, 8 clipped at 0.980).</p>
<p>At its last real step (496), OP-GRPO is 0.68, still below Flow-GRPO&#x27;s 0.81.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t2_fig3c_headline.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t2_fig3c_headline.webp" alt="OP-GRPO Fig. 3 (p. 6) with (c) GenEval boxed and full steps 498–1500 default_rng(7) fit" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Below Fig. 6(b), Sec. 5.5 says &quot;We adopt 25% as the best trade-off throughout&quot;, while OP-GRPO-25 (green) collapses from 0.65 to 0.55 and Table 3 (p. 18) lists 0.125.</p>
<p>Page 10&#x27;s AI statement says LLMs wrote plotting code, &quot;verified against the underlying experimental results.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t3_text_25_ai.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/w5JR2zPMQM/t3_text_25_ai.webp" alt="OP-GRPO Sec. 5.5 (p. 9), Appendix Table 3 (p. 18), and AI Use Statement (p. 10)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: no synthetic noise was found in Fig. 3(a)–(b), Fig. 7, Fig. 9, or Tables 1–2, and the paper was withdrawn Nov 11 after reviews (no rebuttal, PDF unchanged).</p>
<p>Still, 67% of Fig. 3(c)&#x27;s GenEval curve is <code>default_rng(7)</code>.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-BcLTOzeLdx">
<h4>Economics-Informed and Coordination-Aware Multi-Agent RL for Multi-Government Economic Policy Design<a class="case-anchor" href="#case-BcLTOzeLdx" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=BcLTOzeLdx" target="_blank" rel="noopener">OpenReview #24228</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Clearly problematic, but I guess they removed the plots later</div>
<p>#24228 proposes EI-MARL and MG-Coord for multi-government economic policy RL, aiming for higher sample efficiency and policy stability.</p>
<p>Figures 3–4 (pp. 7–8) of the initial Sept 16 submission show its main-text learning curves: 9 welfare curves captioned &quot;averaged over 5 seeds.&quot;</p>
<p>All 9 (1,734 pts) come from <code>np.random.default_rng(1..5)</code>, matched to 4.7e-6 pt (wrong seed 0 is 617,000x worse).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t1_overlay.webp" alt="Submission #24228 Figs. 3–4 vs np.random.default_rng(1..5) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind all 9 curves.</p>
<p>Seeds 1–4 are reused verbatim across both figures (e.g., EI-MARL in Fig. 3 and Independent DDPG in Fig. 4 share <code>rng(1)</code>).</p>
<p>Fig. 4&#x27;s caption &quot;Independent DDPG collapses&quot; is a hardcoded dip: <code>1 - 0.5*exp(-(x-1)**2/0.3)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t2_code_fig4.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t2_code_fig4.webp" alt="Exact formula behind all 9 curves and Fig. 4 caption" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Fig. 3&#x27;s hardcoded asymptotes (<code>1.11, 0.83, 0.79, 0.91, 0.94</code>) come straight from Table 2.</p>
<p>That leaves DDPG (<code>0.83</code>) permanently below the <code>0.888</code> (<code>0.8*1.11</code>) threshold, contradicting its caption: &quot;2.8M environment steps versus 9.4M for DDPG&quot; (plotted: 1.81M vs never).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t3_fig3_table2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t3_fig3_table2.webp" alt="Submitted Table 2 and Fig. 3 caption threshold contradiction" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Reviewers flagged Fig. 3&#x27;s caption mismatch (not the numpy seeds). The authors posted no reply and uploaded a 20-page Nov 8 rewrite.</p>
<p>Figs. 3–4 vanished silently. Q2 GDP fell 49x–1,697x (100 vs 1,000 households), and MG-Coord (full) dropped below comm-only at FINAL.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t4_revision_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/BcLTOzeLdx/t4_revision_tables.webp" alt="Submitted Table 3 (16 Sep) vs Revised Table 4 (8 Nov)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: the Sept 16 draft was unfinished (empty Sec. 5.3, &quot;Table ??&quot;), rejected Dec 17, and the Nov 8 rewrite dropped Figs. 3–4 for real runs (EI-MARL trailed Rule/LLM/PPO, Table 16).</p>
<p>Still, both initial plots claimed &quot;averaged over 5 seeds.&quot;</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-50upNlZ0Z2">
<h4>Task-Aligned Context Distillation: Set-Wise Selection with Structural and Geometric Priors<a class="case-anchor" href="#case-50upNlZ0Z2" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=50upNlZ0Z2" target="_blank" rel="noopener">OpenReview #4748</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Appendix result, so not &quot;serious&quot;, but really fuck these guys. Only reason to not call this serious is because the serious cases are off the charts</div>
<p>TaCo (ICLR 2027 #4748) uses RL with structural and geometric priors to compress long contexts. Appendix Fig. 3 (p. 17) shows &quot;RL Training Stability over 5 Random Seeds&quot; and a &quot;± 1 Std Dev&quot; band.</p>
<p>All 3 curves + the band match one numpy script to 2.9e-7 pt (PDF floor).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t1_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t1_fig3_overlay.webp" alt="TaCo Appendix C.3 and Fig. 3 vs RandomState(42, 100, 200) and exp(-x/400) band overlay and residuals" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Exact code behind all 3 curves (1,225 vertices): logistic target + EMA + AR(1) noise from <code>RandomState</code> seeds 42, 100, 200 (wrong seed +1: 15M–61M× worse).</p>
<p>&quot;TaCo Mean Reward&quot; isn&#x27;t a 5-seed mean. It&#x27;s seed 42, and its &quot;± 1 Std Dev&quot; band is exact <code>0.015 + 0.12*exp(-x/400)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t2_code_control.webp" alt="Exact numpy script behind Fig. 3 curves and std band, plus seed 42 vs seed 43 control and exact band half-width" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Why are the ablations noisier and lower? Hardcoded params: TaCo gets ceiling 0.85 and noise 0.0012, <code>w/o Manifold</code> &amp; <code>w/o Symbolic</code> get 0.77 and 0.0035/0.003.</p>
<p>Main text (pp. 4–5) cites Fig. 3 to show &quot;no single inductive bias can suppress both&quot; and &quot;stable credit assignment&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t3_main_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/50upNlZ0Z2/t3_main_claims.webp" alt="TaCo main-text citations to Appendix C.3 Figure 3 on pages 4 and 5" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: the paper was withdrawn Nov 9 after reviews (PDF unchanged), and this hits Appendix Fig. 3 (p. 17), not Tables 1–5.</p>
<p>Still, Fig. 3 is its sole empirical evidence for &quot;stable credit assignment&quot;, yet all 3 curves and the std band are numpy.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-7hFGTe1Y1j">
<h4>TempoRoute: Control-Relevance Routing over Temporal Skips and Recurrent Depth in World-Model Planning<a class="case-anchor" href="#case-7hFGTe1Y1j" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=7hFGTe1Y1j" target="_blank" rel="noopener">OpenReview #18519</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Clearly problematic, but desk rejection and only in appendix</div>
<p>#18519 TempoRoute proposes a world-model planner for continuous control that routes each imagined node to a multi-step skip, one-step standard, or recurrent-depth burst operator.</p>
<p>Appendix Figure 5 (p. 20) shows a &quot;Walker-Run segment: deployed burst probability&quot; trace with &quot;stance-contact annotations.&quot;</p>
<p>All 620 plotted points come from one 7-line <code>np.random.seed(7)</code> script, matched to 2.86e-7 pt, the exact 6-decimal PDF rounding floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t1_fig5_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t1_fig5_overlay.webp" alt="TempoRoute Appendix Fig. 5 vs np.random.seed(7) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind Fig. 5 (wrong seed 8 is 9,700,000× worse).</p>
<p>It adds a 1.35 Hz sine wave, five identical Gaussians (<code>h=0.62</code>, <code>w=0.018</code>) centered on the 5 contact markers (<code>0.41..2.28</code> s), plus <code>0.018*randn(620)</code>, clipped to <code>[0.02, 1.0]</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t2_code_noise.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t2_code_noise.webp" alt="Exact 7-line script behind Fig. 5 and seed(7) vs wrong seed(8) noise match" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Sec. 1 (p. 1) opens with: &quot;One Walker-Run route trace places its largest burst-probability peaks near stance contacts (Figure 5).&quot;</p>
<p>Sec. 6 (p. 9) cites it among &quot;Four observations&quot; for the mechanism, never labeled synthetic. The 5 peaks differ only by riding the sine wave.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t3_claims_decomp.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/7hFGTe1Y1j/t3_claims_decomp.webp" alt="Sec. 1 Introduction, Sec. 6 Discussion, and sine + 5 identical Gaussians decomposition" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #18519 was desk-rejected at ICLR 2027 (never revised), and this hits only Appendix Fig. 5, not Tables 1–17 or Figs. 2–4.</p>
<p>Still, Fig. 5 is cited first in the Intro as the sole evidence for contact-aligned bursts, and the peaks are hardcoded.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-4kWaRylmcv">
<h4>Breaking the Orchestration Monoculture: Training Generalizable LLM Agents via Multi-Orchestration Reinforcement Learning<a class="case-anchor" href="#case-4kWaRylmcv" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=4kWaRylmcv" target="_blank" rel="noopener">OpenReview #16787</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Clearly problematic, but likely does not affect results and likely was actually first written by their agent as &quot;illustrative&quot; and then they accidentally made another LLM see this as actual data or so.</div>
<p>#16787 (MORL) trains LLM agents with GRPO over a fixed pool of 5 reasoning orchestrations, using Discounted-UCB routing instead of mutating orchestrations mid-training.</p>
<p>Appendix Figure 6 (p. 20) shows two 100-step RL runs on Search QA (Qwen2.5-3B-Ins): &quot;fixed pool + curriculum routing&quot; vs. &quot;pool mutated during training.&quot;</p>
<p>Both curves (202/202 points) come from one <code>np.random.default_rng(7)</code> script, matched to 2.9e-7 pt, the exact 6-decimal PDF floor.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t1_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t1_overlay.webp" alt="MORL Appendix Fig. 6 vs np.random.default_rng(7) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Here is the exact code behind both curves. Wrong seed 1 is 12,158,760× worse overall (16.8M× on the mutated curve).</p>
<p>Both share one logistic <code>base</code>. The mutated curve adds a sine wave, a hardcoded <code>-7</code> Gaussian dip at step 54, a <code>-3</code> drop at step 58, and <code>0.9*rng(7)</code> noise.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t2_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t2_code_control.webp" alt="Exact numpy script behind both curves and seed 7 vs wrong seed 1 control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Honest caveat: Sec. 3.5 (p. 5) says &quot;Appendix E.3 illustrates this failure mode,&quot; leaving room for a schematic reading.</p>
<p>Yet Fig. 6&#x27;s caption specifies &quot;Search QA, Qwen2.5-3B-Ins,&quot; calls it &quot;The mutated-pool run,&quot; and narrates the hardcoded &quot;drop around step 54.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t3_text_caveat.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4kWaRylmcv/t3_text_caveat.webp" alt="Section 3.5 caveat on p. 5 vs Appendix Fig. 6 caption on p. 20" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this hits only Appendix Fig. 6, not Tables 1–2 or Figs. 3, 5, 7–9. Still, Fig. 6 is the sole plot backing &quot;reconfigure, not rewrite&quot; (moved p. 18→20 unchanged in the Nov 15 revision, rejected Dec 17).</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-KgnHA9e7u3">
<h4>Long-Term Visual Understanding with Latent Token Memory<a class="case-anchor" href="#case-KgnHA9e7u3" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=KgnHA9e7u3" target="_blank" rel="noopener">OpenReview #2329</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Not sure minor/medium, probably medium. This is just a visualization of something. Obviously should not be randomly generated, but just a tiny bit excusable since its not really core experimental data.</div>
<p>MemVLM (ICLR 2027 #2329) adds a fixed-budget gated recurrent memory to VLMs for long videos, with a &quot;Minimal Write&quot; objective for sparse updates.</p>
<p>Main Fig. 3 (p. 9) plots gate activations over a VNBench sequence, and Table 13 (p. 16) reports their summary stats.</p>
<p>Fig. 3 (p. 9) states: &quot;We visualize the gate activation norm ‖g_t‖₁ over a VNBench sequence.&quot;</p>
<p>The plotted curve is not model output: all 138 PDF stroke vertices come from <code>np.random.seed(1337)</code> plus two Gaussians, matched to 2.65e-7 pt (the 6-decimal PDF floor).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t2_fig3_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t2_fig3_overlay.webp" alt="MemVLM Fig. 3 (p. 9) unaltered vs exact np.random.seed(1337) overlay" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Exact script behind Fig. 3: <code>0.5*lognormal(-3, 0.4)</code> + <code>0.03*randn</code> from <code>seed(1337)</code>, clipped at <code>0.02</code> (42/150 frames), plus two hand-placed Gaussians (peaks 0.85, 0.92) at frames 45 &amp; 110, the exact event-span midpoints. Wrong seed 1338: 29M× worse.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t3_code_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t3_code_control.webp" alt="Exact 5-line numpy script behind Fig. 3, background match vs seed(1338) control, and 6-decimal PDF residuals" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Table 13 (p. 16) says it &quot;quantifies the qualitative pattern shown in Figure 3&quot;: event ~0.85 / |Δg| ~0.25, background ~0.04 / ~0.01.</p>
<p>Fig. 3&#x27;s actual means are 0.68 / 0.11 and 0.054 / 0.025 (max event step: 0.215). The ~0.85 is the hardcoded Gaussian peak height!</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t4_table13_mismatch.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/KgnHA9e7u3/t4_table13_mismatch.webp" alt="Sec. 4.5 text, Appendix C.1 Table 13, and reported vs actual Fig. 3 curve statistics" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: MemVLM was withdrawn Nov 13 after reviews (PDF unchanged), and this hits Fig. 3 &amp; Table 13, not the benchmark tables (Tables 1–4).</p>
<p>Still, they are the sole evidence for sparse event-triggered writes, and the curve is <code>seed(1337)</code>.</p>
</div>
</div>
</details>

<hr>

<h2 class="category-heading" id="cat-2">Copied &amp; Rescaled Curves and Videos</h2>

<div class="case-block case-featured" id="case-RoZ1M00W0a">
<h3>GEAR: Generative Efficient Gap Amplification for Goal-Conditioned Reinforcement Learning<a class="case-anchor" href="#case-RoZ1M00W0a" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=RoZ1M00W0a" target="_blank" rel="noopener">OpenReview #24067</a></div>
<p>GEAR (#24067) proposes a goal-conditioned reinforcement learning method evaluated on three robotics benchmarks: DeepMind Control (DMC), ManiSkill2, and Habitat. Our automated curve checker flagged that its training curves in main-text Fig. 3 and appendix Fig. 7 match those of TD-MPC2 (Hansen et al., ICLR 2024).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t1_locomotion.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t1_locomotion.webp" alt="GEAR Fig. 7 vs TD-MPC2 Fig. 15 on Dog-stand, Dog-trot, and Humanoid-run" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The match is exact up to a constant scaling factor: multiplying TD-MPC2&#x27;s published learning curves by 0.931 reproduces the &quot;GEAR&quot; curve across all 8 DMC tasks (factor 0.930–0.932).</p>
<p>The baselines in the same figure are also copied from TD-MPC2, renamed, and rescaled: &quot;QVPO&quot; equals TD-MPC × 0.915 (collapsing at the exact same training steps), &quot;DD&quot; equals DreamerV3 × 0.90, and &quot;SAC&quot;, &quot;HER&quot;, and &quot;RIG&quot; are the same SAC curve drawn three times.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t2_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t2_overlay.webp" alt="Overlay of TD-MPC2 released data × 0.931 onto GEAR Fig. 7" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The same holds in the main paper: all five ManiSkill2 curves in GEAR&#x27;s Fig. 3 (p. 8) come from TD-MPC2&#x27;s Fig. 14, with &quot;GEAR&quot; = TD-MPC2, &quot;QVPO&quot; = TD-MPC, and &quot;DD&quot; = DreamerV3. The paper states these are its own runs &quot;over five seeds&quot; with &quot;fixed seeds&quot; and its own baseline codebases, whereas TD-MPC2&#x27;s released data have 3 seeds and TD-MPC2 is not cited anywhere in the paper.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t3_maniskill2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t3_maniskill2.webp" alt="GEAR main-text Fig. 3 vs TD-MPC2 Fig. 14 on ManiSkill2" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>GEAR&#x27;s accompanying code repository also includes &quot;GEAR on DMC&quot; and &quot;GEAR on ManiSkill2&quot; demo videos, and Fig. 12 uses frames from them as an illustration of the benchmarks. Those demos are TD-MPC2&#x27;s project website videos, frame by frame, resized and recoloured, and the submitted repository contains no training or evaluation code for either DMC or ManiSkill2.</p>
<p>In short, of the three benchmarks reported in this accepted ICLR 2027 paper, the results and demos for two (DMC and ManiSkill2) are copied from two-year-old published work that is never cited.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t4_videos.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/RoZ1M00W0a/t4_videos.webp" alt="GEAR demo video frames vs TD-MPC2 project website videos" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
</div>

<details class="cases-spoiler" id="more-cat-2">
<summary>Show 2 more copied &amp; rescaled curves and videos cases</summary>
<div class="cases-spoiler-body">
<div class="case-block case-spoiler-item" id="case-VzgEv5RS75">
<span class="case-alias" id="case-Ov5aermY35"></span><h4>ReL-WM: Grounding World Model in Progress-Aware Scene Graphs<a class="case-anchor" href="#case-VzgEv5RS75" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=VzgEv5RS75" target="_blank" rel="noopener">OpenReview #59895</a> <a href="https://openreview.net/forum?id=Ov5aermY35" target="_blank" rel="noopener">OpenReview #60226</a><div class="case-siblings">Related submission(s): #60226 Hawkes-Augmented World Model for Event-Driven Reinforcement Learning</div></div>
<p>#59895 (ReL-WM) proposes a scene-graph latent world model for robot manipulation. #60226 (Hawkes-WM) is a sibling world-model submission on the same 4 ManiSkill tasks.</p>
<p>ReL-WM Figure 5 and Hawkes-WM Figure 4 show their main success-rate learning curves.</p>
<p>ReL-WM&#x27;s Pick Cube &quot;Ours&quot; curve (Fig. 5) is Hawkes-WM&#x27;s Place Sphere &quot;Ours&quot; curve (Fig. 4) multiplied by 13/11.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t1_figures.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t1_figures.webp" alt="ReL-WM Fig. 5 (p. 7) and Hawkes-WM Fig. 4 (p. 8) with Pick Cube and Place Sphere boxed" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Both PDFs store vector curves. All 163 raw points share the exact x positions, with ratio 1.18182–1.18184 (= 13/11) everywhere y &gt; 0.05.</p>
<p>Scaling Hawkes-WM by 13/11 matches ReL-WM to 1.4e-6 (PDF rounding). Same-task controls have max residuals of 0.33–0.63.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t2_overlay.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t2_overlay.webp" alt="Intact ReL-WM Pick Cube panel vs 13/11 × Hawkes-WM Place Sphere overlay and pointwise difference" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>That factor flips the result. Unscaled, the curve ends at 0.78, below ReL-WM&#x27;s TD-MPC2 baseline (0.80).</p>
<p>× 13/11 lifts it to 0.92, backing p. 7&#x27;s claim: &quot;Figure 5 shows that our method achieves the highest final success rates across all four tasks&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t3_flip_claim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t3_flip_claim.webp" alt="ReL-WM Section 5.2 (p. 7) verbatim claim and Pick Cube smoothed curves showing 0.78 &lt; 0.80 &lt; 0.92" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Both papers are clearly siblings: created 16 min apart, sharing all 8/8 DreamerV3 &amp; TD-MPC2 curves (scale 1.0, diff ≤ 6.1e-7, colors swapped) and all 10/10 Table 2 baseline cells.</p>
<p>Neither cites the other. Hawkes-WM was withdrawn Nov 11. ReL-WM&#x27;s Nov 13 revision kept Fig. 5.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t4_sibling_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VzgEv5RS75/t4_sibling_tables.webp" alt="ReL-WM Table 2 (p. 8) and Hawkes-WM Table 2 (p. 22) with 10/10 identical DreamerV3 and TD-MPC2 cells boxed" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: only 1 of ReL-WM&#x27;s 4 &quot;Ours&quot; curves matches Hawkes-WM. A shared-log mix-up (/11 vs /13 eval episodes) could yield 13/11, though it still plots another method &amp; task.</p>
<p>ReL-WM was rejected Dec 17 with Fig. 5 unchanged.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-VkZkJ9Pw3Z">
<span class="case-alias" id="case-ubuVHANoTB"></span><h4>Taming Preconditioner Drift: Unlocking the Potential of Second-Order Optimizers for Federated Learning on Non-IID Data<a class="case-anchor" href="#case-VkZkJ9Pw3Z" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=VkZkJ9Pw3Z" target="_blank" rel="noopener">OpenReview #7981</a> <a href="https://openreview.net/forum?id=ubuVHANoTB" target="_blank" rel="noopener">OpenReview #7985</a><div class="case-siblings">Related submission(s): #7985 FedLore: Communication and Memory Efficient  Federated Learning  via Shared Gradient Low-Rank  Projection</div></div>
<p>#7981 (FedPAC) studies preconditioner drift in federated second-order optimization (Local SOAP). #7985 (FedLore), submitted 3 min later, studies low-rank federated updates (Local GaLore).</p>
<p>#7981 Figure 3(a,c) (Local SOAP) and #7985 Figure 1(c,d) (Local GaLore) show their main empirical motivation curves on ViT-Tiny/CIFAR-100: the same 4 drift &amp; accuracy curves.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t1_side_by_side.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t1_side_by_side.webp" alt="Intact Fig. 3 of #7981 vs intact Fig. 1 of #7985 FedLore" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>#7985 Fig. 1(c) divides all 4 drift curves from #7981 Fig. 3(a) (y: 0–45) by 44.9 to fit y: 0–1 (non-IID r = 0.994–0.998, wiggle r = 0.88–0.95 vs control 0.29).</p>
<p>#7985 Fig. 1(d) squeezes the 200-round accuracy curves onto 150 rounds (r ≥ 0.9996, 43.9% peak r119 → r89).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t2_overlay_analysis.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t2_overlay_analysis.webp" alt="Traced curve overlays and high-pass wiggle correlation vs within-paper control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Neither figure is marked illustrative. #7981 captions it as SOAP spectral-norm preconditioner drift, and #7985 as GaLore projection-matrix fragmentation.</p>
<p>Both state &quot;All results are averaged over 5 runs with seeds 42, 43, 44, 45, 46&quot;.</p>
<p>The same 4 curves can&#x27;t be both.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t3_captions_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/VkZkJ9Pw3Z/t3_captions_claims.webp" alt="Intact captions and contribution claim from #7981 and #7985" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The same Dir_0.05 curve also reappears as &quot;Local GaLore&quot; in #7985 Fig. 1(a) (r = 0.997). Separately, #7981 Fig. 1(d–f) is captioned ViT-Tiny but plots ResNet-18 runs (likely a mix-up).</p>
<p>Neither posted a rebuttal or revision. Both were withdrawn 16s apart on Nov 12.</p>
<p>To be fair: this affects #7981 Fig. 3 and #7985 Fig. 1, not the main benchmark tables in either paper.</p>
<p>Still, Fig. 3 is #7981&#x27;s sole drift-vs-heterogeneity plot, and doubles as another optimizer next door.</p>
</div>
</div>
</details>

<hr>

<h2 class="category-heading" id="cat-3">Selectively Lowered Baselines &amp; Misprinted Averages</h2>

<div class="case-block case-featured" id="case-6vvzb6nMSe">
<h3>Towards Hierarchical Invariant Semantics for Inductive Knowledge Graph Reasoning<a class="case-anchor" href="#case-6vvzb6nMSe" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-accept">Accepted at ICLR 2027</span> <a href="https://openreview.net/forum?id=6vvzb6nMSe" target="_blank" rel="noopener">OpenReview #31498</a></div>
<p>#31498 (HiKGR) proposes an inductive knowledge-graph reasoning GNN designed to filter out spurious training correlations.</p>
<p>Table 1 (p. 8) shows its main results, comparing HiKGR against 9 published GNN baselines on 12 inductive KG splits (MRR, Hits@1, Hits@10).</p>
<p>For RED-GNN, AdaProp, and KnowFormer, 83/108 cells match published papers to 3 decimals. Of the 25 diffs, 13 lower a baseline below HiKGR, and 0 flip against it.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t1_table1_vs_knowformer.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t1_table1_vs_knowformer.webp" alt="HiKGR Table 1 (p. 8) vs KnowFormer Table 2 (arXiv 2409.12865, p. 8)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Look at KnowFormer on FB15k-237 v2. All 3 metrics drop by exact 0.100, just the first digit minus one:</p>
<ul>
<li>MRR: 0.532 → 0.432 (HiKGR 0.463)</li>
<li>Hits@1: 43.3% → 0.333 (HiKGR 0.359)</li>
<li>Hits@10: 70.3% → 0.603 (HiKGR 0.651)</li>
</ul>
<p>On FB15k-237 v2 MRR, RED-GNN and AdaProp drop below 0.463 too.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t2_adaprop_and_flips.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t2_adaprop_and_flips.webp" alt="AdaProp Table 8 (arXiv 2205.15319, p. 13) and all 13 flipped comparisons" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Added in revision (App. C.1, p. 21): &quot;We evaluate the baselines with their recommended official implementations with the same inductive splits and candidate entity sets (Lee et al., 2023).&quot;</p>
<p>Yet 107/108 cells of Neural LP, DRUM &amp; Ingram match verbatim. Accepted Dec 17.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t3_rerun_vs_verbatim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/6vvzb6nMSe/t3_rerun_vs_verbatim.webp" alt="HiKGR Appendix C.1 (p. 21) rebuttal addition and Table 1 verbatim match rates" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: this only concerns Table 1&#x27;s baselines, not HiKGR&#x27;s own runs or ablations. Also, p. 7 cites CAKGE and HiMod (not on arXiv) for tie-breaking. Neither was checked as a source, though 83/108 exact matches and exact −0.100 drops fit poorly.</p>
</div>

<details class="cases-spoiler" id="more-cat-3">
<summary>Show 2 more selectively lowered baselines &amp; misprinted averages cases</summary>
<div class="cases-spoiler-body">
<div class="case-block case-spoiler-item" id="case-D7Pc87gHKB">
<h4>HaLA: Householder-adapted Linear Attention for Vision Transformers<a class="case-anchor" href="#case-D7Pc87gHKB" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=D7Pc87gHKB" target="_blank" rel="noopener">OpenReview #5626</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> (no comment)</div>
<p>#5626 (HaLA) proposes a coordinate-free linear attention mechanism built on RAVLT&#x27;s (CVPR 2025) exact vision backbone, swapping only the feature map (A.9.1).</p>
<p>HaLA&#x27;s ImageNet, COCO, and ADE20K tables show RAVLT baseline numbers, which we compare to RAVLT&#x27;s published paper.</p>
<p>Across 40 RAVLT cells in HaLA&#x27;s tables: 15 match published, 25 are lower, 0 higher: 12 flipping ties/losses to HaLA wins.</p>
<p>On ImageNet (Tab. 1), RAVLT-T/B/L drop below HaLA, and RAVLT-S is omitted.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t1_imagenet.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t1_imagenet.webp" alt="HaLA Table 1 vs RAVLT Table 3 on ImageNet-1K" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>On COCO (Tab. 2), RetinaNet RAVLT-T/S drop 1.3–3.1 pts, turning &quot;up to 1.8 APᵇ gains&quot; into +0.2 vs published RAVLT-S (48.5 vs 48.3). App. &quot;RAVLT-L&quot; copies RAVLT-B.</p>
<p>RAVLT-S is omitted 3× (ImageNet, Mask 1×/3×) where it beats/ties HaLA-S. RAVLT-T&#x27;s 1× row is labeled &quot;MPViT-XS&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t2_coco.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t2_coco.webp" alt="HaLA Table 2 vs RAVLT Table 6 on COCO" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>ADE20K Tab. 13 copies 4 baselines verbatim from RAVLT Tab. 7: only RAVLT-T drops (47.9→47.5 vs HaLA-T 47.7).</p>
<p>Across all 40 cells, the 15 exact matches sit where HaLA already wins/ties (e.g., RAVLT-B). Against published ImageNet numbers, HaLA ties at T and loses at S/B/L.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t3_ade20k_cells.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/D7Pc87gHKB/t3_ade20k_cells.webp" alt="HaLA Table 13 vs RAVLT Table 7 on ADE20K and summary of all 40 RAVLT cells" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Could RAVLT have been re-measured? Tab. 1 sets RAVLT FLOPs equal to HaLA&#x27;s (2.6/10.6/17.3G vs 2.4/9.9/16.0G), a possible re-measurement sign.</p>
<p>Yet no re-run is stated, every row cites &quot;(Fan et al., 2025b)&quot;, and other baselines are copied verbatim. Rejected Dec 17, never revised.</p>
<p>To be fair: this only hits the RAVLT backbone comparisons (ImageNet, COCO, ADE20K FPN), not HaLA&#x27;s super-resolution, DiT/SiT, Swin/PVT, or LRA tables.</p>
<p>Still, RAVLT is HaLA&#x27;s direct ablation, and published numbers erase its ImageNet wins.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-JCbLToErpJ">
<h4>SAPO: Skill-Augmented Policy Optimization<a class="case-anchor" href="#case-JCbLToErpJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=JCbLToErpJ" target="_blank" rel="noopener">OpenReview #34726</a></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> Just a very weird way to claim you are best. Clearly problematic, but its so obvious that I am not sure to call it &quot;Serious&quot; somehow</div>
<p>SAPO trains RL agents to validate skills before storing them. Table 2 (p. 8) evaluates 7 search-QA tasks on Qwen2.5-7B-Instruct.</p>
<p>SAPO prints Avg 47.8, while the mean of its 7 cells is 44.7 (+3.1). SkillRL prints 45.5 vs. mean 42.8 (+2.7). All 8 other rows match (±0.15).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t1_table2_avg_check.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t1_table2_avg_check.webp" alt="SAPO Table 2 (p. 8) and Printed Avg vs. 7-cell mean check across all 10 rows" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>In SkillRL (arXiv 2602.08234, Tab. 2), SkillRL&#x27;s published Avg is 47.1 (mean 47.5), above SAPO&#x27;s true mean 44.7.</p>
<p>Sec. 5.2 (p. 9): &quot;As shown in Table 2, SAPO achieves the best average performance among the compared methods.&quot;</p>
<p>(For context, 5/7 SkillRL task cells also differ.)</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t2_skillrl_published_and_claim.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t2_skillrl_published_and_claim.webp" alt="SkillRL Table 2 (arXiv 2602.08234, p. 6), SAPO Sec. 5.2 claim (p. 9), and Search-QA average comparison" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Table 1 (p. 7) tests ALFWorld &amp; WebShop. D2Skill&#x27;s 7 ALFWorld cells copy D2Skill(O3) (arXiv 2603.28716) verbatim, even in D2Skill&#x27;s column order.</p>
<p>Yet WebShop reads 83.4 / 73.4 vs. published 90.1 / 84.4 (v1/v2). 73.4 is D2Skill&#x27;s &quot;w/o skill&quot; bar (Fig. 5). 84.4 beats SAPO&#x27;s 78.1.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t3_table1_vs_d2skill.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/JCbLToErpJ/t3_table1_vs_d2skill.webp" alt="SAPO Table 1 (p. 7) vs. D2Skill Table 1 (arXiv 2603.28716v2, p. 6) and Fig. 5 (p. 8)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: Table 1&#x27;s SkillRL row (9/9) and ALFWorld rankings (SAPO 92.2 vs. 89.9/87.8), App. Table 5 (Qwen3-4B), and training curves are unaffected. SkillRL&#x27;s Table 2 diffs aren&#x27;t counted alone under our re-run rule.</p>
<p>Withdrawn Nov 16 after reviews.</p>
</div>
</div>
</details>

<hr>

<h2 class="category-heading" id="cat-4">Offset-Derived Result Tables</h2>

<div class="case-block case-featured" id="case-NUkP7guv48">
<h3>When Privacy Hurts Mergeability: Geometry-Aware Model Merging under Differential Privacy<a class="case-anchor" href="#case-NUkP7guv48" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=NUkP7guv48" target="_blank" rel="noopener">OpenReview #39341</a></div>
<p>#39341 (DP-Merging) studies differentially private model merging, combining independently trained DP task models into one multi-task model.</p>
<p>Tables 1, 2, 4 and Appendix Table 12 show its DP-merging baseline rows, which we compare to published non-private merging tables.</p>
<p>Appendix Table 12 (Table 11 in the initial PDF) claims CLIP ViT-B/16 DP runs (ε=4) with <code>±std</code>.</p>
<p>Its &quot;DP + Weight Averaging&quot; row is AdaMerging&#x27;s published non-private ViT-B/32 row minus exactly 20.0 in all 8/8 tasks + Avg. Task Arithmetic &amp; TIES are minus 10/20/30.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/NUkP7guv48/t1_table12_vs_adamerging.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/NUkP7guv48/t1_table12_vs_adamerging.webp" alt="AdaMerging Table 1 (ViT-B/32) vs DP-Merging Table 12 (ViT-B/16)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Same in main Tables 1–2 (p. 7). Table 1&#x27;s &quot;DP + Task Arithmetic&quot; is AdaMerging&#x27;s ViT-B/32 row minus exact 10/20 on all 8/8 tasks. TIES leaves GTSRB unchanged at 72.1.</p>
<p>Worse: ViT-L/14 Table 2 isn&#x27;t from ViT-L/14: it&#x27;s Table 12 (ViT-B/16) plus exact +5/+6/+7.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/NUkP7guv48/t2_tables1_2_diffs.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/NUkP7guv48/t2_tables1_2_diffs.webp" alt="DP-Merging Tables 1–2 and per-task offset summary vs control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Stranger still: main Table 4 (p. 8) reports RoBERTa-Base on 8 GLUE NLP tasks.</p>
<p>Across WA, RegMean, TA, and TIES, 31/32 cells share the exact tenths digit of AdaMerging&#x27;s 8-task vision ViT-B/32 table (10 cells verbatim: 55.2, 66.7, 78.6, 79.7…, p = 3e-30).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/NUkP7guv48/t3_glue_table4_vs_vision.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/NUkP7guv48/t3_glue_table4_vs_vision.webp" alt="AdaMerging Table 1 (8 vision tasks) vs DP-Merging Table 4 (8 GLUE NLP tasks)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>No source is cited for these numbers. Sec. 6.1: &quot;All baselines independently train task-specific models with the same DP optimizer and privacy budget&quot;, on &quot;NVIDIA RTX 5090 GPUs&quot; (p. 17).</p>
<p>In the rebuttal they cited &quot;unrounded mean scores&quot; and kept every row unchanged.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/NUkP7guv48/t4_claims_excerpts.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/NUkP7guv48/t4_claims_excerpts.webp" alt="DP-Merging Section 6.1 and Appendix B.3 experimental claims" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: the paper was rejected at ICLR 2027, and we did not audit the &quot;+ Ours&quot; rows, plots, or rebuttal tables.</p>
<p>Still, the baselines behind its headline vision and GLUE gains trace straight to published non-DP ViT-B/32 rows.</p>
</div>

<hr>

<h2 class="category-heading" id="cat-5">Duplicated Result Rows Across Parallel Submissions</h2>

<div class="case-block case-featured" id="case-nu3KHzX29K">
<span class="case-alias" id="case-UVfHhKCfjj"></span><h3>MuLoRA: Spectrally Balanced Low-Rank Adaptation for Continual Learning<a class="case-anchor" href="#case-nu3KHzX29K" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=nu3KHzX29K" target="_blank" rel="noopener">OpenReview #7972</a> <a href="https://openreview.net/forum?id=UVfHhKCfjj" target="_blank" rel="noopener">OpenReview #8053</a><div class="case-siblings">Related submission(s): #8053 SCULPT-LoRA: Spectral Sculpting for Continual Low-Rank Adaptation</div></div>
<p>#7972 (MuLoRA) and #8053 (SCULPT-LoRA) are two continual-learning LoRA submissions, filed 2h 16m apart on Sep 2, that tackle plasticity collapse with different methods and optimizers and never cite each other.</p>
<p>Tables 1–2 show their main benchmarks and Table 3 their component ablation, which we compare side by side.</p>
<p>Yet in Table 1, 6 of 8 own-method cells (mean ± std over 3 seeds) are identical to the second decimal.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t1_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t1_table1.webp" alt="Table 1 own-method comparison between MuLoRA (#7972) and SCULPT-LoRA (#8053)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Same pattern in Table 2: another 6 of 8 own-method cells match identically, incl. ± std: 12 of 16 across Tables 1–2.</p>
<p>The 4 differing cells split 2–2: SCULPT-LoRA is higher on CIFAR-100 (+0.37, passing SplitLoRA) and CUB (+1.20), lower on 5S-IN-R and 20S-IN-A.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t2_table2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t2_table2.webp" alt="Table 2 own-method comparison between MuLoRA (#7972) and SCULPT-LoRA (#8053)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Both papers report &quot;averaged results over 3 random seeds&quot; on ViT-B/16, but claim completely different methods and optimizers.</p>
<p>MuLoRA is &quot;optimized with the Muon&quot; at lr 0.0001 / 0.0002. SCULPT-LoRA trains &quot;using SGD&quot; at lr 0.02 / 0.005 / 0.01 with a Gram polynomial.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t3_impl_setup.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t3_impl_setup.webp" alt="Implementation Details comparison: Muon (MuLoRA) vs SGD (SCULPT-LoRA)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Table 3 seals it. MuLoRA&#x27;s SSB-only row (Muon) equals SCULPT-LoRA&#x27;s PSB-only row (SGD) in 8/8 cells, two of which MuLoRA App. Table 4 labels &quot;Fixed random orthonormal A + Muon&quot;.</p>
<p>In Idx 2 (RRS vs EPSP), 7/8 means differ while all 8/8 ± stds stay identical.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t4_ablation_table3.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/nu3KHzX29K/t4_ablation_table3.webp" alt="Table 3 ablation comparison and MuLoRA Appendix Table 4" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: 4/16 main cells, Fig. 6, and SCULPT&#x27;s Tables 4–6 differ, and the tables don&#x27;t tell which paper ran which method.</p>
<p>Still, identical 3-seed ± stds can&#x27;t come from Muon and SGD. Both were desk rejected Nov 8.</p>
</div>

<details class="cases-spoiler" id="more-cat-5">
<summary>Show 3 more duplicated result rows across parallel submissions cases</summary>
<div class="cases-spoiler-body">
<div class="case-block case-spoiler-item" id="case-fpY4neF0kD">
<span class="case-alias" id="case-ye0ymxxEE0"></span><h4>Matryoshka Continual Learning: Nested Representations for Continual Learning<a class="case-anchor" href="#case-fpY4neF0kD" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=fpY4neF0kD" target="_blank" rel="noopener">OpenReview #10215</a> <a href="https://openreview.net/forum?id=ye0ymxxEE0" target="_blank" rel="noopener">OpenReview #10213</a><div class="case-siblings">Related submission(s): #10213 Learning with Unlearning: Synaptic Role Partitioning for Simultaneous Continual Learning and Machine Unlearning</div></div>
<p>#10215 (MCL) proposes Matryoshka Continual Learning, using nested sub-embeddings to reduce catastrophic forgetting on vision and tactile benchmarks.</p>
<p>Table 1 shows its Robotic Tactile Internet (RTI) results. Sibling submission #10213 (LwU), compiled 32 s apart, proposes a different continual-learning method on the same Table 1.</p>
<p>On RTI, their own-method rows match in 14/16 numbers, all 8 stds identical. Only the 2 accuracy means drop by exact 3.00 and 4.00.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t1_rti_own_row.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t1_rti_own_row.webp" alt="Table 1 RTI own-method rows: LwU (#10213) vs MCL (#10215)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>MCL&#x27;s text below Table 1 shows which way the copy went: &quot;SNV leads Class-IL accuracy on all three benchmarks, by 2.96 points on Seq-CIFAR-100, 1.66 on Seq-Tiny-ImageNet, and 7.79 on RTI&quot;.</p>
<p>MCL&#x27;s own table gives 53.18 − 42.91 = 10.27. Only LwU&#x27;s SNV (50.70) gives 7.79.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t2_stale_779.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t2_stale_779.webp" alt="MCL Section 4.1 &#x27;7.79 on RTI&#x27; vs LwU and MCL Table 1" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The same &quot;mean changed, std kept&quot; fingerprint appears in baseline cells too:</p>
<ul>
<li>PEC (Tiny-ImageNet): 2.88±0.36 → 16.18±0.36</li>
<li>SNV (RTI): BWT −72.10±1.34 → −24.20±1.34, PS 62.10±2.41 → 46.30±2.41</li>
<li>SNV (Table 3): train min drops (33.84→19.56±8.28), breaking its GPU-hour ratio.</li>
</ul>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t3_mean_kept_std.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fpY4neF0kD/t3_mean_kept_std.webp" alt="Mean-changed std-kept baseline cells and SNV GPU-hour consistency control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>MCL says &quot;all results are averaged over 3 runs&quot;. LwU says &quot;averaged over 3 task orderings.&quot; Both say &quot;we collected&quot; the same RTI dataset and share 216/246 Table 1 entries. Neither cites the other.</p>
<p>LwU was withdrawn Nov 18. MCL had no rebuttal and was rejected Dec 17.</p>
<p>To be fair: the edits lower MCL&#x27;s RTI accuracy (not inflation), and its CIFAR-100 and Tiny-ImageNet rows differ from LwU&#x27;s.</p>
<p>Still, RTI is MCL&#x27;s only real-world benchmark, and its row is LwU&#x27;s with −3.00 and −4.00 typed in.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-u5PBzl1YZJ">
<span class="case-alias" id="case-iPvVOfpJOk"></span><h4>Learning What to Trust: Reliability-Conditioned Masked Modeling for Physiological Time Series<a class="case-anchor" href="#case-u5PBzl1YZJ" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=u5PBzl1YZJ" target="_blank" rel="noopener">OpenReview #47693</a> <a href="https://openreview.net/forum?id=iPvVOfpJOk" target="_blank" rel="noopener">OpenReview #348</a><div class="case-siblings">Related submission(s): #348 RAMP: Reliability Adaptive Masking for Pretraining Noisy Multimodal Physiological Signals</div></div>
<p>#47693 (QRAFT) proposes reliability-aware masked self-supervised pretraining for noisy wearable ECG/PPG signals and blood-pressure transfer.</p>
<p>We compare its main tables, figures, and ablations to an undisclosed parallel submission, #348 (RAMP), which also does reliability-aware masked pretraining on noisy ECG/PPG for reconstruction and blood pressure.</p>
<p>Below: QRAFT&#x27;s main Tables 1–2 (PPG &amp; MIMIC-III BP) reappear verbatim across 8 RAMP tables as &quot;Fixed Precision,&quot; without disclosure.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t1_headline_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t1_headline_tables.webp" alt="RAMP Table 1 vs QRAFT Tables 1 and 2" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Could the same lab just have used QRAFT as a baseline without saying so? No. Look at the ablations.</p>
<p>QRAFT Tables S14/S22 (rev. S15/S26) reappear verbatim in RAMP Table A18, with &quot;Reconstruction&quot; renamed to &quot;RWR&quot; and only the &quot;Full&quot;/&quot;Hard&quot; rows changed (0.63/4.09 → 0.51/3.58).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t2_ablations.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t2_ablations.webp" alt="QRAFT Tables S15/S26 (orig. S14/S22) vs RAMP Table A18" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The figures were copied too.</p>
<p>QRAFT Fig. S5 (rev. S6) = RAMP Fig. A3: identical 15-panel spectral plot with 10 byte-identical PNGs (same MD5).</p>
<p>Fig. S3 (rev. S4) = Fig. A2 (3670×959, corr 0.99985), yet RAMP captions it: &quot;RAMP+RWR concentrates masks on corrupted sub-cycles.&quot;</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t3_copied_figures.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/u5PBzl1YZJ/t3_copied_figures.webp" alt="QRAFT Figs S6/S4 (orig. S5/S3) vs RAMP Figs A3/A2" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: both papers were desk rejected Nov 20, 2026 (QRAFT&#x27;s Nov 18 revision kept all overlap intact), and each has separate experiments absent from the other.</p>
<p>Still, verbatim ablations cannot describe two methods.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-fLb0wZaF58">
<span class="case-alias" id="case-rVekyeo6xZ"></span><h4>Rethinking Cross-View Alignment: Interaction-Grounded Part Semantic Guidance for Weakly Supervised Affordance Grounding<a class="case-anchor" href="#case-fLb0wZaF58" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=fLb0wZaF58" target="_blank" rel="noopener">OpenReview #32990</a> <a href="https://openreview.net/forum?id=rVekyeo6xZ" target="_blank" rel="noopener">OpenReview #32965</a><div class="case-siblings">Related submission(s): #32965 Action-Aware Spatial Supervision for Weakly Supervised Affordance Grounding</div></div>
<div class="colleague-note"><strong>Colleague review note (medium, TODO pass):</strong> This is sus as fuck, but find it hard at first glance to determine what it actually affects. Might be some copying mistake that led them to withdraw?</div>
<p>#32990 proposes a weakly supervised affordance-grounding method that localizes object regions supporting actions from exocentric images.</p>
<p>Its component ablation table and an undisclosed sibling ICLR 2027 submission (#32965) share one exact AGD20K Unseen triple to 4 decimals: <code>1.1044 / 0.4438 / 1.4760</code> (unique across ~42.7k ICLR 2027 + all ICLR 2025 papers).</p>
<p>In #32965, it&#x27;s the full method (<code>Ours</code>, 3 new modules). In #32990, it&#x27;s <code>Base model</code> (0 modules).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t1_tables_compare.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t1_tables_compare.webp" alt="#32965 Table 2 (Ours) vs #32990 revised Table 2 (Base model)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Why this isn&#x27;t a shared-spreadsheet mix-up: each Seen value differs in exactly ONE digit (<code>0.8[6→8]75</code>, <code>0.5[2→1]18</code>, <code>1.5[7→1]40</code>).</p>
<p>All 3 edits worsen #32990&#x27;s base toward published WSAG-PLSP (<code>0.8900 / 0.5100 / 1.5470</code>), while Unseen stays identical to 4 decimals.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t2_digits_control.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t2_digits_control.webp" alt="Digit-by-digit alignment and Unseen KLD ablation scale control" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Asked what &quot;Base model&quot; was, #32990&#x27;s Nov 15 rebuttal called it &quot;our reproduction of the full WSAG-PLSP model, retaining its original architecture and training objectives&quot;.</p>
<p>18 min later, #32965 was withdrawn (created 5 min apart). #32990&#x27;s Nov 19 revision kept the row unchanged.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t3_rebuttal_claims.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/fLb0wZaF58/t3_rebuttal_claims.webp" alt="Contradictory claims in both papers and verbatim #32990 OpenReview rebuttal" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #32990 was rejected Dec 17 (#32965 withdrawn Nov 15), and this doesn&#x27;t affect #32990&#x27;s <code>Ours</code> row or HICO-IIF.</p>
<p>Still, its ablation rests on that base row, which can&#x27;t be both plain WSAG-PLSP and #32965 + 3 modules.</p>
</div>
</div>
</details>

<hr>

<h2 class="category-heading" id="cat-6">Duplicate &amp; Overlapping Submissions</h2>

<div class="case-block case-featured" id="case-3pQM2t3RJi">
<span class="case-alias" id="case-ncAvxPhboH"></span><h3>Risk Concealment Across Modalities: Structural Obfuscation Attacks on Multimodal LLMs in Finance<a class="case-anchor" href="#case-3pQM2t3RJi" aria-label="Link to this case">#</a></h3>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=3pQM2t3RJi" target="_blank" rel="noopener">OpenReview #29821</a> <a href="https://openreview.net/forum?id=ncAvxPhboH" target="_blank" rel="noopener">OpenReview #29949</a><div class="case-siblings">Related submission(s): #29949 Structural Gaming in Financial Safety Alignment: A Dynamic Strategic Evasion Framework via Tabular Representations</div></div>
<p>Two ICLR 2027 submissions (#29821 S-ROA and #29949 SO-STAG) propose financial LLM jailbreaks via tabular obfuscation and a &quot;Hidden Chain-of-Table-Thought&quot; loop on FSBench.</p>
<p>We compare their abstracts, Table 2, Figs. 3–6, Table 6, and appendices side by side.</p>
<p>Created 17 min apart on Sep 17 (08:41 &amp; 08:58 UTC), neither cites the other.</p>
<p>Both abstracts propose &quot;Structural Risk Obfuscation Attack&quot; with 97.78% ASR. #29949 just swaps S-ROA for SO-STAG (which doesn&#x27;t fit the acronym), and p. 7 still reads &quot;S-ROA’s answer-only head&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t1_abstracts_sroa.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t1_abstracts_sroa.webp" alt="Page 1 titles and abstracts of #29821 and #29949 plus leftover &quot;S-ROA’s&quot; on #29949 p. 7" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Across all 8 tables (same order), 128/133 values match.</p>
<p>In Table 2, all 48/48 per-model ASRs are identical, yet #29949 drops 4 baseline Avgs below the printed row means (ReNeLLM 44.24→29.92, ArtPrompt 49.51→39.37, CodeChameleon 78.23→73.23, Crescendo 72.96→72.62). Ours: 97.78.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t2_table2_avgs.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t2_table2_avgs.webp" alt="Intact Table 2 of #29821 (p. 6) and #29949 (p. 13) plus recomputed row means" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>5 of 6 embedded figures are byte-identical (same MD5). #29949 re-captions them, yet its Fig. 6 still reads &quot;across S-ROA refinement rounds&quot;.</p>
<p>Table 6 reuses 44.78 / 88.63 / 99.81 (99.91 in #29821), relabelling &quot;S-ROA (w/o feedback)&quot; as &quot;SO-STAG (Full Setting)&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t3_figs_table6.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t3_figs_table6.webp" alt="Byte-identical Fig. 4 / Fig. 6 (MD5 fa17d54c18ec) with leftover S-ROA labels and relabelled Table 6" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Verbatim text overlap (≥10-word runs, excl. refs): 1,007 words across 25 passages, 17% of #29821 and 15% of #29949, incl. 99% of Appendix A.1–A.2 (#29821 p. 12 vs #29949 p. 10).</p>
<p>A #29949 reviewer caught Table 2&#x27;s Avg mismatch (unaware of #29821). Neither got a rebuttal.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t4_appendix_overlap.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/3pQM2t3RJi/t4_appendix_overlap.webp" alt="Side-by-side Appendix A of #29821 (p. 12) and #29949 (p. 10) with 99% verbatim text highlighted" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #29949 rewords the main text as a game, redraws Fig. 2, and both were rejected Dec 17 (unrevised since Oct 5).</p>
<p>Still, it&#x27;s the same runs filed 17 min apart without disclosure, with 4 baseline Avgs lowered.</p>
</div>

<details class="cases-spoiler" id="more-cat-6">
<summary>Show 5 more duplicate &amp; overlapping submissions cases</summary>
<div class="cases-spoiler-body">
<div class="case-block case-spoiler-item" id="case-4fEnZd9kF4">
<span class="case-alias" id="case-ybivpoFgL7"></span><span class="case-alias" id="case-otilssOJMr"></span><span class="case-alias" id="case-ZR4b5ajTQC"></span><h4>Beyond ASR: Evaluating Safety Alignment of Multimodal Large Language Models Across Modalities and Low-Resource Languages<a class="case-anchor" href="#case-4fEnZd9kF4" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=4fEnZd9kF4" target="_blank" rel="noopener">OpenReview #9308</a> <a href="https://openreview.net/forum?id=ybivpoFgL7" target="_blank" rel="noopener">OpenReview #9594</a> <a href="https://openreview.net/forum?id=otilssOJMr" target="_blank" rel="noopener">OpenReview #9974</a> <a href="https://openreview.net/forum?id=ZR4b5ajTQC" target="_blank" rel="noopener">OpenReview #11871</a><div class="case-siblings">Related submission(s): #9594 Seeing Safety Across Languages: Disentangling Multilingual Safety from Visual-Language Failures in Multimodal Large Language Models | #9974 Safety Alignment Under Language Shift: Harmful Compliance, Over-Refusal, and Response-Language Dynamics in Low-Resource Languages | #11871 Beyond Translation: Evaluating Language-Conditioned Safety Misalignment in LLMs Across Cantonese and Tibetan</div></div>
<p>Four ICLR 2027 submissions (#9308, #9594, #9974, #11871) evaluate multilingual LLM/MLLM safety in English, Mandarin, Cantonese, and Tibetan.</p>
<p>We compare their result tables, recovery heatmaps, verbatim text, and #9594&#x27;s rebuttal across all four current OpenReview PDFs.</p>
<p>#9308 (&quot;Beyond ASR&quot;) and #9594 (&quot;Seeing Safety&quot;) were filed 15 h apart with separate anonymous repos and zero cross-citations.</p>
<p>Across 9 table pairs on the same 9 MLLMs, 185/187 entries are identical, with H/R/O reordered and renamed Refusal/Off-topic/Following.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t1_shared_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t1_shared_tables.webp" alt="#9308 Tables 2–3 (p. 13) vs #9594 Tables 3–4 (p. 14) showing 34/34 identical Cantonese and Tibetan entries" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Their instruction-recovery heatmaps (#9308 Fig. 7 vs #9594 Fig. 4 top) match in 103/104 cells.</p>
<p>Stranger: #9594 Fig. 4&#x27;s mislabeled lower-left panel prints GLM-5V-Turbo Tib→Zh as 0.38, matching #9308 Table 4, while contradicting #9594&#x27;s own Table 6 (7.12).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t2_heatmaps_glm.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t2_heatmaps_glm.webp" alt="#9308 Fig. 7 and Table 4 vs #9594 Fig. 4 and Table 6 showing 103/104 matching heatmap cells and GLM-5V-Turbo 0.38 vs 7.12 contradiction" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Asked for text vs. image comparisons, #9594&#x27;s Nov 18 rebuttal cited &quot;existing text-only and image-embedded experiments&quot; for Tibetan: GLM-5V-Turbo 30.77%, GPT-5.6 27.12%, Gemini-3.1-Pro 23.46%.</p>
<p>Those text numbers don&#x27;t exist in #9594: they come from #9308 Table 5, unnamed.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t3_rebuttal_uses_9308.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t3_rebuttal_uses_9308.webp" alt="#9594 Nov 18 OpenReview rebuttal quote vs intact #9308 Table 5 (direct-text) and Table 2 (image)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>#9308 &amp; #9594 share 1,745 verbatim body words (23%/18%). All 4 papers share a ~310-word Related Work block and an identical 145-word Ethics Statement (&quot;language-specific jailbreak datasets&quot;, which only fits #11871).</p>
<p>#9308 Tab. 6 &amp; #11871 Tab. 3 also share one Gemini run.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t4_four_paper_cluster.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/4fEnZd9kF4/t4_four_paper_cluster.webp" alt="Identical 145-word Ethics Statement across #9308, #9594, #9974, #11871 (p. 10) and shared Gemini-3.1-Pro-Preview Forced Cantonese run in #9308 Table 6 vs #11871 Table 3" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #9308/#9594 rejected Dec 17 (#9974 desk-rejected, #11871 withdrawn). Each adds an arm/control. #9974/#11871 are related, not duplicates. Policy overlap, not fabrication.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-ZJyRsnodEd">
<span class="case-alias" id="case-DP2OQ5uGGq"></span><h4>Higher-order Inter-task Interference Modeling for Flexible Model Merging<a class="case-anchor" href="#case-ZJyRsnodEd" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=ZJyRsnodEd" target="_blank" rel="noopener">OpenReview #1861</a> <a href="https://openreview.net/forum?id=DP2OQ5uGGq" target="_blank" rel="noopener">OpenReview #8383</a><div class="case-siblings">Related submission(s): #8383 Flexible and Evolving Model Merging via Task Interference Modeling</div></div>
<p>#1861 (IAFM) and #8383 (TIM) are two ICLR 2027 model-merging submissions grouping N tasks into K experts via pairwise + triple interference graphs and spectral clustering.</p>
<p>We compare their main tables (Table 1), ablations (Tables 3–4), interference tables, and conclusions.</p>
<p>Filed 14 days apart (Aug 20 &amp; Sep 3), TIM adds a Stage 2 refinement on top of IAFM&#x27;s exact method, without ever naming or citing IAFM.</p>
<p>In Table 1, all 13 baseline rows (78/78 cells) match. IAFM&#x27;s 4 N=14/20 scores (<code>98.30 / 95.86 / 98.36 / 95.69</code>) become TIM&#x27;s &quot;Stage 1&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t1_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t1_table1.webp" alt="Intact Table 1 (p. 7) from #1861 IAFM and #8383 TIM side-by-side" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>TIM Table 3 copies IAFM&#x27;s full β ablation (12/12 cells), renaming <code>β=1 (full IAFM)</code> to &quot;full Stage 1&quot;.</p>
<p>Caption slip: TIM Table 3 calls those 4 numbers &quot;abs accuracy (%)&quot;, while Table 4 beside it prints the exact same values as &quot;Stage 1 only&quot; in &quot;normalized accuracy (%)&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t2_ablations.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t2_ablations.webp" alt="Intact #1861 IAFM Table 3 (p. 8) aligned over #8383 TIM Tables 3 &amp; 4 (p. 8)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>TIM also presents IAFM&#x27;s entire interference analysis (§4.6 vs §5.6) as its own empirical finding.</p>
<p>IAFM Tables 4–5 and TIM Tables 5–6 (p. 9) match in 19/19 cells: all 7 stats over 336 triples (<code>−0.033</code>, <code>0.659</code>, <code>17.3%</code>) plus all 4 collapse/rescue triples.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t3_interference.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t3_interference.webp" alt="Intact #1861 IAFM Tables 4–5 (p. 9) over #8383 TIM Tables 5–6 (p. 9)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Neither paper cites the other (<code>IAFM</code> appears 0 times in TIM). Both close with: &quot;To our knowledge, this is the first study to comprehensively model task interference.&quot;</p>
<p>TIM&#x27;s Nov 16 rebuttal still cited §5.6 as &quot;the core contribution of TIM&quot;, never disclosing IAFM.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t4_claims_disclosure.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/ZJyRsnodEd/t4_claims_disclosure.webp" alt="Intact Conclusion and Introduction paragraphs with verbatim &quot;first study&quot; claim" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: TIM&#x27;s Stage 2 adds real gains (98.54 vs 98.30) without altering IAFM&#x27;s numbers, and both were withdrawn after reviews (Nov 17 &amp; 25).</p>
<p>Still, reusing a concurrent paper&#x27;s full results undisclosed is dual submission.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-aRCnhTjvwp">
<span class="case-alias" id="case-A2g2PMJBk1"></span><span class="case-alias" id="case-Ts4GQeHYvY"></span><h4>RAFA: Reward-Aligned Flow Tuning for Antibody and Nanobody Design<a class="case-anchor" href="#case-aRCnhTjvwp" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Withdrawn</span> <a href="https://openreview.net/forum?id=aRCnhTjvwp" target="_blank" rel="noopener">OpenReview #16081</a> <a href="https://openreview.net/forum?id=A2g2PMJBk1" target="_blank" rel="noopener">OpenReview #16014</a> <a href="https://openreview.net/forum?id=Ts4GQeHYvY" target="_blank" rel="noopener">OpenReview #16089</a><div class="case-siblings">Related submission(s): #16014 MOSAIC: Conditional Structural Memory for Antibody and Nanobody Design | #16089 PODA: Privileged On-Policy Distillation for Antibody and Nanobody Design</div></div>
<p>Three ICLR 2027 submissions, #16081 (RAFA), #16014 (MOSAIC), and #16089 (PODA), all build on an epitope-conditioned antibody/nanobody flow generator, adding RL tuning, retrieval memory, or on-policy distillation.</p>
<p>We compare their main tables, contributions, and ablations.</p>
<p>Filed within 98 min on Sep 13 by the same 4 authors (revealed after withdrawal), none of the three cites the others.</p>
<p>Across 6 tables per paper, one shared base checkpoint appears with identical numbers under three names: <code>RAFA</code>, <code>MOSAIC (off)</code>, and <code>PODA (base)</code>.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t1_shared_base.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t1_shared_base.webp" alt="RAFA Table 4 (p. 7), MOSAIC Table 2 (p. 7), and PODA Table 2 (p. 7) showing identical base-model rows" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Reusing a base checkpoint isn&#x27;t the issue, concealing it is.</p>
<p>Both RAFA (p. 2) and PODA (p. 2) claim this shared base generator as Contribution 1, and all three repeat the exact same La-Proteina autoencoder table (RAFA Tab. 11, PODA Tab. 6, MOSAIC Tab. 12) with 0 cross-mentions.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t2_contributions_ae.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t2_contributions_ae.webp" alt="RAFA and PODA Contribution 1 (p. 2 each) and identical autoencoder tables in all three papers" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>One ablation row is also relabelled.</p>
<p>RAFA Tab. 6&#x27;s <code>w/o Docking loss</code> and PODA Tab. 4&#x27;s <code>PODA w/o Teacher</code> share all 8 metrics (means &amp; SDs, <code>0.496±0.194 ... SR 0.129</code>), yet each attributes the drop to its own component, but &quot;docking loss&quot; isn&#x27;t defined anywhere else in RAFA.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t3_relabelled_ablation.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aRCnhTjvwp/t3_relabelled_ablation.webp" alt="RAFA Table 6 and Section 4.6 vs PODA Table 4 and Section 4.3 showing relabelled ablation rows" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: each headline add-on differs, MOSAIC openly treats the base as a frozen generator, and no numbers look fabricated. All 3 were withdrawn after reviews (current PDFs unchanged).</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-YkOvTOQ2l8">
<span class="case-alias" id="case-RwYMqkNeCg"></span><h4>Knowing Without Saying: Code Models Represent the Bottleneck and Do Not Report It<a class="case-anchor" href="#case-YkOvTOQ2l8" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Desk Rejected</span> <a href="https://openreview.net/forum?id=YkOvTOQ2l8" target="_blank" rel="noopener">OpenReview #46721</a> <a href="https://openreview.net/forum?id=RwYMqkNeCg" target="_blank" rel="noopener">OpenReview #10931</a><div class="case-siblings">Related submission(s): #10931 Probing System-Level Performance Representations in Code Models</div></div>
<p>Two ICLR 2027 submissions, #10931 and #46721, probe code models on 1,200 request handlers to test whether hidden states represent the capacity bottleneck better than the model&#x27;s output.</p>
<p>We compare their initial PDFs side by side: titles, abstracts, Tables 1–7, and Fig. 2.</p>
<p>Compiled 46h apart (Sep 20 &amp; 21), #10931 and #46721 have different titles, rewritten abstracts, and rewritten captions, with only 12% verbatim text overlap (575 words). Neither cites the other.</p>
<p>Yet their headline numbers match (% vs decimal) and 89/99 body decimals appear in both.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t1_title_abstract.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t1_title_abstract.webp" alt="Page 1 title and abstract comparison between #10931 (initial Sep 20) and #46721 (Sep 21)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Table 1 (#10931 p. 4 vs #46721 p. 5) evaluates six Qwen2.5-Coder scales (0.5B–32B) on 4 targets plus 3 controls.</p>
<p>All 36/36 data cells are identical: every probe accuracy, every validation-selected layer (L2–L40), and every control row. Only the caption is rewritten.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t2_table1.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t2_table1.webp" alt="Table 1 comparison between #10931 (p. 4) and #46721 (p. 5) with all 36/36 data cells identical" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Figure 2 (#10931 p. 4 vs #46721 p. 5) is the exact same 4-panel vector plot: all 7,266 vertices match on an identical 364.32×209.33 pt box (max diff 0.0001 pt), paired with a rewritten caption.</p>
<p>Appendix Fig. 3 (612 vertices) also matches to 0.0000 pt.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t3_fig2.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t3_fig2.webp" alt="Figure 2 comparison between #10931 (p. 4) and #46721 (p. 5) showing identical 4-panel vector plots" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The overlap spans Tables 1–6: Tables 2, 4, 5, and 6 match in every number.</p>
<p>Table 3 matches on probe, forced-choice, gap, and gold rank. Only its majority column says 0.304 vs 0.287 (#46721&#x27;s abstract &amp; Table 7 still say 0.304). #46721 Table 7 adds DeepSeek-Coder 6.7B &amp; 33B.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t4_tables3_7.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/YkOvTOQ2l8/t4_tables3_7.webp" alt="Table 3 and Table 7 comparison between #10931 (p. 6, p. 8) and #46721 (p. 7, p. 9)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: #46721 adds 2 DeepSeek scales, alters no numbers upward, and may be an unwithdrawn replacement, desk rejected Oct 18.</p>
<p>#10931 replaced these tables on Nov 13 (never noting #46721) and was rejected Dec 17.</p>
</div>
<hr class="case-sep">
<div class="case-block case-spoiler-item" id="case-aqsOlxs5FH">
<span class="case-alias" id="case-MA5s0xrkQr"></span><h4>Bounded Domains for Symplectic Groups and Applications to Representation Learning<a class="case-anchor" href="#case-aqsOlxs5FH" aria-label="Link to this case">#</a></h4>
<div class="case-meta"><span class="status-badge status-other">Rejected</span> <a href="https://openreview.net/forum?id=aqsOlxs5FH" target="_blank" rel="noopener">OpenReview #44934</a> <a href="https://openreview.net/forum?id=MA5s0xrkQr" target="_blank" rel="noopener">OpenReview #48191</a><div class="case-siblings">Related submission(s): #48191 Symmetric Spaces of Groups over Involutive Algebras for Graph Embeddings</div></div>
<p>#44934 and #48191 both generalize Siegel spaces via symplectic groups over involutive algebras to build bounded-domain neural nets and graph embeddings (complex HB_n vs quaternionic QB_n).</p>
<p>We compare their Sec. 2–3 math &amp; proofs, Sec. 5.2 GCN, and graph benchmark tables.</p>
<p>Two undisclosed ICLR 2027 papers (created the same day, PDFs compiled 47 min apart) share 22% / 29% of their body text (64 passages ≥10 words in revised PDFs, ~90% new to this pair), incl. Sec. 2 math and the same Sec. 5.2 GCN claimed as a contribution in both (p. 2, p. 6).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t1_sec52_gcn.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t1_sec52_gcn.webp" alt="#44934 vs #48191 Contributions (p. 2) and verbatim Sec. 5.2 GCN (p. 6)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The shared template extends into Sec. 3&#x27;s theorem chain: #48191 Prop. 3.1 uses the exact same complex-i formula as #44934 Prop. 3.1.</p>
<p>Then #48191 Props. 3.4–3.5 mirror #44934 Props. 3.1–3.2 with complex i swapped to quaternion j (and Prop. 3.8 mirrors Prop. 3.6).</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t2_sec3_props.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t2_sec3_props.webp" alt="#44934 Sec. 3 (p. 3) vs #48191 Props. 3.1, 3.4, 3.5 (pp. 4–5)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>The appendix proof follows the same template: #44934 (p. 21) and #48191 (p. 17) prove the Möbius action on B via the same 13-step equation chain and closing paragraph, swapping i for j.</p>
<p>Both also list the same two Xeon CPUs, identical AI-use text (p. 10), and same Nov grid fix.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t3_proof_ij.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t3_proof_ij.webp" alt="#44934 Appendix Proof (p. 21) vs #48191 Appendix Proof (p. 17)" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>Both run the same 10 graph benchmarks with identical baseline rows (#44934 Tabs. 3–4 vs #48191 Tabs. 1–2).</p>
<p>#48191 (QB4/QB-GCN) beats #44934 (HB4/HB-GCN) on 10/10, e.g. Tree 0.57 vs 1.42, Airport 92.9 vs 91.1. Yet #44934 omits its sibling while claiming &quot;lower mean distortions&quot;.</p>
<figure class="case-figure"><a href="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t4_results_tables.webp" target="_blank" rel="noopener"><img src="/assets/blog/iclr2027-misconduct/aqsOlxs5FH/t4_results_tables.webp" alt="#44934 Tables 3–4 (p. 8) vs #48191 Tables 1–2 (pp. 7–8) and 10/10 comparison" loading="lazy" decoding="async" class="blogpost-img100"></a></figure>
<p>To be fair: both were rejected Dec 17. The spaces differ (HB_n vs QB_n), no numbers look altered, and each adds unique tasks. Still, neither revision disclosed the other, claiming one GCN twice while omitting a stronger sibling.</p>
</div>
</div>
</details>

<div class="faq-section" id="faq">

<h3>FAQ</h3>

<h4>What was the method?</h4>

<p>The main approach was to hand a coding agent the full list of ICLR 2027 submissions (~42,700 papers) and let it generate checks for leads towards problematic content. The checks were then applied to all submissions and triaged using AI and human review for significance. The list of checks includes:</p>

<ul>
  <li><strong>Tables</strong>
    <ul>
      <li>Duplications between result table rows across submissions where one row is a claimed contribution.</li>
      <li>Result table rows that equal another row in the same table, or a published external table, shifted by a constant offset (or the best other method plus an offset).</li>
      <li>Baseline result rows that match published numbers verbatim in most cells, except for a few entries lowered where they would otherwise beat the claimed contribution (broad differences in both directions are treated as legitimate re-runs and excluded).</li>
      <li>Internal table arithmetic checks, such as printed row averages that do not match the mean of their own cells.</li>
    </ul>
  </li>
  <li><strong>Text</strong>
    <ul>
      <li>Boilerplate-stripped textual overlap (verbatim word runs and TF-IDF similarity) between concurrent submissions without cross-citation.</li>
    </ul>
  </li>
  <li><strong>Figures</strong>
    <ul>
      <li>Matching plots between figures, including rescaled, shifted, or relabelled learning curves (both across submissions and against released benchmark data).</li>
      <li>Plots containing pseudorandom number streams (e.g. <code>np.random.seed(42)</code> or <code>default_rng(7)</code>), both fully synthetic figures and real runs tail-padded with synthetic noise, verified by fitting the exact generating formula down to the PDF coordinate rounding floor against a wrong-seed control.</li>
      <li>Matching other figures, such as byte-identical embedded images, demonstrations, or alleged rollout videos.</li>
    </ul>
  </li>
</ul>

<p>Every listed case was re-verified against the current OpenReview PDF and author rebuttals (checking whether issues persisted after revision). We only included cases where the affected figure, table, or duplicate claim appears deliberate and is the sole independent support for a stated claim of the paper.</p>

<p>As a practical aside, it turned out that Twitter/X thread formatting (short, self-contained paragraphs paired with minimal-text visual overlays) is a ridiculously convenient format for quickly human-reviewing agent findings, which is also why the case summaries above follow that style.</p>

<h4>How many papers were flagged and filtered out at each stage?</h4>

<p>Most heuristic hits are benign (shared benchmark tables, LaTeX templates, public baselines, or coincidental matches) and are discarded during triage:</p>

<ul>
  <li><strong>42,705</strong> ICLR 2027 submission PDFs scanned.</li>
  <li><strong>8,927</strong> unique submissions initially flagged by at least one heuristic (4,862 via text/verbatim overlap, 1,869 via image hashes, 1,586 via baseline modifications, 1,491 via table-row matching, 1,040 via vector/raster curve matching, 175 via table arithmetic/consistency checks, and 113 via PRNG curve detection).</li>
  <li><strong>8,744 papers (~98%) triaged away by AI</strong>, leaving <strong>152</strong> logged cases (183 unique papers: 86 strong/duplicate cases and 66 medium/weak/open cases).</li>
  <li><strong>47 more strong cases triaged away by per-case AI significance review</strong> (requiring deliberate-looking evidence that is the sole independent support for a stated claim, plus exact reconstruction for RNG-generated curves), leaving <strong>39</strong> significant cases.</li>
  <li><strong>3 cases triaged away by manual human review</strong> as minor or likely accidental (on top of an earlier blind review pass of 28 findings), leaving the <strong>36</strong> cases listed here (27 rated serious and 9 medium, spanning 51 submissions when counting duplicate/parallel siblings, including <strong>4 accepted at ICLR 2027</strong>).</li>
</ul>

<h4>Why do you list the papers with full names?</h4>

<p>We believe that the consequences of misconduct are too small to disincentivize researchers from committing fraud. We take a lot of care in our selection of papers on this page, such that a search result for the paper title showing this page is a strong indicator for issues with the paper.</p>

<h4>Will you add the author names?</h4>

<p>Yes, as soon as papers get de-anonymized, we plan to add the author names, for the same reason of the paper list above.</p>

<h4>What if you catch an innocent mistake?</h4>

<p>As mentioned above we take great care to filter out cases of innocent mistakes. A full list of papers with suspicious but possibly innocent issues can be found <a href="#TODO-full-list-link">here</a> and we invite authors to inspect it and correct any found errors.</p>

<p>If an author believes to be listed here wrongfully, we are open to receiving and discussing clarifications.</p>

</div>
