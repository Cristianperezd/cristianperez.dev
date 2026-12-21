---
title: REM83 LED
summary: Control de la iluminación RGB del teclado REM83, de código abierto. Escribe en la memoria del propio teclado por USB HID, sin software del fabricante ni servicios en segundo plano.
year: 2026
stack: [Rust, USB HID, ingeniería inversa]
repo: https://github.com/Cristianperezd/rem83-led
link: https://github.com/Cristianperezd/rem83-led/releases/latest
linkLabel: Descargar
image: ../../../assets/projects/rem83-led.png
imageAlt: Ventana de REM83 LED con una vista previa arcoíris del teclado, perfiles guardados y una cuadrícula de efectos de iluminación
order: 2
---

El protocolo de iluminación del teclado no está documentado, y otros teclados con un firmware incompatible reutilizan el mismo ID USB: escribirles el bloque equivocado ha llegado a dejarlos inservibles. Por eso la mayor parte del trabajo fue escribir de forma segura.

1. **Comprobación del dispositivo.** Los descriptores HID tienen que coincidir exactamente antes de enviar nada.
2. **Leer, modificar, escribir.** Se lee el bloque de configuración actual y solo se cambian los bytes conocidos de efecto, brillo, velocidad y color.
3. **Comprobación del firmware.** El bloque tiene que contener la marca `5A A5` en la posición esperada; si no, no se escribe nada.
4. **Copia de seguridad primero.** El bloque original se guarda antes de la primera escritura y nunca se sobrescribe.

21 efectos en los siete colores del teclado o en arcoíris, perfiles para cambiar de configuración, vista previa en directo de la distribución, una interfaz de línea de comandos y un único ejecutable de pocos megas. Basado en la investigación del protocolo del controlador Sinowealth de OpenRGB.
