// server.js
// Servidor que recibe una orden desde el sistema de asistencia
// y envía el WhatsApp real al apoderado usando Twilio.

const express = require('express');
const cors = require('cors');
const twilio = require('twilio');

const app = express();
app.use(cors());
app.use(express.json());

// Estas variables NUNCA se ponen aquí directamente.
// Se configuran como "variables de entorno" en Render/Railway.
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM; // ej: 'whatsapp:+14155238886' (sandbox)

const client = twilio(accountSid, authToken);

// Ruta que el sistema de asistencia va a llamar en cada escaneo
app.post('/enviar-whatsapp', async (req, res) => {
  const { telefono, mensaje } = req.body;

  if (!telefono || !mensaje) {
    return res.status(400).json({ ok: false, error: 'Falta telefono o mensaje' });
  }

  // El número debe venir en formato internacional, ej: +51987654321
  const numeroDestino = telefono.startsWith('+') ? telefono : `+51${telefono}`;

  try {
    const result = await client.messages.create({
      from: fromWhatsApp,
      to: `whatsapp:${numeroDestino}`,
      body: mensaje,
    });
    console.log('Mensaje enviado:', result.sid);
    res.json({ ok: true, sid: result.sid });
  } catch (err) {
    console.error('Error enviando WhatsApp:', err.message);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('Servidor de notificaciones de asistencia activo.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
