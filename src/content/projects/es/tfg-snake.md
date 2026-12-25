---
title: "Snake: búsqueda frente a aprendizaje por refuerzo"
summary: Mi TFG. Un juego de Snake usado como banco de pruebas para comparar algoritmos de búsqueda con un agente de aprendizaje por refuerzo. Se puede jugar en el navegador.
year: 2023
stack: [Python, Pygame, Stable Baselines 3, TypeScript]
repo: https://github.com/Cristianperezd/TFG-Snake
link: https://cristianperezd.github.io/TFG-Snake/
linkLabel: Jugar en el navegador
image: ../../../assets/projects/snake-web.png
imageAlt: La versión web, con Safe A* jugando y la serpiente ocupando más de la mitad del tablero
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

En 2026 volví sobre el código y añadí un cuarto agente, Safe A*. El A* original pierde cuando la serpiente se encierra a sí misma. Safe A* solo come si sigue habiendo un camino de la cabeza a la cola y, si no, espera. En 50 partidas consigue 617,52 manzanas de media, entre 602 y 622, y 622 es el tablero lleno. En la misma prueba, el A* original se queda en 78,92.

La versión web está escrita en TypeScript y también funciona en el móvil. Puedes jugar tú, ver a cualquiera de los cuatro agentes o compararlos a la vez. Unos tests automáticos comprueban que los agentes de búsqueda hacen los mismos movimientos que en Python.
