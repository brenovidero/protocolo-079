/* ==========================================================================
   CONFIGURAÇÃO RÁPIDA (EDITE AQUI ANTES DE SUBIR)
   ========================================================================== */
const CONFIG = {
  nomeDela: "Mari",
  seuNome: "Adley",
  instagramUsuario: "onlyadley", // Copia o resumo e abre o chat direto no Instagram (ig.me/m/onlyadley)
  whatsappNumero: "",            // Opcional caso volte pro WhatsApp depois ("5579999999999")
  formspreeUrl: "",              // Opcional: recebe o resumo por e-mail silenciosamente ao selar o passe
  fotoCrachaUrl: "./foto-cracha.jpg", // Foto recortada dela; deixe "" para mostrar o emblema ☾ M ☆ ♪
  pilares: [
    "Expressões artísticas",
    "Natureza",
    "Independência",
    "Conhecimento"
  ]
};

/* ==========================================================================
   UTILITÁRIOS SEGUROS
   ========================================================================== */
function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value, maxLen = 80) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function vibrate(pattern) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch (_) {}
  }
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch (_) {
    return false;
  }
}

/* ==========================================================================
   PAISAGEM SONORA NOTURNA (WEB AUDIO API — SÓ INICIA APÓS TOQUE)
   ========================================================================== */
const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function ac() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone({ freq = 440, end = null, dur = 0.09, type = "sine", vol = 0.036, delay = 0 }) {
    const c = ac();
    if (!c) return;
    try {
      const t = c.currentTime + delay;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (end) osc.frequency.exponentialRampToValueAtTime(Math.max(35, end), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + Math.min(0.015, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (_) {}
  }

  const VINYL_CHORDS = {
    rock: [220.0, 329.63, 440.0],
    mpb: [293.66, 369.99, 440.0, 554.37],
    pop: [329.63, 415.3, 493.88],
    rap: [246.94, 293.66, 369.99, 440.0],
    forro: [261.63, 329.63, 392.0, 523.25],
    ecletica: [261.63, 311.13, 392.0, 493.88]
  };

  return {
    toggle() {
      enabled = !enabled;
      if (enabled) this.tap();
      return enabled;
    },
    tap() {
      tone({ freq: 410, end: 520, dur: 0.055, type: "sine", vol: 0.03 });
    },
    waxCrack() {
      // Estalo do lacre + acorde misterioso de caixinha de música
      tone({ freq: 210, end: 90, dur: 0.07, type: "triangle", vol: 0.05 });
      [392.0, 466.16, 587.33, 783.99].forEach((f, i) => {
        tone({ freq: f, dur: 0.26, type: "sine", vol: 0.026, delay: 0.06 + i * 0.065 });
      });
    },
    lanternBanish() {
      tone({ freq: 520, end: 940, dur: 0.11, type: "sine", vol: 0.038 });
      tone({ freq: 784, dur: 0.14, type: "triangle", vol: 0.024, delay: 0.05 });
    },
    spook() {
      tone({ freq: 240, end: 130, dur: 0.36, type: "triangle", vol: 0.04 });
      tone({ freq: 293.66, end: 174.61, dur: 0.34, type: "sine", vol: 0.03, delay: 0.05 });
    },
    platePlace() {
      tone({ freq: 540, end: 640, dur: 0.065, type: "triangle", vol: 0.03 });
      tone({ freq: 810, dur: 0.08, type: "sine", vol: 0.02, delay: 0.03 });
    },
    vinylChord(genreId) {
      const notes = VINYL_CHORDS[genreId] || VINYL_CHORDS.ecletica;
      notes.forEach((f, i) => {
        tone({ freq: f, dur: 0.3, type: "sine", vol: 0.024, delay: i * 0.045 });
      });
    },
    sealChime() {
      [293.66, 369.99, 440.0, 587.33].forEach((f, i) => {
        tone({ freq: f, dur: 0.35, type: "sine", vol: 0.03, delay: i * 0.08 });
      });
    },
    flip() {
      tone({ freq: 340, end: 520, dur: 0.07, type: "sine", vol: 0.028 });
    },
    stamp() {
      tone({ freq: 150, end: 62, dur: 0.11, type: "triangle", vol: 0.05 });
      tone({ freq: 440, dur: 0.04, type: "sine", vol: 0.022, delay: 0.02 });
    },
    paper() {
      tone({ freq: 560, end: 380, dur: 0.05, type: "triangle", vol: 0.028 });
      tone({ freq: 740, dur: 0.07, type: "sine", vol: 0.02, delay: 0.04 });
    },
    shutter() {
      tone({ freq: 860, end: 420, dur: 0.045, type: "triangle", vol: 0.032 });
    },
    fireworkPop(delay = 0) {
      tone({ freq: 180, end: 52, dur: 0.14, type: "triangle", vol: 0.048, delay });
      tone({ freq: 880, end: 1320, dur: 0.16, type: "sine", vol: 0.022, delay: delay + 0.04 });
      tone({ freq: 1174.66, end: 660, dur: 0.22, type: "sine", vol: 0.02, delay: delay + 0.08 });
    },
    celebrationFanfare() {
      [392.0, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => {
        tone({ freq: f, dur: 0.34, type: "sine", vol: 0.03, delay: i * 0.07 });
      });
    },
    dramaSigh() {
      tone({ freq: 349.23, end: 261.63, dur: 0.34, type: "triangle", vol: 0.034 });
      tone({ freq: 293.66, end: 220.0, dur: 0.42, type: "sine", vol: 0.028, delay: 0.14 });
    }
  };
})();

/* ==========================================================================
   CÉU NOTURNO COM VAGA-LUMES / BRASAS LEVES + DISPARO DE PARTÍCULAS FX
   ========================================================================== */
function initAmbientSky() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const dots = Array.from({ length: 22 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: i % 4 === 0 ? 1.9 : 1.15,
    vy: 0.00018 + Math.random() * 0.00032,
    vx: (Math.random() - 0.5) * 0.00018,
    phase: Math.random() * Math.PI * 2,
    warm: i % 3 !== 0
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function frame(now) {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy;
        d.x += d.vx + Math.sin(now * 0.0007 + d.phase) * 0.00012;
        if (d.y < -0.02) {
          d.y = 1.02;
          d.x = Math.random();
        }
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;

        const alpha = 0.16 + (Math.sin(now * 0.0018 + d.phase) + 1) * 0.22;
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.warm
          ? `rgba(245, 188, 107, ${alpha.toFixed(2)})`
          : `rgba(196, 178, 232, ${(alpha * 0.8).toFixed(2)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const FX = (() => {
  let canvas = null;
  let ctx = null;
  let items = [];
  let rafId = null;

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function ready() {
    if (!canvas) {
      canvas = document.getElementById("fx-canvas");
      if (canvas) ctx = canvas.getContext("2d");
    }
    if (!canvas || !ctx) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return true;
  }

  function spawnRing(x, y, count = 26, includeHearts = true) {
    if (reduced() || !ready()) return;
    const palette = ["#F5BC6B", "#E89342", "#F27386", "#65B387", "#F3EBDD", "#C5A8EC"];
    const glyphs = includeHearts ? ["♥", "☆", "☾", "♪", "♥"] : ["☆", "☾", "♪"];

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.32;
      const ringSpeed = i % 3 === 0 ? 4.8 + Math.random() * 2.4 : 2.1 + Math.random() * 3.1;
      const isGlyph = i % 3 === 0;
      items.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(ang) * ringSpeed,
        vy: Math.sin(ang) * ringSpeed - 1.1,
        gravity: isGlyph ? 0.055 : 0.095,
        drag: 0.975,
        alpha: 1,
        decay: isGlyph ? 0.011 + Math.random() * 0.008 : 0.016 + Math.random() * 0.01,
        rot: (Math.random() - 0.5) * 0.6,
        vrot: (Math.random() - 0.5) * 0.09,
        size: isGlyph ? 14 + Math.random() * 6 : 3.2 + Math.random() * 2.5,
        color: palette[i % palette.length],
        glyph: isGlyph ? glyphs[i % glyphs.length] : null,
        trail: !isGlyph
      });
    }
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function burst(el, count = 20) {
    const r = el ? el.getBoundingClientRect() : null;
    const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const y = r ? r.top + r.height / 2 : window.innerHeight * 0.42;
    spawnRing(x, y, count, false);
  }

  function sparkAt(x, y) {
    if (reduced() || !ready()) return;
    const palette = ["#F5BC6B", "#E89342", "#C5A8EC"];
    for (let i = 0; i < 3; i++) {
      items.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        px: x,
        py: y,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.9 - Math.random() * 1.2,
        gravity: 0.01,
        drag: 0.99,
        alpha: 0.9,
        decay: 0.025 + Math.random() * 0.014,
        rot: 0,
        vrot: 0.04,
        size: i === 0 ? 11 : 2.6,
        color: palette[i % palette.length],
        glyph: i === 0 ? "☆" : null,
        trail: false
      });
    }
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function ghostPuff(el) {
    if (reduced() || !ready()) return;
    const r = el ? el.getBoundingClientRect() : null;
    const cx = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const cy = r ? r.top + r.height / 2 : window.innerHeight * 0.65;
    for (let i = 0; i < 10; i++) {
      const isGhost = i % 2 === 0;
      items.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 16,
        px: cx,
        py: cy,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -1.4 - Math.random() * 1.8,
        gravity: -0.01,
        drag: 0.99,
        alpha: 0.95,
        decay: 0.013 + Math.random() * 0.008,
        rot: (Math.random() - 0.5) * 0.4,
        vrot: (Math.random() - 0.5) * 0.04,
        size: isGhost ? 18 : 13,
        color: isGhost ? "#EDE4FA" : "#C5A8EC",
        glyph: isGhost ? "👻" : "☾",
        trail: false
      });
    }
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function fireworksShow() {
    if (reduced() || !ready()) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const bursts = [
      { x: w * 0.24, y: h * 0.22, delay: 0, count: 32 },
      { x: w * 0.78, y: h * 0.2, delay: 240, count: 32 },
      { x: w * 0.5, y: h * 0.14, delay: 520, count: 38 },
      { x: w * 0.2, y: h * 0.44, delay: 840, count: 28 },
      { x: w * 0.82, y: h * 0.42, delay: 1120, count: 30 }
    ];
    bursts.forEach((b) => {
      setTimeout(() => {
        spawnRing(b.x, b.y, b.count, true);
        Sound.fireworkPop(0);
      }, b.delay);
    });
  }

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = items.length - 1; i >= 0; i--) {
      const p = items[i];
      p.px = p.x;
      p.py = p.y;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.drag || 0.985;
      p.vy = p.vy * (p.drag || 0.985) + (p.gravity != null ? p.gravity : 0.11);
      p.rot += p.vrot;
      p.alpha -= p.decay;
      if (p.alpha <= 0.02) {
        items.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      if (p.trail) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, p.size * 0.65);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.glyph) {
        ctx.font = `700 ${Math.round(p.size)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.glyph, 0, 0);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (items.length) rafId = requestAnimationFrame(loop);
    else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  return { burst, sparkAt, ghostPuff, fireworksShow };
})();

/* ==========================================================================
   CONTEÚDO DAS CENAS (EQUILIBRADO, NATURAL E ZERO FOCO SÓ EM ÁLCOOL)
   ========================================================================== */
const LANTERN_ROUNDS = [
  {
    id: "silence",
    type: "single",
    duration: 4400,
    icon: "🕸️",
    tag: "ASSOMBRAÇÃO 01",
    title: "Silêncio constrangedor de 40 segundos olhando pro teto",
    action: "ESPANTAR COM A LANTERNA",
    hitMsg: "Banido. Papo bom não precisa de roteiro ensaiado.",
    missMsg: "Esse silêncio quase se instalou na mesa — acende a lanterna mais rápido!"
  },
  {
    id: "noise",
    type: "single",
    duration: 4100,
    icon: "🦇",
    tag: "ASSOMBRAÇÃO 02",
    title: "Lugar barulhento onde a gente precisa gritar pra conversar",
    action: "MANDAR EMBORA",
    hitMsg: "Espantado. Ninguém merece passar a noite falando 'QUÊ?!'.",
    missMsg: "O barulho tentou dominar a noite — tenta espantar de novo!"
  },
  {
    id: "ghost_split",
    type: "split",
    duration: 5000,
    instruction: "Atenção: espanta só o fantasma — deixa a parte boa intacta!",
    goodIcon: "🕯️",
    goodTitle: "Comida boa + conversa que rende",
    badIcon: "👻",
    badTitle: 'O fantasma do "qualquer dia a gente marca"',
    hitMsg: "Fantasma exorcizado! Agora esse convite sai do papel.",
    wrongMsg: "Ei, quase espantou a comida boa junto! Toca só no fantasma do 'qualquer dia'.",
    missMsg: "O fantasma do 'depois a gente vê' tentou fugir na neblina!"
  }
];

const MENU_DATA = {
  foods: [
    { id: "sushi", name: "Sushi / Japa", short: "Sushi", icon: "🍣", sub: "Um sushizinho juntos", comment: "Um sushizinho comigo já subiu forte no ranking." },
    { id: "burger", name: "Hambúrguer", short: "Hambúrguer", icon: "🍔", sub: "Artesanal sem erro", comment: "Hambúrguer bem feito e conversa rendendo — clássico absoluto." },
    { id: "pizza", name: "Pizza", short: "Pizza", icon: "🍕", sub: "Pra dividir sem pressa", comment: "Pizza pra dividir e ficar conversando até perder a hora." },
    { id: "petisco", name: "Espetinho / Petisco", short: "Petisco", icon: "🍢", sub: "Descontraído na mesa", comment: "Petisco leve na mesa, clima solto e sem formalidade." },
    { id: "massas", name: "Massas", short: "Massas", icon: "🍝", sub: "Clima mais charmoso", comment: "Mais charmosinho e acolhedor — gostei demais." },
    { id: "nordestina", name: "Nordestina", short: "Nordestina", icon: "🥘", sub: "Sabor de Sergipe", comment: "Comida nordestina de respeito. Aí falou nossa língua." },
    { id: "acai", name: "Açaí / Doce", short: "Açaí / Doce", icon: "🥣", sub: "Sobremesa caprichada", comment: "Um açaí ou sobremesa boa no calor de Aracaju nunca erra." },
    { id: "cafe", name: "Café / Padaria", short: "Café", icon: "🥐", sub: "Papo de fim de tarde", comment: "Café artesanal e conversa calma — um dos melhores tipos de encontro." }
  ],
  drinks: [
    { id: "refri", name: "Refri bem gelado", short: "Refri gelado", icon: "🥤", sub: "Clássico honesto", comment: "Refri trincando com limão e gelo — zero frescura, sempre salva." },
    { id: "suco", name: "Suco / Água c/ gás", short: "Suco / Água", icon: "🍊", sub: "Leve e de boa", comment: "Leve, refrescante e sem peso nenhum. Curti demais." },
    { id: "milkshake", name: "Milkshake / Café gelado", short: "Milkshake", icon: "🧋", sub: "Nível alto demais", comment: "Milkshake ou café gelado já deu outro charme pra noite." },
    { id: "ice", name: "Ice de limão", short: "Ice de limão", icon: "🍋", sub: "Tipo Cabaré Ice", comment: "Ice geladinha — escolha certeira se der vontade de tomar algo." },
    { id: "cerveja", name: "Cerveja leve", short: "Cerveja leve", icon: "🍺", sub: "Gelada tipo Crystal", comment: "Cerveja leve e trincando, sem palestra de bar caro." },
    { id: "drink", name: "Drink docinho", short: "Drink docinho", icon: "🍹", sub: "Com ou sem álcool", comment: "Aquele drink bonito e docinho (com ou sem álcool) pra acompanhar." }
  ]
};

const BANS = [
  { id: "coentro", label: "Coentro", comment: "Feitiço anti-coentro ativado — em Aracaju isso é assunto sério." },
  { id: "uva_passa", label: "Uva passa", comment: "Sensata. Nenhuma surpresa doce escondida no prato." },
  { id: "frutos_mar", label: "Frutos do mar", comment: "Ainda bem que avisou — já risco os pratos de frutos do mar da lista." },
  { id: "cebola", label: "Cebola", comment: "Anotado! Olho vivo pra não cair cebola no teu pedido." },
  { id: "pimenta", label: "Pimenta", comment: "Tranquilo — ninguém vai sair chorando da mesa." },
  { id: "como_tudo", label: "Como de tudo", isSafe: true, comment: "Come de tudo? Facilita demais escolher um lugar incrível em Aracaju." }
];

const VIBE_OPTIONS = {
  spot: [
    { id: "Orla / Atalaia", label: "Orla / Atalaia" },
    { id: "Jardins / 13 / Grageru", label: "Jardins / 13 / Grageru" },
    { id: "Me surpreenda", label: "Me surpreenda" }
  ],
  style: [
    { id: "Tranquilo pra conversar", label: "Tranquilo p/ conversar" },
    { id: "Cinema ou passeio + comer", label: "Passeio / cine + comer" },
    { id: "Agitado / som ao vivo", label: "Agitado / som ao vivo" }
  ],
  time: [
    { id: "Sex ou Sáb à noite", label: "Sex ou Sáb à noite" },
    { id: "Fim de tarde", label: "Fim de tarde" },
    { id: "Na semana de boa", label: "Na semana de boa" }
  ]
};

const MUSIC_GENRES = [
  { id: "rock", label: "Rock / Indie" },
  { id: "mpb", label: "MPB / Brasilidades" },
  { id: "pop", label: "Pop" },
  { id: "rap", label: "Rap / R&B" },
  { id: "forro", label: "Sertanejo / Forró" },
  { id: "ecletica", label: "Eclética / Lo-fi" }
];

/* Ilustrações SVG artesanais dos 3 cenários de Aracaju */
const SKYLINES = {
  default: {
    mood: "night",
    title: "Aracaju sob a lua crescente",
    desc: "Escolhe um canto da cidade abaixo pra ver o cenário mudar.",
    svg: `
      <svg viewBox="0 0 420 110" preserveAspectRatio="xMidYMid slice" fill="none">
        <circle cx="348" cy="30" r="16" fill="#F5BC6B" opacity="0.92"/>
        <circle cx="355" cy="26" r="15" fill="#18132A"/>
        <circle cx="64" cy="24" r="1.4" fill="#F3EBDD" opacity="0.7"/>
        <circle cx="142" cy="18" r="1.8" fill="#F5BC6B" opacity="0.8"/>
        <circle cx="228" cy="28" r="1.3" fill="#F3EBDD" opacity="0.65"/>
        <circle cx="284" cy="16" r="1.5" fill="#F5BC6B" opacity="0.7"/>
        <path d="M0 90 Q105 68 210 84 T420 78 L420 110 L0 110 Z" fill="#100D18"/>
        <path d="M0 98 Q140 82 280 94 T420 90 L420 110 L0 110 Z" fill="#0A090F"/>
      </svg>
    `
  },
  "Orla / Atalaia": {
    mood: "orla",
    title: "Orla de Atalaia à noite",
    desc: "Brisa do mar, coqueiros sob a lua e caminhada tranquila sem pressa.",
    svg: `
      <svg viewBox="0 0 420 110" preserveAspectRatio="xMidYMid slice" fill="none">
        <rect width="420" height="110" fill="url(#orlaBg)"/>
        <defs>
          <linearGradient id="orlaBg" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0E1729"/>
            <stop offset="0.7" stop-color="#1A263D"/>
            <stop offset="1" stop-color="#0B111E"/>
          </linearGradient>
        </defs>
        <circle cx="332" cy="28" r="17" fill="#F7C97E"/>
        <circle cx="340" cy="24" r="15" fill="#101A2D"/>
        <ellipse cx="330" cy="86" rx="48" ry="5" fill="#F5BC6B" opacity="0.22"/>
        <path d="M0 78 Q70 72 140 78 T280 78 T420 76 L420 110 L0 110 Z" fill="#0E192B"/>
        <path d="M0 90 Q90 85 180 90 T360 90 T420 88 L420 110 L0 110 Z" fill="#09101C"/>
        <!-- Coqueiros na silhueta -->
        <path d="M58 106 Q62 72 74 44" stroke="#080B12" stroke-width="5" stroke-linecap="round"/>
        <path d="M74 44 Q50 38 36 50 M74 44 Q58 28 46 32 M74 44 Q95 34 108 46 M74 44 Q88 26 98 30" stroke="#080B12" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M116 106 Q114 82 106 60" stroke="#080B12" stroke-width="4" stroke-linecap="round"/>
        <path d="M106 60 Q88 55 80 65 M106 60 Q122 52 132 62 M106 60 Q98 46 92 48" stroke="#080B12" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Luzes do calçadão -->
        <circle cx="170" cy="82" r="2.6" fill="#F5BC6B"/>
        <circle cx="218" cy="82" r="2.6" fill="#F5BC6B"/>
        <circle cx="266" cy="82" r="2.6" fill="#F5BC6B"/>
      </svg>
    `
  },
  "Jardins / 13 / Grageru": {
    mood: "jardins",
    title: "Jardins / 13 de Julho / Grageru",
    desc: "Luzes quentes de café e restaurantes arborizados — clima charmoso.",
    svg: `
      <svg viewBox="0 0 420 110" preserveAspectRatio="xMidYMid slice" fill="none">
        <rect width="420" height="110" fill="url(#jarBg)"/>
        <defs>
          <linearGradient id="jarBg" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="#141022"/>
            <stop offset="0.72" stop-color="#221931"/>
            <stop offset="1" stop-color="#0E0B14"/>
          </linearGradient>
        </defs>
        <circle cx="72" cy="27" r="15" fill="#F5BC6B"/>
        <circle cx="79" cy="23" r="13.5" fill="#161224"/>
        <!-- Silhuetas urbanas + janelas acesas -->
        <rect x="24" y="54" width="44" height="56" rx="3" fill="#100D18"/>
        <rect x="78" y="42" width="54" height="68" rx="3" fill="#141020"/>
        <rect x="148" y="58" width="66" height="52" rx="3" fill="#110D1A"/>
        <rect x="234" y="38" width="58" height="72" rx="3" fill="#151122"/>
        <rect x="308" y="52" width="84" height="58" rx="3" fill="#100D18"/>
        <rect x="88" y="54" width="8" height="10" rx="1" fill="#F5BC6B" opacity="0.85"/>
        <rect x="104" y="54" width="8" height="10" rx="1" fill="#F5BC6B" opacity="0.5"/>
        <rect x="88" y="72" width="8" height="10" rx="1" fill="#65B387" opacity="0.7"/>
        <rect x="162" y="72" width="14" height="12" rx="2" fill="#E89342" opacity="0.85"/>
        <rect x="184" y="72" width="14" height="12" rx="2" fill="#F5BC6B" opacity="0.75"/>
        <rect x="246" y="52" width="9" height="10" rx="1" fill="#F5BC6B" opacity="0.8"/>
        <rect x="266" y="68" width="9" height="10" rx="1" fill="#F5BC6B" opacity="0.65"/>
        <rect x="326" y="68" width="18" height="13" rx="2" fill="#E89342" opacity="0.85"/>
        <circle cx="142" cy="86" r="14" fill="#0B1310"/>
        <circle cx="300" cy="88" r="16" fill="#0B1310"/>
      </svg>
    `
  },
  "Me surpreenda": {
    mood: "night",
    title: "Destino secreto em Aracaju ☆",
    desc: "Deixou na minha mão — vou escolher um lugar bonito à altura do convite.",
    svg: `
      <svg viewBox="0 0 420 110" preserveAspectRatio="xMidYMid slice" fill="none">
        <rect width="420" height="110" fill="url(#surpBg)"/>
        <defs>
          <linearGradient id="surpBg" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
            <stop stop-color="#130E22"/>
            <stop offset="0.75" stop-color="#241733"/>
            <stop offset="1" stop-color="#0C0913"/>
          </linearGradient>
        </defs>
        <circle cx="210" cy="40" r="24" fill="#F5BC6B" opacity="0.16"/>
        <circle cx="210" cy="40" r="15" fill="#F5BC6B"/>
        <circle cx="218" cy="36" r="13.5" fill="#181129"/>
        <text x="92" y="34" fill="#F5BC6B" font-size="13" opacity="0.8">☆</text>
        <text x="316" y="36" fill="#F3EBDD" font-size="12" opacity="0.75">♪</text>
        <text x="278" y="24" fill="#F5BC6B" font-size="10" opacity="0.7">☆</text>
        <path d="M0 92 Q105 66 210 86 T420 76 L420 110 L0 110 Z" fill="#110C1B"/>
        <path d="M0 100 Q150 86 290 96 T420 92 L420 110 L0 110 Z" fill="#09070E"/>
      </svg>
    `
  }
};

/* ==========================================================================
   ESTADO DA EXPERIÊNCIA
   ========================================================================== */
const state = {
  screen: "envelope",
  lanternFails: 0,
  menuTab: "foods",
  foods: [],
  drinks: [],
  bans: [],
  extraCraving: "",
  spot: null,
  style: null,
  time: null,
  music: [],
  activeGenreId: null,
  song: "",
  isFlipped: false,
  reportSent: false
};

let cachedPassExport = null;

/* ==========================================================================
   REFERÊNCIAS DOM
   ========================================================================== */
const els = {
  metaTheme: document.getElementById("meta-theme-color"),
  btnBack: document.getElementById("btn-back"),
  topbarCaption: document.getElementById("topbar-caption"),
  scenePill: document.getElementById("scene-pill"),
  btnSound: document.getElementById("btn-sound"),
  soundLabel: document.getElementById("sound-label"),

  screenEnvelope: document.getElementById("screen-envelope"),
  screenLantern: document.getElementById("screen-lantern"),
  screenTable: document.getElementById("screen-table"),
  screenVibe: document.getElementById("screen-vibe"),
  screenSealing: document.getElementById("screen-sealing"),
  screenFinale: document.getElementById("screen-finale"),

  introPillars: document.getElementById("intro-pillars"),
  envelopeCard: document.getElementById("envelope-card"),
  btnWaxSeal: document.getElementById("btn-wax-seal"),

  lanternSub: document.getElementById("lantern-sub"),
  lanternRoundLabel: document.getElementById("lantern-round-label"),
  lanternTimerText: document.getElementById("lantern-timer-text"),
  lanternTimerFill: document.getElementById("lantern-timer-fill"),
  lanternArena: document.getElementById("lantern-arena"),
  lanternWhisper: document.getElementById("lantern-whisper"),
  spookOverlay: document.getElementById("spook-overlay"),
  spookReason: document.getElementById("spook-reason"),
  btnRetryLantern: document.getElementById("btn-retry-lantern"),
  btnSkipLantern: document.getElementById("btn-skip-lantern"),

  tableCountLabel: document.getElementById("table-count-label"),
  tableItems: document.getElementById("table-items"),
  tableComment: document.getElementById("table-comment"),
  badgeFoodsCount: document.getElementById("badge-foods-count"),
  badgeDrinksCount: document.getElementById("badge-drinks-count"),
  menuGrid: document.getElementById("menu-grid"),
  banPills: document.getElementById("ban-pills"),
  inputExtraCraving: document.getElementById("input-extra-craving"),
  btnToVibe: document.getElementById("btn-to-vibe"),

  skylineArt: document.getElementById("skyline-art"),
  skylineTitle: document.getElementById("skyline-title"),
  skylineDesc: document.getElementById("skyline-desc"),
  vibeSpot: document.getElementById("vibe-spot"),
  vibeStyle: document.getElementById("vibe-style"),
  vibeTime: document.getElementById("vibe-time"),
  vinylPanel: document.getElementById("vinyl-panel"),
  vinylNowPlaying: document.getElementById("vinyl-now-playing"),
  vinylSub: document.getElementById("vinyl-sub"),
  musicPills: document.getElementById("music-pills"),
  inputSong: document.getElementById("input-song"),
  btnSealInvite: document.getElementById("btn-seal-invite"),

  sealingStatus: document.getElementById("sealing-status"),
  sealingProgress: document.getElementById("sealing-progress"),

  passCard: document.getElementById("pass-card"),
  passFlipper: document.getElementById("pass-flipper"),
  passSerial: document.getElementById("pass-serial"),
  passAvatar: document.getElementById("pass-avatar"),
  passName: document.getElementById("pass-name"),
  passRole: document.getElementById("pass-role"),
  passPillars: document.getElementById("pass-pillars"),
  passStats: document.getElementById("pass-stats"),
  passStamp: document.getElementById("pass-stamp"),
  passPromises: document.getElementById("pass-promises"),
  waxApproved: document.getElementById("wax-approved"),
  btnFlipPass: document.getElementById("btn-flip-pass"),
  btnFlipLabel: document.getElementById("btn-flip-label"),

  btnDownloadPng: document.getElementById("btn-download-png"),
  btnDownloadLabel: document.getElementById("btn-download-label"),
  btnSharePng: document.getElementById("btn-share-png"),
  btnEditNight: document.getElementById("btn-edit-night"),

  btnOpenLetter: document.getElementById("btn-open-letter"),
  letterModal: document.getElementById("letter-modal"),
  letterBackdrop: document.getElementById("letter-backdrop"),
  btnCloseLetter: document.getElementById("btn-close-letter"),

  inviteIntro: document.getElementById("invite-intro"),
  datePlanList: document.getElementById("date-plan-list"),
  btnAcceptInsta: document.getElementById("btn-accept-insta"),
  btnInstaLabel: document.getElementById("btn-insta-label"),
  btnThinkCalm: document.getElementById("btn-think-calm"),
  thinkBox: document.getElementById("think-box"),
  dramaGhostIcon: document.getElementById("drama-ghost-icon"),
  thinkCopy: document.getElementById("think-copy"),
  thinkActions: document.getElementById("think-actions"),
  btnAcceptFromDrama: document.getElementById("btn-accept-from-drama"),
  btnInsistCalm: document.getElementById("btn-insist-calm"),
  btnCopySummaryCasual: document.getElementById("btn-copy-summary-casual"),
  summaryPre: document.getElementById("summary-pre"),

  celebrationModal: document.getElementById("celebration-modal"),
  celebrationBackdrop: document.getElementById("celebration-backdrop"),
  celebrationCopy: document.getElementById("celebration-copy"),
  btnGoInstaNow: document.getElementById("btn-go-insta-now"),
  btnGoInstaLabel: document.getElementById("btn-go-insta-label"),
  btnReplayFireworks: document.getElementById("btn-replay-fireworks"),
  btnCloseCelebration: document.getElementById("btn-close-celebration"),

  exportCanvas: document.getElementById("export-canvas"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 3000);
}

function setMood(mood) {
  document.documentElement.setAttribute("data-mood", mood);
  const colors = {
    night: "#0A090F",
    candle: "#0E0A0E",
    orla: "#080D14",
    jardins: "#0D0B12",
    finale: "#0C0A0E"
  };
  els.metaTheme.setAttribute("content", colors[mood] || "#0A090F");
}

function showScreen(name) {
  state.screen = name;
  els.screenEnvelope.hidden = name !== "envelope";
  els.screenLantern.hidden = name !== "lantern";
  els.screenTable.hidden = name !== "table";
  els.screenVibe.hidden = name !== "vibe";
  els.screenSealing.hidden = name !== "sealing";
  els.screenFinale.hidden = name !== "finale";

  const canBack = name === "table" || name === "vibe";
  els.btnBack.classList.toggle("is-hidden", !canBack);

  const pills = {
    lantern: "ATO 1/3",
    table: "ATO 2/3",
    vibe: "ATO 3/3"
  };
  if (pills[name]) {
    els.scenePill.textContent = pills[name];
    els.scenePill.classList.remove("is-hidden");
  } else {
    els.scenePill.classList.add("is-hidden");
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   CENA 1 — LANTERNA CONTRA ASSOMBRAÇÕES DE ENCONTRO RUIM
   ========================================================================== */
const LanternGame = (() => {
  let idx = 0;
  let rafId = null;
  let deadline = 0;
  let duration = 0;
  let active = false;

  function stop() {
    active = false;
    cancelAnimationFrame(rafId);
  }

  function showSpook(reason) {
    stop();
    state.lanternFails += 1;
    Sound.spook();
    vibrate([35, 30, 45]);
    els.spookReason.textContent = reason;
    els.btnSkipLantern.classList.toggle("is-hidden", state.lanternFails < 2);
    els.spookOverlay.classList.remove("is-hidden");
  }

  function goToTable() {
    stop();
    els.spookOverlay.classList.add("is-hidden");
    setMood("candle");
    showScreen("table");
    renderTableScene();
  }

  function advance(msg) {
    stop();
    els.lanternWhisper.textContent = msg;
    if (idx >= LANTERN_ROUNDS.length - 1) {
      FX.burst(els.lanternArena, 20);
      setTimeout(goToTable, 950);
      return;
    }
    setTimeout(() => {
      if (state.screen !== "lantern") return;
      idx += 1;
      launch();
    }, 560);
  }

  function tick() {
    if (!active) return;
    const rem = Math.max(0, deadline - performance.now());
    els.lanternTimerFill.style.transform = `scaleX(${(rem / duration).toFixed(4)})`;
    els.lanternTimerText.textContent = `${(rem / 1000).toFixed(1)}s`;
    if (rem <= 0) {
      showSpook(LANTERN_ROUNDS[idx].missMsg);
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function launch() {
    const r = LANTERN_ROUNDS[idx];
    els.lanternRoundLabel.textContent = `ASSOMBRAÇÃO 0${idx + 1} / 0${LANTERN_ROUNDS.length}`;
    els.lanternSub.textContent =
      r.instruction || "Toca rápido com a lanterna pra mandar embora o que estraga um encontro.";
    els.lanternArena.innerHTML = "";

    if (r.type === "split") {
      const split = document.createElement("div");
      split.className = "ghost-split";

      const cards = [
        { good: true, icon: r.goodIcon, tag: "PARTE BOA", title: r.goodTitle, action: "GUARDAR" },
        { good: false, icon: r.badIcon, tag: "ASSOMBRAÇÃO", title: r.badTitle, action: "ESPANTAR" }
      ];
      if (Math.random() > 0.5) cards.reverse();

      cards.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `ghost-card ${c.good ? "ghost-card--good" : ""}`;
        btn.dataset.lanternGood = String(c.good);
        btn.innerHTML = `
          <span class="ghost-icon" aria-hidden="true">${c.icon}</span>
          <span class="ghost-tag">${escapeHtml(c.tag)}</span>
          <span class="ghost-title">${escapeHtml(c.title)}</span>
          <span class="ghost-action">${escapeHtml(c.action)}</span>
        `;
        btn.addEventListener("click", () => {
          if (!active) return;
          if (c.good) {
            showSpook(r.wrongMsg);
          } else {
            btn.classList.add("is-banished");
            Sound.lanternBanish();
            vibrate(16);
            advance(r.hitMsg);
          }
        });
        split.appendChild(btn);
      });

      els.lanternArena.appendChild(split);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ghost-card";
      btn.dataset.lanternTarget = r.id;
      btn.innerHTML = `
        <span class="ghost-icon" aria-hidden="true">${r.icon}</span>
        <span class="ghost-tag">${escapeHtml(r.tag)}</span>
        <span class="ghost-title">${escapeHtml(r.title)}</span>
        <span class="ghost-action">${escapeHtml(r.action)}</span>
      `;
      btn.addEventListener("click", () => {
        if (!active) return;
        btn.classList.add("is-banished");
        Sound.lanternBanish();
        vibrate(16);
        advance(r.hitMsg);
      });
      els.lanternArena.appendChild(btn);
    }

    duration = r.duration;
    deadline = performance.now() + duration;
    active = true;
    rafId = requestAnimationFrame(tick);
  }

  return {
    start() {
      idx = 0;
      els.spookOverlay.classList.add("is-hidden");
      els.lanternWhisper.textContent = "Lanterna acesa. Pode tocar nas sombras.";
      setMood("candle");
      showScreen("lantern");
      launch();
    },
    skip: goToTable
  };
})();

/* ==========================================================================
   CENA 2 — A MESA À LUZ DE VELA (COMIDA, BEBIDA E RESTRIÇÕES)
   ========================================================================== */
function getSelectedFoods() {
  return state.foods.map((id) => MENU_DATA.foods.find((f) => f.id === id)).filter(Boolean);
}

function getSelectedDrinks() {
  return state.drinks.map((id) => MENU_DATA.drinks.find((d) => d.id === id)).filter(Boolean);
}

function getBanObjs() {
  return state.bans.map((id) => BANS.find((b) => b.id === id)).filter(Boolean);
}

function syncLiveTable(latestComment) {
  const foods = getSelectedFoods();
  const drinks = getSelectedDrinks();
  const total = foods.length + drinks.length;

  els.badgeFoodsCount.textContent = String(foods.length);
  els.badgeDrinksCount.textContent = String(drinks.length);
  els.tableCountLabel.textContent =
    total === 0 ? "vazia ainda" : `${total} ${total === 1 ? "item" : "itens"} na mesa`;

  if (total === 0) {
    els.tableItems.innerHTML = `<span class="table-placeholder">Toca nas opções abaixo pra colocar na mesa...</span>`;
  } else {
    const chips = [
      ...foods.map((f) => `<span class="table-coaster">${f.icon} ${escapeHtml(f.short)}</span>`),
      ...drinks.map((d) => `<span class="table-coaster table-coaster--drink">${d.icon} ${escapeHtml(d.short)}</span>`)
    ];
    els.tableItems.innerHTML = chips.join("");
  }

  if (latestComment) {
    els.tableComment.textContent = latestComment;
  } else if (foods.length > 0 && drinks.length > 0) {
    els.tableComment.textContent = `${foods[0].short} + ${drinks[0].short} na mesa. Clima perfeito pra conversar sem pressa.`;
  }
}

function renderMenuGrid() {
  const tab = state.menuTab;
  const list = MENU_DATA[tab];
  const selectedIds = tab === "foods" ? state.foods : state.drinks;

  els.menuGrid.innerHTML = list
    .map((item) => {
      const sel = selectedIds.includes(item.id) ? "is-selected" : "";
      return `
        <button type="button" class="menu-card ${sel}" data-menu-id="${item.id}" data-menu-type="${tab}">
          <span class="menu-card-icon" aria-hidden="true">${item.icon}</span>
          <span class="menu-card-text">
            <strong>${escapeHtml(item.name)}</strong>
            <small>${escapeHtml(item.sub)}</small>
          </span>
        </button>
      `;
    })
    .join("");

  els.menuGrid.querySelectorAll("[data-menu-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.menuId;
      const type = btn.dataset.menuType;
      const arr = type === "foods" ? state.foods : state.drinks;
      const obj = MENU_DATA[type].find((x) => x.id === id);
      const exists = arr.includes(id);

      if (exists) {
        if (type === "foods") state.foods = state.foods.filter((x) => x !== id);
        else state.drinks = state.drinks.filter((x) => x !== id);
        Sound.tap();
      } else {
        arr.push(id);
        Sound.platePlace();
        vibrate(10);
      }

      btn.classList.toggle("is-selected", !exists);
      syncLiveTable(!exists && obj ? obj.comment : null);
    });
  });
}

function renderBans() {
  els.banPills.innerHTML = BANS.map((b) => {
    const active = state.bans.includes(b.id);
    const cls = b.isSafe ? (active ? "is-safe" : "") : active ? "is-banned" : "";
    return `<button type="button" class="pill-btn ${cls}" data-ban-id="${b.id}">${escapeHtml(b.label)}</button>`;
  }).join("");

  els.banPills.querySelectorAll("[data-ban-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.banId;
      const obj = BANS.find((b) => b.id === id);
      const exists = state.bans.includes(id);

      if (id === "como_tudo") {
        state.bans = exists ? [] : ["como_tudo"];
      } else {
        state.bans = state.bans.filter((x) => x !== "como_tudo");
        state.bans = exists ? state.bans.filter((x) => x !== id) : [...state.bans, id];
      }

      Sound.tap();
      vibrate(10);
      if (!exists && obj) els.tableComment.textContent = obj.comment;
      renderBans();
    });
  });
}

function renderTableScene() {
  els.inputExtraCraving.value = state.extraCraving;
  renderMenuGrid();
  renderBans();
  syncLiveTable(null);
}

/* ==========================================================================
   CENA 3 — CENÁRIO VIVO DE ARACAJU + VITROLA DA MEIA-NOITE
   ========================================================================== */
function syncSkyline() {
  const art = SKYLINES[state.spot] || SKYLINES.default;
  setMood(art.mood);
  els.skylineArt.innerHTML = art.svg;
  els.skylineTitle.textContent = art.title;
  els.skylineDesc.textContent = art.desc;
}

function syncVinyl() {
  const playing = state.music.length > 0;
  els.vinylPanel.classList.toggle("is-spinning", playing);
  const active = MUSIC_GENRES.find((g) => g.id === state.activeGenreId);
  const song = cleanText(state.song, 50);

  if (playing && active) {
    els.vinylNowPlaying.textContent = `Tocando: ${active.label}`;
    els.vinylSub.textContent = song ? `No repeat: ${song}` : `${state.music.length} estilo${state.music.length > 1 ? "s" : ""} na vitrola.`;
  } else {
    els.vinylNowPlaying.textContent = "Escolha 1 ou mais estilos";
    els.vinylSub.textContent = "Com o som ligado, cada disco solta um acorde.";
  }
}

function renderVibeScene() {
  els.inputSong.value = state.song;
  syncSkyline();

  const groups = [
    ["spot", els.vibeSpot],
    ["style", els.vibeStyle],
    ["time", els.vibeTime]
  ];

  groups.forEach(([key, container]) => {
    container.innerHTML = VIBE_OPTIONS[key]
      .map((opt) => {
        const sel = state[key] === opt.id ? "is-selected" : "";
        return `<button type="button" class="seg-btn ${sel}" data-vibe-key="${key}" data-vibe-val="${escapeHtml(opt.id)}">${escapeHtml(opt.label)}</button>`;
      })
      .join("");

    container.querySelectorAll("[data-vibe-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.vibeKey;
        const v = btn.dataset.vibeVal;
        state[k] = v;
        Sound.tap();
        vibrate(10);
        if (k === "spot") syncSkyline();
        renderVibeScene();
      });
    });
  });

  els.musicPills.innerHTML = MUSIC_GENRES.map((g) => {
    const sel = state.music.includes(g.id) ? "is-active" : "";
    return `<button type="button" class="pill-btn ${sel}" data-genre-id="${g.id}">${escapeHtml(g.label)}</button>`;
  }).join("");

  els.musicPills.querySelectorAll("[data-genre-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.genreId;
      const exists = state.music.includes(id);
      if (exists) {
        state.music = state.music.filter((x) => x !== id);
        if (state.activeGenreId === id) state.activeGenreId = state.music[state.music.length - 1] || null;
        Sound.tap();
      } else {
        state.music.push(id);
        state.activeGenreId = id;
        Sound.vinylChord(id);
        vibrate(10);
      }
      btn.classList.toggle("is-active", !exists);
      syncVinyl();
    });
  });

  syncVinyl();
}

/* ==========================================================================
   TRANSIÇÃO + CENA 4 — PASSE VIP 3D, PNG, CARTA DOBRADA E INSTA @ONLYADLEY
   ========================================================================== */
function runSealingTransition() {
  showScreen("sealing");
  setMood("finale");
  Sound.sealChime();
  els.sealingProgress.style.width = "0%";
  els.sealingStatus.textContent = "Arrumando a mesa à luz de vela...";

  requestAnimationFrame(() => {
    els.sealingProgress.style.width = "100%";
  });

  setTimeout(() => {
    if (state.screen !== "sealing") return;
    els.sealingStatus.textContent = "Carimbando passe nº 079...";
  }, 580);

  setTimeout(() => {
    if (state.screen !== "sealing") return;
    populateFinale();
    showScreen("finale");
    FX.burst(els.passCard, 22);
  }, 1280);
}

function getMusicLabels() {
  return state.music.map((id) => MUSIC_GENRES.find((g) => g.id === id)).filter(Boolean).map((g) => g.label);
}

function getPrimaryFood() {
  const f = getSelectedFoods();
  return f.length ? f[0].short : "Comida boa";
}

function getPrimaryDrink() {
  const d = getSelectedDrinks();
  return d.length ? d[0].short : "Bebida gelada";
}

function generatePassRole() {
  const foodIds = state.foods;
  if (foodIds.includes("sushi")) return "Team Sushi • Convidada de Honra";
  if (foodIds.includes("cafe") || foodIds.includes("acai")) return "Clima Leve & Boa Conversa";
  if (state.style === "Cinema ou passeio + comer") return "Roteiro Completo em Aracaju";
  if (state.spot === "Orla / Atalaia") return "Convidada VIP • Noite na Orla";
  return "Especialista em Noite Boa";
}

function buildSummaryMessage() {
  const foods = getSelectedFoods().map((f) => f.name).join(", ") || "-";
  const drinks = getSelectedDrinks().map((d) => d.name).join(", ") || "-";
  const bans = getBanObjs().map((b) => b.label);
  const banLine = !bans.length || bans.includes("Como de tudo") ? "Como de tudo" : bans.join(", ");
  const extra = cleanText(state.extraCraving, 65);
  const music = getMusicLabels().join(", ") || "-";
  const song = cleanText(state.song, 65);

  return [
    `Abri o convite nº 079 — ${CONFIG.nomeDela} ☆ ♪`,
    ``,
    `• Pra comer: ${foods}`,
    `• Pra beber: ${drinks}`,
    `• Longe do prato: ${banLine}${extra ? ` | Obs: ${extra}` : ""}`,
    `• Cenário AJU: ${state.spot || "-"} • ${state.style || "-"} • ${state.time || "-"}`,
    `• Vitrola: ${music}${song ? ` | No repeat: ${song}` : ""}`,
    ``,
    `Amei a criatividade — bora combinar esse rolê!`
  ].join("\n");
}

async function sendSilentReport(summary) {
  const url = String(CONFIG.formspreeUrl || "").trim();
  if (!url || state.reportSent) return;
  state.reportSent = true;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        subject: `Convite nº 079 respondido por ${CONFIG.nomeDela}`,
        nome: CONFIG.nomeDela,
        comidas: getSelectedFoods().map((f) => f.name).join(", "),
        bebidas: getSelectedDrinks().map((d) => d.name).join(", "),
        restricoes: getBanObjs().map((b) => b.label).join(", ") || "Como de tudo",
        observacao: cleanText(state.extraCraving, 65),
        local: state.spot || "",
        estilo: state.style || "",
        horario: state.time || "",
        musica: getMusicLabels().join(", "),
        musicaRepeat: cleanText(state.song, 65),
        resumo: summary
      })
    });
  } catch (_) {}
}

function populateFinale() {
  const name = cleanText(CONFIG.nomeDela, 30) || "Mari";
  const initial = name.charAt(0).toUpperCase();

  els.passSerial.textContent = `Nº 079 • ${new Date().getFullYear()}`;
  els.passName.textContent = `${name} ☆ ♪`;
  els.passRole.textContent = generatePassRole();
  els.passStamp.textContent = `SELADO • ${cleanText(CONFIG.seuNome, 14).toUpperCase()}`;

  // Foto opcional (reaproveitando foto-cracha.jpg) ou emblema ☾ M ☆ ♪
  els.passAvatar.innerHTML = "";
  const emblemHtml = `<div class="pass-emblem"><strong>${escapeHtml(initial)}</strong><span>☾ ☆ ♪</span></div>`;
  if (CONFIG.fotoCrachaUrl && CONFIG.fotoCrachaUrl.trim()) {
    const img = document.createElement("img");
    img.src = CONFIG.fotoCrachaUrl.trim();
    img.alt = `Retrato de ${name}`;
    img.onerror = () => {
      els.passAvatar.innerHTML = emblemHtml;
    };
    els.passAvatar.appendChild(img);
  } else {
    els.passAvatar.innerHTML = emblemHtml;
  }

  state.isFlipped = false;
  cachedPassExport = null;
  els.passFlipper.classList.remove("is-flipped");
  els.btnFlipPass.setAttribute("aria-pressed", "false");
  els.btnFlipLabel.textContent = "Virar passe ↻ (ver promessas)";
  els.thinkBox.classList.add("is-hidden");

  els.passPillars.innerHTML = CONFIG.pilares.map((p) => `<span>${escapeHtml(p)}</span>`).join("");

  const stats = [
    { k: "NA MESA", v: `${getPrimaryFood()} + ${getPrimaryDrink()}` },
    { k: "CENÁRIO AJU", v: state.spot || "Aracaju" },
    { k: "TRILHA", v: getMusicLabels()[0] || "Som livre" },
    { k: "QUANDO", v: state.time || "A combinar" }
  ];
  els.passStats.innerHTML = stats
    .map((s) => `<div class="pass-stat"><dt>${escapeHtml(s.k)}</dt><dd>${escapeHtml(s.v)}</dd></div>`)
    .join("");

  // Verso: Promessas da Noite
  const bans = getBanObjs().map((b) => b.label);
  const hasBans = bans.length > 0 && !bans.includes("Como de tudo");
  const extra = cleanText(state.extraCraving, 55);

  const promises = [
    {
      title: "01 • Cardápio seguro",
      text: hasBans
        ? `Zero ${bans.join(", ")} no teu prato — eu mesmo confiro antes.`
        : "Come de tudo — liberdade total pra escolher um lugar massa em Aracaju."
    },
    {
      title: "02 • Na nossa mesa",
      text: `${getSelectedFoods().map((f) => f.short).slice(0, 2).join(" ou ")} + ${getSelectedDrinks().map((d) => d.short).slice(0, 2).join(" ou ")}${extra ? ` (${extra})` : ""}.`
    },
    {
      title: "03 • Clima da noite",
      text: `${state.spot || "Aracaju"} • ${state.style || "clima bom"} • ${state.time || "a combinar"} ao som de ${getMusicLabels().slice(0, 2).join(" e ") || "música boa"}.`
    },
    {
      title: "04 • Teu ritmo",
      text: "Independência respeitada: zero pressão e convite sem data de validade."
    }
  ];
  els.passPromises.innerHTML = promises
    .map((p) => `<li><strong>${escapeHtml(p.title)}</strong>${escapeHtml(p.text)}</li>`)
    .join("");

  // Lista do plano no bloco do convite
  const planLines = [
    `${getSelectedFoods().map((f) => f.name).slice(0, 2).join(" ou ")} + ${getSelectedDrinks().map((d) => d.name).slice(0, 2).join(" ou ")}`,
    `${state.spot || "Aracaju"} • ${state.style || "-"} • ${state.time || "-"}`,
    hasBans ? `Protegido contra: ${bans.join(", ")}.` : "Sem restrições no cardápio.",
    `Trilha: ${getMusicLabels().slice(0, 2).join(" e ")}${cleanText(state.song, 45) ? ` (${cleanText(state.song, 45)})` : ""}`
  ];
  els.datePlanList.innerHTML = planLines.map((l) => `<li>${escapeHtml(l)}</li>`).join("");

  const summary = buildSummaryMessage();
  els.summaryPre.textContent = summary;

  const insta = cleanText(CONFIG.instagramUsuario, 40).replace(/^@+/, "");
  const wa = String(CONFIG.whatsappNumero || "").replace(/\D/g, "");
  if (insta) {
    els.btnInstaLabel.textContent = `Aceitar e mandar no @${insta}`;
    els.btnGoInstaLabel.textContent = `Abrir chat do @${insta} agora →`;
    els.inviteIntro.textContent = `Já juntei tudo que você montou. Toca aqui que eu copio o resumo e já abro nosso chat no Insta (@${insta}).`;
  } else if (wa) {
    els.btnInstaLabel.textContent = "Aceitar e mandar no WhatsApp";
    els.btnGoInstaLabel.textContent = "Abrir WhatsApp agora →";
  } else {
    els.btnInstaLabel.textContent = "Aceitar o convite ✨";
    els.btnGoInstaLabel.textContent = "Copiar resumo pro Insta ✓";
  }

  preparePassExportFile();
  sendSilentReport(summary);
}

function togglePassFlip() {
  state.isFlipped = !state.isFlipped;
  els.passCard.classList.remove("is-dragging");
  els.passCard.style.setProperty("--rx", "0deg");
  els.passCard.style.setProperty("--ry", "0deg");
  els.passCard.style.setProperty("--gx", "50%");
  els.passCard.style.setProperty("--gy", "35%");

  els.passFlipper.classList.toggle("is-flipped", state.isFlipped);
  els.btnFlipPass.setAttribute("aria-pressed", String(state.isFlipped));
  els.btnFlipLabel.textContent = state.isFlipped
    ? "Voltar pra frente ↺"
    : "Virar passe ↻ (ver promessas)";
  Sound.flip();
  vibrate(12);

  if (state.isFlipped) {
    els.waxApproved.classList.remove("is-slamming");
    setTimeout(() => {
      if (!state.isFlipped) return;
      void els.waxApproved.offsetWidth;
      els.waxApproved.classList.add("is-slamming");
      Sound.stamp();
      vibrate(16);
    }, 260);
  }
}

function initPassTilt() {
  const card = els.passCard;
  let dragging = false;

  function update(x, y) {
    const r = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (x - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (y - r.top) / r.height));
    card.style.setProperty("--rx", `${((0.5 - py) * 18).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((px - 0.5) * 18).toFixed(2)}deg`);
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    card.style.setProperty("--foil-alpha", "0.46");
  }

  function reset() {
    dragging = false;
    card.classList.remove("is-dragging");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "35%");
    card.style.setProperty("--foil-alpha", "0.24");
  }

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    card.classList.add("is-dragging");
    try {
      card.setPointerCapture(e.pointerId);
    } catch (_) {}
    update(e.clientX, e.clientY);
  });
  card.addEventListener("pointermove", (e) => {
    if (dragging) update(e.clientX, e.clientY);
  });
  card.addEventListener("pointerup", reset);
  card.addEventListener("pointercancel", reset);
  card.addEventListener("contextmenu", (e) => e.preventDefault());
}

/* ==========================================================================
   EXPORTAÇÃO PNG ALTA RESOLUÇÃO (1080×1620) + WEB SHARE API SÍNCRONO
   ========================================================================== */
function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const test = `${current} ${words[i]}`;
    if (lines.length === maxLines - 1) current = test;
    else if (ctx.measureText(test).width <= maxWidth) current = test;
    else {
      lines.push(current);
      current = words[i];
    }
  }
  if (current) {
    if (ctx.measureText(current).width > maxWidth) {
      let trimmed = current;
      while (ctx.measureText(`${trimmed}…`).width > maxWidth && trimmed.length > 2) {
        trimmed = trimmed.slice(0, -1).trimEnd();
      }
      current = `${trimmed}…`;
    }
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

function loadSingleImage(src, useCors) {
  return new Promise((resolve) => {
    const img = new Image();
    if (useCors) img.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 3500);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

async function loadImageOptional(url) {
  const cleanUrl = String(url || "").trim();
  if (!cleanUrl) return null;
  if (window.location.protocol !== "file:") {
    const img = await loadSingleImage(cleanUrl, true);
    if (img) return img;
  }
  if (cleanUrl === "./foto-cracha.jpg" && typeof window.__FOTO_LOCAL_FALLBACK__ === "string") {
    return loadSingleImage(window.__FOTO_LOCAL_FALLBACK__, false);
  }
  return loadSingleImage(cleanUrl, true);
}

async function renderPassToCanvas() {
  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 650))]);
  }

  const canvas = els.exportCanvas;
  const W = 1080;
  const H = 1620;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const name = cleanText(CONFIG.nomeDela, 30) || "Mari";
  const initial = name.charAt(0).toUpperCase();

  // Fundo noturno veludo + lua e brasas sutis
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#171226");
  bg.addColorStop(1, "#09080E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow1 = ctx.createRadialGradient(W * 0.85, H * 0.14, 20, W * 0.85, H * 0.14, 540);
  glow1.addColorStop(0, "rgba(232, 147, 66, 0.22)");
  glow1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  // Clipe
  drawRoundRect(ctx, W / 2 - 44, 52, 88, 60, 14);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fill();
  drawRoundRect(ctx, W / 2 - 22, 92, 44, 52, 12);
  ctx.fillStyle = "#B8C1CE";
  ctx.fill();

  const cx = 86;
  const cy = 128;
  const cw = W - 172;
  const ch = 1356;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 56;
  ctx.shadowOffsetY = 24;
  drawRoundRect(ctx, cx, cy, cw, ch, 56);
  ctx.fillStyle = "#171322";
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundRect(ctx, cx, cy, cw, ch, 56);
  ctx.clip();
  const cardGrad = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  cardGrad.addColorStop(0, "#1E182B");
  cardGrad.addColorStop(1, "#0E0C14");
  ctx.fillStyle = cardGrad;
  ctx.fillRect(cx, cy, cw, ch);

  const sheen = ctx.createLinearGradient(cx, cy + 120, cx + cw, cy + ch - 200);
  sheen.addColorStop(0, "rgba(255,255,255,0)");
  sheen.addColorStop(0.48, "rgba(245, 188, 107, 0.12)");
  sheen.addColorStop(0.58, "rgba(138, 110, 184, 0.11)");
  sheen.addColorStop(0.75, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(cx, cy, cw, ch);
  ctx.restore();

  drawRoundRect(ctx, cx, cy, cw, ch, 56);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#F5BC6B";
  ctx.stroke();

  // Furo
  drawRoundRect(ctx, W / 2 - 74, cy + 36, 148, 24, 12);
  ctx.fillStyle = "#0A090F";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.stroke();

  const padX = cx + 64;
  ctx.font = '600 24px "IBM Plex Mono", monospace';
  ctx.fillStyle = "rgba(243,235,221,0.72)";
  ctx.textAlign = "left";
  ctx.fillText("CONVITE NOTURNO • AJU", padX, cy + 122);

  ctx.fillStyle = "#F5BC6B";
  ctx.textAlign = "right";
  ctx.fillText(`Nº 079 • ${new Date().getFullYear()}`, cx + cw - 64, cy + 122);

  // Avatar
  const avX = padX;
  const avY = cy + 178;
  const avSize = 216;
  const photoImg = await loadImageOptional(CONFIG.fotoCrachaUrl);

  ctx.save();
  drawRoundRect(ctx, avX, avY, avSize, avSize, 42);
  ctx.clip();
  if (photoImg) {
    const scale = Math.max(avSize / photoImg.width, avSize / photoImg.height);
    const dw = photoImg.width * scale;
    const dh = photoImg.height * scale;
    ctx.drawImage(photoImg, avX + (avSize - dw) / 2, avY + (avSize - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = "#1E172C";
    ctx.fillRect(avX, avY, avSize, avSize);
    ctx.fillStyle = "#F3EBDD";
    ctx.font = '700 92px "Fraunces", Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText(initial, avX + avSize / 2, avY + 116);
    ctx.fillStyle = "#F5BC6B";
    ctx.font = '600 32px sans-serif';
    ctx.fillText("☾ ☆ ♪", avX + avSize / 2, avY + 168);
  }
  ctx.restore();

  drawRoundRect(ctx, avX, avY, avSize, avSize, 42);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#F5BC6B";
  ctx.stroke();

  // Identidade
  const idX = avX + avSize + 40;
  const idMaxW = cx + cw - 64 - idX;

  drawRoundRect(ctx, idX, avY + 8, 300, 44, 22);
  ctx.fillStyle = "#F5BC6B";
  ctx.fill();
  ctx.fillStyle = "#191008";
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText("CONVIDADA DE HONRA", idX + 22, avY + 37);

  ctx.fillStyle = "#FAF5EC";
  ctx.font = '700 66px "Fraunces", Georgia, serif';
  ctx.fillText(`${name} ☆ ♪`, idX, avY + 118);

  ctx.fillStyle = "rgba(243,235,221,0.78)";
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  wrapCanvasText(ctx, generatePassRole(), idMaxW, 2).forEach((line, i) => {
    ctx.fillText(line, idX, avY + 164 + i * 36);
  });

  // Essência (4 pilares)
  ctx.fillStyle = "rgba(243,235,221,0.48)";
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText("ESSÊNCIA REGISTRADA", padX, avY + avSize + 52);

  let px = padX;
  let py = avY + avSize + 74;
  ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
  CONFIG.pilares.forEach((pillar) => {
    const chipW = ctx.measureText(pillar).width + 44;
    if (px + chipW > cx + cw - 64) {
      px = padX;
      py += 62;
    }
    drawRoundRect(ctx, px, py, chipW, 48, 16);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.stroke();
    ctx.fillStyle = "#F3EBDD";
    ctx.fillText(pillar, px + 22, py + 32);
    px += chipW + 14;
  });

  // Grid 2x2
  const statsTop = py + 82;
  const tileGap = 22;
  const tileW = (cw - 128 - tileGap) / 2;
  const tileH = 166;

  const statsData = [
    { k: "NA MESA", v: `${getPrimaryFood()} + ${getPrimaryDrink()}` },
    { k: "CENÁRIO ARACAJU", v: state.spot || "Aracaju" },
    { k: "TRILHA", v: getMusicLabels().slice(0, 2).join(" • ") || "Som livre" },
    { k: "QUANDO", v: state.time || "A combinar" }
  ];

  statsData.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const tx = padX + col * (tileW + tileGap);
    const ty = statsTop + row * (tileH + tileGap);

    drawRoundRect(ctx, tx, ty, tileW, tileH, 26);
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "rgba(243,235,221,0.5)";
    ctx.font = '600 21px "IBM Plex Mono", monospace';
    ctx.fillText(item.k, tx + 24, ty + 44);

    ctx.fillStyle = "#FAF5EC";
    ctx.font = '700 27px "Plus Jakarta Sans", sans-serif';
    wrapCanvasText(ctx, item.v, tileW - 48, 2).forEach((line, i) => {
      ctx.fillText(line, tx + 24, ty + 90 + i * 34);
    });
  });

  // Faixa de resumo da noite
  const stripY = statsTop + (tileH + tileGap) * 2;
  const stripW = cw - 128;
  const stripH = 136;
  drawRoundRect(ctx, padX, stripY, stripW, stripH, 26);
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(245, 188, 107, 0.32)";
  ctx.stroke();

  const bans = getBanObjs().map((b) => b.label);
  const banTxt = !bans.length || bans.includes("Como de tudo") ? "Sem restrições" : `Sem ${bans.slice(0, 2).join(", ")}`;
  ctx.fillStyle = "#F5BC6B";
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText("CLIMA DA NOITE • PROMESSA Nº 079", padX + 24, stripY + 42);
  ctx.fillStyle = "#F3EBDD";
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  wrapCanvasText(ctx, `${state.style || "Papo bom"} • ${banTxt}`, stripW - 48, 2).forEach((line, i) => {
    ctx.fillText(line, padX + 24, stripY + 84 + i * 34);
  });

  // Rodapé do passe
  const footY = cy + ch - 130;
  ctx.save();
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(padX, footY);
  ctx.lineTo(cx + cw - 64, footY);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.stroke();
  ctx.restore();

  const barWidths = [6, 12, 4, 10, 6, 4, 14, 6, 8, 4, 12, 6, 4, 10, 8, 6, 12, 4, 8];
  let bx = padX;
  ctx.fillStyle = "rgba(243,235,221,0.72)";
  barWidths.forEach((bw) => {
    ctx.fillRect(bx, footY + 32, bw, 54);
    bx += bw + 7;
  });

  const stampText = `SELADO • ${cleanText(CONFIG.seuNome, 14).toUpperCase()}`;
  ctx.font = '600 23px "IBM Plex Mono", monospace';
  const stampW = ctx.measureText(stampText).width + 44;
  const stampX = cx + cw - 64 - stampW;
  drawRoundRect(ctx, stampX, footY + 34, stampW, 50, 12);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#F5BC6B";
  ctx.stroke();
  ctx.fillStyle = "#F5BC6B";
  ctx.fillText(stampText, stampX + 22, footY + 67);

  ctx.fillStyle = "rgba(243,235,221,0.42)";
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("CONVITE Nº 079 • ARACAJU, SE", W / 2, H - 56);

  const safeSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "mari";
  return { canvas, fileName: `convite-${safeSlug}-aracaju.png` };
}

function canvasToBlobPromise(canvas) {
  return new Promise((resolve) => {
    if (!canvas.toBlob) return resolve(null);
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

async function preparePassExportFile() {
  try {
    const { canvas, fileName } = await renderPassToCanvas();
    const blob = await canvasToBlobPromise(canvas);
    let file = null;
    if (blob && typeof File === "function") {
      try {
        file = new File([blob], fileName, { type: "image/png" });
      } catch (_) {}
    }
    cachedPassExport = { canvas, blob, file, fileName };
    return cachedPassExport;
  } catch (_) {
    cachedPassExport = null;
    return null;
  }
}

function triggerFileDownload(blob, canvas, fileName) {
  const fire = (href, revoke) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (revoke) setTimeout(() => URL.revokeObjectURL(href), 2000);
  };
  if (blob) fire(URL.createObjectURL(blob), true);
  else if (canvas) fire(canvas.toDataURL("image/png"), false);
}

async function downloadPassPng(customToast) {
  els.btnDownloadPng.disabled = true;
  els.btnDownloadLabel.textContent = "Gerando...";
  try {
    const asset = cachedPassExport || (await preparePassExportFile());
    if (!asset) throw new Error("Export falhou");
    triggerFileDownload(asset.blob, asset.canvas, asset.fileName);
    Sound.shutter();
    vibrate(16);
    showToast(customToast || "Passe noturno salvo em PNG ✓");
  } catch (_) {
    showToast("Não deu pra salvar agora — tenta de novo!");
  } finally {
    els.btnDownloadPng.disabled = false;
    els.btnDownloadLabel.textContent = "Baixar PNG";
  }
}

function sharePassPng() {
  const readyFile = cachedPassExport && cachedPassExport.file;
  const canShareFile =
    Boolean(readyFile) &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    (() => {
      try {
        return navigator.canShare({ files: [readyFile] });
      } catch (_) {
        return false;
      }
    })();

  if (canShareFile) {
    Sound.shutter();
    vibrate(14);
    navigator
      .share({
        files: [readyFile],
        title: `Convite Nº 079 — ${CONFIG.nomeDela} ☆`,
        text: "Meu passe noturno de Aracaju saiu!"
      })
      .then(() => showToast("Passe compartilhado ✓"))
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        downloadPassPng("Share bloqueado neste app — salvei o PNG pra você ✓");
      });
    return;
  }

  downloadPassPng("Salvei o PNG em alta resolução pra você mandar no Insta ✓");
}

/* ==========================================================================
   INICIALIZAÇÃO E EVENTOS
   ========================================================================== */
function hydrateStaticConfig() {
  document.querySelectorAll("[data-nome-dela]").forEach((el) => {
    el.textContent = CONFIG.nomeDela;
  });
  document.querySelectorAll("[data-seu-nome]").forEach((el) => {
    el.textContent = CONFIG.seuNome;
  });
  els.introPillars.innerHTML = CONFIG.pilares.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
}

function bindEvents() {
  // Som
  els.btnSound.addEventListener("click", () => {
    const on = Sound.toggle();
    els.btnSound.setAttribute("aria-pressed", String(on));
    els.soundLabel.textContent = on ? "SOM" : "MUDO";
    showToast(on ? "Som noturno ativado ♪" : "Modo silencioso");
  });

  // Voltar
  els.btnBack.addEventListener("click", () => {
    Sound.tap();
    if (state.screen === "vibe") {
      setMood("candle");
      showScreen("table");
      renderTableScene();
    } else if (state.screen === "table") {
      LanternGame.start();
    }
  });

  // Trilha sutil de faíscas noturnas ao tocar no envelope de abertura
  let lastSparkTime = 0;
  els.screenEnvelope.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastSparkTime < 85) return;
    lastSparkTime = now;
    FX.sparkAt(e.clientX, e.clientY);
  });

  // Cena 0 -> Quebrar lacre de cera -> Cena 1 Lanterna
  els.btnWaxSeal.addEventListener("click", () => {
    if (els.btnWaxSeal.classList.contains("is-cracked")) return;
    els.btnWaxSeal.classList.add("is-cracked");
    els.envelopeCard.classList.add("is-opening");
    Sound.waxCrack();
    FX.burst(els.btnWaxSeal, 22);
    vibrate([18, 25, 18]);

    setTimeout(() => {
      LanternGame.start();
      els.btnWaxSeal.classList.remove("is-cracked");
      els.envelopeCard.classList.remove("is-opening");
    }, 460);
  });

  // Susto da Lanterna
  els.btnRetryLantern.addEventListener("click", () => {
    Sound.tap();
    LanternGame.start();
  });
  els.btnSkipLantern.addEventListener("click", () => {
    Sound.tap();
    LanternGame.skip();
  });

  // Cena 2: abas Pra comer / Pra beber
  document.querySelectorAll("[data-menu-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.menuTab = tab.dataset.menuTab;
      Sound.tap();
      document.querySelectorAll("[data-menu-tab]").forEach((t) => {
        const active = t.dataset.menuTab === state.menuTab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderMenuGrid();
    });
  });

  els.inputExtraCraving.addEventListener("input", () => {
    state.extraCraving = els.inputExtraCraving.value;
  });

  // Cena 2 -> Cena 3
  els.btnToVibe.addEventListener("click", () => {
    if (state.foods.length === 0 && state.drinks.length === 0) {
      Sound.spook();
      showToast("Coloca pelo menos uma comida ou bebida na mesa!");
      return;
    }
    if (state.foods.length === 0) {
      Sound.tap();
      showToast("Escolhe pelo menos uma coisa pra comer também!");
      return;
    }
    if (state.drinks.length === 0) {
      Sound.tap();
      showToast("Troca pra aba 'Pra beber' e escolhe um acompanhamento (pode ser refri ou suco!).");
      return;
    }
    Sound.tap();
    vibrate(12);
    showScreen("vibe");
    renderVibeScene();
  });

  // Cena 3: música + selar convite
  els.inputSong.addEventListener("input", () => {
    state.song = els.inputSong.value;
    syncVinyl();
  });

  els.btnSealInvite.addEventListener("click", () => {
    if (!state.spot || !state.style || !state.time) {
      Sound.spook();
      showToast("Escolhe o canto de Aracaju, o jeito do rolê e o melhor momento!");
      return;
    }
    if (state.music.length === 0) {
      Sound.spook();
      showToast("Coloca pelo menos 1 disco na vitrola pra embalar a noite!");
      return;
    }
    vibrate(16);
    runSealingTransition();
  });

  // Cena 4: Flip 3D, PNG, Share, Editar
  els.btnFlipPass.addEventListener("click", togglePassFlip);
  els.btnDownloadPng.addEventListener("click", () => downloadPassPng());
  els.btnSharePng.addEventListener("click", sharePassPng);
  els.btnEditNight.addEventListener("click", () => {
    Sound.tap();
    state.reportSent = false;
    setMood("candle");
    showScreen("table");
    renderTableScene();
  });

  // Nota dobrada secreta (único momento romântico)
  const openLetter = () => {
    Sound.paper();
    vibrate(12);
    els.letterModal.classList.remove("is-hidden");
  };
  const closeLetter = () => {
    Sound.tap();
    els.letterModal.classList.add("is-hidden");
  };
  els.btnOpenLetter.addEventListener("click", openLetter);
  els.btnCloseLetter.addEventListener("click", closeLetter);
  els.letterBackdrop.addEventListener("click", closeLetter);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.letterModal.classList.contains("is-hidden")) {
      closeLetter();
    }
  });

  // Grande celebração com fogos noturnos + corações ao aceitar o convite!
  const triggerAcceptCelebration = async () => {
    const summary = buildSummaryMessage();
    const copied = await copyTextSafe(summary);
    const insta = cleanText(CONFIG.instagramUsuario, 40).replace(/^@+/, "");

    Sound.celebrationFanfare();
    FX.fireworksShow();
    vibrate([20, 35, 25, 35, 40]);

    if (insta) {
      els.celebrationCopy.textContent = copied
        ? `Teu resumo já tá copiado! Agora é só abrir nosso chat no @${insta} e colar pro ${CONFIG.seuNome}.`
        : `Agora toca ali embaixo pra abrir nosso chat no @${insta} (e se precisar, o texto tá ali embaixo pra copiar).`;
    } else {
      els.celebrationCopy.textContent = copied
        ? `Teu resumo já tá copiado! Agora é só colar na conversa com o ${CONFIG.seuNome}.`
        : `Abra o resumo logo abaixo do convite pra enviar pro ${CONFIG.seuNome}.`;
    }

    els.celebrationModal.classList.remove("is-hidden");
  };

  els.btnAcceptInsta.addEventListener("click", triggerAcceptCelebration);
  els.btnAcceptFromDrama.addEventListener("click", triggerAcceptCelebration);

  // Abertura síncrona do chat do Instagram (zero bloqueio de popup no celular!)
  els.btnGoInstaNow.addEventListener("click", () => {
    const summary = buildSummaryMessage();
    const insta = cleanText(CONFIG.instagramUsuario, 40).replace(/^@+/, "");
    const wa = String(CONFIG.whatsappNumero || "").replace(/\D/g, "");
    Sound.tap();

    if (insta) {
      window.open(`https://ig.me/m/${encodeURIComponent(insta)}`, "_blank", "noopener,noreferrer");
      showToast(`Abrindo chat do @${insta} — só colar o resumo ✓`);
      return;
    }
    if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
      showToast("Abrindo WhatsApp ✓");
      return;
    }
    copyTextSafe(summary);
    showToast("Resumo copiado! Só colar no Insta ✓");
  });

  els.btnReplayFireworks.addEventListener("click", () => {
    Sound.celebrationFanfare();
    FX.fireworksShow();
    vibrate([15, 25, 20]);
  });

  const closeCelebration = () => {
    Sound.tap();
    els.celebrationModal.classList.add("is-hidden");
  };
  els.btnCloseCelebration.addEventListener("click", closeCelebration);
  els.celebrationBackdrop.addEventListener("click", closeCelebration);

  // Pensar com calma: 1º clique = drama divertido do fantasma; 2º clique = respeito total à independência
  els.btnThinkCalm.addEventListener("click", () => {
    Sound.dramaSigh();
    FX.ghostPuff(els.btnThinkCalm);
    vibrate(14);
    const dish = getPrimaryFood();
    els.dramaGhostIcon.textContent = "👻";
    els.thinkCopy.innerHTML = `Opa — o fantasminha do convite acabou de fazer cara de drama aqui. Tem certeza? <strong>${escapeHtml(dish)}</strong> e conversa boa já tavam quase encaminhados...`;
    els.thinkActions.classList.remove("is-hidden");
    els.btnCopySummaryCasual.classList.add("is-hidden");
    els.thinkBox.classList.remove("is-hidden");
    els.thinkBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  els.btnInsistCalm.addEventListener("click", () => {
    const insta = cleanText(CONFIG.instagramUsuario, 40).replace(/^@+/, "") || CONFIG.seuNome;
    Sound.tap();
    FX.burst(els.thinkBox, 12);
    els.dramaGhostIcon.textContent = "🕯️";
    els.thinkCopy.innerHTML = `Justíssimo — <strong>independência</strong> tá nos teus 4 pilares por um motivo. Vou deixar a vela acesa aqui, sem cobrança chata e sem prazo de validade. Quando der vontade de sair comigo, o <strong>@${escapeHtml(insta)}</strong> tá lá.`;
    els.thinkActions.classList.add("is-hidden");
    els.btnCopySummaryCasual.classList.remove("is-hidden");
  });

  els.btnCopySummaryCasual.addEventListener("click", async () => {
    const ok = await copyTextSafe(buildSummaryMessage());
    Sound.tap();
    showToast(ok ? "Resumo copiado ✓" : "Abra o resumo logo abaixo para copiar.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateStaticConfig();
  initAmbientSky();
  setMood("night");
  initPassTilt();
  bindEvents();
});
