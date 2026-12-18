---
layout: opencs
title: Get to know MicroPure
description: A quick game about MicroPure Genomics, its team, funding and research, with questions built from facts scraped from the company's website.
permalink: /micropure/game/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__links of ocs__btn, ocs__status-pill, ocs__callout.
     orgGame.js loads the scraped facts from the backend and runs the game; layout in sass/_game.scss. -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="game" %}
  {% include projects/micropure/mp-banner.html panel="about" eyebrow="Game" title="Get to know MicroPure" lead="Eight quick questions about the people, funding and research behind MicroPure, built from facts scraped from micropuregenomics.com." %}

  <section class="ocs__card mp-game" id="play">
    <h2 class="ocs__section-title" data-section-label="Play">Play</h2>
    <p id="mp-game-status" class="ocs__text" role="status">Loading MicroPure facts…</p>

    <div id="mp-game-round" hidden>
      <p class="mp-game__progress"><span class="ocs__status-pill" id="mp-game-progress"></span> <span class="ocs__status-pill" id="mp-game-score"></span></p>
      <h3 id="mp-game-question" class="mp-game__question"></h3>
      <div id="mp-game-options" class="mp-game__options" role="group" aria-labelledby="mp-game-question"></div>
      <p id="mp-game-feedback" class="ocs__text" role="status"></p>
      <button id="mp-game-next" class="ocs__btn accent fill" type="button" hidden>Next question</button>
    </div>

    <div id="mp-game-results" hidden>
      <p id="mp-game-final" class="ocs__lead"></p>
      <h3 class="mp-game__question">What you learned</h3>
      <ul id="mp-game-learned" class="mp-game__learned"></ul>
    </div>

    <button id="mp-game-start" class="ocs__btn accent fill" type="button" hidden>Play again</button>
  </section>

  <section class="ocs__card" id="source">
    <h2 class="ocs__section-title" data-section-label="Source">Where the questions come from</h2>
    <p class="ocs__text">Every question is built from MicroPure's own website. Our server reads (scrapes) <a href="https://micropuregenomics.com/" target="_blank" rel="noopener noreferrer">micropuregenomics.com</a> at most once a day and picks out the team, the funding awards and the research papers, so the game stays up to date when MicroPure updates its site.</p>
    <p class="ocs__text" id="mp-game-source"></p>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>

<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/orgGame.js"></script>
