---
layout: opencs
title: Calendar of milestones and events
description: MicroPure Genomics milestones and events on one calendar - funding awards, company news, press coverage, and upcoming appearances.
permalink: /micropure/calendar/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__calendar (month of ocs__calendar-day), ocs__event-list of event cards.
     Entries come from _data/micropure/calendar.yml; add upcoming events there. -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="calendar" %}
  {% include projects/micropure/mp-banner.html panel="calendar" eyebrow="Milestones &amp; events" title="Calendar" lead="Every funding award, company milestone, and press story so far, plus where to find the team next." %}

  <section class="ocs__card ocs__calendar large" id="mp-calendar" aria-labelledby="mp-calendar-heading">
    <h2 class="ocs__section-title" id="mp-calendar-heading">Calendar</h2>
    <div class="ocs__calendar-header">
      <button type="button" class="ocs__btn small" data-calendar-prev aria-label="Previous month">&lsaquo;</button>
      <div class="ocs__calendar-heading" role="status">
        <span class="ocs__calendar-title">Loading the calendar…</span>
        <span class="ocs__calendar-note"></span>
      </div>
      <button type="button" class="ocs__btn small" data-calendar-today>Today</button>
      <button type="button" class="ocs__btn small" data-calendar-next aria-label="Next month">&rsaquo;</button>
    </div>
    <ol class="ocs__calendar-days mp-calendar__month" aria-label="Days this month"></ol>
    <div class="ocs__links" aria-label="Calendar key">
      <span class="ocs__status-pill" data-type="Funding">Funding</span>
      <span class="ocs__status-pill" data-type="Company">Company</span>
      <span class="ocs__status-pill" data-type="Press">Press</span>
      <span class="ocs__status-pill" data-type="Event">Event</span>
    </div>
  </section>

  <section class="ocs__card">
    <h2 class="ocs__section-title">Coming up</h2>
    <div class="ocs__event-list" id="mp-upcoming"><p class="ocs__text">Loading…</p></div>
  </section>

  <section class="ocs__card">
    <h2 class="ocs__section-title">Milestones</h2>
    <p class="ocs__text" id="mp-milestone-count"></p>
    <div class="ocs__event-list" id="mp-milestones"><p class="ocs__text">Loading milestones…</p></div>
  </section>

  <section class="ocs__card">
    <h2 class="ocs__section-title">What the colors mean</h2>
    <ul class="ocs__entity-list">
      <li><strong>Funding</strong>: competitive, non-dilutive research awards from NSF and NIH (SBIR and TECP).</li>
      <li><strong>Company</strong>: founding, incubators, and other steps in how MicroPure grows.</li>
      <li><strong>Press</strong>: stories about MicroPure and µPrep in the news and from partners.</li>
      <li><strong>Event</strong>: conferences, talks, and demos where you can meet the team.</li>
    </ul>
    <p class="ocs__callout">Hosting an event? <a href="{{ site.baseurl }}/micropure/partner/#contact">Invite MicroPure</a>.</p>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
{% include projects/micropure/mp-calendar-data.html %}

<script type="module">
  import { initCalendarPage } from '{{site.baseurl}}/assets/js/projects/micropure/calendar.js';

  initCalendarPage({
    calendar: document.getElementById('mp-calendar'),
    upcoming: document.getElementById('mp-upcoming'),
    milestones: document.getElementById('mp-milestones'),
    count: document.getElementById('mp-milestone-count'),
  });
</script>
