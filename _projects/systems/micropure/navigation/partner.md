---
layout: opencs
title: Partner with us
description: Research collaborations, pilot projects, and funding partnerships with MicroPure Genomics, and a form that drafts your email to the team.
permalink: /micropure/partner/
hide: true
# Capstone category gives the full-width layout (capstone-page), like the home page.
categories: [Capstone]
---

<!-- markdownlint-disable MD033 -->
<!-- OCS grammar: ocs__nav-grid of ocs__nav-card, ocs__card.
     The form's field layout is the one project style (sass/_forms.scss). -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="partner" %}
  {% include projects/micropure/mp-banner.html panel="partner" eyebrow="Work with us" title="What can we build together?" lead="MicroPure welcomes conversations about research collaborations, pilot projects, and funding." %}

  <!-- One path per audience (findings: Audience Paths); each preselects the form's topic.
       The sidebar ("On this page") uses each heading's one-word data-section-label. -->
  <section class="ocs__card" id="paths">
    <h2 class="ocs__section-title" data-section-label="Options">Ways to work together</h2>
    <div class="ocs__nav-grid ocs__nav-grid--in-card mp-partner-paths">
      <a class="ocs__nav-card" href="#contact" data-topic="Research Collaboration">
        <span class="ocs__nav-card-title">Research collaboration</span>
        <span class="ocs__text">Labs exploring EHP for sample prep, long-read sequencing, or microfluidics.</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Pilot Project">
        <span class="ocs__nav-card-title">Pilot project</span>
        <span class="ocs__text">Teams with a sample-prep challenge to test beadless, gel-free prep on.</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Funding &amp; Investment">
        <span class="ocs__nav-card-title">Funding &amp; investment</span>
        <span class="ocs__text">Funders and investors in the next chapter of genomic sample prep.</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Press Inquiry">
        <span class="ocs__nav-card-title">Press</span>
        <span class="ocs__text">Journalists covering MicroPure, µPrep, or genomics tools.</span>
      </a>
    </div>
  </section>

  <section class="ocs__card" id="contact">
    <h2 class="ocs__section-title" data-section-label="Contact">Start a conversation</h2>
    <p class="ocs__text">The form opens a draft in your own email app for you to review and send. Nothing is sent or stored by this website.</p>
    <form id="mp-contact" class="mp-form mp-form--wide" data-to="rmontes@micropuregenomics.com">
      <div class="mp-form__row">
        <label for="mp-contact-name">Your name
          <input id="mp-contact-name" name="name" autocomplete="name" required maxlength="100">
        </label>
        <label for="mp-contact-email">Work email
          <input id="mp-contact-email" name="email" type="email" autocomplete="email" required maxlength="200">
        </label>
      </div>
      <div class="mp-form__row">
        <label for="mp-contact-org">Organization (optional)
          <input id="mp-contact-org" name="organization" autocomplete="organization" maxlength="150">
        </label>
        <label for="mp-contact-topic">I'm interested in
          <select id="mp-contact-topic" name="topic" required>
            <option>Research Collaboration</option>
            <option>Pilot Project</option>
            <option>Funding &amp; Investment</option>
            <option>Press Inquiry</option>
            <option>General Inquiry</option>
          </select>
        </label>
      </div>
      <label for="mp-contact-message">Your message
        <textarea id="mp-contact-message" name="message" required maxlength="3000"></textarea>
      </label>
      <button class="ocs__btn alert-yellow fill" type="submit">Prepare email</button>
      <p class="ocs__text" data-form-status role="status" aria-live="polite"></p>
    </form>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/contactForm.js"></script>
