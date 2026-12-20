# Changelog

All notable changes to joelgashaw.vercel.app. Newest first. Each entry lists the
commits that made the change.

## 2026-12-20

### Search and sharing
- Added a descriptive page title and meta description, a canonical URL pointing at
  joelgashaw.vercel.app, Open Graph and Twitter tags, Person structured data that
  links LinkedIn and GitHub, `robots.txt`, `sitemap.xml` and a "JG" favicon. (`9463e01`)
- Replaced the share image with a clean name banner, `og-image.jpg`. (`30edce2`)

### Front page
- Added LinkedIn and Resume buttons next to GitHub. The resume opens
  `Joel_Gashaw_Resume.pdf`. (`230f4e2`, `d256527`)
- Links to other sites and to the PDFs now open in a new tab. In-page links and the
  email link still open in place. (`d109ea0`)
- Removed the graduation progress tracker. (`b3678b1`)
- Added the startup intro: the name decrypts letter by letter, a blue line draws
  under it, and the page opens along the line. It plays once per visit, any click or
  key skips it, and a footer button replays it. It is off for reduced-motion
  visitors. (`4a03f09`)
- Added light and dark mode with a toggle. Light is the default and the visitor's
  pick is remembered in their browser. Added a one-time tip about the toggle and a
  confirmation message when the choice is saved. (`4a03f09`)

### Manchester United features
- Hovering or tapping the name shows the days since United last won. (`c37775b`)
- Typing or tapping "ggmu" turns the accent United red, then shows confetti, a
  drizzle or rain, depending on the last result. (`c37775b`)
- Added the "Update United results" GitHub Action. Every 3 hours it reads United's
  final scores from ESPN's public feeds and updates `united.json`. Live and
  postponed matches are ignored, and a failed fetch leaves the file unchanged.
  (`c37775b`, `d9f3687`)
- Commits from `united-bot` are the Action saving new results.

### About
- Rewrote About as short one-line facts, with links into the site. (`312720d`)
- Made it more personal: CS Careers social media chair, African Student Association
  and hobbies, plus a link to the VT Hacks LinkedIn post. (`e7a14d9`)
- Added a Manchester United line with a "ggmu" button, and changed hobbies to
  lifting, basketball and cars. (`85b546a`, `ef7d69c`)
- Removed the age. The class year (freshman, sophomore, junior, senior) now updates
  itself every August 1, and switches to "graduated" after May 15, 2030.
  (`69c4140`, `f60dea4`, `1d9430f`)

### Projects and experience
- Renamed Work to Projects and listed projects newest first. (`5974892`, `93221f0`)
- Removed the customer service job from Experience. (`6881117`)

## 2026-11-18
- Replaced the earlier site with the new portfolio: about, projects, writing,
  experience, credentials, now and contact sections, the visit audit panel, and the
  calculus paper PDF. (`4098140`)
- Added the Vercel config and README. (`cf43eac`)
- Rewrote the About section. (`ec44c7f`)

## Before 2026-11-18
- The original site, kept in this repo's history. (`d1f5112` to `2313c2d`)
