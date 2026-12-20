---
name: company-rebrand
description: Turns the company template into a new client's website. Use when the user names a new client, or asks to change brand color, logo, copy or project photos.
---

# Rebrand for a client

## Ask once, in one message
1. Company name, what they do in one sentence, where they work
2. Logo as SVG, brand color
3. Three to five services, with what is included
4. Five or more projects, products or branches, each with one large photo
5. Phone, email, address, opening hours

If something is missing, leave `[NEEDED: opening hours]` in the content. Never invent clients, licences, numbers, quotes or reviews for a real company.

## Steps
1. Edit `src/site.config.ts`.
2. Check the brand color against white. Below 4.5:1, darken it until it passes and tell the user the new hex.
3. Replace the logo in the header and footer.
4. Replace `src/content/projects/*.md` and the photos. Photos at least 2000px wide, landscape. Replace `src/content/news/*.md` with the client's news, or delete them to hide the section.
5. Rename "Projects" if it does not fit: Branches for clinics, Network for logistics, Customers for software. Change the nav label, the page title and the route together.
6. Rewrite headlines. Pattern: what they do, for whom, in under eight words, ending in a full stop. No "solutions", "excellence" or "welcome to".
7. Delete sections the client has no material for. A shorter page beats filler.

## Check
`grep -rn -iE "aranda|tessera|laurel|\[NEEDED" src` returns only the gaps you reported. Then `npm run build`.

`design/Rebrand.html` shows the same template as a trucking company, a clinic group and a software company.
