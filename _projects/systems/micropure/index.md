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
    <!-- The EHP clip fills the hero behind the text, as on micropuregenomics.com: the heart of the
         company's purpose, so it leads the page. Silent, so it can play on its own. -->
    <video class="mp-hero__video" src="{{ mp_images }}ehp-demo.mp4" poster="{{ mp_images }}ehp-poster.jpg" autoplay muted loop playsinline preload="metadata"
      aria-label="Microscopy footage of MicroPure's EHP demonstration"></video>
    <div class="mp-hero__content">
      <p class="ocs__badge">Next generation sample preparation</p>
      <h1>Discovery shouldn't wait on <em>preparation.</em></h1>
      <p class="ocs__lead">µPrep purifies DNA and RNA in one cartridge, with no beads, filters, or gels.</p>
      <div class="ocs__links">
        <a class="ocs__btn large alert-yellow fill" href="{{ mp_root }}technology/">Explore the science</a>
        <a class="ocs__btn large" href="{{ mp_root }}partner/#contact">Start a conversation</a>
      </div>
    </div>
    <a class="mp-video-caption mp-video-caption--hero" href="{{ mp_root }}technology/#ehp-demo" aria-label="Watch the full EHP demonstration"><span><i class="mp-video-caption__dot"></i>Actual EHP microscopy footage</span><span class="mp-video-caption__view">↗</span></a>
  </section>

  <!-- Hub: one picture card per section, with a one-line description and a status line
       (findings: Audience Paths). Card text lives in _data/micropure/home.yml. -->
  <nav class="ocs__hub-grid mp-hub--three" aria-label="Explore MicroPure">
    {%- for card in site.data.micropure.home.cards %}
    <a class="ocs__hub-card mp-hub-card--{{ card.page }}" href="{{ mp_root }}{{ card.page }}/">
      {%- if card.page == "team" %}
      <!-- The Team card shows the founders' faces instead of an icon. -->
      <span class="mp-hub-card__picture mp-hub-card__people">
        {%- for person in site.data.micropure.team.founders %}
        <img src="{{ mp_images }}{{ person.photo }}" width="96" height="96" alt="">
        {%- endfor %}
      </span>
      {%- else %}
      <img class="mp-hub-card__picture" src="{{ mp_images }}card-{{ card.page }}.svg" width="96" height="96" alt="">
      {%- endif %}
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
