# Design notes

Research and decisions for Muhammad Umair's portfolio. The goal is an evidence-first portfolio for AI/ML roles, AI training and evaluation work, and freelance projects.

## Reference review

### Marcos Saade

What it does well:
- Case studies open with role, stack, context, and the outcome.
- Measured results appear before the long write-up.
- Write-ups include what did not work.
- The contact CTA is direct.

What to borrow:
- A compact facts block under each case-study headline.
- Outcome-first copy.
- Honest limitations.
- A direct email CTA.

What to avoid:
- Client-side-only rendering. The page returned no readable content without JavaScript.
- Long case studies without visual or scannable anchors.

### Nikita Kumari

What it does well:
- Every project exposes Live Demo, GitHub, and Project Story.
- Metric badges are specific.
- Projects are filterable by category.
- The technical arsenal is grouped by discipline.

What to borrow:
- The three-link project pattern.
- Specific metric badges.
- Category filters.
- Grouped skills with proof links.

What to avoid:
- Emoji buttons and decorative labels.
- A client-only loading shell.
- Stock Unsplash imagery.
- Placeholder demo URLs.
- Generic blue gradients.

### Shaun Lin

What it does well:
- Metric tiles and a problem statement open case studies.
- Pipelines are drawn in stages.
- Timeline entries carry impact numbers.

What to borrow:
- Problem-first case studies.
- Metric tiles.
- Stage diagrams.
- Evidence-led experience entries.

What to avoid:
- Emoji navigation labels.
- Dense rows of multi-colour tags.
- Excessively long pages.

### Harrison Jansma

What it does well:
- Projects are filterable by type.
- Live demos are prominent.
- Skills link directly to the work that proves them.
- Systems are explained in production terms.

What to borrow:
- Skill-to-proof links.
- Live-demo prominence.
- Concise positioning.
- A clear "what I work on" section.

What to avoid:
- Decorative numbered section markers.
- Heavy visual treatments that compete with the content.

## Cross-site takeaway

Every project must answer five questions: What was the problem? What did you do? What happened? Can I try it? Can I read the code? Claims must be checkable.

## Design direction

The concept is an engineering lab report, not a portfolio template. Calm, precise, confident. One memorable element only: the hero's Pulse model-evidence panel. Everything else stays quiet.

Rules:
- Left-aligned, 12-column grid, maximum width 1100px.
- Desktop sections use a two-column title/content pattern. Mobile is one column.
- No grid of identical rounded cards.
- No gradients, glassmorphism, stock illustrations, emoji decoration, progress bars, or ALL-CAPS eyebrow labels.
- Sentence case throughout. Do not accent a single word in a headline.
- Use evidence, not adjectives.
- Label gaps honestly. Never invent numbers, clients, or testimonials.

## Design tokens

### Colour

```css
:root {
  --bg: #f5f7fb;
  --surface: #ffffff;
  --border: #d9e0ea;
  --border-strong: #7c8aa0;
  --text: #0f1b2d;
  --muted: #53627a;
  --accent: #2a56e8;
  --positive: #0b7d5c;
  --danger: #b42318;
}

.dark {
  --bg: #0b1220;
  --surface: #121b2e;
  --border: #22304a;
  --border-strong: #556b94;
  --text: #e6ecf5;
  --muted: #93a4bf;
  --accent: #5b8cff;
  --positive: #2dd4bf;
  --danger: #ff9aa8;
}
```

Contrast checks:

| Pair | Ratio | Verdict |
| --- | ---: | --- |
| Dark text / background | 15.76 | AAA |
| Dark muted / background | 7.40 | AAA |
| Dark accent / background | 5.92 | AA |
| Dark positive / background | 10.06 | AAA |
| Light text / background | 16.12 | AAA |
| Light muted / background | 5.77 | AA |
| Light accent / background | 5.45 | AA |
| Light positive / background | 4.77 | AA |
| White / light accent | 5.84 | AA |
| Dark border-strong / surface | 3.21 | UI pass |
| Light border-strong / white | 3.50 | UI pass |
| Light danger / background | 6.13 | AA |
| Dark danger / background | 9.31 | AAA |

Decorative borders are intentionally subtle. Interactive boundaries use `--border-strong`. Focus rings use the accent with a 2px offset.

### Typography

- Headings: Bricolage Grotesque from Google Fonts via `next/font`.
- Body: Public Sans from Google Fonts via `next/font`.
- Two families only.
- Metrics use tabular numerals.

Scale: 12, 14, 16, 17, 18, 20, 24, 30, 38, 48, 60px. Body text is 17px with 1.65 line height and a 62-68ch measure. Headings use 1.1-1.2 line height and -0.02em tracking. The hero uses `clamp()`.

### Spacing and layout

- 4px spacing base.
- Section padding: 48px mobile, 64px tablet, 96px desktop.
- 12-column grid, 24px gutter, 1100px maximum width.
- Page padding: 24px mobile, 40px tablet.
- Radii: 4px tags, 6px controls, 8px panels.
- No shadows. Focus rings are the only glow-like treatment.
- Buttons are at least 44px tall.
- Tags use 12px text and sentence case.

### Motion

- Hero bars animate once over 700ms with an 80ms stagger.
- Hover and focus transitions are 150ms.
- Accordions use 240ms.
- `prefers-reduced-motion` shows the final state immediately.
- No scroll-triggered fade-ins.

## Page structure

- `/` home
- `/projects` index
- `/projects/[slug]` case studies
- `/about`
- `/experience`
- `/skills`
- `/services`
- `/resume`
- `/contact`
- 404
- `sitemap.xml`
- `robots.txt`

Header navigation: Projects, Skills, Experience, About, Services, Contact, theme toggle.

Footer: navigation, email, LinkedIn, GitHub, copyright. No phone number.

## Content decisions

- Pulse uses the verified notebook numbers: RF R-squared 0.878, LR R-squared 0.740, MAE 0.347, tuned R-squared 0.865. No RMSE is shown because none was found in the saved notebook.
- Credit Risk is not published from the buggy threshold run. The threshold selection is fixed and rerun before the case study numbers are finalized. SHAP is described as notebook analysis unless it is added to the API.
- SQL describes the repository facts: four analyses (Amazon, SuperStore, Zomato, Online Bookstore) and 80 queries.
- The resume PDF is generated from verified site content and reviewed before deployment. It contains no phone number.
- The contact form uses Formspree when `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is set and falls back to a prefilled mailto link otherwise.
- Project dates use 2026 or 2026-present unless exact months are supplied.
- The site uses an MU monogram until a headshot is supplied.

## Accessibility and performance

- Skip link, semantic landmarks, and heading order.
- Visible focus, 44px targets, keyboard-operable menu, filters, accordion, and form.
- Native `<dialog>` mobile menu with focus return.
- Form labels, inline errors, live status, and a honeypot.
- Alt text for every image. Diagrams include a title, description, and a visually hidden ordered list.
- Reduced-motion support.
- AA contrast in both themes.
- Server components by default. Client islands only for theme, menu, hero bars, filters, accordion, and form.
- No chart library. SVG and CSS only.
- `next/image` with local images and explicit dimensions.
- Two font families with `display: swap`.
- No analytics or third-party scripts.
- Lighthouse target: 95+ mobile for home and the Pulse case study.
