---
name: company-ui
description: Design system for the company website template. Use when building or styling any page or component (home, services, projects, project detail, about, contact).
---

# Company UI

The finished design is in `design/<Page>.html`. It is the source of truth for copy, spacing and layout.
To save tokens, find the section first (`grep -n "Latest news" design/Main.html`) and read only those lines. Never read every design file.

## Look
White space, one brand color, large photographs, hairline rules instead of cards. The project photos do the selling.

## Tokens
`brand` links, main button, footer block. `ink` text and selected filters. `mute` secondary text. `line` hairlines. `tint` the one grey band per page. `field` input borders.

## Type: Schibsted Grotesk only
| Role | Desktop | Phone | Weight, spacing |
|---|---|---|---|
| Home headline | 104 / .96 | 46 | 600, -0.04em |
| Page headline | 88 / .98 | 46 | 600, -0.04em |
| Section | 56 | 34 | 600, -0.035em |
| Row title | 38 to 42 | 34 | 600, -0.03em |
| Body | 17 to 19 / 1.5 | same | 400, `mute` |
| Smallest | 15 | same | 600 labels only |

## Layout
- Container 1440px, side padding 56px, 20px on phones. Single breakpoint at 820px.
- 12 columns, 24px gap. Uneven splits: 8/4, 5/7, 7/5. Sections 104 to 120px apart, 72px on phones.
- Photos are square-cornered and often run to the screen edge. Buttons and inputs have a 3px radius. No shadows.

## Do not
- Use cards, icons in circles, gradients, big-number stat rows, or small caps labels above headings.
- Add arrows to buttons, or color a single word of a headline.
- Use the brand color for decoration. If it is not clickable or the footer, it is not brand colored. The one exception is the quote panel on About.

Page notes: `references/pages.md`. Read only the heading you need.

## Done when
The page matches the design at 1440 and 390 wide, works by keyboard, scores 95 or higher for accessibility in Lighthouse, and `npm run build` passes.
