// src/botLogic.js
import { MENU_TEXT, MAIN_ANSWERS, SYMPTOMS, RISKS, BACKUP, IMAGE_PATHS } from "./content.js";

function norm(s) {
  return (s || "")
    .toString()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchAny(text, keywords) {
  return keywords.some(k => text.includes(norm(k)));
}

export function getReply(textRaw) {
  const text = norm(textRaw);

  // SAPAAN / MENU
  const greetings = ["p", "permisi", "halo", "hai", "hi", "assalamualaikum", "menu", "/start", "help"];
  if (greetings.includes(text)) {
    return { type: "text", text: MENU_TEXT };
  }

  // MENU UTAMA (lebih fleksibel)
  if (text === "1" || text.includes("apa itu stroke") || text === "stroke") {
    return { type: "text", text: MAIN_ANSWERS.stroke_def };
  }

  if (text === "2" || text.includes("gejala") || text.includes("gejala stroke")) {
    return {
      type: "photo",
      photo: IMAGE_PATHS.symptoms,
      caption: MAIN_ANSWERS.stroke_symptoms
    };
  }

  if (text === "3" || text.includes("faktor risiko") || text.includes("risiko stroke") || text.includes("risiko")) {
    return { type: "text", text: MAIN_ANSWERS.stroke_risks };
  }

  if (text === "4" || text.includes("apa yang harus dilakukan") || text.includes("merasakan gejala")) {
    return { type: "text", text: MAIN_ANSWERS.stroke_first_aid };
  }

  if (text === "5" || text.includes("cara mencegah") || text.includes("pencegahan") || text.includes("cegah")) {
    return { type: "text", text: MAIN_ANSWERS.stroke_prevention };
  }

  // SUB GEJALA (keyword-based kalimat natural)
  for (const s of SYMPTOMS) {
    if (matchAny(text, s.keywords)) {
      return { type: "text", text: s.reply };
    }
  }

  // SUB RISIKO (keyword-based kalimat natural)
  for (const r of RISKS) {
    if (matchAny(text, r.keywords)) {
      return { type: "text", text: r.reply };
    }
  }

  // CADANGAN (pelindung)
  for (const b of BACKUP) {
    if (matchAny(text, b.keywords)) {
      return { type: "text", text: b.reply };
    }
  }

  // fallback
  return { type: "text", text: "Silakan ketik *menu* untuk melihat daftar materi (1–5)." };
}