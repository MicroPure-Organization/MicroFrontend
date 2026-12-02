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
     and are copied to _includes/projects/micropure/ by the project Makefile. -->
{%- assign mp_root = site.micropure_navigation.root | relative_url -%}
{%- assign team = site.data.micropure.team -%}
{%- assign people = team.founders.size | plus: team.leadership.size | plus: team.advisors.size -%}
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="home" %}

  <!-- Problem, promise, and the two main next steps in one glance (findings: Clarity, Connection) -->
  <section class="mp-hero" id="mission">
    <div>
      <p class="ocs__badge">Next generation sample preparation</p>
      <h1>Discovery shouldn't wait on <em>preparation.</em></h1>
      <p class="ocs__lead">Before a genome can be read, its DNA has to be purified. MicroPure is building µPrep: one cartridge that purifies DNA and RNA with fluid flow and electric fields, with no beads, filters, or gels.</p>
      <div class="ocs__links">
        <a class="ocs__btn large alert-yellow fill" href="{{ mp_root }}technology/">Explore the science</a>
        <a class="ocs__btn large" href="{{ mp_root }}partner/#contact">Start a conversation</a>
      </div>
    </div>

    <!-- Credibility at a glance (findings: Proof) -->
    <aside class="ocs__card" aria-label="MicroPure by the numbers">
      <h2 class="ocs__section-title">By the numbers</h2>
      <div class="ocs__stats">
        <div class="ocs__stat"><span class="ocs__stat-value">$2M+</span><span class="ocs__stat-label">NSF and NIH research funding</span></div>
        <div class="ocs__stat"><span class="ocs__stat-value">4</span><span class="ocs__stat-label">federal awards since 2023</span></div>
        <div class="ocs__stat"><span class="ocs__stat-value">{{ site.data.micropure.research.papers.size }}</span><span class="ocs__stat-label">peer-reviewed papers</span></div>
      </div>
      <p class="ocs__text" id="mp-numbers-latest">Latest: <a href="{{ mp_root }}calendar/">see the calendar</a></p>
    </aside>
  </section>

  <!-- Hub: every section of the site, each with a status line (findings: Audience Paths) -->
  <nav class="ocs__hub-grid mp-hub--three" aria-label="Explore MicroPure">
    <a class="ocs__hub-card mp-hub-card--technology" href="{{ mp_root }}technology/">
      <span class="ocs__nav-card-kicker">How it works</span>
      <span class="ocs__hub-card-title">Technology</span>
      <p>Electro-Hydrodynamic Purification uses flow and electric fields to pull DNA out of a sample.</p>
      <span class="ocs__status-pill">Beadless · Pillarless · Gel-free</span>
    </a>
    <a class="ocs__hub-card mp-hub-card--research" href="{{ mp_root }}research/">
      <span class="ocs__nav-card-kicker">Evidence</span>
      <span class="ocs__hub-card-title">Research</span>
      <p>The published experiments and models behind the approach, with plain-language summaries.</p>
      <span class="ocs__status-pill">{{ site.data.micropure.research.papers.size }} publications →</span>
    </a>
    <a class="ocs__hub-card mp-hub-card--calendar" href="{{ mp_root }}calendar/">
      <span class="ocs__nav-card-kicker">Milestones &amp; events</span>
      <span class="ocs__hub-card-title">Calendar</span>
      <p>Funding awards, company news, press, and upcoming events on one calendar.</p>
      <span class="ocs__status-pill" id="mp-hub-latest">Loading the latest milestone…</span>
    </a>
    <a class="ocs__hub-card mp-hub-card--about" href="{{ mp_root }}about/">
      <span class="ocs__nav-card-kicker">Our story</span>
      <span class="ocs__hub-card-title">About MicroPure</span>
      <p>From a University of Florida discovery to a company founded in 2021.</p>
      <span class="ocs__status-pill">Founded 2021 →</span>
    </a>
    <a class="ocs__hub-card mp-hub-card--team" href="{{ mp_root }}team/">
      <span class="ocs__nav-card-kicker">People</span>
      <span class="ocs__hub-card-title">Team</span>
      <p>Founders, leadership, and advisors from Illumina, the Broad Institute, and more.</p>
      <span class="ocs__status-pill">{{ people }} people →</span>
    </a>
    <a class="ocs__hub-card mp-hub-card--partner" href="{{ mp_root }}partner/">
      <span class="ocs__nav-card-kicker">Work with us</span>
      <span class="ocs__hub-card-title">Partner with us</span>
      <p>Research collaborations, pilot projects, and funding partnerships.</p>
      <span class="ocs__status-pill">Start a conversation →</span>
    </a>
  </nav>

  <div class="ocs__split">
    <section class="ocs__card">
      <h2 class="ocs__section-title">Latest milestones</h2>
      <div class="ocs__event-list" id="mp-home-latest"><p class="ocs__text">Loading milestones…</p></div>
      <div class="ocs__links"><a class="ocs__btn small" href="{{ mp_root }}calendar/">Full calendar →</a></div>
    </section>
    <section class="ocs__card">
      <h2 class="ocs__section-title">Coming up</h2>
      <div class="ocs__event-list" id="mp-home-upcoming"><p class="ocs__text">Loading events…</p></div>
      <div class="ocs__links"><a class="ocs__btn small" href="{{ mp_root }}partner/#contact">Invite us →</a></div>
    </section>
  </div>

  {% include projects/micropure/mp-footer.html %}
</div>
{% include projects/micropure/mp-calendar-data.html %}
{% include projects/micropure/mp-organization-ld.html %}

<script type="module">
  import { initHomePage } from '{{site.baseurl}}/assets/js/projects/micropure/homePage.js';

  initHomePage('{{ mp_root }}');
</script>
