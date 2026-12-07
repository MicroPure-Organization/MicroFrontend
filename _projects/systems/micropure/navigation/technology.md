---
layout: opencs
title: "Technology: how EHP purifies DNA"
description: How Electro-Hydrodynamic Purification (EHP) uses fluid flow and electric fields to purify DNA, and how MicroPure's µPrep cartridge builds on it.
permalink: /micropure/technology/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__grid--card, ocs__keypoints, ocs__status-pill, ocs__callout. -->
{%- assign mp_root = site.micropure_navigation.root | relative_url -%}
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="technology" %}
  {% include projects/micropure/mp-banner.html panel="technology" eyebrow="Technology" title="Let physics do the separation" lead="Electro-Hydrodynamic Purification (EHP) combines fluid flow and an electric field inside a tiny channel to pull DNA out of a sample." %}

  <section class="ocs__card" id="problem">
    <h2 class="ocs__section-title">The problem with sample prep today</h2>
    <p class="ocs__lead">Before a genome can be sequenced, its DNA has to be separated from everything else in the sample. Conventional prep does that with repeated pipetting, transfers between tubes, and beads, columns, or gels, even when a robot does the work. Every hand-off can lose sample, damage it, or add variation.</p>
    <div class="ocs__grid ocs__grid--card">
      <div class="ocs__grid-cell ocs__grid-cell--accent"><strong>Complex workflows</strong><p>Each transfer and preparation step adds work and potential error before analysis can begin.</p></div>
      <div class="ocs__grid-cell"><strong>Valuable genetic material</strong><p>Long-read sequencing needs long DNA strands that keep their length and integrity through prep.</p></div>
      <div class="ocs__grid-cell ocs__grid-cell--accent"><strong>A need for broader access</strong><p>Simpler, more integrated preparation could bring genomic tools to more labs and settings.</p></div>
    </div>
  </section>

  <section class="ocs__card" id="how-it-works">
    <h2 class="ocs__section-title">How EHP works</h2>
    <p class="ocs__lead">In a microfluidic channel, shear flow and an electric field together push DNA sideways, across the channel instead of simply along it. Under the right conditions DNA gathers near the inlet while the rest of the sample flows on through.</p>
    <div class="ocs__grid ocs__grid--card">
      <div class="ocs__grid-cell"><strong>01 · Introduce the sample</strong><p>The sample flows into a small channel inside the cartridge.</p></div>
      <div class="ocs__grid-cell ocs__grid-cell--accent"><strong>02 · Purify and concentrate</strong><p>Flow and an electric field hold DNA near the inlet while proteins and other material pass through.</p></div>
      <div class="ocs__grid-cell"><strong>03 · Recover the DNA</strong><p>The purified, concentrated DNA is collected, ready for the next step toward sequencing.</p></div>
    </div>
    <!-- The EHP demo clip in a "science window", as on micropuregenomics.com: the core of what MicroPure does. -->
    <figure class="mp-video" id="ehp-demo">
      <div class="mp-video__window">
        <video src="{{ '/images/projects/micropure/ehp-demo.mp4' | relative_url }}" poster="{{ '/images/projects/micropure/ehp-poster.jpg' | relative_url }}" autoplay muted loop playsinline preload="metadata"
          aria-label="MicroPure EHP microscopy demonstration"></video>
        <a class="mp-video-caption" href="{{ '/images/projects/micropure/ehp-demo.mp4' | relative_url }}" target="_blank" rel="noopener"><span><i class="mp-video-caption__dot"></i>EHP · Microscopy demonstration</span><span>View ↗</span></a>
      </div>
      <figcaption class="ocs__text">Under a microscope, the glowing points are fluorescently labeled DNA moving under flow and an electric field (10-second clip, no sound).</figcaption>
    </figure>
  </section>

  <section class="ocs__card" id="microprep">
    <h2 class="ocs__section-title">µPrep: the platform</h2>
    <p class="ocs__lead">MicroPure is developing µPrep, an integrated DNA and RNA sample-preparation platform built on EHP. Alongside EHP, the company has developed its own work in fluid handling, thermal control, and molecular processing, so that preparation can run end to end in a single cartridge.</p>
    <div class="ocs__links" aria-label="What µPrep leaves out">
      <span class="ocs__status-pill">Beadless</span>
      <span class="ocs__status-pill">Pillarless</span>
      <span class="ocs__status-pill">Gel-free</span>
      <span class="ocs__status-pill">Single cartridge</span>
    </div>
    <p class="ocs__callout">µPrep is still in development. The published research describes specific lab systems and conditions; it does not establish commercial or clinical performance.</p>
  </section>

  <section class="ocs__card" id="next">
    <h2 class="ocs__section-title">Go deeper</h2>
    <div class="ocs__nav-grid ocs__nav-grid--in-card">
      <a class="ocs__nav-card" href="{{ mp_root }}research/">
        <span class="ocs__nav-card-kicker">Evidence</span>
        <span class="ocs__nav-card-title">The research library</span>
        <span class="ocs__text">Six peer-reviewed papers on the experiments and models behind EHP, each with a short summary.</span>
        <span class="ocs__nav-card-cta">Read the research →</span>
      </a>
      <a class="ocs__nav-card" href="{{ mp_root }}partner/">
        <span class="ocs__nav-card-kicker">Work with us</span>
        <span class="ocs__nav-card-title">Try it on your samples</span>
        <span class="ocs__text">MicroPure welcomes research collaborations and pilot projects.</span>
        <span class="ocs__nav-card-cta">Partner with us →</span>
      </a>
    </div>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
