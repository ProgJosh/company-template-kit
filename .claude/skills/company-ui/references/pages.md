# Pages

## Home (`design/Main.html`)
The project strip is the signature element: five buttons in a flex row, 640px tall, 8px gap. Open panel `flex: 7`, closed `flex: 1` with a dark overlay at 42% and the name running vertically. Clicking opens a panel and updates the details row below it (`aria-live="polite"`). Panel 3 starts open. Transition `flex .45s cubic-bezier(.2,.7,.2,1)`, off for reduced motion. On phones panels stack: closed 60px, open 320px.
Panels come from projects with `featured` 1 to 5.

## Services (`design/Services.html`)
Sticky list of services at the left, sections at the right. Each section: photo 460px tall, then text beside a ruled list that ends with the usual duration.

## Projects (`design/Projects.html`)
Filters plus a Photos or List switch. With "All" the photo grid uses spans 8/4, 5/7, 4/8 in that order. Any other filter uses two equal columns. List view is a real `<table>`. Keep the filter in the URL (`?service=Fit-out`).

## Project detail (`design/Project.html`, `/projects/[id]`)
Headline, full-width photo 780px, opening sentence at 34px beside the facts list, two photos of different heights, next project.

## About (`design/About.html`)
The four steps are numbered because they happen in order. People are a table, not portrait cards. Add portraits only if the client supplies real ones.

## Contact (`design/Contact.html`)
Service choice, then details. Posts to `site.formEndpoint`. Show sending, sent and failed states in place, and keep what the person typed if it fails.
