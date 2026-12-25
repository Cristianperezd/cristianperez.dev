---
title: "Snake: search vs. reinforcement learning"
summary: My bachelor's thesis. A Snake game used as a testbed to compare search algorithms with a reinforcement learning agent. Playable in the browser.
year: 2023
stack: [Python, Pygame, Stable Baselines 3, TypeScript]
repo: https://github.com/Cristianperezd/TFG-Snake
link: https://cristianperezd.github.io/TFG-Snake/
linkLabel: Play in the browser
image: ../../../assets/projects/snake-web.png
imageAlt: The browser version, with Safe A* playing and the snake filling more than half of the board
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

I came back to the code in 2026 and added a fourth agent, Safe A*. The original A* loses when the snake closes itself in. Safe A* only eats if there is still a way from the head to the tail, and waits otherwise. Over 50 games it averages 617.52 apples, between 602 and 622, and 622 is a full board. In the same test the original A* averages 78.92.

The browser version is written in TypeScript and also works on phones. You can play yourself, watch any of the four agents or compare them side by side. Automated tests check that the search agents make the same moves as in Python.
