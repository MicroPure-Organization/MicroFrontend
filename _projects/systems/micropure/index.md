---
layout: opencs
title: MicroPure Genomics
description: MicroPure Genomics hub — what µPrep does, and one-click paths to the company, technology, team, site findings, and project board.
permalink: /
# Capstone category keeps the full-width capstone layout.
categories: [Capstone]
author: Krish Kelageri, Jasan Boprai, Shourya Patel
---

<!-- markdownlint-disable MD033 -->
{%- assign capstone = site.data.micropure_capstone -%}
{%- assign home = site.data.micropure_home -%}
{%- comment -%}
  Home hub built from shared ocs__ grammar; sass/main.scss only arranges it to fit one screen.
  Text lives in _data/micropure_home.yml; mission, vision and stats come from micropure_capstone.yml.
{%- endcomment -%}
<div class="ocs__container micropure-home">
  <section class="micropure-home__hero" aria-labelledby="micropure-home-title">
    <div class="micropure-home__message">
      <div class="ocs__badge">{{ home.Badge | escape }}</div>
      <h1 class="micropure-home__title" id="micropure-home-title">{{ capstone.About.Mission | escape }}</h1>
      <p class="ocs__lead micropure-home__lead">{{ home.Lead | escape }}</p>
      <div class="ocs__links">
        {%- for action in home.Actions %}
        {%- assign first_char = action.href | slice: 0 %}
        <a class="ocs__btn{% if action.tone %} {{ action.tone }}{% endif %}"
          {% if first_char == "/" %}href="{{ action.href | relative_url }}"{% else %}href="{{ action.href }}" target="_blank" rel="noopener noreferrer"{% endif %}>{{ action.label | escape }}</a>
        {%- endfor %}
      </div>
    </div>

    <aside class="micropure-home__proof" aria-label="MicroPure at a glance">
      <div class="ocs__stats micropure-home__stats">
        {%- for stat in capstone.Stats %}
        <div class="ocs__stat"><span class="ocs__stat-value">{{ stat.value | escape }}</span><span class="ocs__stat-label">{{ stat.label | escape }}</span></div>
        {%- endfor %}
      </div>
      <div class="ocs__callout"><strong>Vision:</strong> {{ capstone.About.Vision | escape }}</div>
    </aside>
  </section>

  <nav class="ocs__hub-grid micropure-home__hub" aria-label="Explore MicroPure">
    {%- for card in home.Cards %}
    {%- assign first_char = card.href | slice: 0 %}
    <a class="ocs__hub-card micropure-home__card"
      {% if first_char == "/" %}href="{{ card.href | relative_url }}"{% elsif first_char == "#" %}href="{{ card.href }}"{% else %}href="{{ card.href }}" target="_blank" rel="noopener noreferrer"{% endif %}>
      <span class="ocs__nav-card-kicker">{{ card.kicker | escape }}</span>
      <span class="ocs__hub-card-title">{{ card.title | escape }}</span>
      <p>{{ card.text | escape }}</p>
      <span class="ocs__nav-card-cta micropure-home__status">{{ card.status | escape }}</span>
    </a>
    {%- endfor %}
  </nav>
</div>
