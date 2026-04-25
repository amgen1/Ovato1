const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

const TOKEN = "PUT_TELEGRAM_BOT_TOKEN";
const CHAT_ID = "PUT_CHAT_ID";

async function getPrice() {
  const res = await axios.get("https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT");
  return res.data;
}

async function sendToTelegram(data) {
  const msg = `
💰 Price: ${data.lastPrice}
📈 High: ${data.highPrice}
📉 Low: ${data.lowPrice}
📊 Volume: ${data.volume}
  `;

  await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    chat_id: CHAT_ID,
    text: msg,
  });
}

setInterval(async () => {
  const data = await getPrice();
  await sendToTelegram(data);
}, 3600000);

app.use(express.static("public"));

app.get("/api", async (req, res) => {
  const data = await getPrice();
  res.json(data);
});

app.listen(3000, () => console.log("Server running"));
