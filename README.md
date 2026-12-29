# bot_mc

Addon inicial para Minecraft Bedrock con un chat preparado para integrar una API externa de IA.

## Prueba actual

Entra al servidor y escribe en el chat:

```text
!ai hola
```

La versión inicial confirma que el addon está cargado y muestra una respuesta de prueba. Todavía no contiene ninguna clave ni conexión real a una API.

## Estructura

- `behavior_pack/`: lógica del addon y script del chat.
- `resource_pack/`: recursos del addon.
- `bridge/`: se añadirá después para conectar de forma segura la API externa.

## Seguridad

Nunca pongas una clave de API dentro del addon ni la subas al repositorio. La clave deberá vivir en el puente externo como variable secreta.
