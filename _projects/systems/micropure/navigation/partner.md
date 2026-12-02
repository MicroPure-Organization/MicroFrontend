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
<!-- OCS grammar: ocs__nav-grid of ocs__nav-card, ocs__card, ocs__entity-list, ocs__keypoints.
     The form's field layout is the one project style (sass/_forms.scss). -->
<div class="ocs__container mp-app">
  {% include projects/micropure/mp-nav.html active="partner" %}
  {% include projects/micropure/mp-banner.html panel="partner" eyebrow="Work with us" title="What can we build together?" lead="MicroPure welcomes conversations about research collaborations, pilot projects, and funding." %}

  <!-- One path per audience (findings: Audience Paths); each preselects the form's topic. -->
  <section class="ocs__card" id="paths">
    <h2 class="ocs__section-title">Ways to work together</h2>
    <div class="ocs__nav-grid ocs__nav-grid--in-card">
      <a class="ocs__nav-card" href="#contact" data-topic="Research Collaboration">
        <span class="ocs__nav-card-kicker">Labs</span>
        <span class="ocs__nav-card-title">Research collaboration</span>
        <span class="ocs__text">For labs working on sample preparation, long-read sequencing, or microfluidics who want to explore EHP together.</span>
        <span class="ocs__nav-card-cta">Talk research →</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Pilot Project">
        <span class="ocs__nav-card-kicker">Teams</span>
        <span class="ocs__nav-card-title">Pilot project</span>
        <span class="ocs__text">For teams with a sample-prep challenge who want to test what a beadless, gel-free approach could do.</span>
        <span class="ocs__nav-card-cta">Propose a pilot →</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Funding &amp; Investment">
        <span class="ocs__nav-card-kicker">Funders</span>
        <span class="ocs__nav-card-title">Funding &amp; investment</span>
        <span class="ocs__text">For funders and investors interested in the next chapter of genomic sample preparation.</span>
        <span class="ocs__nav-card-cta">Discuss funding →</span>
      </a>
      <a class="ocs__nav-card" href="#contact" data-topic="Press Inquiry">
        <span class="ocs__nav-card-kicker">Media</span>
        <span class="ocs__nav-card-title">Press</span>
        <span class="ocs__text">For journalists and editors covering MicroPure, µPrep, or genomics tools.</span>
        <span class="ocs__nav-card-cta">Press inquiry →</span>
      </a>
    </div>
  </section>

  <section class="ocs__card" id="contact">
    <h2 class="ocs__section-title">Start a conversation</h2>
    <p class="ocs__text">Tell the team about your research, your sample-prep challenge, or the partnership you have in mind. This form opens a draft in your own email app; nothing is sent or stored by this website.</p>
    <form id="mp-contact" class="mp-form" data-to="rmontes@micropuregenomics.com">
      <label for="mp-contact-name">Your name
        <input id="mp-contact-name" name="name" autocomplete="name" required maxlength="100">
      </label>
      <label for="mp-contact-email">Work email
        <input id="mp-contact-email" name="email" type="email" autocomplete="email" required maxlength="200">
      </label>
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
      <label for="mp-contact-message">Your message
        <textarea id="mp-contact-message" name="message" required maxlength="3000"></textarea>
      </label>
      <button class="ocs__btn alert-yellow fill" type="submit">Prepare email</button>
      <p class="ocs__text" data-form-status role="status" aria-live="polite"></p>
    </form>
  </section>

  <section class="ocs__card" id="reach">
    <h2 class="ocs__section-title">Other ways to reach us</h2>
    <ul class="ocs__entity-list">
      <li><strong>Research &amp; business inquiries</strong>: <a href="mailto:rmontes@micropuregenomics.com">rmontes@micropuregenomics.com</a></li>
      <li><strong>Follow the company</strong>: <a href="https://www.linkedin.com/company/micropuregenomics/" target="_blank" rel="noopener noreferrer">MicroPure on LinkedIn</a></li>
    </ul>
    <h3 class="ocs__section-title">What happens next</h3>
    <div class="ocs__keypoints">
      <div class="ocs__keypoint"><span class="ocs__check">1</span><span>Your email app opens with your message filled in.</span></div>
      <div class="ocs__keypoint"><span class="ocs__check">2</span><span>You review it and press send.</span></div>
      <div class="ocs__keypoint"><span class="ocs__check">3</span><span>The MicroPure team replies from their own inbox.</span></div>
    </div>
  </section>

  {% include projects/micropure/mp-footer.html %}
</div>
<script type="module" src="{{ site.baseurl }}/assets/js/projects/micropure/contactForm.js"></script>
