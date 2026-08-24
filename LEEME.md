# Cómo poner en marcha el envío real de WhatsApp

## 1. Consigue tus datos de Twilio
En tu panel de Twilio (twilio.com/console) copia:
- **Account SID**
- **Auth Token**
- El número de WhatsApp del sandbox, con el formato `whatsapp:+14155238886`

## 2. Sube estos archivos a Render (gratis)
1. Crea una cuenta en https://render.com
2. Sube esta carpeta a un repositorio de GitHub (o usa "New Web Service" → "Upload files" si Render te lo permite)
3. En Render: **New → Web Service**, elige el repositorio
4. Configura:
   - Build command: `npm install`
   - Start command: `npm start`
5. En la pestaña **Environment**, agrega estas variables (con tus valores reales, nunca en el código):
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_WHATSAPP_FROM`
6. Despliega. Render te da una URL como `https://tu-servidor.onrender.com`

## 3. Prueba que funciona
Con Postman, o desde la terminal:

```
curl -X POST https://tu-servidor.onrender.com/enviar-whatsapp \
  -H "Content-Type: application/json" \
  -d '{"telefono":"+51987654321","mensaje":"Prueba desde el sistema de asistencia"}'
```

Si el número del apoderado ya se unió al sandbox de Twilio (paso "join palabra-clave"), debería recibir el mensaje en segundos.

## 4. Avísame la URL
Cuando tengas la URL de tu servidor funcionando (ej. `https://tu-servidor.onrender.com/enviar-whatsapp`), dímela y actualizo tu página de control de asistencia para que la llame automáticamente en cada escaneo, en lugar de solo simular el envío.
