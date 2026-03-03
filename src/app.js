// src/app.js
import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";
import { getReply } from "./botLogic.js";

dotenv.config();

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error("BOT_TOKEN belum di-set di .env");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

console.log("🤖 SiagaStroke Telegram Bot running...");

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function calcDelay(text) {
  const len = (text || "").length;
  const base = 500;
  const perChar = 15;
  const max = 2000;
  return Math.min(base + len * perChar, max);
}

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  if (!text) return;

  const reply = getReply(text);

  // typing effect
  await bot.sendChatAction(chatId, "typing");
  await sleep(calcDelay(reply.text || reply.caption || ""));

  if (reply.type === "photo") {
    await bot.sendPhoto(chatId, reply.photo, { caption: reply.caption });
  } else {
    // pakai Markdown biar *menu* tebal dll (optional)
    await bot.sendMessage(chatId, reply.text, { parse_mode: "Markdown" });
  }
});