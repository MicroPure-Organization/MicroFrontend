---
layout: opencs
title: Settings
noindex: true  # account page: kept out of search results (head-custom.html)
description: Change your display name and your site preferences (theme, text, language, voice).
permalink: /micropure/settings/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__card, ocs__links, ocs__text. Opened from the member's name in the site header.
     Account: mpSettings.js. Preferences: mp-preferences.html (copied from OCS). -->
<div class="ocs__container mp-app mp-settings" id="mp-settings" data-login-url="{{ site.baseurl }}/micropure/login/">
  {% include projects/micropure/mp-nav.html active="profile" %}
  {% include projects/micropure/mp-banner.html panel="account" eyebrow="Your account" title="Settings" lead="Change how your name appears and how the site looks, reads, and sounds for you." %}

  <section class="ocs__card" id="mp-settings-account" aria-labelledby="mp-settings-account-title">
    <h2 class="ocs__section-title" id="mp-settings-account-title">Account</h2>
    <p id="mp-settings-status" class="ocs__text" role="status" aria-live="polite">Loading your account…</p>

    <div id="mp-settings-signed-out" hidden>
      <p class="ocs__text">Sign in to change your display name. Your preferences below work without an account.</p>
      <div class="ocs__links"><a class="ocs__btn accent fill" href="{{ site.baseurl }}/micropure/login/">Sign in</a></div>
    </div>

    <form id="mp-settings-name" class="mp-form" hidden>
      <label for="mp-settings-display-name">Display name
        <input id="mp-settings-display-name" name="name" autocomplete="name" minlength="2" maxlength="100" required>
      </label>
      <p class="ocs__text">Shown at the top right of every page while you are signed in.</p>
      <div class="ocs__links">
        <button type="submit" class="ocs__btn accent fill">Save name</button>
        <a class="ocs__btn" href="{{ site.baseurl }}/micropure/profile/">Interests &amp; membership</a>
        <button id="mp-settings-logout" type="button" class="ocs__btn">Sign out</button>
      </div>
    </form>
  </section>

  <section class="ocs__card" id="mp-settings-preferences" aria-labelledby="mp-settings-preferences-title">
    <h2 class="ocs__section-title" id="mp-settings-preferences-title">Preferences</h2>
    <p class="ocs__text">Saved in this browser. Pick a theme, adjust text and buttons, choose a language or voice, then press Save.</p>
    {% include projects/micropure/mp-preferences.html %}
  </section>

  <noscript><p class="ocs__callout">Please enable JavaScript to change your settings.</p></noscript>
  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/mpSettings.js"></script>
