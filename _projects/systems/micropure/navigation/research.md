---
layout: opencs
title: Research behind EHP
description: The peer-reviewed research behind Electro-Hydrodynamic Purification (EHP), with plain-language summaries and links to every paper.
permalink: /micropure/research/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__grid--card, ocs__table, ocs__btn pill filters (selected: accent fill).
     Papers come from _data/micropure/research.yml; the filter buttons are wired up by researchFilter.js. -->
{%- assign papers = site.data.micropure.research.papers | sort: "year" | reverse -%}
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="research" %}
  {% include projects/micropure/mp-banner.html panel="research" eyebrow="Evidence, not just ambition" title="The research behind EHP" lead="Built on years of published electro-hydrodynamics research, much of it from Jason Butler's group at the University of Florida." %}

  <section class="ocs__card" id="findings">
    <h2 class="ocs__section-title">What the research shows</h2>
    <div class="ocs__grid ocs__grid--card">
      <div class="ocs__grid-cell ocs__grid-cell--accent">
        <strong>Trapping and concentration</strong>
        <p>Experiments showed DNA collecting near a microfluidic inlet under combined flow and electric fields, depending on conditions and time.</p>
        <a class="ocs__btn small" href="https://doi.org/10.1002/elps.201800287" target="_blank" rel="noopener noreferrer">Montes et al. 2019</a>
      </div>
      <div class="ocs__grid-cell">
        <strong>Separation from protein</strong>
        <p>A 2020 study separated DNA from a common protein, enriching DNA and removing protein in the trapping region.</p>
        <a class="ocs__btn small" href="https://doi.org/10.1039/D0AN00961J" target="_blank" rel="noopener noreferrer">Valley et al. 2020</a>
      </div>
      <div class="ocs__grid-cell ocs__grid-cell--accent">
        <strong>A model of the motion</strong>
        <p>Computer models explain how DNA migrates and spreads, and show that stronger fields alone don't keep concentrating it.</p>
        <a class="ocs__btn small" href="https://doi.org/10.1103/PhysRevFluids.6.094203" target="_blank" rel="noopener noreferrer">Kopelevich &amp; Butler 2021</a>
      </div>
    </div>
    <p class="ocs__callout">These papers describe specific research systems and lab conditions. They do not show guaranteed µPrep performance or commercial or clinical validation.</p>
  </section>

  <section class="ocs__card" id="library">
    <h2 class="ocs__section-title">Research library</h2>
    <div class="ocs__links" role="group" aria-label="Filter publications" data-paper-filters hidden>
      <button type="button" class="ocs__btn small pill accent fill" data-kind="" aria-pressed="true">All</button>
      <button type="button" class="ocs__btn small pill" data-kind="Experimental" aria-pressed="false">Experimental</button>
      <button type="button" class="ocs__btn small pill" data-kind="Modeling" aria-pressed="false">Modeling</button>
      <span class="ocs__status-pill" id="mp-paper-count" role="status">{{ papers.size }} publications</span>
    </div>
    <div class="ocs__table-wrap">
      <table class="ocs__table" id="mp-papers">
        <thead><tr><th>Year</th><th>Publication</th><th>Type</th><th>In short</th></tr></thead>
        <tbody>
          {%- for paper in papers %}
          <tr data-kind="{{ paper.kind | escape }}">
            <td>{{ paper.year }}</td>
            <td><a href="{{ paper.doi | escape }}" target="_blank" rel="noopener noreferrer">{{ paper.title | escape }}</a><br>{{ paper.authors | escape }} · {{ paper.venue | escape }}</td>
            <td><span class="ocs__status-pill">{{ paper.kind | escape }}</span></td>
            <td>{{ paper.summary | escape }}</td>
          </tr>
          {%- endfor %}
        </tbody>
      </table>
    </div>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/researchFilter.js"></script>
