---
title: "Snake: búsqueda frente a aprendizaje por refuerzo"
summary: Mi TFG. Un juego de Snake usado como banco de pruebas para comparar A* y búsqueda voraz con un agente PPO. Se puede jugar en el navegador.
year: 2023
stack: [Python, Pygame, Stable Baselines 3, Pyodide]
repo: https://github.com/Cristianperezd/TFG-Snake
link: https://cristianperezd.github.io/TFG-Snake/
linkLabel: Jugar en el navegador
image: ../../../assets/projects/snake-astar.gif
imageAlt: El agente A* jugando a Snake, con su camino planificado dibujado sobre el tablero
order: 4
---

Trabajo de Fin de Grado de Ingeniería Informática en la Universitat Autònoma de Barcelona. Cada agente jugó 50 partidas en un tablero de 25×25:

| Agente | Puntuación media | Mín. – máx. |
|---|---:|---:|
| A* | 78,34 | 36 – 136 |
| GBFS | 42,94 | 23 – 72 |
| PPO, recompensa acumulada | 20,90 | 3 – 42 |
| PPO, recompensa constante | 11,54 | 1 – 33 |

Lo que me llevé: el diseño de la recompensa importó más que el algoritmo. Con una recompensa constante, el agente PPO aprendió a comer una vez y luego dar vueltas para siempre. Y con solo 9 valores para ver lo que tiene alrededor, no podía planificar caminos largos como hace A*.

Desde entonces he vuelto sobre el código: unos tests de regresión reproducen partidas y las comparan con trazas del TFG original, y los agentes de búsqueda funcionan en el navegador gracias a Pyodide.
