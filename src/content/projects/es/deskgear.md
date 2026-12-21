---
title: deskgear
summary: La batería de los cascos y del ratón, y si el micro está silenciado, en la barra de tareas de Windows. Habla con los dispositivos por HID, así que no hace falta ninguna app del fabricante.
year: 2026
stack: [Rust, USB HID, Win32]
repo: https://github.com/Cristianperezd/deskgear
link: https://github.com/Cristianperezd/deskgear/releases/latest
linkLabel: Descargar
image: ../../../assets/projects/deskgear-taskbar.png
imageAlt: Cascos al 83 % y ratón al 42 % mostrados como números en la barra de tareas de Windows, con un icono rojo de micro silenciado
order: 1
---

Quería ver la batería de los cascos y del ratón sin tener Logitech G HUB y otra app del fabricante abiertas todo el día. deskgear lee la batería directamente de los receptores USB y la muestra como un número en la barra de tareas.

- Un único ejecutable nativo de ~600 KB que usa unos 5 MB de memoria privada. Sin servicios ni runtime.
- Solo lectura: nunca cambia la configuración de los dispositivos.
- Muestra el botón de silencio de los propios cascos, que Windows normalmente no ve.
- Aprende lo rápido que se descarga *tu* batería para estimar el tiempo restante, e ignora pequeñas subidas de voltaje para que el número solo baje.
- Se actualiza desde las releases de GitHub, verificando el checksum.

Funciona con los Logitech PRO X 2 LIGHTSPEED, los ratones inalámbricos MCHOSE y cualquier cascos Bluetooth que informen de la batería a Windows. Cada dispositivo nuevo empieza con capturas de su protocolo, documentadas en el repositorio.
