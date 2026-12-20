# Company website template

A clean corporate site that gets rebranded for each client. Pages: home, services, projects, project detail, about, contact, news story.

## Stack
TypeScript, Astro 7, Tailwind 4. Fully static, no database, no framework JavaScript. Hosted as static files on Cloudflare.

## Commands
- `npm run dev` start, `npm run build` type check and build, `npm run deploy` publish

## Rules
- Anything that changes per client goes in `src/site.config.ts` or `src/content`. Never hard-code a name, phone number, color or headline in a page.
- Use the `brand` color through the Tailwind class, never a hex value in markup.
- Interactions are small `<script>` tags in the component. Do not add React.
- Images go through `astro:assets` so they are resized at build time.
- Build one page per session. Do not add libraries without asking.

## Skills
- `company-ui`: building or styling any page
- `company-rebrand`: turning the template into a new client's site
