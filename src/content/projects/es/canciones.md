---
title: Año arriba, año abajo
summary: Juego musical para una tele y hasta 20 móviles. Las canciones empiezan solo con el ritmo y, cuanto antes las adivinas, más puntos dan.
year: 2026
kind: lab
stack: [JavaScript, Cloudflare Workers, Durable Objects, WebSocket]
link: https://canciones.cristianperez.dev
linkLabel: Jugar
order: 1
---

Una persona crea la sala y el resto entra desde el móvil con un código o un QR. Cada canción suena en tres pasos: batería y bajo, todo menos la voz, y la canción completa. Hay un segundo modo en el que se colocan las canciones por año en una línea del tiempo.

Cada sala es un Durable Object de Cloudflare que guarda el estado de la partida y habla con todos los dispositivos por WebSocket. Las canciones son fragmentos de 30 segundos que sirve Apple. El navegador les aplica una pequeña máscara, calculada antes con Demucs, para quitar la voz o dejar solo el ritmo.
