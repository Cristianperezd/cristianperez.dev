---
title: Año arriba, año abajo
summary: Music quiz for a TV and up to 20 phones. Songs start with only the rhythm, and the sooner you guess, the more points you get. In Spanish.
year: 2026
kind: lab
stack: [JavaScript, Cloudflare Workers, Durable Objects, WebSocket]
link: https://canciones.cristianperez.dev
linkLabel: Play
order: 1
---

One person creates a room and the others join from their phones with a code or a QR. Each song plays in three steps: drums and bass, everything except the vocals, and the full song. A second mode asks players to place songs on a timeline by year.

Each room is a Cloudflare Durable Object that keeps the state of the match and talks to every device over a WebSocket. The songs are 30-second previews streamed from Apple. The browser applies a small mask, computed beforehand with Demucs, to leave out the vocals or keep only the rhythm.
