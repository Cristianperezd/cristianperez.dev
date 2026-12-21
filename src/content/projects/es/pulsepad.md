---
title: Pulsepad
summary: Convierte un móvil que ya no usas en un monitor del PC en directo, con botones táctiles para acciones de Windows. Funciona en tu propia red y el móvil solo necesita un navegador.
year: 2026
stack: [TypeScript, Node.js, WebSocket, "C#"]
repo: https://github.com/Cristianperezd/pulsepad
image: ../../../assets/projects/pulsepad.png
imageAlt: Pulsepad en una pantalla del tamaño de un móvil, con gráficas de CPU, GPU, memoria y red sobre tres botones para reproducir/pausar, silenciar y abrir la calculadora
order: 3
---

Pulsepad deja a la vista la carga y las temperaturas de la CPU y la GPU sin ocupar espacio en el monitor. Se ejecuta en el PC y muestra un código QR; el móvil que lo escanea se convierte en el panel.

- **Métricas en directo.** CPU, GPU, memoria, red y disco, con las últimas 60 muestras en una gráfica.
- **Botones.** Teclas multimedia, atajos, aplicaciones, comandos o enlaces, definidos en un archivo JSON en el PC.
- **Temperaturas.** Un pequeño lector en C# basado en LibreHardwareMonitor. Los sensores que necesitan permisos de administrador se leen en un proceso elevado aparte que solo envía lecturas; el servidor mantiene los permisos normales.

Una página que puede abrir programas en tu PC necesita límites. El servidor solo acepta dispositivos de la misma subred que tengan el token de emparejamiento, que cambia en cada reinicio. El móvil envía el ID de una acción y nunca un comando, así que solo puede activar lo que ya está en la configuración del PC. El tráfico va por HTTP sin cifrar, así que está pensado para una red doméstica de confianza.

Windows 11 es la plataforma principal; en Linux y macOS el soporte es experimental. El diseño está probado en Chromium con tamaños de móvil, y falta probarlo en móviles reales.
