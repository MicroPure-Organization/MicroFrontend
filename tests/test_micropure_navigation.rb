require 'yaml'
require 'liquid'

# The MicroPure templates contain µ; read every file as UTF-8 whatever the shell's locale.
Encoding.default_external = Encoding::UTF_8

# Run with bundle exec ruby tests/test_micropure_navigation.rb.
class MicropureNavigationTest
  module UrlFilters
    def relative_url(path)
      "#{@context.registers[:baseurl]}#{path}"
    end
  end
  Liquid::Template.register_filter(UrlFilters)

  def assert_includes(html, value)
    raise "Missing #{value}" unless html.include?(value)
  end

  def refute_includes(html, value)
    raise "Unexpected #{value}" if html.include?(value)
  end

  def setup
    @root = File.expand_path('..', __dir__)
    @config = YAML.load_file(File.join(@root, '_config.yml'))
    # Tests cover the standalone nav (sidebar, Sign in inside it), not the live setting.
    @config['micropure_navigation']['placement'] = 'sidebar'
    @config['micropure_navigation'].delete('header_links')
    @config['micropure_navigation'].delete('replace_site_header')
    @template = Liquid::Template.parse(File.read(File.join(@root,
      '_projects/systems/micropure/navigation/mp-nav.html')), error_mode: :strict)
  end

  def render(baseurl = '', active = 'calendar')
    @template.render!({'site' => @config, 'include' => {'active' => active}},
      registers: {baseurl: baseurl})
  end

  def test_links_keep_baseurl_and_active_state
    html = render('/MicroFrontend')
    assert_includes html, 'href="/MicroFrontend/micropure/calendar/" aria-current="page"'
    assert_includes html, '>Partner with us</a>'
    assert_includes html, 'data-profile-url="/MicroFrontend/micropure/profile/"'
    assert_includes html, 'href="/MicroFrontend/micropure/partner/#contact">Start a conversation</a>'
    assert_includes html, 'aria-label="MicroPure Genomics"'
  end

  def test_config_changes_labels_destinations_and_kanban
    @config['micropure_navigation']['links'] = [{'title' => 'Our science', 'path' => 'science/', 'active' => 'calendar'}]
    @config['micropure_navigation']['kanban']['url'] = 'https://github.com/orgs/example/projects/1'
    html = render
    assert_includes html, 'href="/micropure/science/" aria-current="page">Our science</a>'
    assert_includes html, 'href="https://github.com/orgs/example/projects/1" target="_blank" rel="noopener noreferrer">Kanban</a>'
    refute_includes html, '>Technology</a>'
    @config['micropure_navigation']['kanban']['url'] = ''
    refute_includes render, '>Kanban</a>'
  end

  def test_top_bar_can_replace_site_header
    @config['micropure_navigation']['placement'] = 'top'
    @config['micropure_navigation']['header_links'] = [{'title' => 'About', 'path' => 'about/'}]
    refute_includes render, 'id="mp-nav-account"'
    @config['micropure_navigation']['replace_site_header'] = true
    html = render
    assert_includes html, 'mp-nav--replaces-header'
    assert_includes html, 'id="mp-nav-account"'
  end

  def test_section_sidebar_follows_config
    assert_includes render, 'data-mp-sections hidden'
    assert_includes render, 'aria-label="On this page"'
    @config['micropure_navigation']['sections']['enabled'] = false
    refute_includes render, 'data-mp-sections'
  end

  def test_site_header_shows_header_links_and_micropure_login
    header = Liquid::Template.parse(File.read(File.join(@root, '_includes/themes/minima/header.html')))
    config = YAML.load_file(File.join(@root, '_config.yml'))
    config['pages'] = [{'title' => 'Blog', 'path' => 'navigation/blog.md', 'url' => '/blog'}]
    html = header.render!({'site' => config, 'page' => {'url' => '/micropure/research/'}},
      registers: {baseurl: ''})
    links = config['micropure_navigation']['header_links']
    raise "Top bar has #{links.size} links; keep it to 5 plus Login" if links.size > 5
    assert_includes html, 'href="/micropure/research/" aria-current="page">Research</a>'
    assert_includes html, 'id="loginArea" href="/micropure/login/"'
    assert_includes html, '>Login</a>'
    # Signed in, mpNav.js shows the member's name linking here: the settings page.
    assert_includes html, 'data-profile-url="/micropure/settings/"'
    refute_includes html, '>Blog</a>'
    refute_includes html, 'assets/js/api/login.js'
    # MicroPure brand replaces the OCS logo: text mark by default, logo image once one is configured.
    config['micropure_navigation']['logo'] = ''
    html = header.render!({'site' => config, 'page' => {}}, registers: {baseurl: ''})
    assert_includes html, 'class="mp-brand__name">MicroPure</span>'
    assert_includes html, 'class="mp-brand__tagline">Genomics</span>'
    refute_includes html, '/images/logo.png'
    config['micropure_navigation']['logo'] = '/images/micropure/logo.png'
    html = header.render!({'site' => config, 'page' => {}}, registers: {baseurl: ''})
    assert_includes html, 'src="/images/micropure/logo.png" alt="MicroPure logo"'
    refute_includes html, 'mp-brand__name'
  end

  def test_member_accounts_use_the_https_backend
    config = YAML.load_file(File.join(@root, '_config.yml'))
    url = config['micropure_account_api_url']
    # Empty switches accounts off; otherwise an HTTPS origin only (credentials are sent to it).
    raise 'micropure_account_api_url must be "" or an https:// origin with no path' unless url.match?(%r{\A(https://[a-z0-9.-]+)?\z})
    # Only the configured origin is used, never a localhost fallback (no backend runs there).
    line = File.read(File.join(@root, 'assets/js/api/config.js'))[/export const micropureAccountURI = .*$/]
    raise 'config.js does not export micropureAccountURI' unless line
    refute_includes line, 'localhost'
  end

  def test_settings_page_has_account_and_every_preference_control
    page = File.read(File.join(@root, '_projects/systems/micropure/navigation/settings.md'))
    assert_includes page, 'permalink: /micropure/settings/'
    assert_includes page, 'id="mp-settings-display-name"'
    assert_includes page, '{% include projects/micropure/mp-preferences.html %}'
    panel = File.read(File.join(@root, '_projects/systems/micropure/navigation/mp-preferences.html'))
    # preferences.js reads every one of these by id and fails if one is missing.
    %w[pref-bg-color pref-text-color pref-accent-color pref-selection-color pref-font-family pref-font-size
       font-size-label pref-button-style pref-language pref-tts-voice pref-tts-rate pref-tts-pitch pref-tts-volume
       tts-rate-label tts-pitch-label tts-volume-label tts-test-btn tts-test-text save-preferences restore-styles
       preferences-status preset-themes custom-themes new-theme-name save-theme-btn
       pref-head-tracking-enabled pref-language-search].each { |id| assert_includes panel, %(id="#{id}") }
    refute_includes panel, 'id="ai-theme-form"'
    # The language menu is filled from the site engine's list: every Google Translate language.
    engine = File.read(File.join(@root, 'assets/js/user-preferences.js'))
    codes = engine[/const LANGUAGES = \{(.*?)\n  \};/m, 1].scan(/code: '([^']+)'/).flatten
    raise "Only #{codes.size} languages in user-preferences.js" if codes.size < 180
    raise 'Duplicate language codes' if codes.uniq.size != codes.size
    %w[es zh-CN haw jw mni-Mtei zu].each { |code| raise "Missing #{code}" unless codes.include?(code) }
  end

  def test_calendar_data_is_valid
    entries = YAML.load_file(File.join(@root, '_data/micropure/calendar.yml'))['entries']
    raise 'No calendar entries' if entries.empty?
    entries.each do |entry|
      raise "Bad date #{entry['date'].inspect}" unless entry['date'].to_s.match?(/\A\d{4}-\d{2}-\d{2}\z/)
      raise "Untitled entry on #{entry['date']}" if entry['title'].to_s.strip.empty?
      raise "Unknown type #{entry['type']}" unless %w[Funding Company Press Event].include?(entry['type'])
    end
  end

  # The redesign is OCS grammar styled only with Sass: no CSS files, no inline styles, every page on
  # an ocs__container of ocs__card, and literal colors only in the documented brand-panel files.
  def test_pages_use_ocs_grammar_and_sass_only
    project = File.join(@root, '_projects/systems/micropure')
    css = Dir.glob(File.join(project, '**/*.css'))
    raise "Plain CSS files: #{css.join(', ')}" unless css.empty?
    pages = Dir.glob(File.join(project, '{index.md,navigation/*.{md,html}}'))
    pages.each do |path|
      html = File.read(path)
      name = path.sub("#{project}/", '')
      raise "#{name} has an inline style attribute" if html.match?(/\sstyle=/)
      raise "#{name} has a <style> block" if html.include?('<style')
      next unless path.end_with?('.md')
      assert_includes html, '<div class="ocs__container mp-app'
      assert_includes html, 'class="ocs__card'
    end
    # Scripts hand Sass values only through CSS variables (style.setProperty('--name', ...)).
    # The one exception clears the top offset Google Translate's banner leaves on <body>.
    Dir.glob(File.join(project, 'js/*.js')).each do |path|
      File.readlines(path).each_with_index do |line, index|
        next if line.include?("document.body.style.top = ''")
        bad = line.match?(/style=|cssText/) || (line.include?('.style.') && !line.match?(/\.style\.setProperty\((name|'--)/))
        raise "#{File.basename(path)}:#{index + 1} styles an element from script; put the rule in sass/" if bad
      end
    end
    brand_panel_files = %w[_tokens.scss _home.scss _chrome.scss _theme-bridge.scss]
    Dir.glob(File.join(project, 'sass/*.scss')).each do |path|
      next if brand_panel_files.include?(File.basename(path))
      literal = File.read(path)[/#\h{3,6}\b|rgba?\(/]
      raise "#{File.basename(path)} uses a literal color (#{literal}); use the preference tokens" if literal
    end
  end

  # SEO baseline: every page has its own title and description, account pages stay out of search,
  # the home page carries the share image and Organization data, and robots.txt points at the sitemap.
  def test_seo_baseline
    config = YAML.load_file(File.join(@root, '_config.yml'))
    raise 'site title must name MicroPure' unless config['title'] == 'MicroPure Genomics'
    raise 'site url must be an absolute origin with no trailing slash' unless config['url'].to_s.match?(%r{\Ahttps://[^/]+\z})
    project = File.join(@root, '_projects/systems/micropure')
    Dir.glob(File.join(project, '{index.md,navigation/*.md}')).each do |path|
      front = YAML.safe_load(File.read(path)[/\A---\n(.*?)\n---/m, 1])
      name = File.basename(path)
      raise "#{name} needs a title" if front['title'].to_s.strip.empty?
      raise "#{name} needs a description of 50+ characters" if front['description'].to_s.length < 50
      account = %w[login.md signup.md profile.md settings.md].include?(name)
      raise "#{name}: account pages must be noindex, public pages must not" unless account == (front['noindex'] == true)
    end
    home = File.read(File.join(project, 'index.md'))
    assert_includes home, 'image: /images/projects/micropure/social-card.jpg'
    assert_includes home, '{% include projects/micropure/mp-organization-ld.html %}'
    raise 'Missing the share image' unless File.exist?(File.join(project, 'images/social-card.jpg'))
    assert_includes File.read(File.join(@root, '_includes/head-custom.html')), '<meta name="robots" content="noindex">'
    assert_includes File.read(File.join(@root, 'robots.txt')), 'Sitemap: {{ "/sitemap.xml" | absolute_url }}'
    assert_includes File.read(File.join(@root, 'sitemap.xml')), 'unless doc.noindex'
    # HTML lang must be a language code ("en"), not a locale ("en_US").
    raise "lang must be 'en' (got #{config['lang'].inspect})" unless config['lang'] == 'en'
    # Only MicroPure pages are indexed; the template pages get noindex.
    seo = config['micropure_seo']
    raise 'micropure_seo.index_only_micropure must be on' unless seo && seo['index_only_micropure'] == true
    head = File.read(File.join(@root, '_includes/head-custom.html'))
    assert_includes head, 'unless page.url contains "/micropure/"'
    %w[favicon favicon_png apple_touch_icon].each do |key|
      file = File.join(project, 'images', File.basename(seo[key].to_s))
      raise "Missing #{key} (#{seo[key]})" unless File.exist?(file)
    end
    # Rich results (breadcrumbs, video, people, papers, events) come from one include in the footer.
    assert_includes File.read(File.join(project, 'navigation/mp-footer.html')), 'mp-structured-data.html'
    data = File.read(File.join(project, 'navigation/mp-structured-data.html'))
    %w[BreadcrumbList VideoObject Person ScholarlyArticle Event].each { |type| assert_includes data, %("@type": "#{type}") }
  end

  def test_placement_switches_between_sidebar_and_top_bar
    assert_includes render, '<nav class="mp-nav mp-nav--sidebar"'
    @config['micropure_navigation']['placement'] = 'top'
    html = render
    assert_includes html, '<nav class="mp-nav" aria-label'
    refute_includes html, 'mp-nav--sidebar'
    @config['micropure_navigation']['placement'] = 'header'
    refute_includes render, '<nav class="mp-nav'
  end
end

%w[test_links_keep_baseurl_and_active_state test_config_changes_labels_destinations_and_kanban
   test_placement_switches_between_sidebar_and_top_bar test_top_bar_can_replace_site_header
   test_section_sidebar_follows_config test_site_header_shows_header_links_and_micropure_login
   test_member_accounts_use_the_https_backend test_settings_page_has_account_and_every_preference_control
   test_calendar_data_is_valid test_pages_use_ocs_grammar_and_sass_only test_seo_baseline].each do |name|
  test = MicropureNavigationTest.new
  test.setup
  test.public_send(name)
  puts "PASS #{name}"
end
