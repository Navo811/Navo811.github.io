(() => {
"use strict";

const STORE_KEY = "pm.vault.v1";
const ITER_MASTER = 210000;
const ITER_PIN = 120000;
const APP_VERSION = "1.1.0";
const LOOK_KEY = "pm.look.v1";

const $ = (sel, root = document) => root.querySelector(sel);
const app = $("#app");
const toastEl = $("#toast");
const modalRoot = $("#modal-root");

const ICONS = {
  lock: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>',
  unlock: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 9.9-1" /></svg>',
  search: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" /></svg>',
  sliders: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" x2="14" y1="4" y2="4" /> <line x1="10" x2="3" y1="4" y2="4" /> <line x1="21" x2="12" y1="12" y2="12" /> <line x1="8" x2="3" y1="12" y2="12" /> <line x1="21" x2="16" y1="20" y2="20" /> <line x1="12" x2="3" y1="20" y2="20" /> <line x1="14" x2="14" y1="2" y2="6" /> <line x1="8" x2="8" y1="10" y2="14" /> <line x1="16" x2="16" y1="18" y2="22" /></svg>',
  home: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>',
  vault: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-3a2 2 0 0 1-2-2V2" /> <path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" /> <path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" /></svg>',
  files: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-3a2 2 0 0 1-2-2V2" /> <path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" /> <path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" /></svg>',
  note: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /> <path d="M2 6h4" /> <path d="M2 10h4" /> <path d="M2 14h4" /> <path d="M2 18h4" /> <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /></svg>',
  wand: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" /> <path d="m14 7 3 3" /> <path d="M5 6v4" /> <path d="M19 14v4" /> <path d="M10 2v2" /> <path d="M7 8H3" /> <path d="M21 16h-4" /> <path d="M11 3H9" /></svg>',
  settings: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /> <circle cx="12" cy="12" r="3" /></svg>',
  copy: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>',
  paste: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" /> <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" /> <path d="m17 10 4 4-4 4" /></svg>',
  eye: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" /></svg>',
  eyeoff: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" /></svg>',
  plus: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /> <path d="M12 5v14" /></svg>',
  back: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7" /> <path d="M19 12H5" /></svg>',
  star: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg>',
  staro: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg>',
  share: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></svg>',
  edit: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" /></svg>',
  trash: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18" /> <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /> <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /> <line x1="10" x2="10" y1="11" y2="17" /> <line x1="14" x2="14" y1="11" y2="17" /></svg>',
  list: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h.01" /> <path d="M3 18h.01" /> <path d="M3 6h.01" /> <path d="M8 12h13" /> <path d="M8 18h13" /> <path d="M8 6h13" /></svg>',
  grid: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" /></svg>',
  key: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" /></svg>',
  globe: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /></svg>',
  mail: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>',
  bank: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22" /> <line x1="6" x2="6" y1="18" y2="11" /> <line x1="10" x2="10" y1="18" y2="11" /> <line x1="14" x2="14" y1="18" y2="11" /> <line x1="18" x2="18" y1="18" y2="11" /> <polygon points="12 2 20 7 4 7" /></svg>',
  cart: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1" /> <circle cx="19" cy="21" r="1" /> <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>',
  game: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11" /> <line x1="8" x2="8" y1="9" y2="13" /> <line x1="15" x2="15.01" y1="12" y2="12" /> <line x1="18" x2="18.01" y1="10" y2="10" /> <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" /></svg>',
  wifi: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01" /> <path d="M2 8.82a15 15 0 0 1 20 0" /> <path d="M5 12.859a10 10 0 0 1 14 0" /> <path d="M8.5 16.429a5 5 0 0 1 7 0" /></svg>',
  card: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /> <line x1="2" x2="22" y1="10" y2="10" /></svg>',
  shield: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>',
  work: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> <rect width="20" height="14" x="2" y="6" rx="2" /></svg>',
  chat: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>',
  image: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>',
  download: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="7 10 12 15 17 10" /> <line x1="12" x2="12" y1="15" y2="3" /></svg>',
  upload: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="17 8 12 3 7 8" /> <line x1="12" x2="12" y1="3" y2="15" /></svg>',
  check: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>',
  bell: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>',
  user: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" /></svg>',
  refresh: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" /></svg>',
  notes: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" /> <path d="M15 3v4a2 2 0 0 0 2 2h4" /></svg>',
  calculator: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" /></svg>',
  calendar: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4" /> <path d="M16 2v4" /> <rect width="18" height="18" x="3" y="4" rx="2" /> <path d="M3 10h18" /></svg>',
  sun: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" /></svg>',
  book: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14" /> <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>',
  wallet: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></svg>',
  folder: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>',
  compass: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> <circle cx="12" cy="12" r="10" /></svg>',
  crop: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v14a2 2 0 0 0 2 2h14" /> <path d="M18 22V8a2 2 0 0 0-2-2H2" /></svg>',
  camera: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /> <circle cx="12" cy="13" r="3" /></svg>',
  smile: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" /></svg>',
  zoom: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8" /> <line x1="21" x2="16.65" y1="21" y2="16.65" /> <line x1="11" x2="11" y1="8" y2="14" /> <line x1="8" x2="14" y1="11" y2="11" /></svg>',
  cloudupload: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13v8" /> <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /> <path d="m8 17 4-4 4 4" /></svg>',
  chevron: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>',
  palette: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>',
  move: '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20" /> <path d="m15 19-3 3-3-3" /> <path d="m19 9 3 3-3 3" /> <path d="M2 12h20" /> <path d="m5 9-3 3 3 3" /> <path d="m9 5 3-3 3 3" /></svg>',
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
  syncAutofillCache();
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { persist().catch(() => toast("Не удалось сохранить")); }, 180);
}

function defaultData(name) {
  return {
    settings: { ownerName: name || "Виталий", view: "list", sort: "updated-desc", autoLockMin: 5, lastBackupAt: null, backupSnoozeUntil: null, backupReminderDays: 30 },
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
    if (window.AndroidNative && typeof window.AndroidNative.copyText === "function") {
      window.AndroidNative.copyText(value);
      toast(okMsg || "Скопировано");
      return true;
    }
  } catch {}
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
    if (window.AndroidNative && typeof window.AndroidNative.pasteText === "function") {
      const t = window.AndroidNative.pasteText();
      if (t !== null && t !== undefined) return String(t);
    }
  } catch {}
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
    ["vault", "Записи", "vault"],
    ["notes", "Блокнот", "note"],
    ["generator", "Подбор", "wand"],
    ["settings", "Настройки", "settings"],
  ];
  return '<nav class="bottom-nav">' + items.map(([id, label, ic]) =>
    '<button class="nav-item' + (active === id ? " active" : "") + '" data-tab="' + id + '"><span class="nav-ico">' + icon(ic) + "</span>" + label + "</button>"
  ).join("") + "</nav>";
}

function avatarHtml(cls) {
  const st = (data && data.settings) || {};
  const av = st.avatar;
  const name = st.ownerName || "Виталий";
  const letter = esc((name.trim().charAt(0) || "В").toUpperCase());
  const klass = "avatar " + (cls || "");
  if (av && av.kind === "image" && av.data) return '<div class="' + klass + '"><img alt="" src="' + av.data + '"></div>';
  if (av && av.kind === "icon") return '<div class="' + klass + '" style="background:' + (COLORS[av.color] || COLORS.blue) + '">' + icon(av.icon || "user") + "</div>";
  return '<div class="' + klass + '">' + letter + "</div>";
}
function topbar() {
  const name = (data && data.settings.ownerName) || "Виталий";
  const hello = (data && data.settings.greeting) || "Привет";
  return '<header class="topbar"><button class="who" data-profile="1" type="button">' + avatarHtml() + '<div><div class="hello">' + esc(hello) + '</div><div class="name">' + esc(name) + '</div></div></button><div class="top-actions"><button class="icon-btn" data-lock="1" aria-label="Заблокировать">' + icon("lock") + '</button><button class="icon-btn" data-disguise="1" aria-label="Маскировка приложения">' + icon("palette") + "</button></div></header>";
}

function searchRow() {
  return '<div class="search-row"><label class="search">' + icon("search") + '<input id="search" type="search" placeholder="Поиск по записям..." value="' + esc(state.query) + '"></label><button class="square-btn" data-sort="1" aria-label="Сортировка">' + icon("sliders") + "</button></div>";
}

function pillsHtml(scope) {
  const pills = [["all", "Все"]];
  if (scope === "home") pills.push(["passwords", "Записи"], ["notes", "Блокнот"]);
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
    '<div class="item-meta"><div class="item-title">' + (it.favorite ? '<span class="fav-star">' + icon("star") + "</span>" : "") + esc(it.title || "Без названия") + '</div><div class="item-sub">' + esc(sub) + "</div></div>" +
    '<span class="tag' + (it.type === "note" ? " blue" : "") + '">' + esc(it.category || (it.type === "note" ? "Блокнот" : "Запись")) + "</span></div>" +
    (st ? strengthBar(st) : '<div class="note-preview">' + esc((it.body || "").slice(0, 140)) + "</div>") +
    '<div class="dates">Изменено: ' + fmtDate(it.updatedAt) + " · Создано: " + fmtDate(it.createdAt) + "</div>" +
    '<div class="item-actions"><button class="mini" data-open="' + it.id + '">' + icon("eye") + ' Открыть</button><button class="mini primary" data-copyitem="' + it.id + '">' + icon("copy") + " Копировать</button></div></article>";
}
function gridCard(it) {
  const st = itemStrength(it);
  return '<article class="tile" data-open="' + it.id + '">' + thumbHtml(it) + '<div class="tile-body"><div class="item-title">' + (it.favorite ? '<span class="fav-star">' + icon("star") + "</span>" : "") + esc(it.title || "Без названия") + '</div><span class="tag' + (it.type === "note" ? " blue" : "") + '" style="align-self:flex-start;max-width:100%">' + esc(it.category || (it.type === "note" ? "Блокнот" : "Запись")) + "</span>" +
    (st ? strengthBar(st) : '<div class="dates">' + esc((it.body || "").slice(0, 48)) + "</div>") +
    '<div class="dates">' + fmtDate(it.updatedAt) + "</div></div></article>";
}
function renderCollection(list) {
  if (!list.length) return '<div class="empty"><h3>Пока пусто</h3><p>Добавьте запись кнопкой «+» или загрузите демо при создании хранилища.</p></div>';
  if (state.view === "grid") return '<div class="grid">' + list.map(gridCard).join("") + "</div>";
  return '<div class="list">' + list.map(listCard).join("") + "</div>";
}

function categoryTiles() {
  const all = (data && data.items) || [];
  const count = (fn) => all.filter(fn).length;
  const tiles = [
    ["passwords", "Записи", "files", "sky", count((x) => x.type === "password")],
    ["notes", "Блокнот", "note", "peach", count((x) => x.type === "note")],
    ["favorites", "Избранное", "star", "gold", count((x) => x.favorite)],
    ["weak", "Слабые", "shield", "rose", count((x) => x.type === "password" && strengthOf(x.password).score < 40)],
    ["cat:Банк", "Банк", "bank", "mint", count((x) => x.category === "Банк")],
    ["cat:Почта", "Почта", "mail", "ocean", count((x) => x.category === "Почта")],
    ["cat:Wi-Fi", "Wi-Fi", "wifi", "violet", count((x) => x.category === "Wi-Fi")],
    ["more", "Ещё", "grid", "slate", all.length],
  ];
  return '<div class="cat-grid">' + tiles.map(([id, label, ic, tone, n]) =>
    '<button class="cat-tile tone-' + tone + '" data-tile="' + id + '"><span class="cat-count">' + n + '</span><div class="cat-ico">' + icon(ic) + '</div><span class="cat-label">' + label + '</span></button>' 
  ).join("") + "</div>";
}

function backupReminderDays() {
  const n = data && data.settings ? data.settings.backupReminderDays : 30;
  return n == null ? 30 : Number(n);
}
function backupDue() {
  if (!data) return false;
  const days = backupReminderDays();
  if (!days) return false;
  const snooze = data.settings.backupSnoozeUntil ? Date.parse(data.settings.backupSnoozeUntil) : 0;
  if (snooze && Date.now() < snooze) return false;
  const last = data.settings.lastBackupAt ? Date.parse(data.settings.lastBackupAt) : 0;
  if (!last) return true;
  return (Date.now() - last) >= days * 86400000;
}
function fmtDay(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return p(d.getDate()) + "." + p(d.getMonth() + 1) + "." + d.getFullYear();
}
function backupStripHtml() {
  if (!data) return "";
  const days = backupReminderDays();
  const last = data.settings.lastBackupAt;
  if (backupDue()) {
    const text = last ? ("Копия не обновлялась > " + days + " дней") : "Сделайте первую резервную копию";
    return '<div class="backup-strip due"><div class="backup-msg">' + icon("cloudupload") + '<span>' + esc(text) + '</span></div><div class="backup-actions"><button class="backup-save" data-backup-now="1">Сохранить копию</button><button class="backup-later" data-backup-later="1">Позже</button></div></div>';
  }
  if (last) {
    const freq = days ? (days === 30 ? "раз в месяц" : ("раз в " + days + " дн.")) : "напоминание выключено";
    return '<div class="backup-strip ok">' + icon("cloudupload") + '<span>Копия от ' + esc(fmtDay(last)) + " · " + freq + "</span></div>";
  }
  if (!days) return "";
  return '<div class="backup-strip ok">' + icon("cloudupload") + '<span>Напоминание о копии отложено</span></div>';
}
async function markBackupDone() {
  if (!data) return;
  data.settings.lastBackupAt = new Date().toISOString();
  data.settings.backupSnoozeUntil = null;
  await persist();
}
async function exportEncryptedBackup() {
  await persist();
  const snap = {
    format: "pm-vault-encrypted",
    v: 1,
    kdf: envelope.kdf,
    master: envelope.master,
    vault: envelope.vault,
    exportedAt: new Date().toISOString(),
  };
  downloadFile("pass-manager-backup.vault.json", JSON.stringify(snap, null, 2));
  await markBackupDone();
  toast("Зашифрованная копия сохранена");
}


function backupReminderLabel() {
  const d = backupReminderDays();
  if (!d) return "Выключено";
  if (d === 30) return "Раз в месяц";
  if (d === 14) return "Раз в 2 недели";
  return "Раз в " + d + " дней";
}
function openBackupFreq() {
  const cur = backupReminderDays();
  const opts = [[30, "Раз в месяц"], [14, "Раз в 2 недели"], [0, "Выключено"]];
  openSheet("<h2>Напоминание о копии</h2>" + opts.map(([n, label]) => '<button class="choice' + (cur === n ? " active" : "") + '" data-backupdays="' + n + '">' + label + "</button>").join(""));
}

function renderHome() {
  const vs = vaultScore();
  const list = filteredItems("home");
  app.innerHTML = '<section class="screen">' + topbar() + searchRow() +
    '<div class="hero"><div class="eyebrow">Индекс порядка</div><h2>' + esc(vs.label) + "</h2><p>" + (vs.total ? ("Записей: " + vs.total + (vs.weak ? " · слабых: " + vs.weak : " · слабых нет")) : "Добавьте записи, чтобы увидеть оценку") + '</p><button class="btn btn-orange" data-weak="1">' + icon("shield") + ' Требуют внимания</button><div class="hero-score"><div><b>' + vs.score + '%</b><span>порядок</span></div></div>' + backupStripHtml() + '</div>' +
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
    '<div class="section-head"><h3>Записи</h3><span class="linkish">' + list.length + "</span></div>" +
    pillsHtml("vault") + toolbarHtml() + renderCollection(list) + "</section>" + navHtml("vault") + fabHtml();
}
function renderNotes() {
  const list = filteredItems("notes");
  app.innerHTML = '<section class="screen">' + topbar() + searchRow() +
    '<div class="section-head"><h3>Блокнот</h3><span class="linkish">' + list.length + "</span></div>" +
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
  app.innerHTML = '<section class="screen">' + topbar() + '<div class="section-head"><h3>Подбор</h3></div>' + genControls("gen") +
    '<div class="row-btns"><button class="btn btn-orange btn-block" data-genapplynew="1">' + icon("plus") + " Создать запись с этим значением</button></div></section>" + navHtml("generator");
}

function renderSettings() {
  const pinOn = !!(envelope && envelope.pin);
  const lock = (data && data.settings.autoLockMin) ?? 5;
  app.innerHTML = '<section class="screen">' + topbar() + '<div class="section-head"><h3>Настройки</h3></div><div class="settings-list">' +
    setItem("user", "#E8F3FF", "#1E7BF5", "Профиль и приветствие", (data.settings.greeting || "Привет") + " · " + (data.settings.ownerName || "Виталий"), "profile") +
    setItem("palette", "#FFF1E7", "#F97316", "Маскировка приложения", loadLook().name, "disguise") +
    (window.AndroidAutofill ? setItem("shield", "#E0F2FE", "#0284C7", "Автозаполнение Android", window.AndroidAutofill.isEnabled() ? "Включено · работает на сайтах и в приложениях" : "Выключено · нажмите, чтобы включить", "autofill") : "") +
    setItem("lock", "#FFF1E7", "#F97316", "Сменить код доступа", "Мастер-пароль. Записи будут перешифрованы", "chmaster") +
    setItem("key", "#EDE9FE", "#7C3AED", pinOn ? "Изменить короткий PIN" : "Задать короткий PIN", pinOn ? "PIN включён · смена через мастер-пароль" : "PIN выключен", "chpin") +
    (pinOn ? setItem("unlock", "#FEE2E2", "#EF4444", "Отключить короткий PIN", "Вход только по мастер-паролю", "offpin") : "") +
    setItem("cloudupload", "#E0F2FE", "#0284C7", "Напоминание о копии", backupReminderLabel(), "backupfreq") +
    setItem("shield", "#DCFCE7", "#16A34A", "Автоблокировка", lock ? ("Через " + lock + " мин бездействия") : "Выключена", "autolock") +
    setItem("upload", "#E0F2FE", "#0284C7", "Импорт", "JSON, CSV или вставка текста", "import") +
    setItem("download", "#FEF9C3", "#D97706", "Экспорт", "Зашифрованная копия, JSON или CSV", "export") +
    setItem("lock", "#F1F5F9", "#475569", "Заблокировать сейчас", "Скрыть хранилище", "lock") +
    setItem("trash", "#FEE2E2", "#B91C1C", "Удалить хранилище", "Стереть все данные на этом устройстве", "wipe") +
    '</div><p class="hint center" style="margin-top:16px">Версия ' + APP_VERSION + " · данные шифруются AES-256-GCM и хранятся только на устройстве</p></section>" + navHtml("settings");
}
function setItem(ic, bg, fg, title, sub, act) {
  return '<button class="set-item" data-set="' + act + '"><span class="set-ico" style="background:' + bg + ";color:" + fg + '">' + icon(ic) + "</span><span><b>" + esc(title) + "</b><small>" + esc(sub) + '</small></span><span class="chev">' + icon('chevron') + '</span></button>';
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
    '<div class="detail-body"><div class="detail-title-row"><h1>' + esc(it.title || "Без названия") + '</h1><span class="tag' + (it.type === "note" ? " blue" : "") + '">' + esc(it.category || (it.type === "note" ? "Блокнот" : "Запись")) + "</span></div>" +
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
  let html = '<section class="screen no-nav"><div class="page-title"><button class="back-btn" data-back="1">' + icon("back") + "</button><h1>" + (ed.isNew ? (it.type === "note" ? "Новая заметка" : "Новая запись") : "Изменить") + '</h1><button class="icon-btn" data-favdraft="1">' + icon(it.favorite ? "star" : "staro") + "</button></div>";
  html += '<div class="card"><div class="thumb-picker">' + thumbHtml(it).replace('class="thumb', 'class="thumb thumb-preview') + '<div><b>Превью и миниатюра</b><p class="hint" style="margin:4px 0 8px">Фото из галереи или готовая иконка</p><div class="row-btns" style="margin:0"><button class="btn btn-ghost" data-pickimg="1">' + icon("image") + ' Фото</button><button class="btn btn-ghost" data-presets="1">Иконки</button>' + (it.thumb && it.thumb.kind === "image" ? '<button class="btn btn-ghost" data-crop-thumb="1">' + icon("crop") + ' Кадр</button>' : '') + '</div></div></div>';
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
  app.innerHTML = '<section class="screen auth">' + brandMark() + '<h1>' + esc(loadLook().name) + '</h1><p class="lead">Задайте код доступа, чтобы открывать записи.</p><div class="auth-card">' +
    fieldHtml({ id: "su-name", label: "Ваше имя", value: "Виталий", bind: "setup-name" }) +
    fieldHtml({ id: "su-master", label: "Код доступа", value: "", bind: "setup-master", secret: true, placeholder: "Минимум 6 символов" }) +
    '<div id="su-strength"></div>' +
    fieldHtml({ id: "su-master2", label: "Повторите код доступа", value: "", bind: "setup-master2", secret: true }) +
    fieldHtml({ id: "su-pin", label: "Короткий PIN, 4–6 цифр (необязательно)", value: "", bind: "setup-pin", secret: true, inputType: "password", placeholder: "Например, 1234" }) +
    fieldHtml({ id: "su-pin2", label: "Повторите PIN", value: "", bind: "setup-pin2", secret: true }) +
    '<label class="check"><input id="su-demo" type="checkbox" checked> <span>Добавить демо-записи для проверки</span></label>' +
    '<p class="hint">Код доступа нельзя восстановить. Если его забыть, записи не открыть.</p>' +
    (state.authError ? '<p class="warn">' + esc(state.authError) + "</p>" : "") +
    '<button class="btn btn-primary btn-block" data-setup="1">Продолжить</button></div></section>';
}

function renderMasterUnlock(opts = {}) {
  const title = opts.title || "Введите код доступа";
  const lead = opts.lead || loadLook().name;
  app.innerHTML = '<section class="screen auth">' + brandMark() + '<h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p><div class="auth-card">' +
    fieldHtml({ id: "un-master", label: "Код доступа", value: "", secret: true }) +
    (state.authError ? '<p class="warn">' + esc(state.authError) + "</p>" : "") +
    '<button class="btn btn-primary btn-block" data-unlock-master="' + esc(opts.mode || "unlock") + '">Открыть</button>' +
    (envelope && envelope.pin && !envelope.pinLocked && (opts.mode || "unlock") === "unlock" ? '<button class="text-link" data-pin-screen="1">Войти по короткому коду</button>' : "") +
    "</div></section>";
  setTimeout(() => $("#un-master") && $("#un-master").focus(), 50);
}

function renderPin() {
  const len = (envelope && envelope.pinLength) || 4;
  const dots = Math.max(len, state.pinBuf.length, 4);
  let title = loadLook().name;
  let lead = "Введите код";
  if (state.pinMode === "reset-new") { title = "Новый PIN"; lead = "Придумайте PIN из 4–6 цифр"; }
  if (state.pinMode === "reset-confirm") { title = "Повторите PIN"; lead = "Введите новый PIN ещё раз"; }
  app.innerHTML = '<section class="screen auth">' + brandMark() + '<h1>' + title + '</h1><p class="lead">' + lead + "</p>" +
    '<div class="pin-dots' + (state.authError ? " shake" : "") + '">' + Array.from({ length: Math.min(6, dots) }, (_, i) => '<i class="' + (i < state.pinBuf.length ? "on" : "") + '"></i>').join("") + "</div>" +
    (state.authError ? '<p class="warn center">' + esc(state.authError) + "</p>" : "") +
    '<div class="pad">' + [1,2,3,4,5,6,7,8,9].map((n) => '<button data-digit="' + n + '">' + n + "</button>").join("") +
    '<button class="soft" data-pin-clear="1">Стереть</button><button data-digit="0">0</button><button class="soft" data-pin-ok="1">OK</button></div>' +
    (state.pinMode === "unlock" ? '<button class="text-link" data-master-screen="1">Войти по коду доступа</button><button class="text-link" data-forgot-pin="1">Забыли код? Сбросить через код доступа</button>' : '<button class="text-link" data-pin-cancel="1">Отмена</button>') +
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
  syncAutofillCache();
  await consumePendingAutofill();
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
  syncAutofillCache();
  render();
  toast(demo ? "Готово, демо-записи добавлены" : "Готово");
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
  try {
    if (window.AndroidNative && typeof window.AndroidNative.saveExportFile === "function") {
      window.AndroidNative.saveExportFile(filename, mime || "application/json", String(text ?? ""));
      return;
    }
  } catch {}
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
  try {
    if (window.AndroidNative && typeof window.AndroidNative.shareText === "function") {
      window.AndroidNative.shareText(title || loadLook().name || "Запись", String(text ?? ""));
      return;
    }
  } catch {}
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
    try { if (window.AndroidAutofill && typeof window.AndroidAutofill.syncEntries === "function") window.AndroidAutofill.syncEntries("[]"); } catch {}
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


  if (t.dataset.profile || t.dataset.set === "profile" || t.dataset.set === "name") { openProfile(); return; }
  if (t.dataset.disguise || t.dataset.set === "disguise") { openDisguise(); return; }
  if (t.dataset.profileSave) {
    syncProfileDraft();
    data.settings.greeting = (state.profileDraft.greeting || "").trim() || "Привет";
    data.settings.ownerName = (state.profileDraft.ownerName || "").trim() || "Виталий";
    data.settings.avatar = state.profileDraft.avatar || { kind: "initials" };
    await persist();
    closeModal();
    render();
    toast("Профиль сохранён");
    return;
  }
  if (t.dataset.avatarPhoto) { syncProfileDraft(); ensureFileInput("avatarfile").click(); return; }
  if (t.dataset.avatarCrop) {
    syncProfileDraft();
    const av = state.profileDraft && state.profileDraft.avatar;
    if (av && av.kind === "image") openCropper(av.source || av.data, "avatar", "circle");
    return;
  }
  if (t.dataset.avatarInitials) { syncProfileDraft(); state.profileDraft.avatar = { kind: "initials" }; renderProfileSheet(); return; }
  if (t.dataset.avatarIcon) { syncProfileDraft(); state.profileDraft.avatar = { kind: "icon", icon: t.dataset.avatarIcon, color: "blue" }; renderProfileSheet(); return; }
  if (t.dataset.lookPreset) {
    syncLookDraft();
    const p = LOOK_PRESETS.find((x) => x.id === t.dataset.lookPreset);
    if (p) { state.lookDraft.name = p.name; state.lookDraft.preset = p.id; state.lookDraft.icon = p.icon; state.lookDraft.color = p.color; state.lookDraft.customIcon = ""; }
    renderDisguiseSheet();
    return;
  }
  if (t.dataset.lookIcon) {
    syncLookDraft();
    const p = LOOK_PRESETS.find((x) => x.id === t.dataset.lookIcon);
    if (p) { state.lookDraft.icon = p.icon; state.lookDraft.color = p.color; state.lookDraft.preset = p.id; state.lookDraft.customIcon = ""; }
    renderDisguiseSheet();
    return;
  }
  if (t.dataset.lookPhoto) { syncLookDraft(); ensureFileInput("lookfile").click(); return; }
  if (t.dataset.lookCrop) {
    syncLookDraft();
    if (state.lookDraft && state.lookDraft.customIcon) openCropper(state.lookDraft.customSource || state.lookDraft.customIcon, "look", "square");
    return;
  }
  if (t.dataset.lookSave) {
    syncLookDraft();
    const look = state.lookDraft || loadLook();
    look.name = (look.name || "").trim() || "Мои заметки";
    saveLook(look);
    closeModal();
    render();
    toast("Вид приложения обновлён");
    return;
  }
  if (t.dataset.cropThumb) {
    syncEditorFromDom();
    const th = state.editor && state.editor.item.thumb;
    if (th && th.kind === "image") openCropper(th.source || th.data, "thumb", "square");
    return;
  }
  if (t.dataset.cropCancel) {
    if (crop.target === "avatar") renderProfileSheet();
    else if (crop.target === "look") renderDisguiseSheet();
    else closeModal();
    return;
  }
  if (t.dataset.cropSave) { await applyCropResult(); return; }


  if (t.dataset.backupNow) { await exportEncryptedBackup(); if (state.screen === "main") render(); return; }
  if (t.dataset.backupLater) {
    data.settings.backupSnoozeUntil = new Date(Date.now() + 7 * 86400000).toISOString();
    await persist();
    render();
    toast("Напомним через неделю");
    return;
  }
  if (t.dataset.backupdays != null) {
    data.settings.backupReminderDays = Number(t.dataset.backupdays);
    await persist();
    closeModal();
    render();
    return;
  }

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
    if (a === "backupfreq") { openBackupFreq(); return; }
    if (a === "autofill") {
      try { if (window.AndroidAutofill && typeof window.AndroidAutofill.openSystemSettings === "function") window.AndroidAutofill.openSystemSettings(); } catch {}
      return;
    }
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
      await exportEncryptedBackup();
      closeModal();
      if (state.screen === "main") render();
      return;
    }
    const warn = kind === "csv" ? toCsv(data.items) : JSON.stringify({ format: "pm-vault-plain", exportedAt: new Date().toISOString(), items: data.items }, null, 2);
    downloadFile(kind === "csv" ? "pass-manager.csv" : "pass-manager.json", warn, kind === "csv" ? "text/csv" : "application/json");
    await markBackupDone();
    closeModal();
    toast("Файл сохранён. Он не зашифрован");
    if (state.screen === "main") render();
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
      closeModal();
      openCropper(dataUrl, "thumb", "square");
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


const LOOK_PRESETS = [
  { id: "notes", name: "Заметки", icon: "notes", color: "blue" },
  { id: "organizer", name: "Органайзер", icon: "folder", color: "teal" },
  { id: "calculator", name: "Калькулятор", icon: "calculator", color: "slate" },
  { id: "diary", name: "Дневник", icon: "book", color: "orange" },
  { id: "calendar", name: "Календарь", icon: "calendar", color: "violet" },
  { id: "weather", name: "Погода", icon: "sun", color: "amber" },
  { id: "finance", name: "Финансы", icon: "wallet", color: "green" },
  { id: "compass", name: "Компас", icon: "compass", color: "pink" },
];
const AVATAR_ICONS = ["user", "smile", "star", "notes", "book", "sun", "folder", "compass"];

function defaultLook() {
  return { name: "Мои заметки", preset: "notes", icon: "notes", color: "blue", customIcon: "" };
}
function loadLook() {
  try {
    const raw = localStorage.getItem(LOOK_KEY);
    if (!raw) return defaultLook();
    return Object.assign(defaultLook(), JSON.parse(raw));
  } catch {
    return defaultLook();
  }
}
function saveLook(look) {
  localStorage.setItem(LOOK_KEY, JSON.stringify(look));
  applyLook();
  try {
    if (window.AndroidDisguise && typeof window.AndroidDisguise.setAppIconAndName === "function") {
      window.AndroidDisguise.setAppIconAndName(look.preset || "notes", look.name || "Мои заметки");
    }
  } catch {}
}
function brandMark() {
  const look = loadLook();
  if (look.customIcon) return '<div class="brand-lock brand-img"><img alt="" src="' + look.customIcon + '"></div>';
  return '<div class="brand-lock" style="background:' + (COLORS[look.color] || COLORS.blue) + '">' + icon(look.icon || "notes") + "</div>";
}
function lookIconDataUrl(look) {
  if (look.customIcon) return look.customIcon;
  const iconSvg = ICONS[look.icon] || ICONS.notes || "";
  const inner = iconSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const grads = {
    blue: ["#3B9EFF", "#1E7BF5"], orange: ["#FFB067", "#F97316"], violet: ["#A78BFA", "#7C3AED"],
    green: ["#4ADE80", "#16A34A"], pink: ["#F9A8D4", "#EC4899"], teal: ["#5EEAD4", "#0D9488"],
    slate: ["#94A3B8", "#475569"], amber: ["#FCD34D", "#D97706"],
  };
  const g = grads[look.color] || grads.blue;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + g[0] + '"/><stop offset="1" stop-color="' + g[1] + '"/></linearGradient></defs><rect width="128" height="128" rx="32" fill="url(#g)"/><g transform="translate(32 32) scale(2.666)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + "</g></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
let manifestBlobUrl = null;
function applyLook() {
  const look = loadLook();
  const name = look.name || "Мои заметки";
  document.title = name;
  const href = lookIconDataUrl(look);
  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
    link.href = href;
    link.type = look.customIcon ? "image/jpeg" : "image/svg+xml";
  });
  const manifest = {
    name, short_name: name, lang: "ru", start_url: "./", display: "standalone",
    background_color: "#F5F7FB", theme_color: "#F5F7FB",
    icons: [{ src: href, sizes: "any", type: look.customIcon ? "image/jpeg" : "image/svg+xml", purpose: "any" }],
  };
  const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
  if (manifestBlobUrl) URL.revokeObjectURL(manifestBlobUrl);
  manifestBlobUrl = URL.createObjectURL(blob);
  const ml = document.querySelector('link[rel="manifest"]');
  if (ml) ml.href = manifestBlobUrl;

}

function ensureFileInput(id) {
  let inp = document.getElementById(id);
  if (!inp) {
    inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "image/*";
    inp.id = id;
    inp.className = "hidden-file";
    document.body.appendChild(inp);
  }
  return inp;
}

const crop = { img: null, zoom: 1, ox: 0, oy: 0, target: "thumb", shape: "square", size: 280, dragging: false, px: 0, py: 0, sox: 0, soy: 0 };

function cropMetrics() {
  const S = crop.size;
  const iw = crop.img.naturalWidth || crop.img.width;
  const ih = crop.img.naturalHeight || crop.img.height;
  const cover = Math.max(S / iw, S / ih);
  const scale = cover * crop.zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const maxX = Math.max(0, (dw - S) / 2);
  const maxY = Math.max(0, (dh - S) / 2);
  crop.ox = Math.max(-maxX, Math.min(maxX, crop.ox));
  crop.oy = Math.max(-maxY, Math.min(maxY, crop.oy));
  return { S, dw, dh, dx: (S - dw) / 2 + crop.ox, dy: (S - dh) / 2 + crop.oy };
}
function paintCrop(canvas, size) {
  if (!crop.img || !canvas) return;
  const prev = crop.size;
  crop.size = size;
  const m = cropMetrics();
  crop.size = prev;
  const ctx = canvas.getContext("2d");
  canvas.width = size;
  canvas.height = size;
  ctx.fillStyle = "#E8EEF6";
  ctx.fillRect(0, 0, size, size);
  const k = size / crop.size;
  ctx.drawImage(crop.img, m.dx * k, m.dy * k, m.dw * k, m.dh * k);
}
function drawCropPreview() {
  paintCrop(document.getElementById("crop-canvas"), crop.size);
}
function exportCrop() {
  const out = document.createElement("canvas");
  const size = 512;
  const saved = crop.size;
  crop.size = size;
  const m = cropMetrics();
  crop.size = saved;
  out.width = size;
  out.height = size;
  const ctx = out.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(crop.img, m.dx, m.dy, m.dw, m.dh);
  let url = out.toDataURL("image/webp", 0.86);
  if (!url.startsWith("data:image/webp")) url = out.toDataURL("image/jpeg", 0.86);
  return url;
}
function openCropper(src, target, shape) {
  const img = new Image();
  img.onload = () => {
    crop.img = img;
    crop.zoom = 1;
    crop.ox = 0;
    crop.oy = 0;
    crop.target = target;
    crop.shape = shape || "square";
    crop.size = 280;
    modalRoot.innerHTML = '<div class="modal-back" data-cropback="1"><div class="sheet" role="dialog"><div class="grab"></div><h2>Настроить миниатюру</h2><p class="hint">Перетащите фото и измените масштаб.</p><div class="crop-stage ' + (crop.shape === "circle" ? "circle" : "square") + '" id="crop-stage"><canvas id="crop-canvas" width="280" height="280"></canvas></div><label class="crop-zoom"><span>' + icon("zoom") + ' Масштаб</span><input id="crop-zoom" type="range" min="1" max="3" step="0.01" value="1"></label><div class="row-btns"><button class="btn btn-ghost" data-crop-cancel="1">Отмена</button><button class="btn btn-primary" data-crop-save="1">Сохранить</button></div></div></div>';
    drawCropPreview();
    bindCropStage();
  };
  img.onerror = () => toast("Не удалось открыть изображение");
  img.src = src;
}
function bindCropStage() {
  const stage = document.getElementById("crop-stage");
  if (!stage) return;
  stage.addEventListener("pointerdown", (e) => {
    crop.dragging = true;
    crop.px = e.clientX;
    crop.py = e.clientY;
    crop.sox = crop.ox;
    crop.soy = crop.oy;
    stage.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  stage.addEventListener("pointermove", (e) => {
    if (!crop.dragging) return;
    crop.ox = crop.sox + (e.clientX - crop.px);
    crop.oy = crop.soy + (e.clientY - crop.py);
    drawCropPreview();
  });
  const end = () => { crop.dragging = false; };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
}

function syncProfileDraft() {
  if (!state.profileDraft) return;
  const g = document.getElementById("pf-hello");
  const n = document.getElementById("pf-name");
  if (g) state.profileDraft.greeting = g.value;
  if (n) state.profileDraft.ownerName = n.value;
}
function avatarPreviewHtml(av, name) {
  const letter = esc(((name || "В").trim().charAt(0) || "В").toUpperCase());
  if (av && av.kind === "image" && av.data) return '<div class="avatar xl"><img alt="" src="' + av.data + '"></div>';
  if (av && av.kind === "icon") return '<div class="avatar xl" style="background:' + (COLORS[av.color] || COLORS.blue) + '">' + icon(av.icon || "user") + "</div>";
  return '<div class="avatar xl">' + letter + "</div>";
}
function openProfile() {
  if (!data) return;
  state.profileDraft = {
    greeting: data.settings.greeting || "Привет",
    ownerName: data.settings.ownerName || "Виталий",
    avatar: data.settings.avatar ? JSON.parse(JSON.stringify(data.settings.avatar)) : { kind: "initials" },
  };
  renderProfileSheet();
}
function renderProfileSheet() {
  const d = state.profileDraft;
  const av = d.avatar || { kind: "initials" };
  openSheet("<h2>Профиль и приветствие</h2>" +
    '<div class="profile-hero">' + avatarPreviewHtml(av, d.ownerName) + '<div class="stack"><button class="btn btn-ghost" data-avatar-photo="1">' + icon("image") + ' Фото</button>' +
    (av.kind === "image" ? '<button class="btn btn-ghost" data-avatar-crop="1">' + icon("crop") + " Настроить миниатюру</button>" : "") +
    '<button class="btn btn-ghost" data-avatar-initials="1">Инициалы</button></div></div>' +
    '<p class="hint">Иконка аватарки</p><div class="preset-grid">' +
    AVATAR_ICONS.map((ic) => '<button class="preset' + (av.kind === "icon" && av.icon === ic ? " sel" : "") + '" data-avatar-icon="' + ic + '" style="background:' + COLORS.blue + '">' + icon(ic) + "</button>").join("") +
    "</div>" +
    fieldHtml({ id: "pf-hello", label: "Приветствие", value: d.greeting, placeholder: "Привет" }) +
    fieldHtml({ id: "pf-name", label: "Имя", value: d.ownerName, placeholder: "Виталий" }) +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Отмена</button><button class="btn btn-primary" data-profile-save="1">Сохранить</button></div>');
}

function syncLookDraft() {
  const inp = document.getElementById("look-name");
  if (inp && state.lookDraft) state.lookDraft.name = inp.value;
}
function openDisguise() {
  state.lookDraft = JSON.parse(JSON.stringify(loadLook()));
  renderDisguiseSheet();
}
function renderDisguiseSheet() {
  const look = state.lookDraft || loadLook();
  const preview = look.customIcon
    ? '<div class="app-badge"><img alt="" src="' + look.customIcon + '"></div>'
    : '<div class="app-badge" style="background:' + (COLORS[look.color] || COLORS.blue) + '">' + icon(look.icon || "notes") + "</div>";
  openSheet("<h2>Маскировка приложения</h2><p class=\"hint\">Название и иконка, которые видно на экране входа и во вкладке браузера.</p>" +
    '<div class="profile-hero">' + preview + '<div><b>' + esc(look.name) + '</b><p class="hint">Текущий вид</p></div></div>' +
    '<p class="hint">Название</p><div class="pills">' +
    LOOK_PRESETS.map((p) => '<button class="pill' + (look.name === p.name && !look.customIcon ? " active" : "") + '" data-look-preset="' + p.id + '">' + esc(p.name) + "</button>").join("") +
    "</div>" +
    fieldHtml({ id: "look-name", label: "Своё название", value: look.name, placeholder: "Любое название" }) +
    '<p class="hint">Иконка приложения</p><div class="preset-grid">' +
    LOOK_PRESETS.map((p) => '<button class="preset' + (!look.customIcon && look.icon === p.icon ? " sel" : "") + '" data-look-icon="' + p.id + '" style="background:' + (COLORS[p.color] || COLORS.blue) + '">' + icon(p.icon) + "</button>").join("") +
    "</div>" +
    '<div class="row-btns"><button class="btn btn-ghost" data-look-photo="1">' + icon("image") + ' Своя иконка</button>' +
    (look.customIcon ? '<button class="btn btn-ghost" data-look-crop="1">' + icon("crop") + " Настроить миниатюру</button>" : "") +
    "</div>" +
    '<div class="row-btns"><button class="btn btn-ghost" data-close="1">Закрыть</button><button class="btn btn-primary" data-look-save="1">Применить</button></div>');
}

async function fileToDataUrl(file) {
  return compressImage(file);
}

async function applyCropResult() {
  const url = exportCrop();
  if (crop.target === "thumb") {
    if (state.editor) {
      state.editor.item.thumb = { kind: "image", data: url, source: crop.src || url };
      closeModal();
      renderEditor();
      toast("Миниатюра обновлена");
    }
    return;
  }
  if (crop.target === "avatar") {
    if (!state.profileDraft) state.profileDraft = { greeting: "Привет", ownerName: "Виталий", avatar: null };
    state.profileDraft.avatar = { kind: "image", data: url, source: crop.src || url };
    renderProfileSheet();
    toast("Аватарка обновлена");
    return;
  }
  if (crop.target === "look") {
    if (!state.lookDraft) state.lookDraft = loadLook();
    state.lookDraft.customIcon = url;
    state.lookDraft.customSource = crop.src || url;
    state.lookDraft.preset = "custom";
    renderDisguiseSheet();
    toast("Иконка обновлена");
  }
}


document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t && t.id === "avatarfile" && t.files && t.files[0]) {
    try {
      syncProfileDraft();
      const dataUrl = await fileToDataUrl(t.files[0]);
      openCropper(dataUrl, "avatar", "circle");
    } catch { toast("Не удалось прочитать изображение"); }
    t.value = "";
    return;
  }
  if (t && t.id === "lookfile" && t.files && t.files[0]) {
    try {
      syncLookDraft();
      const dataUrl = await fileToDataUrl(t.files[0]);
      openCropper(dataUrl, "look", "square");
    } catch { toast("Не удалось прочитать изображение"); }
    t.value = "";
  }
});
document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "crop-zoom") {
    crop.zoom = Number(e.target.value) || 1;
    drawCropPreview();
  }
});


function syncAutofillCache() {
  try {
    if (!window.AndroidAutofill || typeof window.AndroidAutofill.syncEntries !== "function" || !data) return;
    const entries = (data.items || [])
      .filter((x) => x.type === "password" && x.password)
      .map((x) => ({
        id: x.id,
        title: x.title || "Запись",
        username: x.username || "",
        password: x.password || "",
        url: x.url || "",
      }));
    window.AndroidAutofill.syncEntries(JSON.stringify(entries));
  } catch {}
}

async function consumePendingAutofill() {
  try {
    if (!window.AndroidAutofill || typeof window.AndroidAutofill.consumePendingSaves !== "function" || !data) return;
    const raw = window.AndroidAutofill.consumePendingSaves();
    if (!raw) return;
    const list = JSON.parse(raw);
    if (!Array.isArray(list) || !list.length) return;
    let added = 0;
    const now = Date.now();
    for (const entry of list) {
      const pw = String(entry.password || "");
      const user = String(entry.username || "");
      const url = String(entry.url || "");
      if (!pw && !user) continue;
      const dup = (data.items || []).some(
        (x) => x.type === "password" && x.username === user && x.password === pw && (x.url || "") === url
      );
      if (dup) continue;
      const title = String(entry.title || "").trim() || url.replace(/^https?:\/\//, "").split("/")[0] || "Новая запись";
      data.items.unshift({
        id: uid(),
        type: "password",
        title,
        category: "Другое",
        username: user,
        password: pw,
        url,
        comment: "Сохранено через автозаполнение Android",
        body: "",
        fields: [],
        favorite: false,
        createdAt: now,
        updatedAt: now,
        thumb: { kind: "preset", icon: "globe", color: "blue" },
      });
      added++;
    }
    if (added > 0) {
      await persist();
      toast("Добавлено из автозаполнения: " + added);
    }
  } catch {}
}

window.handleAndroidBack = function() {
  if (modalRoot && modalRoot.innerHTML.trim()) {
    closeModal();
    return true;
  }
  if (state.screen === "editor") {
    if (state.editor && !state.editor.isNew) state.screen = "detail";
    else state.screen = "main";
    state.editor = null;
    render();
    return true;
  }
  if (state.screen === "detail") {
    state.screen = "main";
    render();
    return true;
  }
  if (state.screen === "main" && state.tab !== "home") {
    state.tab = "home";
    render();
    return true;
  }
  return false;
};

window.__onAndroidResume = async function() {
  if (data) {
    await consumePendingAutofill();
    if (state.screen === "main" && state.tab === "settings") render();
  }
};

function boot() {
  applyLook();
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
