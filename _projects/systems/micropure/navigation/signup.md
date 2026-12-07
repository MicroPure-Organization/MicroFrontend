---
layout: opencs
title: Create an account
noindex: true  # account page: kept out of search results (head-custom.html)
description: Create a free MicroPure member account to save your research interests and get suggested next steps.
permalink: /micropure/signup/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__split of ocs__card, ocs__keypoints, ocs__links. Form field layout: sass/_forms.scss. -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="signup" %}
  {% include projects/micropure/mp-banner.html panel="account" eyebrow="Join MicroPure" title="Create your account" lead="It's free. Save your research interests and get suggested pages, papers, and events." %}
  <div class="ocs__split">
    <section class="ocs__card">
      <h2 class="ocs__section-title">Sign up for MicroPure</h2>
      <form id="mp-signup" class="mp-form" data-profile-url="{{ site.baseurl }}/micropure/profile/">
        <label for="mp-signup-name">Your name
          <input id="mp-signup-name" name="name" autocomplete="name" required minlength="2" maxlength="100">
        </label>
        <label for="mp-signup-uid">Username
          <input id="mp-signup-uid" name="uid" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="3" maxlength="40" pattern="[A-Za-z0-9._\-]+" aria-describedby="mp-signup-uid-hint">
          <span id="mp-signup-uid-hint" class="ocs__text">3-40 letters, numbers, dots, dashes, or underscores.</span>
        </label>
        <label for="mp-signup-password">Password
          <input id="mp-signup-password" name="password" type="password" autocomplete="new-password" required minlength="12" maxlength="200" aria-describedby="mp-signup-password-hint">
          <span id="mp-signup-password-hint" class="ocs__text">At least 12 characters, with an uppercase letter, a lowercase letter, a number, and one of ! @ # $ % ^ &amp; * ( ) ~ `</span>
        </label>
        <label for="mp-signup-confirm">Confirm password
          <input id="mp-signup-confirm" name="confirm" type="password" autocomplete="new-password" required minlength="12" maxlength="200">
        </label>
        <button class="ocs__btn accent fill" type="submit" disabled>Create account</button>
      </form>
      <p id="mp-signup-status" class="ocs__text" role="status" aria-live="polite"></p>
      <div class="ocs__links">
        <button id="mp-signup-retry" class="ocs__btn small" type="button" hidden>Connect again</button>
        <a class="ocs__btn small" href="{{ site.baseurl }}/micropure/login/">Already have an account? Sign in</a>
      </div>
    </section>
    <aside class="ocs__card" aria-label="Why create an account">
      <h2 class="ocs__section-title">With an account you can</h2>
      <div class="ocs__keypoints">
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Save your research interests with a short quiz</span></div>
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Get suggested pages, papers, and events</span></div>
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Come back any time to update your answers</span></div>
      </div>
      <p class="ocs__callout">No account needed to <a href="{{ site.baseurl }}/micropure/technology/">explore the technology</a>, <a href="{{ site.baseurl }}/micropure/research/">read the research</a>, or <a href="{{ site.baseurl }}/micropure/partner/">contact the team</a>.</p>
    </aside>
  </div>
  <noscript><p class="ocs__callout">Please enable JavaScript to create an account.</p></noscript>
  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/memberSignup.js"></script>
