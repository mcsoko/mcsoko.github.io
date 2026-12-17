source "https://rubygems.org"

# ---------------------------------------------------------------------------
# Local development dependencies for mcsoko.com
#
# Production is built by GitHub Pages' built-in Jekyll (3.10.x at time of
# writing), which ignores this Gemfile and uses its own pinned versions.
# The site is therefore written against the GitHub Pages plugin allowlist and
# avoids Jekyll 4-only Liquid features, so local and production output match.
#
#   bundle install
#   bundle exec jekyll serve --livereload
#
# To build locally against the exact GitHub Pages toolchain instead, swap the
# two gems below for:  gem "github-pages", group: :jekyll_plugins
# ---------------------------------------------------------------------------

gem "jekyll", "~> 4.3.4"

group :jekyll_plugins do
  gem "jekyll-sitemap", "~> 1.4"
end

# Windows and JRuby do not include zoneinfo files.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance booster for watching directories on Windows.
gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]

gem "http_parser.rb", "~> 0.6.0", :platforms => [:jruby]
