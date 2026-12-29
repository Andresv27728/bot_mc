# bot_mc

Addon inicial para Minecraft Bedrock con chat conectado a una API externa de IA.

## Uso dentro del servidor

Escribe en el chat:

```text
!ai Hola, ¿cómo estás?
```

El addon muestra `Pensando...`, consulta la API y publica el campo `result` de la respuesta.

## API configurada

```text
https://api-gura-test.onrender.com/ai/chatgpt4o?text=...
```

La respuesta esperada es JSON con esta forma:

```json
{
  "status": true,
  "creator": "YO SOY YO",
  "result": "Respuesta de la IA"
}
```

## Requisitos actuales

- Minecraft Bedrock Dedicated Server.
- Addon instalado en el servidor.
- API de `@minecraft/server-net` disponible y habilitada.
- Puede ser necesario activar APIs experimentales en el mundo/servidor porque `server-net` está en pre-release.

`@minecraft/server-net` no funciona solamente desde el cliente ni en Minecraft Realms. Aternos tendrá que aceptar esta dependencia; si el servidor no la carga, prepararemos un pequeño puente externo como alternativa.

## Estructura

- `behavior_pack/`: lógica del addon y conexión HTTP.
- `resource_pack/`: recursos del addon.
- `.github/workflows/build-addon.yml`: genera automáticamente el archivo `.mcaddon` en cada cambio.

## Seguridad

La API usada no requiere una clave en esta versión, por lo que no hay secretos dentro del addon. Si más adelante la API requiere una clave, no se debe poner dentro de `main.js` ni subirla al repositorio.

## Aviso de actualización

El addon guarda la versión instalada en una propiedad del mundo. Cuando se instala una versión diferente, el jugador recibe en el chat un aviso como:

```text
¡bot_mc se actualizó correctamente a la versión 1.0.1!
```

Aternos no permite que un addon descargue y reemplace sus propios archivos desde GitHub al reiniciar. Por eso la actualización automática completa no puede ejecutarse dentro de Aternos. GitHub sí genera automáticamente el nuevo `.mcaddon`; después hay que subirlo a Aternos y reiniciar el servidor.
