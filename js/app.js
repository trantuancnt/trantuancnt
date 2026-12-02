/* Thiệp vu quy Nguyễn Thị Thu Hoài - Trần Tuấn
   Ảnh: bỏ vào thư mục images/
   1–2 ảnh bay ra khi mở phong bì | 3 ảnh lớn | 4 chú rể | 5 cô dâu | 6–12 album
   Đuôi .jpg .jpeg .png .webp đều được. Ví dụ ô 4 nhận images/4.png
   Nhạc: audio/nhac-nen.mp3
*/
const CONFIG = {
  showEmptySlots: true,
  music: "audio/nhac-nen.mp3",
  ceremonyISO: "2026-12-26T09:00:00+07:00",
  address: "Tư gia nhà gái, Thôn Đoàn Kết, xã Ea M'Droh, tỉnh Đắk Lắk",
  mapsUrl: "https://maps.app.goo.gl/wNEP612RpUbcR23R7",
  wishFormUrl: "",
  banks: [
    // { who: "Cô dâu", bank: "Vietcombank", name: "NGUYEN THI THU HOAI", number: "0123456789", qr: "images/qr-co-dau.jpg" },
    // { who: "Chú rể", bank: "Techcombank", name: "TRAN TUAN", number: "0987654321", qr: "" },
  ],
};

const WISH_KEY = "thiep-thu-hoai-tuan-wishes-v1";

function clean(value, max) {
  return String(value || "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

function toast(message) {
  const el = document.querySelector(".toast");
  el.textContent = message;
  el.classList.add("is-on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("is-on"), 3400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-999px";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

function safeHttp(url) {
  const value = String(url || "").trim();
  if (!value) return "";
  try {
    const parsed = new URL(value, location.href);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
  } catch { /* bỏ qua đường dẫn hỏng */ }
  return "";
}

function safeAsset(url) {
  if (!url) return "";
  if (/^images\/[\w./-]+$/.test(url)) return url;
  return safeHttp(url);
}

function loadPhoto(frame) {
  const slot = frame.dataset.slot;
  const img = frame.querySelector("img");
  const extensions = ["jpg", "jpeg", "png", "webp"];
  let index = 0;
  let settled = false;

  return new Promise((resolve) => {
    function finishEmpty() {
      settled = true;
      frame.classList.add("is-empty");
      frame.classList.remove("is-filled");
      img.removeAttribute("src");
      resolve(false);
    }
    img.addEventListener("load", () => {
      if (settled) return;
      settled = true;
      frame.classList.add("is-filled");
      frame.classList.remove("is-empty");
      frame.tabIndex = 0;
      frame.setAttribute("role", "button");
      frame.setAttribute("aria-label", "Xem ảnh " + slot);
      resolve(true);
    });
    img.addEventListener("error", () => {
      if (settled) return;
      index += 1;
      if (index >= extensions.length) finishEmpty();
      else img.src = "images/" + slot + "." + extensions[index];
    });
    img.src = "images/" + slot + "." + extensions[index];
  });
}

async function initPhotos() {
  const frames = [...document.querySelectorAll("[data-slot]")];
  await Promise.all(frames.map(loadPhoto));
  const hero = document.querySelector("[data-slot='3']");
  const closing = document.getElementById("closing");
  if (hero && closing && hero.classList.contains("is-filled")) {
    closing.querySelector("img").src = hero.querySelector("img").src;
    closing.classList.add("is-filled");
  }
  frames.forEach((frame) => {
    if (frame.closest("#gate")) return;
    frame.addEventListener("click", () => openLightbox(frame));
    frame.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openLightbox(frame);
    });
  });
  if (!CONFIG.showEmptySlots) {
    document.querySelectorAll("[data-album]").forEach((frame) => {
      if (!frame.classList.contains("is-filled")) frame.hidden = true;
    });
    const album = document.getElementById("album");
    const visible = [...album.querySelectorAll("[data-album]")].some((frame) => !frame.hidden);
    if (!visible) album.hidden = true;
  }
}

let lastFrame = null;

function filledFrames() {
  return [...document.querySelectorAll("[data-slot].is-filled")].filter((frame) => !frame.hidden);
}

function showLightbox(frame) {
  const box = document.getElementById("lightbox");
  const list = filledFrames();
  const index = Math.max(0, list.indexOf(frame));
  const current = list[index];
  if (!current) return;
  const source = current.querySelector("img");
  const image = box.querySelector("img");
  image.src = source.currentSrc || source.src;
  image.alt = current.dataset.alt || "";
  box.querySelector(".lightbox-num").textContent = current.dataset.slot;
  box.dataset.index = String(index);
  const single = list.length < 2;
  box.querySelector(".prev").hidden = single;
  box.querySelector(".next").hidden = single;
}

function openLightbox(frame) {
  if (!frame.classList.contains("is-filled")) return;
  lastFrame = frame;
  const box = document.getElementById("lightbox");
  showLightbox(frame);
  box.hidden = false;
  document.body.classList.add("is-lightbox");
  box.querySelector(".lightbox-close").focus();
}

function stepLightbox(delta) {
  const list = filledFrames();
  if (!list.length) return;
  const box = document.getElementById("lightbox");
  const next = (Number(box.dataset.index) + delta + list.length) % list.length;
  showLightbox(list[next]);
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  box.hidden = true;
  document.body.classList.remove("is-lightbox");
  if (lastFrame) lastFrame.focus();
}

function initLightbox() {
  const box = document.getElementById("lightbox");
  box.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  box.querySelector(".prev").addEventListener("click", () => stepLightbox(-1));
  box.querySelector(".next").addEventListener("click", () => stepLightbox(1));
  box.addEventListener("click", (event) => {
    if (event.target === box) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (box.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });
  let startX = 0;
  box.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].clientX;
  }, { passive: true });
  box.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) < 40) return;
    stepLightbox(delta > 0 ? -1 : 1);
  }, { passive: true });
}

let audio = null;
let musicMissing = false;

function ensureAudio() {
  if (audio) return audio;
  audio = new Audio(CONFIG.music);
  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0.55;
  audio.addEventListener("error", () => { musicMissing = true; });
  return audio;
}

function setMusicButton(playing) {
  const button = document.querySelector(".music");
  button.classList.toggle("is-on", playing);
  button.setAttribute("aria-pressed", playing ? "true" : "false");
  button.setAttribute("aria-label", playing ? "Tắt nhạc nền" : "Phát nhạc nền");
}

async function playMusic(announce) {
  if (musicMissing) {
    if (announce) toast("Thêm file audio/nhac-nen.mp3 để có nhạc nền.");
    return;
  }
  try {
    await ensureAudio().play();
    setMusicButton(true);
  } catch {
    if (announce) toast("Chưa phát được nhạc. Hãy đặt file audio/nhac-nen.mp3 — bài bạn có quyền dùng.");
  }
}

function initMusic() {
  document.querySelector(".music").addEventListener("click", async () => {
    const player = ensureAudio();
    if (!player.paused) {
      player.pause();
      setMusicButton(false);
      return;
    }
    await playMusic(true);
  });
}

let opened = false;

function initGate() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const main = document.getElementById("invitation");
  main.inert = true;
  document.documentElement.classList.add("is-sealed");
  document.querySelector(".open-card").addEventListener("click", () => {
    if (opened) return;
    opened = true;
    playMusic(false);
    document.body.classList.add("is-opening");
    window.setTimeout(() => {
      document.body.classList.add("is-open");
      document.body.classList.remove("is-opening");
      document.documentElement.classList.remove("is-sealed");
      main.inert = false;
      document.getElementById("gate").setAttribute("aria-hidden", "true");
      document.getElementById("top").focus({ preventScroll: true });
    }, reduce ? 0 : 1500);
  });
}

function initCountdown() {
  const days = document.querySelector("[data-unit='days']");
  if (!days) return;
  const target = new Date(CONFIG.ceremonyISO);
  const endOfDay = new Date("2026-12-26T23:59:59+07:00");
  const units = {
    days: document.querySelector("[data-unit='days']"),
    hours: document.querySelector("[data-unit='hours']"),
    minutes: document.querySelector("[data-unit='minutes']"),
    seconds: document.querySelector("[data-unit='seconds']"),
  };
  const note = document.querySelector("[data-count-note]");

  function render() {
    let diff = target.getTime() - Date.now();
    if (diff <= 0) {
      units.days.textContent = "00";
      units.hours.textContent = "00";
      units.minutes.textContent = "00";
      units.seconds.textContent = "00";
      note.textContent = Date.now() <= endOfDay.getTime()
        ? "Hôm nay là ngày vu quy của Thu Hoài - Trần Tuấn."
        : "Cảm ơn quý khách đã chung vui cùng gia đình.";
      return;
    }
    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff - minutes * 60000) / 1000);
    units.days.textContent = String(days).padStart(2, "0");
    units.hours.textContent = String(hours).padStart(2, "0");
    units.minutes.textContent = String(minutes).padStart(2, "0");
    units.seconds.textContent = String(seconds).padStart(2, "0");
  }
  render();
  setInterval(render, 1000);
}

function initGuest() {
  const name = clean(new URLSearchParams(location.search).get("khach"), 80);
  if (!name) return;
  document.querySelectorAll("[data-guest]").forEach((el) => {
    el.hidden = false;
    const slot = el.querySelector("[data-guest-name]");
    if (slot) slot.textContent = name;
  });
}

function initReveal() {
  const nodes = [...document.querySelectorAll(".reveal")];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
  nodes.forEach((node) => observer.observe(node));
}

function initPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.querySelector(".petals");
  const colors = ["#e7a3a3", "#d56b6b", "#f3c7c0", "#e6c98a", "#f0d0cb"];
  for (let i = 0; i < 12; i += 1) {
    const petal = document.createElement("i");
    petal.style.left = (Math.random() * 100) + "%";
    petal.style.setProperty("--p", colors[i % colors.length]);
    petal.style.setProperty("--d", (8 + Math.random() * 9) + "s");
    petal.style.animationDelay = (-Math.random() * 14) + "s";
    petal.style.width = (8 + Math.random() * 8) + "px";
    layer.appendChild(petal);
  }
}

function foldLine(line) {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 73) return line;
  const parts = [];
  let rest = line;
  let limit = 73;
  while (encoder.encode(rest).length > limit) {
    let cut = rest.length;
    while (cut > 1 && encoder.encode(rest.slice(0, cut)).length > limit) cut -= 1;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut);
    limit = 72;
  }
  parts.push(rest);
  return parts[0] + parts.slice(1).map((part) => "\r\n " + part).join("");
}

function icsEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function initCalendar() {
  document.getElementById("add-calendar").addEventListener("click", () => {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const place = icsEscape(CONFIG.address);
    const events = [
      {
        uid: "le-vu-quy-20261226@thiep-thu-hoai-tuan",
        start: "20261226T020000Z",
        end: "20261226T060000Z",
        summary: "Lễ vu quy Thu Hoài - Trần Tuấn",
        alarm: true,
      },
    ];
    const body = events.map((event) => {
      const lines = [
        "BEGIN:VEVENT",
        "UID:" + event.uid,
        "DTSTAMP:" + stamp,
        "DTSTART:" + event.start,
        "DTEND:" + event.end,
        "SUMMARY:" + icsEscape(event.summary),
        "LOCATION:" + place,
        "DESCRIPTION:" + icsEscape("Hôn lễ 9 giờ, tiệc chung vui 11 giờ ngày 26.12.2026. " + CONFIG.address + " " + CONFIG.mapsUrl),
      ];
      if (event.alarm) {
        lines.push("BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Ngay mai la le vu quy Thu Hoai - Tran Tuan", "END:VALARM");
      }
      lines.push("END:VEVENT");
      return lines.map(foldLine).join("\r\n");
    }).join("\r\n");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ThiepCuoi//ThuHoaiTuan//VI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      body,
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "le-vu-quy-thu-hoai-tuan.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
    toast("Đã tải lịch ngày vu quy.");
  });
}

function initShare() {
  document.getElementById("copy-address").addEventListener("click", async () => {
    const ok = await copyText(CONFIG.address);
    toast(ok ? "Đã chép địa chỉ." : CONFIG.address);
  });
  document.getElementById("share").addEventListener("click", async () => {
    const data = {
      title: "Thiệp mời lễ vu quy — Thu Hoài - Trần Tuấn",
      text: "Trân trọng kính mời dự lễ vu quy ngày 26.12.2026 tại tư gia nhà gái, xã Ea M'Droh, Đắk Lắk.",
      url: location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    const ok = await copyText(location.href);
    toast(ok ? "Đã chép đường dẫn thiệp." : location.href);
  });
}

function loadWishes() {
  try {
    const parsed = JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function renderWishes() {
  const wishes = loadWishes().slice(-40).reverse();
  const list = document.querySelector(".wish-list");
  const empty = document.querySelector(".empty-wishes");
  list.replaceChildren();
  empty.hidden = wishes.length > 0;
  wishes.forEach((wish) => {
    const card = document.createElement("article");
    card.className = "wish";
    const head = document.createElement("div");
    head.className = "wish-head";
    const name = document.createElement("strong");
    name.textContent = wish.name;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Xóa";
    remove.addEventListener("click", () => {
      const all = loadWishes();
      const kept = all.filter((item) => item.at !== wish.at || item.name !== wish.name || item.message !== wish.message);
      try { localStorage.setItem(WISH_KEY, JSON.stringify(kept)); } catch { /* máy không cho ghi */ }
      renderWishes();
    });
    head.append(name, remove);
    const message = document.createElement("p");
    const extra = [wish.side, wish.attend].filter(Boolean).join(" · ");
    message.textContent = extra ? wish.message + " (" + extra + ")" : wish.message;
    const time = document.createElement("time");
    time.dateTime = new Date(wish.at).toISOString();
    time.textContent = new Date(wish.at).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    card.append(head, message, time);
    list.append(card);
  });
}

function initWishes() {
  const form = document.getElementById("wish-form");
  const note = document.querySelector("[data-wish-note]");
  const external = safeHttp(CONFIG.wishFormUrl);
  if (external) {
    form.hidden = true;
    document.querySelector(".empty-wishes").hidden = true;
    document.querySelector(".wish-list").hidden = true;
    note.textContent = "Quý khách bấm nút bên dưới để gửi lời chúc cho gia đình.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = external;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Gửi lời chúc";
    form.insertAdjacentElement("afterend", link);
    return;
  }
  renderWishes();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = clean(data.get("name"), 60);
    const message = clean(data.get("message"), 300);
    const side = clean(data.get("side"), 40);
    const attend = clean(data.get("attend"), 80);
    if (!name || !message) return;
    const wishes = loadWishes();
    wishes.push({ name, message, side, attend, at: Date.now() });
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishes.slice(-40)));
    } catch {
      toast("Trình duyệt không cho lưu lời chúc trên máy này.");
      return;
    }
    form.reset();
    renderWishes();
    toast("Đã lưu lời chúc trên máy này.");
  });
}

function prettyNumber(value) {
  return String(value).replace(/\s+/g, "").replace(/(.{4})/g, "$1 ").trim();
}

function initBanks() {
  if (!Array.isArray(CONFIG.banks) || CONFIG.banks.length === 0) return;
  const root = document.getElementById("bank-root");
  const section = document.createElement("section");
  section.className = "section reveal is-in";
  section.id = "mung-cuoi";
  const title = document.createElement("h2");
  title.className = "script";
  title.textContent = "Mừng cưới";
  const list = document.createElement("div");
  list.className = "bank-list";
  CONFIG.banks.forEach((bank) => {
    const card = document.createElement("article");
    card.className = "bank-card";
    const who = document.createElement("p");
    who.className = "who";
    who.textContent = bank.who || "";
    const bankName = document.createElement("p");
    bankName.textContent = bank.bank || "";
    const owner = document.createElement("p");
    owner.textContent = bank.name || "";
    const number = document.createElement("p");
    number.textContent = prettyNumber(bank.number || "");
    card.append(who, bankName, owner, number);
    const qr = safeAsset(bank.qr);
    if (qr) {
      const image = document.createElement("img");
      image.src = qr;
      image.alt = "Mã QR " + (bank.who || "");
      image.addEventListener("error", () => image.remove());
      card.append(image);
    }
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn ghost";
    copy.textContent = "Chép số tài khoản";
    copy.addEventListener("click", async () => {
      const ok = await copyText(String(bank.number || "").replace(/\s+/g, ""));
      toast(ok ? "Đã chép số tài khoản." : String(bank.number || ""));
    });
    card.append(copy);
    list.append(card);
  });
  section.append(title, list);
  root.append(section);
}

function initAlbum() {
  const slides = [...document.querySelectorAll(".slide")];
  const thumbs = document.getElementById("thumbs");
  if (!slides.length || !thumbs) return;
  slides.forEach((slide) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = slide.dataset.slot;
    thumbs.append(button);
  });
  const buttons = [...thumbs.children];
  let index = 0;
  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-on", i === index));
    buttons.forEach((button, i) => button.classList.toggle("is-on", i === index));
  }
  document.querySelector(".album-prev").addEventListener("click", () => show(index - 1));
  document.querySelector(".album-next").addEventListener("click", () => show(index + 1));
  buttons.forEach((button, i) => button.addEventListener("click", () => show(i)));
  show(0);
}

function initRsvp() {
  const field = document.querySelector("[name=attend]");
  document.querySelectorAll("[data-attend]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-attend]").forEach((item) => item.classList.remove("is-on"));
      button.classList.add("is-on");
      if (field) field.value = button.dataset.attend;
      document.getElementById("wish-form").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

function initGift() {
  document.getElementById("gift").addEventListener("click", () => {
    const target = document.getElementById("mung-cuoi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    toast("Gia đình sẽ gửi số tài khoản sau.");
  });
}

function init() {
  initGate();
  initMusic();
  initGuest();
  initCountdown();
  initReveal();
  initLightbox();
  initCalendar();
  initShare();
  initWishes();
  initBanks();
  initGift();
  initAlbum();
  initRsvp();
  initPhotos();
}

init();
