# Company website template

1. Unzip, open the folder in a terminal, run `npm install`, then `npm run dev`. Needs Node 22.23.4 or newer.
2. Open Claude Code (or OpenCode) in this folder. Both read the same `AGENTS.md` and `.claude/skills`.
3. First prompt: `Build the Home page from design/Main.html using the company-ui skill.`
4. One page per session. Start a new session (`/clear`) between pages.
5. New client: `Rebrand this for a new client` starts the company-rebrand skill.

Publish: install wrangler once (`npm i -g wrangler`), run `wrangler login`, then `npm run deploy`. Settings are in `wrangler.jsonc`.

`design/` shows every screen in a normal browser. The photos are original 3D renders; replace them with the client's own.
