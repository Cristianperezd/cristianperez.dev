---
title: REM83 LED
summary: Open-source RGB lighting control for the REM83 keyboard. Writes to the keyboard's own memory over USB HID, with no vendor software or background service.
year: 2026
stack: [Rust, USB HID, reverse engineering]
repo: https://github.com/Cristianperezd/rem83-led
link: https://github.com/Cristianperezd/rem83-led/releases/latest
linkLabel: Download
image: ../../../assets/projects/rem83-led.png
imageAlt: REM83 LED window with a rainbow preview of the keyboard, saved profiles and a grid of lighting effects
order: 2
---

The keyboard's lighting protocol is undocumented, and the same USB ID is reused by other keyboards with incompatible firmware: writing the wrong block to them has bricked devices. So most of the work went into writing safely.

1. **Device check.** The HID descriptors must match exactly before anything is sent.
2. **Read-modify-write.** The current configuration block is read and only the known effect, brightness, speed and color bytes are changed.
3. **Firmware check.** The block must contain the `5A A5` marker at the expected offset, or nothing is written.
4. **Backup first.** The original block is saved before the first write and never overwritten.

21 effects in the keyboard's seven colors or rainbow, profiles to switch between setups, a live preview of the layout, a command-line interface and a single executable of a few megabytes. Based on the protocol research behind OpenRGB's Sinowealth controller.
