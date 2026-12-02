---
layout: opencs
# SEO: the tab and search title reads "<title> | MicroPure Genomics" (site.title).
title: Simpler, gentler DNA and RNA sample preparation
description: MicroPure Genomics is building µPrep, a single-cartridge platform that purifies DNA and RNA with fluid flow and electric fields, with no beads, filters, or gels. Explore the technology, research, milestones, and team.
permalink: /
image: /images/projects/micropure/social-card.jpg
seo:
  type: WebSite
# Capstone category keeps the full-width capstone layout now that the URL no longer contains /capstone/.
categories: [Capstone]
author: Krish Kelageri, Jasan Boprai, Shourya Patel
---

<!-- markdownlint-disable MD033 -->
<!-- Built from OCS grammar (_sass/open-coding/README.md). Shared partials live in navigation/*.html
     and are copied to _includes/projects/micropure/ by the project Makefile.
     The home page fits one screen: a hero and six picture cards, few words, no figures. -->
{%- assign mp_root = site.micropure_navigation.root | relative_url -%}
{%- assign mp_images = "/images/projects/micropure/" | relative_url -%}
<div class="ocs__container mp-app mp-home">
  {% include projects/micropure/mp-nav.html active="home" %}

  <!-- Problem, promise, and the two main next steps in one glance (findings: Clarity, Connection) -->
  <section class="ocs__card mp-hero" id="mission">
    <div>
      <p class="ocs__badge">Next generation sample preparation</p>
      <h1>Discovery shouldn't wait on <em>preparation.</em></h1>
      <p class="ocs__lead">µPrep purifies DNA and RNA in one cartridge, with no beads, filters, or gels.</p>
      <div class="ocs__links">
        <a class="ocs__btn large alert-yellow fill" href="{{ mp_root }}technology/">Explore the science</a>
        <a class="ocs__btn large" href="{{ mp_root }}partner/#contact">Start a conversation</a>
      </div>
    </div>
    <img class="mp-hero__picture" src="{{ mp_images }}hero-cartridge.svg" width="480" height="320"
      alt="A µPrep cartridge: DNA gathers at the inlet while the rest of the sample flows out">
  </section>

  <!-- Hub: one picture card per section, with a one-line description and a status line
       (findings: Audience Paths). Card text lives in _data/micropure/home.yml. -->
  <nav class="ocs__hub-grid mp-hub--three" aria-label="Explore MicroPure">
    {%- for card in site.data.micropure.home.cards %}
    <a class="ocs__hub-card mp-hub-card--{{ card.page }}" href="{{ mp_root }}{{ card.page }}/">
      <img class="mp-hub-card__picture" src="{{ mp_images }}card-{{ card.page }}.svg" width="96" height="96" alt="">
      <span class="ocs__hub-card-title">{{ card.title | escape }}</span>
      <p>{{ card.description | escape }}</p>
      <span class="ocs__status-pill"{% if card.page == "calendar" %} id="mp-hub-latest"{% endif %}>{{ card.status | escape }}</span>
    </a>
    {%- endfor %}
  </nav>

  {% include projects/micropure/mp-footer.html %}
</div>
{% include projects/micropure/mp-calendar-data.html %}
{% include projects/micropure/mp-organization-ld.html %}

<script type="module">
  import { initHomePage } from '{{site.baseurl}}/assets/js/projects/micropure/homePage.js';

  initHomePage();
</script>
