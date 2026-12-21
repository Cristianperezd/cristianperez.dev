---
title: deskgear
summary: Headset and mouse battery, plus the mic's mute state, in the Windows taskbar. Talks to the devices over HID, so no vendor app has to run.
year: 2026
stack: [Rust, USB HID, Win32]
repo: https://github.com/Cristianperezd/deskgear
link: https://github.com/Cristianperezd/deskgear/releases/latest
linkLabel: Download
image: ../../../assets/projects/deskgear-taskbar.png
imageAlt: Headset at 83% and mouse at 42% shown as numbers in the Windows taskbar, with a red muted-mic icon
order: 1
---

I wanted to see my headset and mouse battery without keeping Logitech G HUB and another vendor app open all day. deskgear reads the battery straight from the USB receivers and draws it as a number in the taskbar.

- One ~600 KB native executable, about 5 MB of private memory. No services, no runtime.
- Read-only: it never changes device settings.
- Shows the headset's own mute button, which Windows normally can't see.
- Learns how fast *your* battery drains to estimate the time left, and ignores small voltage upticks so the number only goes down.
- Updates itself from GitHub releases, with checksum verification.

Supports the Logitech PRO X 2 LIGHTSPEED, MCHOSE wireless mice and any Bluetooth headset that reports battery to Windows. Each new device starts with captures of its protocol, documented in the repo.
