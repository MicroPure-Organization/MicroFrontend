---
layout: opencs
title: "Team: founders, leadership, and advisors"
description: The founders, leadership, and advisors behind MicroPure Genomics.
permalink: /micropure/team/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__grid--card of ocs__grid-cell (mp-person.html).
     People come from _data/micropure/team.yml (shared with the capstone page). -->
{%- assign team = site.data.micropure.team -%}
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="team" %}
  {% include projects/micropure/mp-banner.html panel="team" eyebrow="Team" title="The people driving the vision" lead="A founding team rooted in the science, supported by engineering, scientific, operational, and advisory experience." %}

  <section class="ocs__card" id="founders">
    <h2 class="ocs__section-title">Founders</h2>
    <div class="ocs__grid ocs__grid--card">
      {%- for person in team.founders %}
      {% include projects/micropure/mp-person.html person=person founder=true %}
      {%- endfor %}
    </div>
  </section>

  <section class="ocs__card" id="leadership">
    <h2 class="ocs__section-title">Leadership</h2>
    <p class="ocs__text">Engineering · Science · Operations</p>
    <div class="ocs__grid ocs__grid--card">
      {%- for person in team.leadership %}
      {% include projects/micropure/mp-person.html person=person %}
      {%- endfor %}
    </div>
  </section>

  <section class="ocs__card" id="advisors">
    <h2 class="ocs__section-title">Advisors</h2>
    <p class="ocs__text">Experience that broadens the perspective</p>
    <div class="ocs__grid ocs__grid--card">
      {%- for person in team.advisors %}
      {% include projects/micropure/mp-person.html person=person %}
      {%- endfor %}
    </div>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
