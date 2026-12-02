---
layout: opencs
title: Member login
noindex: true  # account page: kept out of search results (head-custom.html)
description: Sign in to your MicroPure account to save your research interests and get suggested next steps.
permalink: /micropure/login/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__split of ocs__card, ocs__keypoints, ocs__links. Form field layout: sass/_forms.scss. -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="login" %}
  {% include projects/micropure/mp-banner.html panel="account" eyebrow="Member sign in" title="Welcome back" lead="Sign in to save your research interests and pick up where you left off." %}
  <div class="ocs__split">
    <section class="ocs__card">
      <h2 class="ocs__section-title">Sign in to MicroPure</h2>
      <form id="mp-login" class="mp-form" data-profile-url="{{ site.baseurl }}/micropure/profile/">
        <label for="mp-uid">Username
          <input id="mp-uid" name="uid" autocomplete="username" autocapitalize="none" spellcheck="false" required>
        </label>
        <label for="mp-password">Password
          <input id="mp-password" name="password" type="password" autocomplete="current-password" required>
        </label>
        <button class="ocs__btn accent fill" type="submit" disabled>Sign in</button>
      </form>
      <p id="mp-login-status" class="ocs__text" role="status" aria-live="polite"></p>
      <div class="ocs__links">
        <button id="mp-login-retry" class="ocs__btn small" type="button" hidden>Connect again</button>
        <a id="mp-login-continue" class="ocs__btn small accent fill" href="{{ site.baseurl }}/micropure/profile/" hidden>You're already signed in. Continue to your profile</a>
        <a class="ocs__btn small" href="{{ site.baseurl }}/micropure/signup/">New here? Create an account</a>
      </div>
      <p class="ocs__text">Forgot your password? <a href="mailto:rmontes@micropuregenomics.com">Email the team</a>.</p>
    </section>
    <aside class="ocs__card" aria-label="Why sign in">
      <h2 class="ocs__section-title">With an account you can</h2>
      <div class="ocs__keypoints">
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Save your research interests with a short quiz</span></div>
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Get suggested pages, papers, and events</span></div>
        <div class="ocs__keypoint"><span class="ocs__check">✓</span><span>Come back any time to update your answers</span></div>
      </div>
      <p class="ocs__callout">No account needed to <a href="{{ site.baseurl }}/micropure/technology/">explore the technology</a>, <a href="{{ site.baseurl }}/micropure/research/">read the research</a>, or <a href="{{ site.baseurl }}/micropure/partner/">contact the team</a>.</p>
    </aside>
  </div>
  <noscript><p class="ocs__callout">Please enable JavaScript to sign in and save your profile.</p></noscript>
  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/memberLogin.js"></script>
