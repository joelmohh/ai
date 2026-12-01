const { google } = require("googleapis");
const { JWT } = require("google-auth-library");
const key = require("./service-account.json");

const auth = new JWT({
  email: key.client_email,
  key: key.private_key,
  scopes: ["https://www.googleapis.com/auth/calendar.events"],
});

const calendar = google.calendar({ version: "v3", auth });
const calendarId = "support@joelmo.dev";

async function createEvent() {
  const startDate = new Date();
  const fim = new Date(startDate.getTime() + 5 * 60 * 1000);
  const res = await calendar.events.insert({
    calendarId,
    sendUpdates: "none",
    requestBody: {
      summary: "Processar pedido",
      description: "Quais são os primeiros 10 diigtos de pi",
      start: { dateTime: startDate.toISOString() },
      end: { dateTime: fim.toISOString() },
    },
  });
  return res.data.id;
}

async function apagarEvento(eventId) {
  await calendar.events.delete({
    calendarId,
    eventId,
    sendUpdates: "none",
  });
}

createEvent()
  .then((id) => console.log("Created:", id))
  .catch((e) => console.error("Error:", e.response?.data || e.message || e));