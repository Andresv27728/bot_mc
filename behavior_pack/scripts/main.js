import { world, system } from '@minecraft/server';

const PREFIX = '!ai ';
const BOT_NAME = 'bot_mc';

function send(player, message) {
  player.sendMessage(`§b[${BOT_NAME}]§r ${message}`);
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

  send(event.sender, 'He recibido tu pregunta. La conexión con la API de IA se activará en la siguiente versión.');
  system.runTimeout(() => {
    send(event.sender, `§7Pregunta de prueba: ${question}`);
  }, 1);
});

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  system.runTimeout(() => {
    send(player, 'Addon cargado. Usa §e!ai tu pregunta§r para probar el chat.');
  }, 40);
});
