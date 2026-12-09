const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

async function connectToWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState('baileys_auth_info');
  const sock = makeWASocket({
    auth: state,
    usePairingCode: true,
    phoneNumber: "6282326919029"
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (updates) => {

    const { connection, lastDisconnect } = updates;
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect.error?.output?.statusCode !== 401;
      if (shouldReconnect) {
        connectToWhatsApp();
      }
    } else if (connection === 'open') {
      console.log('Bot WhatsApp terhubung!');
    }
  });
}

connectToWhatsApp();

app.get('/', (req, res) => {
  res.send('Bot AfaSYS aktif!');
});

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
