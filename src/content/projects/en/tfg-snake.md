---
title: "Snake: search vs. reinforcement learning"
summary: My bachelor's thesis. A Snake game used as a testbed to compare A* and greedy best-first search with a PPO agent. Playable in the browser.
year: 2023
stack: [Python, Pygame, Stable Baselines 3, Pyodide]
repo: https://github.com/Cristianperezd/TFG-Snake
link: https://cristianperezd.github.io/TFG-Snake/
linkLabel: Play in the browser
image: ../../../assets/projects/snake-astar.gif
imageAlt: The A* agent playing Snake, with its planned path drawn on the board
order: 4
---

Bachelor's thesis in Computer Engineering at the Universitat Autònoma de Barcelona. Each agent played 50 games on a 25×25 board:

| Agent | Mean score | Min – max |
|---|---:|---:|
| A* | 78.34 | 36 – 136 |
| GBFS | 42.94 | 23 – 72 |
| PPO, cumulative reward | 20.90 | 3 – 42 |
| PPO, constant reward | 11.54 | 1 – 33 |

What I took from it: reward design mattered more than the algorithm. With a constant reward the PPO agent learned to eat once and then circle forever. And with only a 9-value view of its surroundings, it couldn't plan long paths the way A* does.

I've since revisited the code: regression tests replay games against traces from the original thesis, and the search agents run in the browser through Pyodide.
