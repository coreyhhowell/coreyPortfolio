---
title: Ad fugiat aute sunt consectetur aute magna consequat elit fugiat ullamco amet.
summary: Cillum do ipsum mollit do veniam do mollit consectetur laboris quis ipsum magna veniam.
role: UX Design, 
date: 2026-4-8
tags: [Data Visualization, React, Mapbox]
repo: https://github.com/your-username/northwind-atlas
featured: true
draft: false
---

Northwind's dispatch team was running routes from a paper board and a radio. Atlas gives them a live map instead, but the real work was deciding what _not_ to show.

Early versions tried to surface every signal — speed, fuel, delay risk, customer notes — at once, and dispatchers said it felt like staring at a cockpit. I cut the default view down to position, route, and a single delay indicator, with everything else available on click.

**Notable details**

- Custom marker clustering so the map stays legible at fleet scale
- A keyboard-first command palette for dispatchers who don't want to touch the mouse
- Offline-tolerant state, since depot wifi drops constantly

Built with React and Mapbox GL, with a small Node service translating raw GPS pings into the simplified events the frontend actually needs.
<p class="codepen" data-theme-id="dark" data-height="551" data-pen-title="Plant Point Cloud Morphing Idea Three.JS" data-preview="true" data-default-tab="html,result" data-slug-hash="ByNKdQQ" data-user="halfapimpcreamcorn" style="height: 551px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/halfapimpcreamcorn/pen/ByNKdQQ">
  Plant Point Cloud Morphing Idea Three.JS</a> by Corey Howell (<a href="https://codepen.io/halfapimpcreamcorn">@halfapimpcreamcorn</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://public.codepenassets.com/embed/index.js"></script>