(() => {
"use strict";

const STORE_KEY = "pm.vault.v1";
const ITER_MASTER = 210000;
const ITER_PIN = 120000;
const APP_VERSION = "1.0.0";

const $ = (sel, root = document) => root.querySelector(sel);
const app = $("#app");
const toastEl = $("#toast");
const modalRoot = $("#modal-root");

const ICONS = {
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10.5V20h11V10.5"/></svg>',
  vault: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8V7M12 17v-1.8M8.8 12H7M17 12h-1.8"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v6h6M9 13h6M9 17h4"/></svg>',
  wand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 16 8"/><path d="M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="M19 13l.7 1.4L21 15l-1.3.6L19 17l-.7-1.4L17 15l1.3-.6z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.3.6.9 1 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>',
  paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6v3H9z"/><path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M12 11v6M9.5 14.5 12 17l2.5-2.5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 10.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-1.2"/><path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3.2 3.8M6.1 6.1C3.7 7.8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.9-.8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.6 14.5 9l5.9.6-4.4 3.9 1.3 5.8L12 16.8 6.7 19.3 8 13.5 3.6 9.6 9.5 9z"/></svg>',
  staro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.6 14.5 9l5.9.6-4.4 3.9 1.3 5.8L12 16.8 6.7 19.3 8 13.5 3.6 9.6 9.5 9z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 15.7 6.4M8.2 13.2l7.5 4.4"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="14" r="4"/><path d="M11.5 12.5 20 4M16 5l3 3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.8 2.5 13.2 0 16M12 4c-2.5 2.8-2.5 13.2 0 16"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.2 11h10.3L20 7H7"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 13h4M10 11v4M16 12h.01M18 14h.01"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9a12 12 0 0 1 16 0M7 12.5a7.5 7.5 0 0 1 10 0M10 16a3 3 0 0 1 4 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3z"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 18 4 21l4-2h9a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v11z"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 19h14"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M8 9l4-4 4 4"/><path d="M5 19h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.2"/><path d="M5 19c1.5-3.2 4-4.5 7-4.5S17.5 15.8 19 19"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 5v5h-5"/></svg>',
};

const PRESET_ICONS = ["key", "globe", "mail", "bank", "cart", "game", "wifi", "card", "shield", "work", "chat", "note", "lock", "star", "user", "image"];
const COLORS = {
  blue: "linear-gradient(145deg,#3B9EFF,#1E7BF5)",
  orange: "linear-gradient(145deg,#FFB067,#F97316)",
  violet: "linear-gradient(145deg,#A78BFA,#7C3AED)",
  green: "linear-gradient(145deg,#4ADE80,#16A34A)",
  pink: "linear-gradient(145deg,#F9A8D4,#EC4899)",
  teal: "linear-gradient(145deg,#5EEAD4,#0D9488)",
  slate: "linear-gradient(145deg,#94A3B8,#475569)",
  amber: "linear-gradient(145deg,#FCD34D,#D97706)",
};
const PASS_CATS = ["Соцсети", "Почта", "Банк", "Работа", "Покупки", "Игры", "Wi-Fi", "Другое"];
const NOTE_CATS = ["Коды", "Карты", "Wi-Fi", "Шаблоны", "Личное", "Другое"];
const SORTS = [
  ["updated-desc", "Дате изменения (новые сначала)"],
  ["created-desc", "Дате создания (новые сначала)"],
  ["title-asc", "Названию (А–Я)"],
  ["title-desc", "Названию (Я–А)"],
  ["strength-asc", "Надёжности (сначала слабые)"],
  ["strength-desc", "Надёжности (сначала надёжные)"],
];

const state = {
  screen: "boot",
  tab: "home",
  query: "",
  filter: "all",
  category: "",
  view: "list",
  sort: "updated-desc",
  detailId: null,
  editor: null,
  pinBuf: "",
  pinMode: "unlock",
  pinDraft: "",
  revealed: {},
  gen: { length: 16, upper: true, lower: true, digits: true, symbols: true, ambiguous: false, value: "" },
  authError: "",
  setupPin: "",
  history: [],
};

let envelope = null;
let vaultKeyRaw = null;
let data = null;
let saveTimer = null;
let idleTimer = null;
let toastTimer = null;

function uid() {
  const a = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function b64(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromB64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function fmtDate(ts) {
  if (!ts) return "—";
  const d = new Date(ts);
  const p = (n) => String(n).padStart(2, "0");
  return p(d.getDate()) + "." + p(d.getMonth() + 1) + "." + d.getFullYear() + ", " + p(d.getHours()) + ":" + p(d.getMinutes());
}
function toast(msg) {
  toastEl.hidden = false;
  toastEl.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
}
function icon(name) { return ICONS[name] || ""; }

async function deriveAes(secret, salt, iterations) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
async function aesEncrypt(key, bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes);
  return { iv: b64(iv), ct: b64(ct) };
}
async function aesDecrypt(key, blob) {
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(blob.iv) }, key, fromB64(blob.ct));
  return new Uint8Array(pt);
}
async function importVaultKey(raw) {
  return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}
async function wrapRaw(secret, raw, iterations) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveAes(secret, salt, iterations);
  const blob = await aesEncrypt(key, raw);
  return { salt: b64(salt), iterations, iv: blob.iv, ct: blob.ct };
}
async function unwrapRaw(secret, wrap) {
  const key = await deriveAes(secret, fromB64(wrap.salt), wrap.iterations || ITER_MASTER);
  return aesDecrypt(key, wrap);
}

function loadEnvelope() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function saveEnvelope() {
  localStorage.setItem(STORE_KEY, JSON.stringify(envelope));
}
async function persist() {
  if (!envelope || !vaultKeyRaw || !data) return;
  const key = await importVaultKey(vaultKeyRaw);
  envelope.vault = await aesEncrypt(key, new TextEncoder().encode(JSON.stringify(data)));
  envelope.updatedAt = Date.now();
  saveEnvelope();
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { persist().catch(() => toast("Не удалось сохранить")); }, 180);
}

function defaultData(name) {
  return {
    settings: { ownerName: name || "Виталий", view: "list", sort: "updated-desc", autoLockMin: 5 },
    items: [],
  };
}

function demoItems() {
  const now = Date.now();
  const mk = (o, daysAgo, hoursAgo) => {
    const created = now - daysAgo * 86400000 - hoursAgo * 3600000;
    const updated = created + Math.min(daysAgo, 2) * 3600000 * 5;
    return Object.assign({
      id: uid(), favorite: false, fields: [], comment: "", username: "", password: "", url: "", body: "",
      createdAt: created, updatedAt: updated, thumb: { kind: "preset", icon: "key", color: "blue" },
    }, o);
  };
  return [
    mk({ type: "password", title: "Почта Mail", category: "Почта", username: "vitaly@mail.ru", password: "Kx9#mQ2!vL7pR4w", url: "https://mail.ru", comment: "Основная почта. Резервный код лежит в записной книжке.", favorite: true, thumb: { kind: "preset", icon: "mail", color: "blue" } }, 12, 3),
    mk({ type: "password", title: "Госуслуги", category: "Работа", username: "vitaly.b", password: "password", url: "https://gosuslugi.ru", comment: "Слабый пароль — лучше заменить.", thumb: { kind: "preset", icon: "shield", color: "orange" } }, 9, 1),
    mk({ type: "password", title: "СберБанк Онлайн", category: "Банк", username: "+7 900 000-00-00", password: "Sb3r!Demo#2026", url: "https://online.sberbank.ru", comment: "Демо-запись, не настоящий пароль.", favorite: true, fields: [{ id: uid(), label: "Кодовое слово", value: "шишка", secret: true }], thumb: { kind: "preset", icon: "bank", color: "green" } }, 6, 4),
    mk({ type: "password", title: "Telegram", category: "Соцсети", username: "@shishkinlesmen", password: "Tg!cloud-Pass88", url: "https://web.telegram.org", comment: "Облачный пароль двухэтапной проверки.", thumb: { kind: "preset", icon: "chat", color: "teal" } }, 4, 2),
    mk({ type: "password", title: "Wildberries", category: "Покупки", username: "vitaly.shop", password: "wb1234", url: "https://wildberries.ru", comment: "", thumb: { kind: "preset", icon: "cart", color: "pink" } }, 3, 5),
    mk({ type: "password", title: "Домашний Wi-Fi", category: "Wi-Fi", username: "HomeNet", password: "HomeWifi-2026!", url: "", comment: "Роутер в коридоре.", thumb: { kind: "preset", icon: "wifi", color: "violet" } }, 2, 1),
    mk({ type: "password", title: "Steam", category: "Игры", username: "vitaly_play", password: "Qwerty123", url: "https://store.steampowered.com", comment: "Поменять при следующем входе.", thumb: { kind: "preset", icon: "game", color: "slate" } }, 1, 6),
    mk({ type: "note", title: "Резервные коды почты", category: "Коды", body: "1. 4821-9930\n2. 1174-2208\n3. 6502-4419\nХранить только здесь.", comment: "", favorite: true, thumb: { kind: "preset", icon: "note", color: "amber" } }, 8, 2),
    mk({ type: "note", title: "Карта для подписок", category: "Карты", body: "Демо: 2200 0000 0000 0000\nСрок 12/29\nНе настоящие данные.", thumb: { kind: "preset", icon: "card", color: "blue" } }, 5, 3),
    mk({ type: "note", title: "Wi-Fi на даче", category: "Wi-Fi", body: "Сеть: Dacha-5G\nПароль: Leto2026dacha\nГостевая: Dacha-Guest / guest-demo", thumb: { kind: "preset", icon: "wifi", color: "teal" } }, 2, 8),
    mk({ type: "note", title: "Шаблон ответа клиенту", category: "Шаблоны", body: "Здравствуйте! Заказ принят, вернусь с деталями в течение дня.", thumb: { kind: "preset", icon: "chat", color: "orange" } }, 1, 2),
  ];
}

const COMMON = new Set(["password","123456","12345678","123456789","qwerty","111111","12345","password1","admin","letmein","welcome","monkey","abc123","пароль","йцукен","qwerty123","1234567890","iloveyou"]);

function strengthOf(pw) {
  const s = String(pw || "");
  if (!s) return { score: 0, label: "Нет пароля", color: "#94A3B8", hints: ["Добавьте пароль или сгенерируйте новый"] };
  let pool = 0;
  const hasLower = /[a-zа-яё]/.test(s);
  const hasUpper = /[A-ZА-ЯЁ]/.test(s);
  const hasDigit = /\d/.test(s);
  const hasSym = /[^A-Za-zА-Яа-яЁё0-9]/.test(s);
  if (hasLower) pool += 26;
  if (hasUpper) pool += 26;
  if (hasDigit) pool += 10;
  if (hasSym) pool += 32;
  let entropy = s.length * Math.log2(Math.max(pool, 2));
  const uniq = new Set(s).size;
  if (/(.)\1{2,}/.test(s)) entropy *= 0.72;
  if (uniq <= Math.max(2, Math.floor(s.length / 4))) entropy *= 0.6;
  if (/0123|1234|2345|3456|4567|5678|6789|abcd|bcde|qwer|asdf|йцук|фыва/i.test(s)) entropy *= 0.68;
  const common = COMMON.has(s.toLowerCase());
  if (common) entropy = Math.min(entropy, 10);
  let score = Math.round(Math.max(0, Math.min(100, (entropy / 88) * 100)));
  if (s.length < 8) score = Math.min(score, 32);
  else if (s.length < 10) score = Math.min(score, 58);
  if (common) score = Math.min(score, 8);
  const classes = [hasLower, hasUpper, hasDigit, hasSym].filter(Boolean).length;
  if (classes <= 1) score = Math.min(score, 42);
  let label, color;
  if (score < 40) { label = "Слабый"; color = "#EF4444"; }
  else if (score < 65) { label = "Средний"; color = "#F97316"; }
  else if (score < 85) { label = "Хороший"; color = "#1E7BF5"; }
  else { label = "Надёжный"; color = "#16A34A"; }
  const hints = [];
  if (s.length < 12) hints.push("Сделайте пароль длиннее: лучше от 12 символов");
  if (!hasUpper) hints.push("Добавьте заглавные буквы");
  if (!hasLower) hints.push("Добавьте строчные буквы");
  if (!hasDigit) hints.push("Добавьте цифры");
  if (!hasSym) hints.push("Добавьте спецсимволы");
  if (common) hints.push("Этот пароль слишком распространён");
  if (!hints.length) hints.push("Хорошая длина и разнообразие символов");
  return { score, label, color, hints, entropy: Math.round(entropy) };
}

function generatePassword(opt) {
  const sets = [];
  let lower = "abcdefghijkmnopqrstuvwxyz";
  let upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let digits = "23456789";
  let symbols = "!@#$%^&*()-_=+[]{};:,.?";
  if (!opt.ambiguous) {
    lower = "abcdefghijklmnopqrstuvwxyz";
    upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    digits = "0123456789";
  } else {
    symbols = "!@#$%^&*()-_=+?";
  }
  if (opt.lower) sets.push(lower);
  if (opt.upper) sets.push(upper);
  if (opt.digits) sets.push(digits);
  if (opt.symbols) sets.push(symbols);
  if (!sets.length) sets.push(lower);
  const all = sets.join("");
  const len = Math.max(6, Math.min(64, opt.length | 0));
  const rand = (n) => {
    const buf = new Uint32Array(1);
    const max = Math.floor(0x100000000 / n) * n;
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= max);
    return x % n;
  };
  const chars = [];
  for (const set of sets) if (chars.length < len) chars.push(set[rand(set.length)]);
  while (chars.length < len) chars.push(all[rand(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function thumbHtml(item, cls) {
  const t = item && item.thumb;
  const klass = "thumb " + (cls || "");
  if (t && t.kind === "image" && t.data) {
    return '<div class="' + klass + '"><img alt="" src="' + t.data + '"></div>';
  }
  const color = COLORS[(t && t.color) || "blue"] || COLORS.blue;
  const ic = (t && t.icon) || (item && item.type === "note" ? "note" : "key");
  return '<div class="' + klass + '" style="background:' + color + '">' + icon(ic) + "</div>";
}

function itemsOf(kind) {
  const list = (data && data.items) || [];
  if (kind === "password") return list.filter((x) => x.type === "password");
  if (kind === "note") return list.filter((x) => x.type === "note");
  return list.slice();
}
function itemStrength(it) {
  if (it.type !== "password") return null;
  return strengthOf(it.password);
}
function matchesQuery(it, q) {
  if (!q) return true;
  const hay = [it.title, it.username, it.url, it.comment, it.body, it.category, ...(it.fields || []).map((f) => f.label + " " + (f.secret ? "" : f.value))].join(" ").toLowerCase();
  return hay.includes(q);
}
function filteredItems(scope) {
  let list = itemsOf(scope === "vault" ? "password" : scope === "notes" ? "note" : "all");
  const q = state.query.trim().toLowerCase();
  list = list.filter((it) => matchesQuery(it, q));
  if (state.filter === "passwords") list = list.filter((it) => it.type === "password");
  if (state.filter === "notes") list = list.filter((it) => it.type === "note");
  if (state.filter === "favorites") list = list.filter((it) => it.favorite);
  if (state.filter === "weak") list = list.filter((it) => it.type === "password" && strengthOf(it.password).score < 40);
  if (state.category) list = list.filter((it) => (it.category || "") === state.category);
  const sort = state.sort;
  list.sort((a, b) => {
    if (sort === "created-desc") return (b.createdAt || 0) - (a.createdAt || 0);
    if (sort === "title-asc") return String(a.title || "").localeCompare(String(b.title || ""), "ru");
    if (sort === "title-desc") return String(b.title || "").localeCompare(String(a.title || ""), "ru");
    if (sort === "strength-asc" || sort === "strength-desc") {
      const sa = a.type === "password" ? strengthOf(a.password).score : 101;
      const sb = b.type === "password" ? strengthOf(b.password).score : 101;
      return sort === "strength-asc" ? sa - sb : sb - sa;
    }
    return (b.updatedAt || 0) - (a.updatedAt || 0);
  });
  return list;
}

function vaultScore() {
  const pw = itemsOf("password");
  if (!pw.length) return { score: 0, weak: 0, total: 0, label: "Нет паролей" };
  const scores = pw.map((p) => strengthOf(p.password).score);
  const score = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const weak = scores.filter((s) => s < 40).length;
  let label = "Слабая защита";
  if (score >= 85) label = "Отличная защита";
  else if (score >= 65) label = "Хорошая защита";
  else if (score >= 40) label = "Средняя защита";
  return { score, weak, total: pw.length, label };
}

function strengthBar(st) {
  if (!st) return "";
  return '<div class="strength-row"><div class="bar"><i style="width:' + st.score + '%;background:' + st.color + '"></i></div><span class="strength-label" style="color:' + st.color + '">' + st.label + " · " + st.score + "%</span></div>";
}

async function copyText(text, okMsg) {
  const value = String(text ?? "");
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      toast(okMsg || "Скопировано");
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (ok) { toast(okMsg || "Скопировано"); return true; }
  } catch {}
  toast("Не удалось скопировать");
  return false;
}

async function readClipboard() {
  try {
    if (navigator.clipboard && navigator.clipboard.readText && window.isSecureContext) {
      return await navigator.clipboard.readText();
    }
  } catch {}
  return null;
}

function closeModal() { modalRoot.innerHTML = ""; }
function openSheet(html) {
  modalRoot.innerHTML = '<div class="modal-back" data-close="1"><div class="sheet" role="dialog">' + '<div class="grab"></div>' + html + "</div></div>";
}

function fieldHtml(opts) {
  const id = opts.id;
  const secret = !!opts.secret;
  const shown = !!state.revealed[id];
  const type = secret && !shown ? "password" : (opts.inputType || "text");
  const tag = opts.area ? "textarea" : "input";
  const val = esc(opts.value || "");
  const extra = opts.area ? "" : ' type="' + type + '" value="' + val + '"';
  const body = opts.area ? esc(opts.value || "") : "";
  return '<label class="field"><span>' + esc(opts.label) + '</span><div class="input-wrap' + (opts.area ? " area" : "") + '">' +
    "<" + tag + ' id="' + id + '" data-bind="' + esc(opts.bind || "") + '" data-fid="' + esc(opts.fid || "") + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(opts.placeholder || "") + '"' + extra + ">" + body + "</" + tag + ">" +
    (secret ? '<button type="button" class="ib" data-eye="' + id + '" aria-label="Показать">' + icon(shown ? "eyeoff" : "eye") + "</button>" : "") +
    (opts.gen ? '<button type="button" class="ib gen" data-genfield="' + id + '" aria-label="Сгенерировать">' + icon("wand") + "</button>" : "") +
    '<button type="button" class="ib" data-copy="' + id + '" aria-label="Копировать">' + icon("copy") + "</button>" +
    '<button type="button" class="ib" data-paste="' + id + '" aria-label="Вставить">' + icon("paste") + "</button>" +
    (opts.del ? '<button type="button" class="ib del" data-delfield="' + esc(opts.fid) + '" aria-label="Удалить поле">' + icon("trash") + "</button>" : "") +
    "</div></label>";
}

function navHtml(active) {
  const items = [
    ["home", "Главная", "home"],
    ["vault", "Хранилище", "vault"],
    ["notes", "Записная", "note"],
    ["generator", "Генератор", "wand"],
    ["settings", "Настройки", "settings"],
  ];
  return '<nav class="bottom-nav">' + items.map(([id, label, ic]) =>
    '<button class="nav-item' + (active === id ? " active" : "") + '" data-tab="' + id + '"><span class="nav-ico">' + icon(ic) + "</span>" + label + "</button>"
  ).join("") + "</nav>";
}

function topbar() {
  const name = (data && data.settings.ownerName) || "Виталий";
  const letter = esc(name.trim().charAt(0).toUpperCase() || "В");
  return '<header class="topbar"><div class="who"><div class="avatar">' + letter + '</div><div><div class="hello">Привет 👋</div><div class="name">' + esc(name) + '</div></div></div><div class="top-actions"><button class="icon-btn" data-lock="1" aria-label="Заблокировать">' + icon("lock") + '</button><button class="icon-btn" data-go-import="1" aria-label="Импорт и настройки">' + icon("upload") + "</button></div></header>";
}

function searchRow() {
  return '<div class="search-row"><label class="search">' + icon("search") + '<input id="search" type="search" placeholder="Поиск по хранилищу..." value="' + esc(state.query) + '"></label><button class="square-btn" data-sort="1" aria-label="Сортировка">' + icon("sliders") + "</button></div>";
}

function pillsHtml(scope) {
  const pills = [["all", "Все"]];
  if (scope === "home") pills.push(["passwords", "Пароли"], ["notes", "Заметки"]);
  pills.push(["favorites", "Избранное"], ["weak", "Слабые"]);
  const cats = scope === "notes" ? NOTE_CATS : scope === "vault" ? PASS_CATS : [...new Set([...PASS_CATS, ...NOTE_CATS])];
  return '<div class="pills">' + pills.map(([id, label]) => '<button class="pill' + (state.filter === id && !state.category ? " active" : "") + '" data-filter="' + id + '">' + label + "</button>").join("") +
    cats.map((c) => '<button class="pill' + (state.category === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>").join("") + "</div>";
}

function toolbarHtml() {
  const shortSort = {"updated-desc":"По изменению","created-desc":"По созданию","title-asc":"А–Я","title-desc":"Я–А","strength-asc":"Слабые сверху","strength-desc":"Надёжные сверху"};
  const sortLabel = shortSort[state.sort] || "Сортировка";
  return '<div class="toolbar"><div class="seg"><button class="' + (state.view === "list" ? "active" : "") + '" data-view="list">' + icon("list") + ' Список</button><button class="' + (state.view === "grid" ? "active" : "") + '" data-view="grid">' + icon("grid") + ' Плитка</button></div><button class="sort-chip" data-sort="1">' + icon("sliders") + "<span>" + esc(sortLabel) + "</span></button></div>";
}

function listCard(it) {
  const st = itemStrength(it);
  const sub = it.type === "note" ? (it.body || "Пустая заметка") : (it.username || it.url || "Без логина");
  return '<article class="card item-list" data-open="' + it.id + '"><div class="item-top">' + thumbHtml(it) +
    '<div class="item-meta"><div class="item-title">' + (it.favorite ? '<span class="fav-star">★ </span>' : "") + esc(it.title || "Без названия") + '</div><div class="item-sub">' + esc(sub) + "</div></div>" +
    '<span class="tag' + (it.type === "note" ? " blue" : "") + '">' + esc(it.category || (it.type === "note" ? "Заметка" : "Пароль")) + "</span></div>" +
    (st ? strengthBar(st) : '<div class="note-preview">' + esc((it.body || "").slice(0, 140)) + "</div>") +
    '<div class="dates">Изменено: ' + fmtDate(it.updatedAt) + " · Создано: " + fmtDate(it.createdAt) + "</div>" +
    '<div class="item-actions"><button class="mini" data-open="' + it.id + '">' + icon("eye") + ' Открыть</button><button class="mini primary" data-copyitem="' + it.id + '">' + icon("copy") + " Копировать</button></div></article>";
}
function gridCard(it) {
  const st = itemStrength(it);
  return '<article class="tile" data-open="' + it.id + '">' + thumbHtml(it) + '<div class="tile-body"><div class="item-title">' + (it.favorite ? '<span class="fav-star">★ </span>' : "") + esc(it.title || "Без названия") + '</div><span class="tag' + (it.type === "note" ? " blue" : "") + '" style="align-self:flex-start;max-width:100%">' + esc(it.category || (it.type === "note" ? "Заметка" : "Пароль")) + "</span>" +
    (st ? strengthBar(st) : '<div class="dates">' + esc((it.body || "").slice(0, 48)) + "</div>") +
    '<div class="dates">' + fmtDate(it.updatedAt) + "</div></div></article>";
}
function renderCollection(list) {
  if (!list.length) return '<div class="empty"><h3>Пока пусто</h3><p>Добавьте запись кнопкой «+» или загрузите демо при создании хранилища.</p></div>';
  if (state.view === "grid") return '<div class="grid">' + list.map(gridCard).join("") + "</div>";
  return '<div class="list">' + list.map(listCard).join("") + "</div>";
}

function categoryTiles() {
  const tiles = [
    ["passwords", "Пароли", "key", "#E8F3FF", "#1E7BF5"],
    ["notes", "Заметки", "note", "#FFF1E7", "#F97316"],
    ["favorites", "Избранное", "star", "#FEF9C3", "#D97706"],
    ["weak", "Слабые", "shield", "#FEE2E2", "#EF4444"],
    ["cat:Банк", "Банк", "bank", "#DCFCE7", "#16A34A"],
    ["cat:Почта", "Почта", "mail", "#E0F2FE", "#0284C7"],
    ["cat:Wi-Fi", "Wi-Fi", "wifi", "#EDE9FE", "#7C3AED"],
    ["more", "Ещё", "grid", "#F1F5F9", "#475569"],
  ];
  return '<div class="cat-grid">' + tiles.map(([id, label, ic, bg, fg]) =>
    '<button class="cat-tile" data-tile="' + id + '"><div class="cat-ico" style="background:' + bg + ";color:" + fg + '">' + icon(ic) + "</div><span>" + label + "</span></button>"
  ).join("") + "</div>";
}

function renderHome() {
  const vs = vaultScore();
  const list = filteredItems("home");
  app.innerHTML = '<section class="screen">' + topbar() + searchRow() +
    '<div class="hero"><div class="eyebrow">Защита хранилища</div><h2>' + esc(vs.label) + "</h2><p>" + (vs.total ? ("Паролей: " + vs.total + (vs.weak ? " · слабых: " + vs.weak : " · слабых нет")) : "Добавьте пароли, чтобы увидеть оценку") + '</p><button class="btn btn-orange" data-weak="1">' + icon("shield") + ' Слабые пароли</button><div class="hero-score"><div><b>' + vs.score + '%</b><span>надёжность</span></div></div></div>' +
    '<div class="section-head"><h3>Разделы</h3><button class="linkish" data-tab="vault">Все</button></div>' + categoryTiles() +
    '<div class="section-head"><h3>Записи</h3><span class="linkish">' + list.length + "</span></div>" +
    pillsHtml("home") + toolbarHtml() + renderCollection(list) + "</section>" + navHtml("home") + fabHtml();
}
function fabHtml() {
  return '<button class="fab" data-add="1" aria-label="Добавить">' + icon("plus") + "</button>";
}
function renderVault() {
  const list = filteredItems("vault");
  app.innerHTML = '<section class="screen">' + topbar() + searchRow() +
    '<div class="section-head"><h3>Хранилище</h3><span class="linkish">' + list.length + "</span></div>" +
    pillsHtml("vault") + toolbarHtml() + renderCollection(list) + "</section>" + navHtml("vault") + fabHtml();
}
function renderNotes() {
  const list = filteredItems("notes");
  app.innerHTML = '<section class="screen">' + topbar() + searchRow() +
    '<div class="section-head"><h3>Записная книжка</h3><span class="linkish">' + list.length + "</span></div>" +
    pillsHtml("notes") + toolbarHtml() + renderCollection(list) + "</section>" + navHtml("notes") + fabHtml();
}

function genControls(prefix) {
  const g = state.gen;
  const st = strengthOf(g.value);
  const row = (key, label) => '<div class="toggle-row"><span>' + label + '</span><button class="switch' + (g[key] ? " on" : "") + '" data-gentoggle="' + key + '" aria-label="' + label + '"><i></i></button></div>';
  return '<div class="card"><div class="gen-out" id="' + prefix + '-out">' + esc(g.value || "Нажмите «Сгенерировать»") + "</div>" +
    strengthBar(st) +
    '<div class="score-line"><span>Длина: <b id="' + prefix + '-len">' + g.length + "</b></span><span>" + st.entropy + " бит</span></div>" +
    '<input class="range" type="range" min="6" max="64" value="' + g.length + '" data-genlen="1">' +
    row("upper", "Заглавные буквы") + row("lower", "Строчные буквы") + row("digits", "Цифры") + row("symbols", "Спецсимволы") + row("ambiguous", "Без похожих символов (il1Lo0O)") +
    '<ul class="hints">' + st.hints.map((h) => "<li>" + esc(h) + "</li>").join("") + "</ul>" +
    '<div class="row-btns"><button class="btn btn-ghost" data-gennew="1">' + icon("refresh") + ' Ещё</button><button class="btn btn-primary" data-gencopy="1">' + icon("copy") + " Копировать</button></div></div>";
}
function renderGenerator() {
  if (!state.gen.value) state.gen.value = generatePassword(state.gen);
  app.innerHTML = '<section class="screen">' + topbar() + '<div class="section-head"><h3>Генератор паролей</h3></div>' + genControls("gen") +
    '<div class="row-btns"><button class="btn btn-orange btn-block" data-genapplynew="1">' + icon("plus") + " Создать запись с этим паролем</button></div></section>" + navHtml("generator");
}

function renderSettings() {
  const pinOn = !!(envelope && envelope.pin);
  const lock = (data && data.settings.autoLockMin) ?? 5;
  app.innerHTML = '<section class="screen">' + topbar() + '<div class="section-head"><h3>Настройки</h3></div><div class="settings-list">' +
    setItem("user", "#E8F3FF", "#1E7BF5", "Имя в приветствии", data.settings.ownerName || "Виталий", "name") +
    setItem("lock", "#FFF1E7", "#F97316", "Сменить мастер-пароль", "Хранилище будет перешифровано", "chmaster") +
    setItem("key", "#EDE9FE", "#7C3AED", pinOn ? "Изменить короткий PIN" : "Задать короткий PIN", pinOn ? "PIN включён · смена через мастер-пароль" : "PIN выключен", "chpin") +
    (pinOn ? setItem("unlock", "#FEE2E2", "#EF4444", "Отключить короткий PIN", "Вход только по мастер-паролю", "offpin") : "") +
    setItem("shield", "#DCFCE7", "#16A34A", "Автоблокировка", lock ? ("Через " + lock + " мин бездействия") : "Выключена", "autolock") +
    setItem("upload", "#E0F2FE", "#0284C7", "Импорт", "JSON, CSV или вставка текста", "import") +
    setItem("download", "#FEF9C3", "#D97706", "Экспорт", "Зашифрованная копия, JSON или CSV", "export") +
    setItem("lock", "#F1F5F9", "#475569", "Заблокировать сейчас", "Скрыть хранилище", "lock") +
    setItem("trash", "#FEE2E2", "#B91C1C", "Удалить хранилище", "Стереть все данные на этом устройстве", "wipe") +
    '</div><p class="hint center" style="margin-top:16px">Версия ' + APP_VERSION + " · данные шифруются AES-256-GCM и хранятся только на устройстве</p></section>" + navHtml("settings");
}
function setItem(ic, bg, fg, title, sub, act) {
  return '<button class="set-item" data-set="' + act + '"><span class="set-ico" style="background:' + bg + ";color:" + fg + '">' + icon(ic) + "</span><span><b>" + esc(title) + "</b><small>" + esc(sub) + '</small></span><span class="chev">›</span></button>';
}

function findItem(id) { return (data.items || []).find((x) => x.id === id); }

function detailValue(id, label, value, secret) {
  const shown = !!state.revealed[id];
  const display = secret && !shown ? "•".repeat(Math.min(12, Math.max(6, String(value || "").length))) : (value || "—");
  return '<div class="kv"><div class="k">' + esc(label) + '</div><div class="vrow"><div class="val">' + esc(display) + "</div>" +
    (secret ? '<button class="ib" data-eye="' + id + '" data-revealval="' + esc(value || "") + '">' + icon(shown ? "eyeoff" : "eye") + "</button>" : "") +
    '<button class="ib" data-copytext="' + id + '">' + icon("copy") + "</button></div></div>";
}

function renderDetail() {
  const it = findItem(state.detailId);
  if (!it) { state.screen = "main"; render(); return; }
  const st = itemStrength(it);
  let fields = "";
  if (it.type === "password") {
    fields += detailValue("d-title", "Название", it.title, false);
    fields += detailValue("d-user", "Логин / Email", it.username, false);
    fields += detailValue("d-pass", "Пароль", it.password, true);
    fields += detailValue("d-url", "Сайт / URL", it.url, false);
    fields += detailValue("d-comment", "Комментарий", it.comment, false);
    (it.fields || []).forEach((f, i) => { fields += detailValue("d-f-" + i, f.label || "Поле", f.value, !!f.secret); });
  } else {
    fields += detailValue("d-title", "Название", it.title, false);
    fields += detailValue("d-body", "Текст", it.body, false);
    if (it.comment) fields += detailValue("d-comment", "Комментарий", it.comment, false);
  }
  app.innerHTML = '<section class="screen no-nav"><div class="detail-hero">' + thumbHtml(it, "lg") +
    '<div class="hero-nav"><button class="icon-btn" data-back="1" aria-label="Назад">' + icon("back") + '</button><div class="top-actions"><button class="icon-btn" data-fav="' + it.id + '" aria-label="Избранное">' + icon(it.favorite ? "star" : "staro") + '</button><button class="icon-btn" data-edit="' + it.id + '" aria-label="Изменить">' + icon("edit") + "</button></div></div></div>" +
    '<div class="detail-body"><div class="detail-title-row"><h1>' + esc(it.title || "Без названия") + '</h1><span class="tag' + (it.type === "note" ? " blue" : "") + '">' + esc(it.category || (it.type === "note" ? "Заметка" : "Пароль")) + "</span></div>" +
    (it.username ? '<p class="muted" style="margin:6px 0 0">' + esc(it.username) + "</p>" : "") +
    (st ? '<div style="margin-top:10px">' + strengthBar(st) + "</div>" : "") +
    fields +
    '<div class="meta-grid"><div class="meta-box"><span>Создано</span><b>' + fmtDate(it.createdAt) + '</b></div><div class="meta-box"><span>Изменено</span><b>' + fmtDate(it.updatedAt) + "</b></div></div>" +
    '<div class="row-btns"><button class="btn btn-danger btn-block" data-del="' + it.id + '">' + icon("trash") + " Удалить</button></div></div></section>" +
    '<div class="sticky-actions"><button class="btn btn-white" data-share="' + it.id + '">' + icon("share") + ' Поделиться</button><button class="btn btn-primary" data-edit="' + it.id + '">' + icon("edit") + " Изменить</button></div>";
  detailSecrets = it;
}
let detailSecrets = null;

function blankItem(type) {
  const now = Date.now();
  return {
    id: uid(), type, title: "", category: type === "note" ? "Личное" : "Другое",
    username: "", password: type === "password" ? "" : "", url: "", comment: "", body: "",
    fields: [], favorite: false, createdAt: now, updatedAt: now,
    thumb: { kind: "preset", icon: type === "note" ? "note" : "key", color: type === "note" ? "amber" : "blue" },
  };
}

function renderEditor() {
  const ed = state.editor;
  const it = ed.item;
  const cats = it.type === "note" ? NOTE_CATS : PASS_CATS;
  const st = strengthOf(it.password);
  let html = '<section class="screen no-nav"><div class="page-title"><button class="back-btn" data-back="1">' + icon("back") + "</button><h1>" + (ed.isNew ? (it.type === "note" ? "Новая заметка" : "Новый пароль") : "Изменить") + '</h1><button class="icon-btn" data-favdraft="1">' + icon(it.favorite ? "star" : "staro") + "</button></div>";
  html += '<div class="card"><div class="thumb-picker">' + thumbHtml(it).replace('class="thumb', 'class="thumb thumb-preview') + '<div><b>Превью и миниатюра</b><p class="hint" style="margin:4px 0 8px">Фото из галереи или готовая иконка</p><div class="row-btns" style="margin:0"><button class="btn btn-ghost" data-pickimg="1">' + icon("image") + ' Фото</button><button class="btn btn-ghost" data-presets="1">Иконки</button></div></div></div>';
  html += fieldHtml({ id: "f-title", label: "Название", value: it.title, bind: "title", placeholder: "Например, Почта" });
  html += '<div class="field"><span>Категория</span><div class="pills">' + cats.map((c) => '<button type="button" class="pill' + (it.category === c ? " active" : "") + '" data-setcat="' + esc(c) + '">' + esc(c) + "</button>").join("") + "</div></div>";
  html += fieldHtml({ id: "f-cat", label: "Своя категория", value: it.category, bind: "category" });
  if (it.type === "password") {
    html += fieldHtml({ id: "f-user", label: "Логин / Email", value: it.username, bind: "username" });
    html += fieldHtml({ id: "f-pass", label: "Пароль", value: it.password, bind: "password", secret: true, gen: true });
    html += '<div id="ed-strength" style="margin:-4px 0 12px">' + strengthBar(st) + '<ul class="hints">' + st.hints.map((h) => "<li>" + esc(h) + "</li>").join("") + "</ul></div>";
    html += fieldHtml({ id: "f-url", label: "Сайт / URL", value: it.url, bind: "url", inputType: "url" });
    html += fieldHtml({ id: "f-comment", label: "Комментарий", value: it.comment, bind: "comment", area: true });
    html += '<div class="custom-head"><b>Дополнительные поля</b><button class="btn btn-ghost" data-addfield="1">' + icon("plus") + " Добавить поле</button></div>";
    (it.fields || []).forEach((f, i) => {
      html += fieldHtml({ id: "f-fl-" + f.id, label: "Название поля " + (i + 1), value: f.label, bind: "field-label", fid: f.id });
      html += fieldHtml({ id: "f-fv-" + f.id, label: f.label || "Значение", value: f.value, bind: "field-value", fid: f.id, secret: !!f.secret, del: true });
      html += '<label class="secret-toggle"><input type="checkbox" data-secretfield="' + f.id + '"' + (f.secret ? " checked" : "") + "> Скрывать как пароль</label>";
    });
  } else {
    html += fieldHtml({ id: "f-body", label: "Текст", value: it.body, bind: "body", area: true, placeholder: "Любой текст: коды, реквизиты, заметки" });
    html += fieldHtml({ id: "f-comment", label: "Комментарий", value: it.comment, bind: "comment", area: true });
  }
  if (!ed.isNew) html += '<p class="dates">Создано: ' + fmtDate(it.createdAt) + " · Изменено: " + fmtDate(it.updatedAt) + "</p>";
  html += '</div></section><div class="sticky-actions"><button class="btn btn-white" data-back="1">Отмена</button><button class="btn btn-primary" data-save="1">' + icon("check") + " Сохранить</button></div>";
  html += '<input id="imgfile" class="hidden-file" type="file" accept="image/*">';
  app.innerHTML = html;
  const pass = $("#f-pass");
  if (pass) {
    // generator button is separate; add inline generator opener next to strength
  }
}

function renderSetup() {
  app.innerHTML = '<section class="screen auth"><div class="brand-lock">' + icon("lock") + '</div><h1>Менеджер паролей</h1><p class="lead">Создайте мастер-пароль. Им шифруется всё хранилище на этом устройстве.</p><div class="auth-card">' +
    fieldHtml({ id: "su-name", label: "Ваше имя", value: "Виталий", bind: "setup-name" }) +
    fieldHtml({ id: "su-master", label: "Мастер-пароль", value: "", bind: "setup-master", secret: true, placeholder: "Минимум 6 символов" }) +
    '<div id="su-strength"></div>' +
    fieldHtml({ id: "su-master2", label: "Повторите мастер-пароль", value: "", bind: "setup-master2", secret: true }) +
    fieldHtml({ id: "su-pin", label: "Короткий PIN, 4–6 цифр (необязательно)", value: "", bind: "setup-pin", secret: true, inputType: "password", placeholder: "Например, 1234" }) +
    fieldHtml({ id: "su-pin2", label: "Повторите PIN", value: "", bind: "setup-pin2", secret: true }) +
    '<label class="check"><input id="su-demo" type="checkbox" checked> <span>Добавить демо-записи для проверки</span></label>' +
    '<p class="hint">Мастер-пароль нельзя восстановить. Если его забыть, данные не открыть.</p>' +
    (state.authError ? '<p class="warn">' + esc(state.authError) + "</p>" : "") +
    '<button class="btn btn-primary btn-block" data-setup="1">Создать хранилище</button></div></section>';
}

function renderMasterUnlock(opts = {}) {
  const title = opts.title || "Введите мастер-пароль";
  const lead = opts.lead || "Хранилище заблокировано";
  app.innerHTML = '<section class="screen auth"><div class="brand-lock">' + icon("lock") + "</div><h1>" + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p><div class="auth-card">' +
    fieldHtml({ id: "un-master", label: "Мастер-пароль", value: "", secret: true }) +
    (state.authError ? '<p class="warn">' + esc(state.authError) + "</p>" : "") +
    '<button class="btn btn-primary btn-block" data-unlock-master="' + esc(opts.mode || "unlock") + '">Открыть</button>' +
    (envelope && envelope.pin && !envelope.pinLocked && (opts.mode || "unlock") === "unlock" ? '<button class="text-link" data-pin-screen="1">Войти по короткому PIN</button>' : "") +
    "</div></section>";
  setTimeout(() => $("#un-master") && $("#un-master").focus(), 50);
}

function renderPin() {
  const len = (envelope && envelope.pinLength) || 4;
  const dots = Math.max(len, state.pinBuf.length, 4);
  let title = "Короткий пароль";
  let lead = "Введите PIN";
  if (state.pinMode === "reset-new") { title = "Новый PIN"; lead = "Придумайте PIN из 4–6 цифр"; }
  if (state.pinMode === "reset-confirm") { title = "Повторите PIN"; lead = "Введите новый PIN ещё раз"; }
  app.innerHTML = '<section class="screen auth"><div class="brand-lock">' + icon("key") + "</div><h1>" + title + '</h1><p class="lead">' + lead + "</p>" +
    '<div class="pin-dots' + (state.authError ? " shake" : "") + '">' + Array.from({ length: Math.min(6, dots) }, (_, i) => '<i class="' + (i < state.pinBuf.length ? "on" : "") + '"></i>').join("") + "</div>" +
    (state.authError ? '<p class="warn center">' + esc(state.authError) + "</p>" : "") +
    '<div class="pad">' + [1,2,3,4,5,6,7,8,9].map((n) => '<button data-digit="' + n + '">' + n + "</button>").join("") +
    '<button class="soft" data-pin-clear="1">Стереть</button><button data-digit="0">0</button><button class="soft" data-pin-ok="1">OK</button></div>' +
    (state.pinMode === "unlock" ? '<button class="text-link" data-master-screen="1">Войти по мастер-паролю</button><button class="text-link" data-forgot-pin="1">Забыли PIN? Сбросить через мастер-пароль</button>' : '<button class="text-link" data-pin-cancel="1">Отмена</button>') +
    "</section>";
}

function render() {
  if (state.screen === "setup") return renderSetup();
  if (state.screen === "master") return renderMasterUnlock(state.masterOpts || {});
  if (state.screen === "pin") return renderPin();
  if (state.screen === "detail") return renderDetail();
  if (state.screen === "editor") return renderEditor();
  if (state.tab === "vault") return renderVault();
  if (state.tab === "notes") return renderNotes();
  if (state.tab === "generator") return renderGenerator();
  if (state.tab === "settings") return renderSettings();
  return renderHome();
}

function lockVault() {
  vaultKeyRaw = null;
  data = null;
  state.detailId = null;
  state.editor = null;
  state.revealed = {};
  state.pinBuf = "";
  state.authError = "";
  state.query = "";
  envelope = loadEnvelope();
  if (!envelope) state.screen = "setup";
  else if (envelope.pin && !envelope.pinLocked) { state.screen = "pin"; state.pinMode = "unlock"; }
  else state.screen = "master";
  closeModal();
  render();
}

function armIdle() {
  clearTimeout(idleTimer);
  if (!data) return;
  const min = data.settings.autoLockMin;
  if (!min) return;
  idleTimer = setTimeout(() => { if (data) { persist().finally(lockVault); toast("Хранилище заблокировано"); } }, min * 60000);
}

async function finishUnlock(raw) {
  vaultKeyRaw = raw;
  const key = await importVaultKey(raw);
  const json = new TextDecoder().decode(await aesDecrypt(key, envelope.vault));
  data = JSON.parse(json);
  if (!data.settings) data.settings = defaultData().settings;
  state.view = data.settings.view || "list";
  state.sort = data.settings.sort || "updated-desc";
  state.screen = "main";
  state.tab = "home";
  state.authError = "";
  armIdle();
  render();
}

async function createVault() {
  const name = ($("#su-name") && $("#su-name").value.trim()) || "Виталий";
  const master = $("#su-master").value;
  const master2 = $("#su-master2").value;
  const pin = ($("#su-pin").value || "").trim();
  const pin2 = ($("#su-pin2").value || "").trim();
  const demo = $("#su-demo").checked;
  if (master.length < 6) { state.authError = "Мастер-пароль должен быть не короче 6 символов"; render(); return; }
  if (master !== master2) { state.authError = "Мастер-пароли не совпадают"; render(); return; }
  if (pin || pin2) {
    if (!/^\d{4,6}$/.test(pin)) { state.authError = "PIN должен содержать 4–6 цифр"; render(); return; }
    if (pin !== pin2) { state.authError = "PIN не совпадает"; render(); return; }
  }
  const raw = crypto.getRandomValues(new Uint8Array(32));
  data = defaultData(name);
  if (demo) data.items = demoItems();
  const key = await importVaultKey(raw);
  envelope = {
    v: 1,
    format: "pm-vault",
    kdf: "PBKDF2-SHA256",
    master: await wrapRaw(master, raw, ITER_MASTER),
    pin: null,
    pinLength: 0,
    pinFails: 0,
    pinLocked: false,
    vault: await aesEncrypt(key, new TextEncoder().encode(JSON.stringify(data))),
    createdAt: Date.now(),
  };
  if (pin) {
    envelope.pin = await wrapRaw(pin, raw, ITER_PIN);
    envelope.pinLength = pin.length;
  }
  vaultKeyRaw = raw;
  saveEnvelope();
  state.screen = "main";
  state.tab = "home";
  state.authError = "";
  armIdle();
  render();
  toast(demo ? "Хранилище создано, демо-записи добавлены" : "Хранилище создано");
}

async function unlockWithMaster(mode) {
  const master = $("#un-master").value;
  try {
    const raw = await unwrapRaw(master, envelope.master);
    envelope.pinFails = 0;
    envelope.pinLocked = false;
    saveEnvelope();
    if (mode === "reset-pin") {
      vaultKeyRaw = raw;
      const key = await importVaultKey(raw);
      data = JSON.parse(new TextDecoder().decode(await aesDecrypt(key, envelope.vault)));
      state.screen = "pin";
      state.pinMode = "reset-new";
      state.pinBuf = "";
      state.pinDraft = "";
      state.authError = "";
      render();
      toast("Мастер-пароль принят. Задайте новый PIN");
      return;
    }
    await finishUnlock(raw);
  } catch {
    state.authError = "Неверный мастер-пароль";
    renderMasterUnlock(state.masterOpts || {});
  }
}

async function tryPin() {
  const pin = state.pinBuf;
  if (state.pinMode === "reset-new") {
    if (!/^\d{4,6}$/.test(pin)) { state.authError = "PIN: 4–6 цифр"; state.pinBuf = ""; render(); return; }
    state.pinDraft = pin;
    state.pinBuf = "";
    state.pinMode = "reset-confirm";
    state.authError = "";
    render();
    return;
  }
  if (state.pinMode === "reset-confirm") {
    if (pin !== state.pinDraft) { state.authError = "PIN не совпадает"; state.pinBuf = ""; state.pinMode = "reset-new"; render(); return; }
    envelope.pin = await wrapRaw(pin, vaultKeyRaw, ITER_PIN);
    envelope.pinLength = pin.length;
    envelope.pinFails = 0;
    envelope.pinLocked = false;
    await persist();
    state.pinBuf = "";
    state.pinMode = "unlock";
    state.screen = "main";
    state.tab = "settings";
    render();
    toast("Короткий PIN сохранён");
    return;
  }
  if (!envelope.pin || envelope.pinLocked) {
    state.screen = "master";
    render();
    return;
  }
  try {
    const raw = await unwrapRaw(pin, envelope.pin);
    envelope.pinFails = 0;
    saveEnvelope();
    state.pinBuf = "";
    await finishUnlock(raw);
  } catch {
    envelope.pinFails = (envelope.pinFails || 0) + 1;
    state.pinBuf = "";
    if (envelope.pinFails >= 5) {
      envelope.pinLocked = true;
      saveEnvelope();
      state.screen = "master";
      state.masterOpts = { title: "Нужен мастер-пароль", lead: "Слишком много неверных PIN. Войдите мастер-паролем." };
      state.authError = "";
      render();
      return;
    }
    saveEnvelope();
    state.authError = "Неверный PIN. Осталось попыток: " + (5 - envelope.pinFails);
    render();
  }
}

function syncEditorFromDom() {
  const ed = state.editor;
  if (!ed) return;
  const it = ed.item;
  const map = { "f-title": "title", "f-cat": "category", "f-user": "username", "f-pass": "password", "f-url": "url", "f-comment": "comment", "f-body": "body" };
  for (const [id, key] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) it[key] = el.value;
  }
  (it.fields || []).forEach((f) => {
    const lab = document.getElementById("f-fl-" + f.id);
    const val = document.getElementById("f-fv-" + f.id);
    if (lab) f.label = lab.value;
    if (val) f.value = val.value;
  });
}

async function saveEditor() {
  syncEditorFromDom();
  const it = state.editor.item;
  if (!String(it.title || "").trim()) { toast("Укажите название"); return; }
  it.title = it.title.trim();
  it.updatedAt = Date.now();
  if (state.editor.isNew) {
    it.createdAt = it.createdAt || Date.now();
    data.items.unshift(it);
  } else {
    const idx = data.items.findIndex((x) => x.id === it.id);
    if (idx >= 0) data.items[idx] = it;
  }
  await persist();
  state.detailId = it.id;
  state.editor = null;
  state.screen = "detail";
  render();
  toast("Сохранено");
}

function openEditor(item, isNew) {
  state.editor = { item: JSON.parse(JSON.stringify(item)), isNew: !!isNew };
  state.screen = "editor";
  state.revealed = {};
  render();
}

function pasteFallback(targetId) {
  openSheet('<h2>Вставить</h2><p class="hint">Буфер обмена недоступен напрямую. Вставьте текст в поле ниже.</p>' +
    fieldHtml({ id: "paste-box", label: "Текст", value: "", area: true }) +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" data-paste-apply="' + targetId + '">Вставить</button></div>');
}

async function pasteInto(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const text = await readClipboard();
  if (text == null) { pasteFallback(id); return; }
  el.value = text;
  el.dispatchEvent(new Event("input", { bubbles: true }));
  toast("Вставлено");
}

function downloadFile(filename, text, mime) {
  const blob = new Blob([text], { type: mime || "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function csvEscape(v) {
  const s = String(v ?? "");
  if (/[",\n\r;]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}
function toCsv(items) {
  const head = ["type", "name", "category", "url", "username", "password", "note", "comment", "favorite", "createdAt", "updatedAt", "fields"];
  const rows = [head.join(",")];
  for (const it of items) {
    rows.push([
      it.type, it.title, it.category, it.url, it.username, it.password,
      it.type === "note" ? it.body : "", it.comment, it.favorite ? "1" : "0",
      it.createdAt ? new Date(it.createdAt).toISOString() : "",
      it.updatedAt ? new Date(it.updatedAt).toISOString() : "",
      JSON.stringify(it.fields || []),
    ].map(csvEscape).join(","));
  }
  return rows.join("\n");
}
function parseCsv(text) {
  const src = text.replace(/^\uFEFF/, "");
  const firstLine = src.split(/\r?\n/, 1)[0] || "";
  const delim = (firstLine.split(";").length > firstLine.split(",").length) ? ";" : (firstLine.split("\t").length > firstLine.split(",").length ? "\t" : ",");
  const rows = [];
  let row = [], cur = "", q = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (q) {
      if (c === '"') {
        if (src[i + 1] === '"') { cur += '"'; i++; }
        else q = false;
      } else cur += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else if (c === "\r") {}
    else cur += c;
  }
  if (cur.length || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((c) => String(c).trim()));
}
function normHeader(h) {
  return String(h || "").trim().toLowerCase().replace(/^\uFEFF/, "");
}
function pick(obj, names) {
  for (const n of names) if (obj[n] != null && String(obj[n]).trim() !== "") return String(obj[n]);
  return "";
}
function itemsFromCsv(text) {
  const rows = parseCsv(text);
  if (rows.length < 2) throw new Error("В CSV нет строк");
  const headers = rows[0].map(normHeader);
  const out = [];
  for (const r of rows.slice(1)) {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = r[i] ?? ""; });
    const title = pick(obj, ["name", "title", "название", "account", "имя"]);
    const url = pick(obj, ["url", "login_uri", "website", "web site", "сайт"]);
    const username = pick(obj, ["username", "login", "login name", "login_username", "логин", "email", "user"]);
    const password = pick(obj, ["password", "login_password", "пароль"]);
    const note = pick(obj, ["note", "notes", "comment", "comments", "комментарий", "заметка"]);
    const category = pick(obj, ["category", "folder", "group", "категория", "grouping"]);
    const typeRaw = pick(obj, ["type", "тип"]).toLowerCase();
    const isNote = typeRaw === "note" || typeRaw === "заметка" || (!password && !username && !!note && !url);
    const now = Date.now();
    let fields = [];
    if (obj.fields) {
      try { const parsed = JSON.parse(obj.fields); if (Array.isArray(parsed)) fields = parsed; } catch {}
    }
    out.push({
      id: uid(),
      type: isNote ? "note" : "password",
      title: title || url || username || "Импорт",
      category: category || (isNote ? "Личное" : "Другое"),
      username, password, url,
      comment: isNote ? "" : note,
      body: isNote ? note : "",
      fields,
      favorite: /^(1|true|yes|да)$/i.test(pick(obj, ["favorite", "fav"])),
      createdAt: Date.parse(pick(obj, ["createdat", "created"])) || now,
      updatedAt: Date.parse(pick(obj, ["updatedat", "updated"])) || now,
      thumb: { kind: "preset", icon: isNote ? "note" : "key", color: isNote ? "amber" : "blue" },
    });
  }
  return out;
}
function normalizeImportedItems(payload) {
  let arr = [];
  if (Array.isArray(payload)) arr = payload;
  else if (payload && Array.isArray(payload.items)) arr = payload.items;
  else if (payload && Array.isArray(payload.passwords)) arr = payload.passwords;
  else throw new Error("Не найден список записей");
  const now = Date.now();
  return arr.map((it) => ({
    id: uid(),
    type: it.type === "note" ? "note" : "password",
    title: it.title || it.name || "Без названия",
    category: it.category || it.folder || "Другое",
    username: it.username || it.login || "",
    password: it.password || "",
    url: it.url || it.website || "",
    comment: it.comment || (it.type === "note" ? "" : (it.note || it.notes || "")),
    body: it.body || (it.type === "note" ? (it.note || it.notes || it.text || "") : (it.body || "")),
    fields: Array.isArray(it.fields) ? it.fields.map((f) => ({ id: f.id || uid(), label: f.label || f.name || "Поле", value: f.value || "", secret: !!f.secret })) : [],
    favorite: !!it.favorite,
    createdAt: it.createdAt || now,
    updatedAt: it.updatedAt || now,
    thumb: it.thumb && (it.thumb.kind === "image" || it.thumb.kind === "preset") ? it.thumb : { kind: "preset", icon: it.type === "note" ? "note" : "key", color: "blue" },
  }));
}

async function decryptBackup(obj, password) {
  const raw = await unwrapRaw(password, obj.master);
  const key = await importVaultKey(raw);
  const json = new TextDecoder().decode(await aesDecrypt(key, obj.vault));
  const parsed = JSON.parse(json);
  return normalizeImportedItems(parsed);
}

function mergeItems(items) {
  data.items = items.concat(data.items);
  scheduleSave();
  persist();
}

function openImport() {
  openSheet('<h2>Импорт</h2><p class="hint">JSON (обычный или зашифрованный .vault.json), CSV из Chrome, Яндекс Браузера, Bitwarden или KeePass. Можно вставить текст.</p>' +
    '<div class="stack"><button class="btn btn-primary" data-import-file="1">' + icon("upload") + ' Выбрать файл</button></div>' +
    fieldHtml({ id: "import-text", label: "Или вставьте JSON / CSV", value: "", area: true }) +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Закрыть</button><button class="btn btn-orange" data-import-paste="1">Импортировать текст</button></div>' +
    '<input id="import-file" class="hidden-file" type="file" accept=".json,.csv,.txt,application/json,text/csv,text/plain">');
}
function openExport() {
  openSheet('<h2>Экспорт</h2><div class="stack">' +
    '<button class="choice" data-export="enc"><span>Зашифрованная копия (.vault.json)</span>' + icon("lock") + "</button>" +
    '<button class="choice" data-export="json"><span>Обычный JSON</span>' + icon("download") + "</button>" +
    '<button class="choice" data-export="csv"><span>CSV</span>' + icon("download") + "</button></div>" +
    '<p class="warn">Обычный JSON и CSV не зашифрованы. Не отправляйте их в открытые чаты.</p>' +
    '<button class="btn btn-ghost btn-block" data-close="1">Закрыть</button>');
}

async function handleImportText(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) { toast("Пустой текст"); return; }
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    let obj;
    try { obj = JSON.parse(trimmed); } catch { toast("Не удалось прочитать JSON"); return; }
    if (obj && obj.master && obj.vault && (obj.format === "pm-vault-encrypted" || obj.format === "pm-vault" || obj.kdf)) {
      closeModal();
      openSheet('<h2>Зашифрованная копия</h2><p class="hint">Введите мастер-пароль, которым была защищена эта копия.</p>' +
        fieldHtml({ id: "bk-pass", label: "Мастер-пароль копии", value: "", secret: true }) +
        '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" id="bk-go">Расшифровать</button></div>');
      $("#bk-go").onclick = async () => {
        try {
          const items = await decryptBackup(obj, $("#bk-pass").value);
          mergeItems(items);
          closeModal();
          render();
          toast("Импортировано записей: " + items.length);
        } catch { toast("Неверный пароль или повреждённый файл"); }
      };
      return;
    }
    try {
      const items = normalizeImportedItems(obj);
      mergeItems(items);
      closeModal();
      render();
      toast("Импортировано записей: " + items.length);
    } catch (e) { toast(e.message || "Не удалось импортировать"); }
    return;
  }
  try {
    const items = itemsFromCsv(trimmed);
    mergeItems(items);
    closeModal();
    render();
    toast("Импортировано записей: " + items.length);
  } catch (e) { toast(e.message || "Не удалось разобрать CSV"); }
}

function shareTextFor(it, mode) {
  if (it.type === "note") {
    return (it.title || "") + "\n\n" + (it.body || "") + (it.comment ? "\n\n" + it.comment : "");
  }
  if (mode === "password") return it.password || "";
  if (mode === "login") return "Логин: " + (it.username || "") + "\nПароль: " + (it.password || "");
  const lines = [
    it.title || "",
    "Логин: " + (it.username || ""),
    "Пароль: " + (it.password || ""),
  ];
  if (it.url) lines.push("Сайт: " + it.url);
  if (it.comment) lines.push("Комментарий: " + it.comment);
  (it.fields || []).forEach((f) => lines.push((f.label || "Поле") + ": " + (f.value || "")));
  return lines.join("\n");
}
async function doShare(text, title) {
  if (navigator.share) {
    try { await navigator.share({ title: title || "Пароль", text }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  await copyText(text, "Скопировано для отправки");
}
function openShare(it) {
  if (it.type === "note") {
    openSheet('<h2>Поделиться</h2><p class="hint">Будет отправлен текст заметки.</p><div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" data-sharego="note">Поделиться</button></div>');
    modalRoot.querySelector("[data-sharego]").onclick = () => { closeModal(); doShare(shareTextFor(it, "all"), it.title); };
    return;
  }
  openSheet('<h2>Поделиться</h2><p class="hint">Выберите, что отправить. На Android откроется системное меню «Поделиться».</p>' +
    '<button class="choice active" data-sharemode="password">Только пароль</button>' +
    '<button class="choice" data-sharemode="login">Логин и пароль</button>' +
    '<button class="choice" data-sharemode="all">Вся запись</button>' +
    '<div class="row-btns"><button class="btn btn-ghost" data-sharecopy="1">Скопировать</button><button class="btn btn-primary" data-sharego="1">' + icon("share") + " Поделиться</button></div>");
  let mode = "password";
  modalRoot.querySelectorAll("[data-sharemode]").forEach((b) => b.onclick = () => {
    mode = b.getAttribute("data-sharemode");
    modalRoot.querySelectorAll("[data-sharemode]").forEach((x) => x.classList.toggle("active", x === b));
  });
  modalRoot.querySelector("[data-sharego]").onclick = () => { const t = shareTextFor(it, mode); closeModal(); doShare(t, it.title); };
  modalRoot.querySelector("[data-sharecopy]").onclick = () => { copyText(shareTextFor(it, mode)); };
}

function openSort() {
  openSheet("<h2>Сортировка</h2>" + SORTS.map(([id, label]) => '<button class="choice' + (state.sort === id ? " active" : "") + '" data-setsort="' + id + '">' + esc(label) + (state.sort === id ? icon("check") : "") + "</button>").join(""));
}

function openPresets() {
  syncEditorFromDom();
  const t = state.editor.item.thumb || { kind: "preset", icon: "key", color: "blue" };
  const color = t.color || "blue";
  openSheet('<h2>Миниатюра</h2><p class="hint">Цвет</p><div class="color-row">' + Object.keys(COLORS).map((c) => '<button class="swatch' + (c === color ? " sel" : "") + '" data-color="' + c + '" style="background:' + COLORS[c] + '"></button>').join("") + '</div><p class="hint">Иконка</p><div class="preset-grid">' +
    PRESET_ICONS.map((ic) => '<button class="preset' + (t.kind === "preset" && t.icon === ic ? " sel" : "") + '" data-preset="' + ic + '" style="background:' + (COLORS[color] || COLORS.blue) + '">' + icon(ic) + "</button>").join("") +
    '</div><div class="row-btns"><button class="btn btn-ghost" data-pickimg="1">Загрузить фото</button><button class="btn btn-primary" data-close="1">Готово</button></div>');
}

async function compressImage(file) {
  const bmp = await createImageBitmap(file);
  const max = 720;
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  c.getContext("2d").drawImage(bmp, 0, 0, w, h);
  let url = c.toDataURL("image/webp", 0.82);
  if (!url.startsWith("data:image/webp")) url = c.toDataURL("image/jpeg", 0.82);
  return url;
}

function askMasterSheet(title, hint, onOk) {
  openSheet('<h2>' + esc(title) + '</h2><p class="hint">' + esc(hint) + '</p>' +
    fieldHtml({ id: "ask-master", label: "Мастер-пароль", value: "", secret: true }) +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" id="ask-ok">Продолжить</button></div>');
  $("#ask-ok").onclick = async () => {
    try {
      const raw = await unwrapRaw($("#ask-master").value, envelope.master);
      if (vaultKeyRaw && b64(raw) !== b64(vaultKeyRaw)) throw new Error("mismatch");
      onOk($("#ask-master").value, raw);
    } catch { toast("Неверный мастер-пароль"); }
  };
}

function openChangeMaster() {
  askMasterSheet("Сменить мастер-пароль", "Сначала подтвердите текущий мастер-пароль.", () => {
    openSheet("<h2>Новый мастер-пароль</h2>" +
      fieldHtml({ id: "nm1", label: "Новый мастер-пароль", value: "", secret: true }) +
      fieldHtml({ id: "nm2", label: "Повторите новый мастер-пароль", value: "", secret: true }) +
      '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" id="nm-ok">Сохранить</button></div>');
    $("#nm-ok").onclick = async () => {
      const a = $("#nm1").value, b = $("#nm2").value;
      if (a.length < 6) { toast("Минимум 6 символов"); return; }
      if (a !== b) { toast("Пароли не совпадают"); return; }
      envelope.master = await wrapRaw(a, vaultKeyRaw, ITER_MASTER);
      await persist();
      closeModal();
      render();
      toast("Мастер-пароль изменён, хранилище перешифровано");
    };
  });
}

function openChangePin() {
  askMasterSheet("Короткий PIN", "Чтобы задать или сменить PIN, подтвердите мастер-пароль.", () => {
    openSheet("<h2>Новый PIN</h2>" +
      fieldHtml({ id: "np1", label: "PIN, 4–6 цифр", value: "", secret: true }) +
      fieldHtml({ id: "np2", label: "Повторите PIN", value: "", secret: true }) +
      '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" id="np-ok">Сохранить PIN</button></div>');
    $("#np-ok").onclick = async () => {
      const a = ($("#np1").value || "").trim();
      const b = ($("#np2").value || "").trim();
      if (!/^\d{4,6}$/.test(a)) { toast("PIN: 4–6 цифр"); return; }
      if (a !== b) { toast("PIN не совпадает"); return; }
      envelope.pin = await wrapRaw(a, vaultKeyRaw, ITER_PIN);
      envelope.pinLength = a.length;
      envelope.pinFails = 0;
      envelope.pinLocked = false;
      saveEnvelope();
      closeModal();
      render();
      toast("PIN сохранён");
    };
  });
}
function openDisablePin() {
  askMasterSheet("Отключить PIN", "Подтвердите мастер-пароль, чтобы отключить короткий PIN.", async () => {
    envelope.pin = null;
    envelope.pinLength = 0;
    envelope.pinLocked = false;
    saveEnvelope();
    closeModal();
    render();
    toast("PIN отключён");
  });
}

function openAutolock() {
  const cur = data.settings.autoLockMin ?? 5;
  const opts = [[0, "Никогда"], [1, "Через 1 минуту"], [5, "Через 5 минут"], [15, "Через 15 минут"]];
  openSheet("<h2>Автоблокировка</h2>" + opts.map(([n, label]) => '<button class="choice' + (cur === n ? " active" : "") + '" data-lockmin="' + n + '">' + label + "</button>").join(""));
}

function openName() {
  openSheet("<h2>Имя</h2>" + fieldHtml({ id: "nm-owner", label: "Имя в приветствии", value: data.settings.ownerName || "" }) +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" id="nm-save">Сохранить</button></div>');
  $("#nm-save").onclick = () => {
    data.settings.ownerName = $("#nm-owner").value.trim() || "Виталий";
    scheduleSave();
    closeModal();
    render();
  };
}

function openWipe() {
  askMasterSheet("Удалить хранилище", "Все записи на этом устройстве будут удалены. Это нельзя отменить.", () => {
    localStorage.removeItem(STORE_KEY);
    envelope = null;
    lockVault();
    toast("Хранилище удалено");
  });
}

function openGeneratorForField(fieldId) {
  if (!state.gen.value) state.gen.value = generatePassword(state.gen);
  openSheet("<h2>Генератор</h2>" + genControls("modal") +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Закрыть</button><button class="btn btn-primary" data-genapply="' + fieldId + '">Подставить</button></div>');
}

document.addEventListener("input", (e) => {
  const t = e.target;
  if (!t) return;
  armIdle();
  if (t.id === "search") {
    state.query = t.value;
    const pos = t.selectionStart;
    render();
    const s = $("#search");
    if (s) { s.focus(); try { s.setSelectionRange(pos, pos); } catch {} }
    return;
  }
  if (t.id === "su-master") {
    const box = $("#su-strength");
    if (box) {
      const st = strengthOf(t.value);
      box.innerHTML = strengthBar(st);
    }
  }
  if (t.id === "f-pass") {
    const box = $("#ed-strength");
    if (box) {
      const st = strengthOf(t.value);
      box.innerHTML = strengthBar(st) + '<ul class="hints">' + st.hints.map((h) => "<li>" + esc(h) + "</li>").join("") + "</ul>";
    }
    if (state.editor) state.editor.item.password = t.value;
  }
  if (t.matches("[data-genlen]")) {
    state.gen.length = Number(t.value);
    state.gen.value = generatePassword(state.gen);
    const out = $("#gen-out") || $("#modal-out");
    if (out) out.textContent = state.gen.value;
    const len = $("#gen-len") || $("#modal-len");
    if (len) len.textContent = String(state.gen.length);
  }
});

document.addEventListener("click", async (e) => {
  const t = e.target.closest("button, [data-open], .modal-back");
  if (!t) return;
  armIdle();

  if (t.classList.contains("modal-back") && e.target === t) { closeModal(); return; }
  if (t.hasAttribute("data-close") && (t.classList.contains("modal-back") ? e.target === t : true) && t.closest(".sheet")) { closeModal(); return; }
  if (t.dataset.close && t.tagName === "BUTTON") { closeModal(); return; }

  if (t.dataset.setup) { await createVault(); return; }
  if (t.dataset.unlockMaster) { await unlockWithMaster(t.dataset.unlockMaster); return; }
  if (t.dataset.pinScreen) { state.screen = "pin"; state.pinMode = "unlock"; state.authError = ""; state.pinBuf = ""; render(); return; }
  if (t.dataset.masterScreen) { state.screen = "master"; state.masterOpts = {}; state.authError = ""; render(); return; }
  if (t.dataset.forgotPin) { state.screen = "master"; state.masterOpts = { mode: "reset-pin", title: "Сброс PIN", lead: "Введите мастер-пароль, затем задайте новый короткий PIN" }; state.authError = ""; render(); return; }
  if (t.dataset.pinCancel) { state.pinMode = "unlock"; state.pinBuf = ""; if (data) { state.screen = "main"; } else lockVault(); render(); return; }
  if (t.dataset.digit != null) {
    if (state.pinBuf.length < 6) state.pinBuf += t.dataset.digit;
    state.authError = "";
    const expected = state.pinMode === "unlock" ? (envelope.pinLength || 4) : 0;
    render();
    if (state.pinMode === "unlock" && state.pinBuf.length === expected) await tryPin();
    return;
  }
  if (t.dataset.pinClear) { state.pinBuf = state.pinBuf.slice(0, -1); state.authError = ""; render(); return; }
  if (t.dataset.pinOk) { await tryPin(); return; }

  if (t.dataset.tab) {
    state.tab = t.dataset.tab;
    state.screen = "main";
    state.category = "";
    if (state.tab === "vault") state.filter = "all";
    if (state.tab === "notes") state.filter = "all";
    render();
    return;
  }
  if (t.dataset.lock) { await persist(); lockVault(); toast("Заблокировано"); return; }
  if (t.dataset.goImport) { state.tab = "settings"; state.screen = "main"; render(); openImport(); return; }
  if (t.dataset.filter) { state.filter = t.dataset.filter; state.category = ""; render(); return; }
  if (t.dataset.cat) { state.category = state.category === t.dataset.cat ? "" : t.dataset.cat; state.filter = "all"; render(); return; }
  if (t.dataset.view) {
    state.view = t.dataset.view;
    if (data) { data.settings.view = state.view; scheduleSave(); }
    render();
    return;
  }
  if (t.dataset.sort) { openSort(); return; }
  if (t.dataset.setsort) {
    state.sort = t.dataset.setsort;
    if (data) { data.settings.sort = state.sort; scheduleSave(); }
    closeModal();
    render();
    return;
  }
  if (t.dataset.weak) { state.filter = "weak"; state.category = ""; state.tab = "vault"; state.screen = "main"; render(); return; }
  if (t.dataset.tile) {
    const id = t.dataset.tile;
    state.screen = "main";
    state.category = "";
    if (id === "notes") { state.tab = "notes"; state.filter = "all"; }
    else if (id === "passwords") { state.tab = "vault"; state.filter = "all"; }
    else if (id === "favorites") { state.tab = "home"; state.filter = "favorites"; }
    else if (id === "weak") { state.tab = "vault"; state.filter = "weak"; }
    else if (id === "more") { state.tab = "vault"; state.filter = "all"; }
    else if (id.startsWith("cat:")) { state.tab = "home"; state.filter = "all"; state.category = id.slice(4); }
    render();
    return;
  }
  if (t.dataset.add) {
    const type = state.tab === "notes" ? "note" : "password";
    if (state.tab === "home") {
      openSheet('<h2>Что добавить?</h2><button class="choice" data-addtype="password">Пароль</button><button class="choice" data-addtype="note">Заметку</button>');
      return;
    }
    openEditor(blankItem(type), true);
    return;
  }
  if (t.dataset.addtype) { closeModal(); openEditor(blankItem(t.dataset.addtype), true); return; }

  if (t.dataset.copyitem) {
    e.stopPropagation();
    const it = findItem(t.dataset.copyitem);
    if (!it) return;
    await copyText(it.type === "note" ? (it.body || it.title) : (it.password || ""), it.type === "note" ? "Текст скопирован" : "Пароль скопирован");
    return;
  }
  const openId = t.dataset.open || (t.closest("[data-open]") && !t.dataset.copyitem ? t.closest("[data-open]").dataset.open : null);
  if (openId && !t.dataset.copyitem) {
    state.detailId = openId;
    state.screen = "detail";
    state.revealed = {};
    render();
    return;
  }
  if (t.dataset.back) {
    if (state.screen === "editor") {
      if (state.editor && !state.editor.isNew) state.screen = "detail";
      else state.screen = "main";
      state.editor = null;
    } else state.screen = "main";
    render();
    return;
  }
  if (t.dataset.edit) { const it = findItem(t.dataset.edit); if (it) openEditor(it, false); return; }
  if (t.dataset.fav) {
    const it = findItem(t.dataset.fav);
    if (it) { it.favorite = !it.favorite; it.updatedAt = Date.now(); await persist(); render(); }
    return;
  }
  if (t.dataset.favdraft) { syncEditorFromDom(); state.editor.item.favorite = !state.editor.item.favorite; renderEditor(); return; }
  if (t.dataset.del) {
    const id = t.dataset.del;
    openSheet('<h2>Удалить запись?</h2><p class="hint">Запись будет удалена из хранилища.</p><div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-danger" data-delok="' + id + '">Удалить</button></div>');
    return;
  }
  if (t.dataset.delok) {
    data.items = data.items.filter((x) => x.id !== t.dataset.delok);
    await persist();
    closeModal();
    state.screen = "main";
    render();
    toast("Удалено");
    return;
  }
  if (t.dataset.share) { const it = findItem(t.dataset.share); if (it) openShare(it); return; }

  if (t.dataset.eye) {
    const id = t.dataset.eye;
    state.revealed[id] = !state.revealed[id];
    if (state.screen === "editor") syncEditorFromDom();
    const el = document.getElementById(id);
    if (el && el.tagName === "INPUT") {
      el.type = state.revealed[id] ? "text" : "password";
      t.innerHTML = icon(state.revealed[id] ? "eyeoff" : "eye");
      return;
    }
    render();
    return;
  }
  if (t.dataset.copy) {
    const el = document.getElementById(t.dataset.copy);
    await copyText(el ? el.value : "");
    return;
  }
  if (t.dataset.paste) { await pasteInto(t.dataset.paste); return; }
  if (t.dataset.pasteApply) {
    const el = document.getElementById(t.dataset.pasteApply);
    const box = $("#paste-box");
    if (el && box) { el.value = box.value; el.dispatchEvent(new Event("input", { bubbles: true })); }
    closeModal();
    toast("Вставлено");
    return;
  }
  if (t.dataset.copytext) {
    const it = findItem(state.detailId);
    if (!it) return;
    const id = t.dataset.copytext;
    let val = "";
    if (id === "d-title") val = it.title;
    else if (id === "d-user") val = it.username;
    else if (id === "d-pass") val = it.password;
    else if (id === "d-url") val = it.url;
    else if (id === "d-comment") val = it.comment;
    else if (id === "d-body") val = it.body;
    else if (id.startsWith("d-f-")) {
      const f = (it.fields || [])[Number(id.slice(4))];
      val = f ? f.value : "";
    }
    await copyText(val);
    return;
  }
  if (t.dataset.genfield) { syncEditorFromDom(); openGeneratorForField(t.dataset.genfield); return; }
  if (t.id === "f-pass") return;

  if (t.dataset.gentoggle) {
    state.gen[t.dataset.gentoggle] = !state.gen[t.dataset.gentoggle];
    if (!state.gen.upper && !state.gen.lower && !state.gen.digits && !state.gen.symbols) state.gen.lower = true;
    state.gen.value = generatePassword(state.gen);
    const inModal = !!t.closest(".sheet");
    if (inModal) {
      const apply = modalRoot.querySelector("[data-genapply]");
      const fid = apply ? apply.getAttribute("data-genapply") : "f-pass";
      openGeneratorForField(fid);
    } else render();
    return;
  }
  if (t.dataset.gennew) {
    state.gen.value = generatePassword(state.gen);
    const inModal = !!t.closest(".sheet");
    if (inModal) {
      const apply = modalRoot.querySelector("[data-genapply]");
      openGeneratorForField(apply ? apply.getAttribute("data-genapply") : "f-pass");
    } else render();
    return;
  }
  if (t.dataset.gencopy) { await copyText(state.gen.value, "Пароль скопирован"); return; }
  if (t.dataset.genapply) {
    const el = document.getElementById(t.dataset.genapply);
    if (el) { el.value = state.gen.value; el.dispatchEvent(new Event("input", { bubbles: true })); }
    if (state.editor) {
      if (t.dataset.genapply === "f-pass") state.editor.item.password = state.gen.value;
    }
    closeModal();
    toast("Пароль подставлен");
    return;
  }
  if (t.dataset.genapplynew) {
    const item = blankItem("password");
    item.password = state.gen.value || generatePassword(state.gen);
    openEditor(item, true);
    return;
  }

  if (t.dataset.setcat) { syncEditorFromDom(); state.editor.item.category = t.dataset.setcat; renderEditor(); return; }
  if (t.dataset.addfield) {
    syncEditorFromDom();
    state.editor.item.fields = state.editor.item.fields || [];
    state.editor.item.fields.push({ id: uid(), label: "", value: "", secret: false });
    renderEditor();
    return;
  }
  if (t.dataset.delfield) {
    syncEditorFromDom();
    state.editor.item.fields = (state.editor.item.fields || []).filter((f) => f.id !== t.dataset.delfield);
    renderEditor();
    return;
  }
  if (t.dataset.save) { await saveEditor(); return; }
  if (t.dataset.pickimg) { const inp = $("#imgfile"); if (inp) inp.click(); return; }
  if (t.dataset.presets) { openPresets(); return; }
  if (t.dataset.color) {
    syncEditorFromDom();
    const th = state.editor.item.thumb || {};
    state.editor.item.thumb = { kind: "preset", icon: th.icon || "key", color: t.dataset.color };
    openPresets();
    return;
  }
  if (t.dataset.preset) {
    const th = state.editor.item.thumb || {};
    state.editor.item.thumb = { kind: "preset", icon: t.dataset.preset, color: th.color || "blue" };
    closeModal();
    renderEditor();
    return;
  }

  if (t.dataset.set) {
    const a = t.dataset.set;
    if (a === "name") openName();
    else if (a === "chmaster") openChangeMaster();
    else if (a === "chpin") openChangePin();
    else if (a === "offpin") openDisablePin();
    else if (a === "autolock") openAutolock();
    else if (a === "import") openImport();
    else if (a === "export") openExport();
    else if (a === "lock") { await persist(); lockVault(); }
    else if (a === "wipe") openWipe();
    return;
  }
  if (t.dataset.lockmin != null) {
    data.settings.autoLockMin = Number(t.dataset.lockmin);
    scheduleSave();
    closeModal();
    armIdle();
    render();
    return;
  }
  if (t.dataset.importFile) { const inp = $("#import-file"); if (inp) inp.click(); return; }
  if (t.dataset.importPaste) { await handleImportText($("#import-text").value); return; }
  if (t.dataset.export) {
    const kind = t.dataset.export;
    if (kind === "enc") {
      const snap = {
        format: "pm-vault-encrypted",
        v: 1,
        kdf: envelope.kdf,
        master: envelope.master,
        vault: envelope.vault,
        exportedAt: new Date().toISOString(),
      };
      await persist();
      snap.master = envelope.master;
      snap.vault = envelope.vault;
      downloadFile("pass-manager-backup.vault.json", JSON.stringify(snap, null, 2));
      closeModal();
      toast("Зашифрованная копия сохранена");
      return;
    }
    const warn = kind === "csv" ? toCsv(data.items) : JSON.stringify({ format: "pm-vault-plain", exportedAt: new Date().toISOString(), items: data.items }, null, 2);
    downloadFile(kind === "csv" ? "pass-manager.csv" : "pass-manager.json", warn, kind === "csv" ? "text/csv" : "application/json");
    closeModal();
    toast("Файл сохранён. Он не зашифрован");
    return;
  }
});

document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.secretfield) {
    syncEditorFromDom();
    const f = (state.editor.item.fields || []).find((x) => x.id === t.dataset.secretfield);
    if (f) f.secret = t.checked;
    renderEditor();
    return;
  }
  if (t && t.id === "imgfile" && t.files && t.files[0]) {
    try {
      syncEditorFromDom();
      const dataUrl = await compressImage(t.files[0]);
      state.editor.item.thumb = { kind: "image", data: dataUrl };
      closeModal();
      renderEditor();
      toast("Миниатюра обновлена");
    } catch { toast("Не удалось прочитать изображение"); }
    return;
  }
  if (t && t.id === "import-file" && t.files && t.files[0]) {
    const text = await t.files[0].text();
    await handleImportText(text);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && state.screen === "master" && e.target && e.target.id === "un-master") {
    unlockWithMaster((state.masterOpts && state.masterOpts.mode) || "unlock");
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && data) persist();
});
["pointerdown", "keydown"].forEach((ev) => document.addEventListener(ev, () => armIdle(), { passive: true }));

function boot() {
  envelope = loadEnvelope();
  if (!envelope) state.screen = "setup";
  else if (envelope.pin && !envelope.pinLocked) { state.screen = "pin"; state.pinMode = "unlock"; }
  else state.screen = "master";
  render();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}
boot();

window.__pm = { strengthOf, generatePassword, parseCsv, itemsFromCsv };
})();
