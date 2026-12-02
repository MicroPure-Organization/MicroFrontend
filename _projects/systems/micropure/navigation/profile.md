---
layout: opencs
title: My profile
noindex: true  # account page: kept out of search results (head-custom.html)
description: Save your research interests and find your next step with MicroPure.
permalink: /micropure/profile/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__split, ocs__entity-list, ocs__links. Form and quiz layout: sass/_forms.scss. -->
<div class="ocs__container mp-app" id="mp-member" data-app-url="{{ site.baseurl }}/micropure/" data-login-url="{{ site.baseurl }}/micropure/login/">
  {% include projects/micropure/mp-nav.html active="profile" %}
  {% include projects/micropure/mp-banner.html panel="account" eyebrow="Your profile" title="Your interests. Your next step." lead="Tell us what you work on. Save your interests and see where to go next." %}
  <p id="mp-profile-status" class="ocs__text" role="status" aria-live="polite">Loading your profile…</p>
  <div class="ocs__links">
    <button id="mp-profile-retry" class="ocs__btn small" type="button" hidden>Try loading again</button>
    <a id="mp-session-login" class="ocs__btn small accent fill" href="{{ site.baseurl }}/micropure/login/" hidden>Sign in again to save your changes</a>
  </div>
  <div class="ocs__split">
    <section class="ocs__card">
      <h2 class="ocs__section-title">My profile</h2>
      <form id="mp-profile" class="mp-form" hidden>
        <label for="mp-member-name">Display name
          <input id="mp-member-name" name="name" autocomplete="name" minlength="2" maxlength="100" required>
        </label>
        <h3 class="ocs__section-title">Your research interests</h3>
        <p class="ocs__text">A few questions, no score. Choose what fits you today.</p>
        <div id="mp-quiz-questions" class="mp-quiz"></div>
        <button type="submit" class="ocs__btn accent fill">Save profile &amp; interests</button>
      </form>
    </section>
    <aside class="ocs__card" id="mp-member-summary" hidden>
      <h2 class="ocs__section-title">Your membership</h2>
      <ul class="ocs__entity-list">
        <li><strong>User ID</strong>: <span id="mp-member-uid"></span></li>
        <li><strong>Account role</strong>: <span id="mp-account-role"></span></li>
        <li><strong>Participation</strong>: <span id="mp-participation"></span></li>
      </ul>
      <p class="ocs__text" id="mp-quiz-progress"></p>
      <h3 class="ocs__section-title">Suggested next steps</h3>
      <ul id="mp-recommendations"></ul>
      <p class="ocs__callout">Your answers are private to your account.</p>
    </aside>
  </div>
  <div class="ocs__links"><button id="mp-logout" type="button" class="ocs__btn" hidden>Sign out</button></div>
  <noscript><p class="ocs__callout">Please enable JavaScript to view and update your profile.</p></noscript>
  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/memberProfile.js"></script>
