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

  <!-- Hub: one picture card per section, each with a short status line (findings: Audience Paths) -->
  <nav class="ocs__hub-grid mp-hub--three" aria-label="Explore MicroPure">
    {%- assign cards = "technology|Technology|Beadless · gel-free,research|Research|Read the papers,calendar|Calendar|Loading the latest…,about|About MicroPure|Our story,team|Team|Meet the people,partner|Partner with us|Start a conversation" | split: "," -%}
    {%- for card in cards %}
    {%- assign parts = card | split: "|" %}
    <a class="ocs__hub-card mp-hub-card--{{ parts[0] }}" href="{{ mp_root }}{{ parts[0] }}/">
      <img class="mp-hub-card__picture" src="{{ mp_images }}card-{{ parts[0] }}.svg" width="96" height="96" alt="">
      <span class="ocs__hub-card-title">{{ parts[1] }}</span>
      <span class="ocs__status-pill"{% if parts[0] == "calendar" %} id="mp-hub-latest"{% endif %}>{{ parts[2] }}</span>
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
