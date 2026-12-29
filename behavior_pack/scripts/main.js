import { world, system } from '@minecraft/server';
import { http } from '@minecraft/server-net';

const PREFIX = '!ai ';
const BOT_NAME = 'bot_mc';
const AI_ENDPOINT = 'https://api-gura-test.onrender.com/ai/chatgpt4o';

function send(player, message) {
  player.sendMessage(`§b[${BOT_NAME}]§r ${message}`);
}

async function askApi(question) {
  const url = `${AI_ENDPOINT}?text=${encodeURIComponent(question)}`;
  const response = await http.get(url);
  if (!response || response.statusCode < 200 || response.statusCode >= 300) {
    throw new Error(`HTTP ${response?.statusCode ?? 'unknown'}`);
  }

  const payload = JSON.parse(response.body);
  if (!payload.status || typeof payload.result !== 'string') {
    throw new Error('Respuesta de API inesperada');
  }
  return payload.result;
}

world.beforeEvents.chatSend.subscribe((event) => {
  const message = event.message.trim();
  if (!message.toLowerCase().startsWith(PREFIX)) return;

  event.cancel = true;
  const question = message.slice(PREFIX.length).trim();
  if (!question) {
    send(event.sender, 'Escribe una pregunta después de !ai');
    return;
  }

  const player = event.sender;
  send(player, '§7Pensando...');

  askApi(question)
    .then((answer) => send(player, answer))
    .catch((error) => {
      console.warn(`[bot_mc] Error de API: ${error.message}`);
      send(player, 'No pude contactar la IA. Revisa que el servidor tenga habilitadas las APIs experimentales y conexión HTTP.');
    });
});

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  system.runTimeout(() => {
    send(player, 'Addon cargado. Usa §e!ai tu pregunta§r para hablar con la IA.');
  }, 40);
});
