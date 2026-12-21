---
title: Pulsepad
summary: Turns a spare phone into a live PC monitor with touch buttons for Windows actions. Runs on your own network, and the phone only needs a browser.
year: 2026
stack: [TypeScript, Node.js, WebSocket, "C#"]
repo: https://github.com/Cristianperezd/pulsepad
image: ../../../assets/projects/pulsepad.png
imageAlt: Pulsepad on a phone-sized screen, with CPU, GPU, memory and network graphs above three buttons for play/pause, mute and calculator
order: 3
---

Pulsepad keeps CPU and GPU load and temperatures in view without taking up space on the monitor. It runs on the PC and shows a QR code; the phone that scans it becomes the panel.

- **Live metrics.** CPU, GPU, memory, network and disk, with the last 60 samples as a graph.
- **Buttons.** Media keys, shortcuts, apps, commands or links, defined in a JSON file on the PC.
- **Temperatures.** A small C# reader built on LibreHardwareMonitor. Sensors that need administrator rights run in a separate elevated process that only sends readings; the server keeps normal permissions.

A page that can launch programs on your PC needs limits. The server only accepts devices on the same subnet that hold the pairing token, which changes on every restart. The phone sends an action's ID and never a command, so it can only trigger what is already in the PC's configuration. Traffic is plain HTTP, so it is meant for a home network you trust.

Windows 11 is the main target; Linux and macOS support is experimental. The layout is tested in Chromium at phone sizes, and testing on real phones is still pending.
