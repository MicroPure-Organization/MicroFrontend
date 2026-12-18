---
layout: opencs
title: About the company
description: How a University of Florida discovery became MicroPure Genomics - the founding story, funding milestones, and the vision of genomic analysis anytime, anywhere, by anyone.
permalink: /micropure/about/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__entity-list, ocs__table, ocs__grid--card, ocs__callout. -->
{%- assign mp_root = site.micropure_navigation.root | relative_url -%}
{%- assign entries = site.data.micropure.calendar.entries | sort: "date" -%}
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="about" %}
  {% include projects/micropure/mp-banner.html panel="about" eyebrow="About MicroPure" title="Born in research. Driven by purpose." lead="Great innovations often start with a simple question: what if there were a fundamentally better way to prepare a sample?" %}

  <section class="ocs__card" id="story">
    <h2 class="ocs__section-title">From discovery to company</h2>
    <p class="ocs__lead">Around 2016, Dr. Jason Butler's research group at the University of Florida discovered Electro-Hydrodynamic Purification (EHP): a way to separate, concentrate, and purify molecules using electric fields and fluid flow, without the beads, columns, or gels most methods rely on.</p>
    <p>Dr. Ryan Montes worked with Butler on that science at UF, then built industry experience where genomics meets microfluidics. He saw EHP as more than a purification step: it could anchor a fully integrated microfluidic platform for genomic sample preparation.</p>
    <p>In 2021 Montes and Butler co-founded MicroPure Genomics, with Montes as CEO. Since then the company has added its own work in fluid handling, thermal control, and molecular processing on top of EHP, building toward µPrep.</p>
    <div class="mp-founders">
      {%- for person in site.data.micropure.team.founders %}
      {%- assign plain_name = person.name | split: "," | first %}
      <figure>
        <img src="{{ '/images/projects/micropure/' | append: person.photo | relative_url }}" width="160" height="160" alt="{{ plain_name | escape }}" loading="lazy">
        <figcaption><strong>{{ person.name | escape }}</strong><span class="ocs__text">{{ person.role | escape }}</span></figcaption>
      </figure>
      {%- endfor %}
    </div>
    <div class="ocs__links"><a class="ocs__btn small" href="https://che.ufl.edu/alumni-spotlight-ryan-j-montes-ph-d/" target="_blank" rel="noopener noreferrer">Read the founders' story (UF)</a></div>
  </section>

  <section class="ocs__card" id="glance">
    <h2 class="ocs__section-title">At a glance</h2>
    <ul class="ocs__entity-list">
      <li><strong>Founded</strong>: 2021, by Ryan Montes (CEO) and Jason Butler (CTO)</li>
      <li><strong>Roots</strong>: chemical engineering research at the University of Florida</li>
      <li><strong>Funding</strong>: $2M+ in competitive, non-dilutive NSF and NIH awards</li>
      <li><strong>Incubator</strong>: EvoNexus member since July 2025</li>
      <li><strong>Building</strong>: µPrep, an integrated DNA and RNA sample-prep platform</li>
    </ul>
  </section>

  <section class="ocs__card" id="milestones">
    <h2 class="ocs__section-title">Milestones</h2>
    <div class="ocs__table-wrap">
      <table class="ocs__table">
        <thead><tr><th>When</th><th>Milestone</th><th>Details</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>Around 2016</td><td>EHP discovered</td><td>Butler's group at the University of Florida finds a new way to purify molecules with flow and electric fields.</td><td>—</td></tr>
          <tr><td>2021</td><td>MicroPure founded</td><td>Montes and Butler co-found the company to turn EHP into a sample-prep platform.</td><td>—</td></tr>
          {%- for entry in entries %}
          <tr><td>{{ entry.date | date: "%b %Y" }}</td><td>{% if entry.href %}<a href="{{ entry.href | escape }}" target="_blank" rel="noopener noreferrer">{{ entry.title | escape }}</a>{% else %}{{ entry.title | escape }}{% endif %}</td><td>{{ entry.detail | escape }}</td><td>{{ entry.amount | default: "—" | escape }}</td></tr>
          {%- endfor %}
        </tbody>
      </table>
    </div>
    <p class="ocs__callout">See these on the <a href="{{ mp_root }}calendar/">calendar</a>.</p>
  </section>

  <section class="ocs__card" id="vision">
    <h2 class="ocs__section-title">The vision</h2>
    <p class="ocs__lead"><strong>Genomic analysis. Anytime. Anywhere. By anyone.</strong> The goal was always bigger than a lab technique: make genomic analysis more accessible by rethinking how samples are prepared.</p>
    <div class="ocs__grid ocs__grid--card">
      <div class="ocs__grid-cell ocs__grid-cell--accent"><strong>Simpler</strong><p>Fewer hand-offs between tubes and instruments, with preparation in a single cartridge.</p></div>
      <div class="ocs__grid-cell"><strong>Gentler</strong><p>Purification that keeps long DNA intact for long-read sequencing.</p></div>
      <div class="ocs__grid-cell ocs__grid-cell--accent"><strong>Wider reach</strong><p>Integrated prep that could bring genomics to more labs and settings.</p></div>
    </div>
    <div class="ocs__links"><a class="ocs__btn accent fill" href="{{ mp_root }}team/">Meet the team</a> <a class="ocs__btn" href="{{ mp_root }}game/">Test what you know: play the game</a></div>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
