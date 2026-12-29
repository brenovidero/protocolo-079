/* ==========================================================================
   CONFIGURAÇÃO RÁPIDA (EDITE AQUI ANTES DE ENVIAR)
   ========================================================================== */
const CONFIG = {
  nomeDela: "Mari",
  seuNome: "Adley",
  whatsappNumero: "", // Ex: "5579999999999". Se vazio, o botão final copia o resumo.
  formspreeUrl: "",   // Opcional: URL do Formspree/Web3Forms para envio silencioso das respostas.
  fotoCrachaUrl: "./foto-cracha.jpg", // Foto escolhida para o crachá (troque o arquivo ou deixe "" para monograma).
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

function cleanText(value, maxLen = 90) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function vibrate(pattern) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch (_) {
      // Ignorado silenciosamente (ex.: iOS Safari)
    }
  }
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Continua para fallback abaixo
    }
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
   MOTOR DE MICRO-SONS (WEB AUDIO API — RESPEITA BLOQUEIO DE AUTOPLAY)
   ========================================================================== */
const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freq = 440, endFreq = null, duration = 0.08, type = "sine", volume = 0.04, delay = 0 }) {
    const ac = ensureContext();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Sem áudio disponível
    }
  }

  const GENRE_CHORDS = {
    mpb: [293.66, 369.99, 440.0, 554.37],      // Dmaj7 suave
    pop: [329.63, 415.3, 493.88],              // E maior brilhante
    rock: [220.0, 329.63, 440.0],              // A5 encorpado
    forro: [261.63, 329.63, 392.0, 523.25],    // C animado
    pagode: [349.23, 440.0, 523.25, 659.25],   // Fmaj7 leve
    rap: [246.94, 293.66, 369.99, 440.0],      // Bm7 lo-fi
    eletronica: [196.0, 293.66, 392.0, 587.33],// G aberto
    ecletica: [261.63, 329.63, 392.0, 493.88]  // Cmaj7
  };

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) {
        this.select();
      }
      return enabled;
    },
    tap() {
      playTone({ freq: 380, endFreq: 510, duration: 0.05, type: "sine", volume: 0.032 });
    },
    select() {
      playTone({ freq: 480, duration: 0.06, type: "triangle", volume: 0.032 });
      playTone({ freq: 640, duration: 0.08, type: "sine", volume: 0.026, delay: 0.035 });
    },
    wobble() {
      playTone({ freq: 310, endFreq: 165, duration: 0.14, type: "triangle", volume: 0.045 });
    },
    holdStep(progress) {
      const f = 220 + progress * 340;
      playTone({ freq: f, duration: 0.045, type: "sine", volume: 0.022 });
    },
    unlock() {
      [392, 493.88, 587.33, 783.99].forEach((freq, i) => {
        playTone({ freq, duration: 0.18, type: "sine", volume: 0.036, delay: i * 0.055 });
      });
    },
    genreChord(genreId) {
      const notes = GENRE_CHORDS[genreId] || GENRE_CHORDS.ecletica;
      notes.forEach((freq, i) => {
        playTone({
          freq,
          duration: 0.28,
          type: genreId === "rock" ? "triangle" : "sine",
          volume: 0.022,
          delay: i * 0.04
        });
      });
    },
    glitch() {
      playTone({ freq: 185, endFreq: 120, duration: 0.08, type: "sawtooth", volume: 0.02 });
      playTone({ freq: 523.25, duration: 0.22, type: "sine", volume: 0.03, delay: 0.11 });
      playTone({ freq: 659.25, duration: 0.26, type: "sine", volume: 0.028, delay: 0.21 });
    },
    shutter() {
      playTone({ freq: 860, endFreq: 420, duration: 0.045, type: "triangle", volume: 0.035 });
      playTone({ freq: 1120, duration: 0.07, type: "sine", volume: 0.026, delay: 0.055 });
    },
    iceTick(step) {
      const f = 620 + step * 115;
      playTone({ freq: f, endFreq: f + 90, duration: 0.055, type: "triangle", volume: 0.032 });
    },
    iceDone() {
      [587.33, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
        playTone({ freq, duration: 0.16, type: "sine", volume: 0.03, delay: i * 0.045 });
      });
    },
    flip() {
      playTone({ freq: 340, endFreq: 520, duration: 0.07, type: "sine", volume: 0.028 });
    },
    stamp() {
      playTone({ freq: 145, endFreq: 58, duration: 0.11, type: "triangle", volume: 0.055 });
      playTone({ freq: 420, duration: 0.035, type: "sine", volume: 0.025, delay: 0.02 });
    },
    reveal() {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        playTone({ freq, duration: 0.2, type: "sine", volume: 0.032, delay: i * 0.05 });
      });
    }
  };
})();

/* ==========================================================================
   MOTOR LEVE DE PARTÍCULAS (☆, ♪ E CONFETE — ZERO LOOP OCIOSO)
   ========================================================================== */
const FX = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function ensureCanvas() {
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

  function getPalette(frostMode = false) {
    if (frostMode) return ["#7BE3F6", "#D9F7FF", "#A7EBF8", "#FFFFFF"];
    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue("--accent").trim() || "#E8A849";
    const accent2 = cs.getPropertyValue("--accent-2").trim() || "#F09278";
    const finish = cs.getPropertyValue("--finish").trim() || "#68D6BE";
    return [accent, accent2, finish, "#FAF4EC"];
  }

  function spawn({ x, y, count = 14, spread = 240, speedMin = 2, speedMax = 6, frost = false, symbols = ["☆", "♪"] }) {
    if (prefersReducedMotion() || !ensureCanvas()) return;
    const colors = getPalette(frost);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const isGlyph = frost ? i % 3 === 0 : i % 2 === 0;
      particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed * (spread / 240),
        vy: Math.sin(angle) * speed - (frost ? 2.4 : 2.8),
        gravity: frost ? 0.08 : 0.14,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        size: isGlyph ? 13 + Math.random() * 6 : 5 + Math.random() * 4,
        color: colors[i % colors.length],
        glyph: isGlyph ? (frost ? "❄" : symbols[i % symbols.length]) : null
      });
    }

    if (!rafId) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function loop() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.rot += p.vrot;
      p.alpha -= p.decay;

      if (p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.glyph) {
        ctx.font = `700 ${Math.round(p.size)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.glyph, 0, 0);
      } else {
        ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.65);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function centerOf(el) {
    if (!el) return { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  return {
    sparkEl(el) {
      const { x, y } = centerOf(el);
      spawn({ x, y, count: 14, spread: 210, speedMin: 1.8, speedMax: 4.4 });
    },
    frostEl(el, big = false) {
      const { x, y } = centerOf(el);
      spawn({
        x,
        y,
        count: big ? 20 : 8,
        spread: big ? 250 : 170,
        speedMin: 1.5,
        speedMax: big ? 4.8 : 3.2,
        frost: true
      });
    },
    celebrateEl(el) {
      const { x, y } = centerOf(el);
      spawn({ x, y, count: 40, spread: 300, speedMin: 2.6, speedMax: 7.4 });
    }
  };
})();

/* ==========================================================================
   DADOS DO SISTEMA (TEXTOS NATURAIS, TEMAS E OPÇÕES)
   ========================================================================== */
const THEMES = {
  base: {
    metaColor: "#0F0F12",
    topbar: "PROTOCOLO #079 • AJU",
    agency: "DEPTO. DE CRACHÁS • AJU",
    bgTop: "#17171D",
    bgBottom: "#0C0C10",
    accent: "#E8A849"
  },
  marvel: {
    id: "marvel",
    label: "Marvel",
    crest: "M",
    sub: "Vingadores, humor rápido e cena pós-créditos",
    metaColor: "#14090B",
    topbar: "STARK • AJU",
    agency: "STARK FIELD DIVISION • AJU",
    bgTop: "#271014",
    bgBottom: "#110709",
    accent: "#E6B450",
    reaction: "Padrão Stark ativado. O orçamento continua de Aracaju, mas a estética subiu uns 3 degraus."
  },
  dc: {
    id: "dc",
    label: "DC",
    crest: "DC",
    sub: "Gotham, clima noturno e herói que precisa de terapia",
    metaColor: "#080C14",
    topbar: "GOTHAM • AJU",
    agency: "WAYNE ARCHIVES • AJU",
    bgTop: "#141E30",
    bgBottom: "#080C14",
    accent: "#9EC0EB",
    reaction: "Modo Gotham no ar. Relaxa que o rolê vai ter mais iluminação que os filmes do Batman."
  },
  multiverso: {
    id: "multiverso",
    label: "Os dois / Multiverso",
    crest: "∞",
    sub: "Sem clubismo — se o filme for bom, tá valendo",
    metaColor: "#0B0E14",
    topbar: "MULTIVERSO • AJU",
    agency: "MULTIVERSE PASS • AJU",
    bgTop: "#151C28",
    bgBottom: "#090C12",
    accent: "#68D6BE",
    reaction: "Diplomata do Multiverso. Melhor resposta possível — acesso irrestrito liberado."
  }
};

const FINISHES = [
  {
    id: "preto",
    label: "Preto Fosco",
    dot: "#22252D",
    finish: "#B5C0CF",
    soft: "rgba(181, 192, 207, 0.16)",
    ink: "#0F1116",
    reaction: "Elegante, discreto e combina com tudo. Aquele clássico que nunca erra."
  },
  {
    id: "azul",
    label: "Azul Noturno",
    dot: "#326CC2",
    finish: "#6CA8F7",
    soft: "rgba(108, 168, 247, 0.18)",
    ink: "#08101C",
    reaction: "Calmo, bonito e passa credibilidade imediata. Combinou demais com o layout."
  },
  {
    id: "verde",
    label: "Verde Mata",
    dot: "#2B8A5E",
    finish: "#54CA92",
    soft: "rgba(84, 202, 146, 0.18)",
    ink: "#071810",
    reaction: "O pilar da natureza marcando presença até na paleta. Coerência nota 10."
  },
  {
    id: "carmesim",
    label: "Vinho / Vermelho",
    dot: "#B62A3C",
    finish: "#EC5E6E",
    soft: "rgba(236, 94, 110, 0.18)",
    ink: "#1A080A",
    reaction: "Presença forte. Crachá de quem chega e já muda a energia do ambiente."
  },
  {
    id: "lavanda",
    label: "Roxo / Lavanda",
    dot: "#8264C9",
    finish: "#B498F6",
    soft: "rgba(180, 152, 246, 0.18)",
    ink: "#120C21",
    reaction: "Toque artístico na medida certa. Ficou com cara de edição especial."
  },
  {
    id: "rosa",
    label: "Rosa Quartzo",
    dot: "#D46690",
    finish: "#F594B8",
    soft: "rgba(245, 148, 184, 0.18)",
    ink: "#1D0B12",
    reaction: "Leve, estiloso e com personalidade própria. Destacou lindo no escuro."
  },
  {
    id: "dourado",
    label: "Dourado",
    dot: "#CE9D39",
    finish: "#EBC163",
    soft: "rgba(235, 193, 99, 0.18)",
    ink: "#181105",
    reaction: "Acabamento de colecionador. Agora sim parece credencial VIP de verdade."
  },
  {
    id: "coral",
    label: "Coral / Laranja",
    dot: "#D86A45",
    finish: "#F28B6B",
    soft: "rgba(242, 139, 107, 0.18)",
    ink: "#1D0C07",
    reaction: "Energia de fim de tarde na Orla de Atalaia. Ficou quente e super bonito."
  },
  {
    id: "prata",
    label: "Branco / Prata",
    dot: "#DDE4EF",
    finish: "#E6ECF5",
    soft: "rgba(230, 236, 245, 0.16)",
    ink: "#0F1218",
    reaction: "Minimalista, limpo e direto ao ponto. Visual de estúdio de design."
  }
];

const DRINKS = [
  {
    id: "cabare",
    label: "Cabaré Ice (limão)",
    short: "Cabaré Ice",
    reaction: "Começando pelos clássicos indiscutíveis. Prioridade máxima na geladeira."
  },
  {
    id: "crystal",
    label: "Crystal bem gelada",
    short: "Crystal gelada",
    reaction: "Honesta, leve e sem frescura. Aprovada por unanimidade pelo comitê."
  },
  {
    id: "ices",
    label: "Outras Ices / Beats",
    short: "Ices / Beats",
    reaction: "Reforço estratégico garantido no balde de gelo."
  },
  {
    id: "cerveja_leve",
    label: "Cerveja leve",
    short: "Cerveja leve",
    reaction: "Anotado. Só entra no protocolo se estiver trincando de gelada."
  },
  {
    id: "drink_docinho",
    label: "Drink docinho",
    short: "Drink docinho",
    reaction: "Aquele perigoso que nem parece que tem álcool. Clássico."
  },
  {
    id: "sem_alcool",
    label: "Sem álcool / suco / refri",
    short: "Sem álcool",
    reaction: "Hidratação consciente. O sistema respeita demais."
  },
  {
    id: "ipa_armadilha",
    label: "IPA amarga com notas de pinho",
    isTrap: true
  }
];

const MUSIC_GENRES = [
  { id: "mpb", label: "MPB / Brasilidades", energy: 0.72, speed: "0.78s", reaction: "Trilha de respeito. O nível cultural da credencial subiu na hora." },
  { id: "pop", label: "Pop", energy: 0.9, speed: "0.52s", reaction: "Clima leve garantido — impossível ficar parado quando toca uma boa." },
  { id: "rock", label: "Rock / Indie", energy: 0.95, speed: "0.48s", reaction: "Bom gosto confirmado. O vinil girou até com mais postura aqui." },
  { id: "forro", label: "Forró / Sertanejo", energy: 0.88, speed: "0.56s", reaction: "Em Sergipe isso é patrimônio oficial. Aprovadíssimo." },
  { id: "pagode", label: "Pagode / Samba", energy: 0.84, speed: "0.6s", reaction: "Tem como um rolê dar errado com pagodinho de fundo? Não tem." },
  { id: "rap", label: "Rap / R&B", energy: 0.76, speed: "0.72s", reaction: "Ritmo e estilo no ponto certo. Anotado na trilha." },
  { id: "eletronica", label: "Eletrônica", energy: 1.0, speed: "0.42s", reaction: "Frequência lá em cima. Equalizador quase pediu água aqui." },
  { id: "ecletica", label: "Eclética (tudo um pouco)", energy: 0.85, speed: "0.58s", reaction: "Do MPB ao rock sem perder a postura. A melhor categoria." }
];

const FOODS = [
  { id: "burger", label: "Hambúrguer", reaction: "Nunca decepciona. Já tem uns 3 lugares bons no radar em Aracaju." },
  { id: "pizza", label: "Pizza", reaction: "Clássico absoluto pra dividir e conversar sem pressa." },
  { id: "japa", label: "Sushi / Japa", reaction: "Boa pedida demais — só fica de olho na lista negra aqui embaixo." },
  { id: "petisco", label: "Espetinho / Petisco", reaction: "Combinação imbatível com bebida gelada e conversa boa." },
  { id: "massas", label: "Massas", reaction: "Conforto puro. Escolha elegante." },
  { id: "nordestina", label: "Nordestina", reaction: "Aí você falou a língua oficial de Sergipe. Imbatível." },
  { id: "mexicana", label: "Mexicana", reaction: "Diferenciado! Só vou conferir o nível de pimenta antes." },
  { id: "leve", label: "Leve / Açaí", reaction: "Perfeito pro calor de Aracaju — refresca e resolve." }
];

const FOOD_BANS = [
  { id: "coentro", label: "Coentro", reaction: "Alerta tático no Nordeste: protocolo 'sem coentro, por favor' ativado." },
  { id: "uva_passa", label: "Uva passa", reaction: "Sensata. Ninguém pediu plot twist doce no meio do salgado." },
  { id: "frutos_mar", label: "Frutos do mar", reaction: "Informação de segurança nacional em Aracaju. Anotadíssimo." },
  { id: "cebola", label: "Cebola", reaction: "Missão aceita. Olho vivo nos petiscos e sanduíches." },
  { id: "pimenta", label: "Pimenta", reaction: "Tranquilo — zero risco de sair chorando da mesa." },
  { id: "azeitona", label: "Azeitona", reaction: "Anotado. Nenhuma azeitona infiltrada no prato." },
  { id: "como_tudo", label: "Como de tudo", isSafe: true, reaction: "Sonho de qualquer equipe de logística. Facilitou 100% o trabalho." }
];

const COMPASS_OPTIONS = {
  clima: [
    { id: "Tranquilo pra conversar", label: "Tranquilo", sub: "papo bom" },
    { id: "Meio-termo", label: "Meio-termo", sub: "equilíbrio" },
    { id: "Agitado / som ao vivo", label: "Agitado", sub: "som ao vivo" }
  ],
  regiao: [
    { id: "Orla / Atalaia", label: "Orla / Atalaia", sub: "brisa clássica" },
    { id: "Jardins / 13 de Julho / Grageru", label: "Jardins / 13 / Grageru", sub: "charme urbano" },
    { id: "Tanto faz (surpreenda)", label: "Tanto faz", sub: "confiança" }
  ],
  horario: [
    { id: "Sexta ou sábado à noite", label: "Sex / Sáb", sub: "à noite" },
    { id: "Happy hour na semana", label: "Semana", sub: "happy hour" },
    { id: "Fim de tarde", label: "Fim de tarde", sub: "pôr do sol" }
  ]
};

const USELESS_POWERS = [
  { id: "gelada", label: "Ice/cerveja nunca esquentar", short: "Copo sempre gelado", reaction: "Em Aracaju isso não é poder inútil, é nível Vingadores." },
  { id: "sinal", label: "Nunca pegar sinal vermelho", short: "Zero sinal vermelho", reaction: "Paz de espírito pura no trânsito. Escolha estratégica." },
  { id: "achar", label: "Achar chave/fone na hora", short: "Radar de objetos", reaction: "Economizaria umas 3 horas por semana tranquilamente." },
  { id: "filme", label: "Saber se o filme é bom antes do play", short: "Detector de filme bom", reaction: "Nunca mais perder 2 horas em filme ruim. Genial." }
];

const BRIBE_CHIPS = ["Chocolate", "Açaí", "Sorvete", "Batata frita", "Doce caseiro"];

/* ==========================================================================
   ESTADO DA EXPERIÊNCIA
   ========================================================================== */
const state = {
  screen: "intro",
  step: 0, // 0..7 (7 etapas + mini-interação Freezer no índice 3)
  universe: null,
  finishId: null,
  customColor: "",
  drinks: [],
  trapClicks: 0,
  planoB: "",
  freezerTaps: 0,
  music: [],
  musicaRepeat: "",
  foods: [],
  bans: [],
  restricaoExtra: "",
  clima: null,
  regiao: null,
  horario: null,
  preguica: 45,
  poderId: null,
  suborno: "",
  reaction: "",
  reportSent: false,
  scratchCleared: false,
  isFlipped: false,
  easterEggCount: 0,
  avatarFallbackUsed: false
};

let cachedBadgeExport = null;

/* ==========================================================================
   REFERÊNCIAS DOM
   ========================================================================== */
const els = {
  metaTheme: document.getElementById("meta-theme-color"),
  topbarLabel: document.getElementById("topbar-label"),
  btnBack: document.getElementById("btn-back"),
  btnSound: document.getElementById("btn-sound"),
  stepPill: document.getElementById("step-pill"),
  stepPillText: document.getElementById("step-pill-text"),
  introPillars: document.getElementById("intro-pillars"),

  screenIntro: document.getElementById("screen-intro"),
  screenWizard: document.getElementById("screen-wizard"),
  screenProcessing: document.getElementById("screen-processing"),
  screenResult: document.getElementById("screen-result"),

  bioPad: document.getElementById("bio-pad"),
  bioRingProgress: document.getElementById("bio-ring-progress"),
  bioStatus: document.getElementById("bio-status"),
  bioHint: document.getElementById("bio-hint"),

  wizardProgress: document.getElementById("wizard-progress"),
  wizardProgressFill: document.getElementById("wizard-progress-fill"),
  wizardStage: document.getElementById("wizard-stage"),
  reactionBar: document.getElementById("reaction-bar"),
  reactionText: document.getElementById("reaction-text"),
  btnNext: document.getElementById("btn-next"),
  btnNextLabel: document.getElementById("btn-next-label"),

  terminalLog: document.getElementById("terminal-log"),
  glitchCard: document.getElementById("glitch-card"),
  btnAfterGlitch: document.getElementById("btn-after-glitch"),

  badgeCard: document.getElementById("badge-card"),
  badgeFlipper: document.getElementById("badge-flipper"),
  badgeAgency: document.getElementById("badge-agency"),
  badgeSerial: document.getElementById("badge-serial"),
  badgeAvatar: document.getElementById("badge-avatar"),
  badgeStatusChip: document.getElementById("badge-status-chip"),
  badgeName: document.getElementById("badge-name"),
  badgeRole: document.getElementById("badge-role"),
  badgePillars: document.getElementById("badge-pillars"),
  badgeStats: document.getElementById("badge-stats"),
  badgeStamp: document.getElementById("badge-stamp"),
  badgeClauses: document.getElementById("badge-clauses"),
  approvedStamp: document.getElementById("approved-stamp"),
  easterEggNote: document.getElementById("easter-egg-note"),
  btnFlipBadge: document.getElementById("btn-flip-badge"),
  btnFlipLabel: document.getElementById("btn-flip-label"),

  btnDownloadPng: document.getElementById("btn-download-png"),
  btnDownloadLabel: document.getElementById("btn-download-label"),
  btnSharePng: document.getElementById("btn-share-png"),
  btnShareLabel: document.getElementById("btn-share-label"),
  btnEditAnswers: document.getElementById("btn-edit-answers"),
  btnOpenPostCredits: document.getElementById("btn-open-postcredits"),
  postCreditsScene: document.getElementById("post-credits-scene"),

  scratchWrap: document.getElementById("scratch-wrap"),
  scratchCanvas: document.getElementById("scratch-canvas"),
  scratchProgressText: document.getElementById("scratch-progress-text"),
  btnRevealScratch: document.getElementById("btn-reveal-scratch"),
  ticketTitle: document.getElementById("ticket-title"),
  ticketList: document.getElementById("ticket-list"),
  ticketNote: document.getElementById("ticket-note"),

  inviteCopy: document.getElementById("invite-copy"),
  btnSendSummary: document.getElementById("btn-send-summary"),
  btnSendLabel: document.getElementById("btn-send-label"),
  btnThink: document.getElementById("btn-think"),
  thinkResponse: document.getElementById("think-response"),
  btnCopyCasual: document.getElementById("btn-copy-casual"),
  summaryTextPreview: document.getElementById("summary-text-preview"),

  exportCanvas: document.getElementById("export-canvas"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 2800);
}

/* ==========================================================================
   HELPERS DE TEMA, ACABAMENTO E TEXTO DINÂMICO
   ========================================================================== */
function getThemeObj() {
  return THEMES[state.universe] || THEMES.base;
}

function getFinishObj() {
  return FINISHES.find((f) => f.id === state.finishId) || FINISHES[6]; // Dourado fallback
}

function getLazinessCopy(val) {
  if (val <= 20) return "Chama que eu já tô pronta";
  if (val <= 50) return "Com gelada e papo bom, vou fácil";
  if (val <= 78) return "Precisa de um convite convincente";
  return "Sair de casa exige decreto oficial";
}

function applyTheme(universeId) {
  const theme = THEMES[universeId] || THEMES.base;
  document.documentElement.setAttribute("data-theme", universeId || "base");
  els.metaTheme.setAttribute("content", theme.metaColor);
  els.topbarLabel.textContent = theme.topbar;
}

function applyFinish(finishId) {
  const f = FINISHES.find((item) => item.id === finishId);
  if (!f) return;
  const root = document.documentElement.style;
  root.setProperty("--finish", f.finish);
  root.setProperty("--finish-soft", f.soft);
  root.setProperty("--finish-ink", f.ink);
}

function setReaction(text) {
  state.reaction = text || "";
  if (!text) {
    els.reactionBar.classList.add("is-empty");
    els.reactionText.textContent = "";
    return;
  }
  els.reactionBar.classList.remove("is-empty", "is-pop");
  els.reactionText.textContent = text;
  // Força reflow leve para dar destaque sutil
  void els.reactionBar.offsetWidth;
  els.reactionBar.classList.add("is-pop");
}

function getDrinkLabels() {
  return state.drinks
    .map((id) => DRINKS.find((d) => d.id === id))
    .filter(Boolean)
    .map((d) => d.label);
}

function getPrimaryDrinkShort() {
  const first = DRINKS.find((d) => d.id === state.drinks[0]);
  return first ? first.short : "Gelada oficial";
}

function getMusicLabels() {
  return state.music
    .map((id) => MUSIC_GENRES.find((m) => m.id === id))
    .filter(Boolean)
    .map((m) => m.label);
}

function getFoodLabels() {
  return state.foods
    .map((id) => FOODS.find((f) => f.id === id))
    .filter(Boolean)
    .map((f) => f.label);
}

function getBanLabels() {
  const list = state.bans
    .map((id) => FOOD_BANS.find((b) => b.id === id))
    .filter(Boolean)
    .map((b) => b.label);
  const extra = cleanText(state.restricaoExtra, 60);
  if (extra) list.push(extra);
  return list;
}

function getPowerObj() {
  return USELESS_POWERS.find((p) => p.id === state.poderId) || USELESS_POWERS[0];
}

function generateBadgeRole() {
  const hasCabare = state.drinks.includes("cabare");
  const hasCrystal = state.drinks.includes("crystal");
  const hatesCoentro = state.bans.includes("coentro");
  const eatsAll = state.bans.includes("como_tudo");

  const prefixMap = {
    marvel: "Agente Stark",
    dc: "Vigilante de Gotham",
    multiverso: "Diplomata do Multiverso"
  };
  const prefix = prefixMap[state.universe] || "Credenciada VIP";

  if (hasCabare && hasCrystal) return `${prefix} • Sommelier de Ice & Crystal`;
  if (hasCabare) return `${prefix} • Fiscal Oficial de Cabaré Ice`;
  if (hasCrystal) return `${prefix} • Sócia da Crystal Gelada`;
  if (hatesCoentro) return `${prefix} • Operação Anti-Coentro`;
  if (eatsAll) return `${prefix} • Zero Frescura no Rolê`;
  return `${prefix} • Unidade Aracaju`;
}

/* ==========================================================================
   NAVEGAÇÃO ENTRE TELAS
   ========================================================================== */
function showScreen(name) {
  state.screen = name;
  els.screenIntro.hidden = name !== "intro";
  els.screenWizard.hidden = name !== "wizard";
  els.screenProcessing.hidden = name !== "processing";
  els.screenResult.hidden = name !== "result";

  const showBack = name === "wizard";
  els.btnBack.classList.toggle("is-hidden", !showBack);
  els.stepPill.classList.toggle("is-hidden", name !== "wizard");

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   TELA 0 — SENSOR BIOMÉTRICO POR SEGURAR O DEDO
   ========================================================================== */
let resetBiometricPad = () => {};

function initBiometricPad() {
  const HOLD_MS = 1150;
  const CIRCUMFERENCE = 2 * Math.PI * 64; // 402.12
  let rafId = null;
  let pressing = false;
  let unlocked = false;
  let startTime = 0;
  let progress = 0;
  let lastTickStep = -1;
  let quickAttempts = 0;

  els.bioRingProgress.style.strokeDasharray = `${CIRCUMFERENCE}`;
  els.bioRingProgress.style.strokeDashoffset = `${CIRCUMFERENCE}`;

  function renderRing(p) {
    const clamped = Math.max(0, Math.min(1, p));
    els.bioRingProgress.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - clamped)}`;
  }

  resetBiometricPad = () => {
    unlocked = false;
    pressing = false;
    progress = 0;
    lastTickStep = -1;
    cancelAnimationFrame(rafId);
    renderRing(0);
    els.bioPad.classList.remove("is-pressing", "is-unlocked");
    els.bioStatus.textContent = "Segure o dedo para validar";
    els.bioHint.textContent = `Credencial reservada para ${CONFIG.nomeDela} ☆`;
  };

  function completeUnlock() {
    if (unlocked) return;
    unlocked = true;
    pressing = false;
    cancelAnimationFrame(rafId);
    renderRing(1);
    els.bioPad.classList.remove("is-pressing");
    els.bioPad.classList.add("is-unlocked");
    els.bioStatus.textContent = "Identidade confirmada ✓";
    els.bioHint.textContent = `Bem-vinda, ${CONFIG.nomeDela} ☆`;
    Sound.unlock();
    FX.sparkEl(els.bioPad);
    vibrate([25, 45, 35]);

    setTimeout(() => {
      showScreen("wizard");
      renderStep(0);
    }, 520);
  }

  function tick(now) {
    if (!pressing || unlocked) return;
    progress = Math.min(1, (now - startTime) / HOLD_MS);
    renderRing(progress);

    const step = Math.floor(progress * 5);
    if (step > lastTickStep) {
      lastTickStep = step;
      Sound.holdStep(progress);
      vibrate(12);
    }

    if (progress < 0.36) {
      els.bioStatus.textContent = "Lendo digital...";
    } else if (progress < 0.74) {
      els.bioStatus.textContent = "Checando nível de independência...";
    } else {
      els.bioStatus.textContent = `Confirmando ${CONFIG.nomeDela} ☆...`;
    }

    if (progress >= 1) {
      completeUnlock();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function startHold(e) {
    if (unlocked) return;
    if (e.type === "pointerdown" && e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    pressing = true;
    lastTickStep = -1;
    startTime = performance.now() - progress * HOLD_MS;
    els.bioPad.classList.add("is-pressing");
    Sound.tap();
    vibrate(15);
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function cancelHold() {
    if (!pressing || unlocked) return;
    pressing = false;
    cancelAnimationFrame(rafId);
    els.bioPad.classList.remove("is-pressing");

    if (progress < 1) {
      quickAttempts += 1;
      els.bioStatus.textContent = "Segure o dedo para validar";
      if (progress > 0.35) {
        els.bioHint.textContent = "Quase lá — só mais meio segundinho segurando.";
      } else if (quickAttempts === 1) {
        els.bioHint.textContent = "Segura o dedo por 1 segundo — prometo que não clona cartão.";
      } else {
        els.bioHint.textContent = "Mantém pressionado até o círculo fechar todinho.";
      }

      // Retorno suave do anel
      const rewindFrom = progress;
      const rewindStart = performance.now();
      const rewind = (t) => {
        if (pressing || unlocked) return;
        const k = Math.min(1, (t - rewindStart) / 260);
        progress = rewindFrom * (1 - k);
        renderRing(progress);
        if (k < 1) requestAnimationFrame(rewind);
      };
      requestAnimationFrame(rewind);
    }
  }

  els.bioPad.addEventListener("pointerdown", startHold);
  els.bioPad.addEventListener("pointerup", cancelHold);
  els.bioPad.addEventListener("pointercancel", cancelHold);
  els.bioPad.addEventListener("pointerleave", cancelHold);
  els.bioPad.addEventListener("contextmenu", (e) => e.preventDefault());

  // Acessibilidade via teclado (Enter ou Espaço)
  els.bioPad.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
      startHold(e);
    }
  });
  els.bioPad.addEventListener("keyup", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      cancelHold();
    }
  });
}

/* ==========================================================================
   TELA 1 — RENDERIZAÇÃO DAS 7 ETAPAS + MINI-INTERAÇÃO FREEZER
   ========================================================================== */
const WIZARD_FLOW = [
  { key: "hero", pill: "01/07", render: renderStepHero },
  { key: "color", pill: "02/07", render: renderStepColor },
  { key: "drinks", pill: "03/07", render: renderStepDrinks },
  { key: "freezer", pill: "FREEZER", render: renderStepFreezer },
  { key: "music", pill: "04/07", render: renderStepMusic },
  { key: "food", pill: "05/07", render: renderStepFood },
  { key: "compass", pill: "06/07", render: renderStepCompass },
  { key: "personality", pill: "07/07", render: renderStepPersonality }
];

function updateStepChrome() {
  const total = WIZARD_FLOW.length;
  const item = WIZARD_FLOW[state.step];
  els.stepPillText.textContent = item.pill;
  els.wizardProgress.setAttribute("aria-valuemax", String(total));
  els.wizardProgress.setAttribute("aria-valuenow", String(state.step + 1));
  els.wizardProgressFill.style.width = `${((state.step + 1) / total) * 100}%`;
  els.btnNextLabel.textContent = state.step === total - 1 ? "Emitir crachá oficial" : "Continuar";
}

function renderStep(index) {
  state.step = index;
  updateStepChrome();

  els.wizardStage.innerHTML = "";
  const panel = document.createElement("div");
  panel.className = "step-panel";
  els.wizardStage.appendChild(panel);

  WIZARD_FLOW[index].render(panel);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* --- ETAPA 1: HERÓIS (MARVEL / DC / MULTIVERSO) --- */
function renderStepHero(panel) {
  const cards = ["marvel", "dc", "multiverso"]
    .map((id) => {
      const t = THEMES[id];
      const selected = state.universe === id ? "is-selected" : "";
      return `
        <button type="button" class="choice-card ${selected}" data-universe="${id}">
          <span class="choice-crest choice-crest--${id}" aria-hidden="true">${escapeHtml(t.crest)}</span>
          <span class="choice-body">
            <strong>${escapeHtml(t.label)}</strong>
            <span>${escapeHtml(t.sub)}</span>
          </span>
          <span class="choice-check" aria-hidden="true">✓</span>
        </button>
      `;
    })
    .join("");

  panel.innerHTML = `
    <div class="step-kicker">01 • IDENTIDADE VISUAL</div>
    <h2 class="step-title">Primeiro o básico: qual lado você defende?</h2>
    <p class="step-sub">A paleta inteira do sistema muda ao vivo conforme a escolha.</p>
    <div class="choice-stack">${cards}</div>
  `;

  setReaction(
    state.universe
      ? THEMES[state.universe].reaction
      : "Toca em um universo pra ver o crachá trocar de pele na hora."
  );

  panel.querySelectorAll("[data-universe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.universe;
      state.universe = id;
      applyTheme(id);
      Sound.select();
      vibrate(14);
      panel.querySelectorAll("[data-universe]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.universe === id);
      });
      setReaction(THEMES[id].reaction);
    });
  });
}

/* --- ETAPA 2: COR FAVORITA DISFARÇADA (ACABAMENTO DO CRACHÁ) --- */
function renderStepColor(panel) {
  const activeFinish = getFinishObj();
  const initialLetter = escapeHtml((CONFIG.nomeDela || "M").charAt(0).toUpperCase());
  const agencyShort = escapeHtml(getThemeObj().agency);

  const swatchesHtml = FINISHES.map((f) => {
    const selected = state.finishId === f.id ? "is-selected" : "";
    return `
      <button type="button" class="swatch-btn ${selected}" data-finish="${f.id}">
        <span class="swatch-dot" style="background:${f.dot}"></span>
        <span>${escapeHtml(f.label)}</span>
      </button>
    `;
  }).join("");

  panel.innerHTML = `
    <div class="step-kicker">02 • ACABAMENTO DO CRACHÁ</div>
    <h2 class="step-title">Qual acabamento combina mais com sua credencial?</h2>
    <p class="step-sub">Puramente técnico sobre design gráfico. Nada a ver com descobrir sua cor favorita.</p>

    <div class="mini-badge-preview" aria-label="Prévia ao vivo do acabamento do crachá">
      <div class="mini-badge-row">
        <div class="mini-badge-id">
          <div class="mini-badge-mark">${initialLetter}☆</div>
          <div>
            <div class="mini-badge-name">${escapeHtml(CONFIG.nomeDela)} ☆ ♪</div>
            <div class="mini-badge-sub">${agencyShort}</div>
          </div>
        </div>
        <span class="mini-badge-chip" id="mini-finish-label">${escapeHtml(state.finishId ? activeFinish.label : "escolha o tom")}</span>
      </div>
    </div>

    <div class="swatch-grid">${swatchesHtml}</div>

    <div class="field-block">
      <label class="field-label" for="input-custom-color">Tem um tom específico favorito? (opcional)</label>
      <input
        id="input-custom-color"
        class="text-input"
        type="text"
        maxlength="40"
        placeholder="Ex: verde oliva, azul petróleo, preto de tudo..."
        value="${escapeHtml(state.customColor)}"
      />
    </div>
  `;

  setReaction(
    state.finishId
      ? getFinishObj().reaction
      : "A prévia ali em cima muda em tempo real conforme você testa os tons."
  );

  panel.querySelectorAll("[data-finish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.finish;
      state.finishId = id;
      applyFinish(id);
      const chosen = getFinishObj();
      Sound.select();
      vibrate(12);
      panel.querySelectorAll("[data-finish]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.finish === id);
      });
      const chip = panel.querySelector("#mini-finish-label");
      if (chip) chip.textContent = chosen.label;
      setReaction(chosen.reaction);
    });
  });

  const input = panel.querySelector("#input-custom-color");
  input.addEventListener("input", () => {
    state.customColor = input.value;
    const cleaned = cleanText(state.customColor, 40);
    if (cleaned && !state.finishId) {
      state.finishId = "prata";
      applyFinish("prata");
    }
    const chip = panel.querySelector("#mini-finish-label");
    if (chip) {
      chip.textContent = cleaned || (state.finishId ? getFinishObj().label : "escolha o tom");
    }
  });
}

/* --- ETAPA 3: BEBIDAS + ARMADILHA + PLANO B --- */
function renderStepDrinks(panel) {
  const chipsHtml = DRINKS.map((d) => {
    const selected = state.drinks.includes(d.id) ? "is-selected" : "";
    const trapClass = d.isTrap ? "chip-btn--trap" : "";
    return `
      <button type="button" class="chip-btn ${selected} ${trapClass}" data-drink="${d.id}">
        <span>${escapeHtml(d.label)}</span>
      </button>
    `;
  }).join("");

  panel.innerHTML = `
    <div class="step-kicker">03 • SETOR DE ABASTECIMENTO</div>
    <h2 class="step-title">O que não pode faltar na mesa?</h2>
    <p class="step-sub">Pode marcar mais de uma. Sem palestra de sommelier de bar gourmet.</p>

    <div class="chip-grid">${chipsHtml}</div>

    <div class="field-block">
      <label class="field-label" for="input-plano-b">Plano B de emergência (opcional)</label>
      <input
        id="input-plano-b"
        class="text-input"
        type="text"
        maxlength="70"
        placeholder="Se acabar Ice e Crystal no lugar, o que salva?"
        value="${escapeHtml(state.planoB)}"
      />
    </div>
  `;

  setReaction(
    state.drinks.length
      ? "Estoque mapeado. Quanto mais gelado, maior a aprovação."
      : "Fica à vontade — a operação em Aracaju precisa garantir o freezer certo."
  );

  panel.querySelectorAll("[data-drink]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.drink;
      const item = DRINKS.find((d) => d.id === id);

      if (item.isTrap) {
        state.trapClicks += 1;
        Sound.wobble();
        vibrate([20, 35, 20]);
        btn.classList.remove("is-wobble");
        void btn.offsetWidth;
        btn.classList.add("is-wobble");

        if (state.trapClicks === 1) {
          setReaction("Ei, o detector de sarcasmo apitou aqui. Desmarquei pra preservar a integridade do rolê.");
        } else {
          setReaction("Insistente você né? Beleza, anotei mentalmente como 'só se for aposta perdida'.");
        }
        return;
      }

      const exists = state.drinks.includes(id);
      if (exists) {
        state.drinks = state.drinks.filter((x) => x !== id);
        Sound.tap();
      } else {
        state.drinks.push(id);
        Sound.select();
        vibrate(10);
      }

      btn.classList.toggle("is-selected", !exists);

      if (!exists) {
        if (state.drinks.includes("cabare") && state.drinks.includes("crystal")) {
          setReaction("Combo Cabaré Ice + Crystal confirmado. Aracaju já tá em alerta máximo.");
        } else {
          setReaction(item.reaction);
        }
      } else if (!state.drinks.length) {
        setReaction("Marca pelo menos uma bebida pra mesa não passar sede.");
      }
    });
  });

  const input = panel.querySelector("#input-plano-b");
  input.addEventListener("input", () => {
    state.planoB = input.value;
  });
}

/* --- MINI-INTERAÇÃO BÔNUS: OPERAÇÃO FREEZER (34°C -> -2°C EM 5 TOQUES) --- */
const FREEZER_STAGES = [
  { temp: 34, color: "#F28B6B", pct: 8, status: "Quente igual asfalto da Orla ao meio-dia." },
  { temp: 26, color: "#F0A96B", pct: 26, status: "Começou a suar a garrafa..." },
  { temp: 18, color: "#E8C66B", pct: 46, status: "Já desce, mas ainda não merece respeito." },
  { temp: 10, color: "#9CD9C8", pct: 68, status: "Quase no ponto oficial da resenha." },
  { temp: 3, color: "#7EDBEF", pct: 86, status: "Só mais 1 toque pra ficar trincando." },
  { temp: -2, color: "#7BE3F6", pct: 100, status: "Trincando a -2°C ✓ — pronta pra ir pra mesa." }
];

function renderStepFreezer(panel) {
  const drinkName = getPrimaryDrinkShort();
  const maxTaps = FREEZER_STAGES.length - 1;

  panel.innerHTML = `
    <div class="step-kicker">BÔNUS • OPERAÇÃO FREEZER</div>
    <h2 class="step-title">Rápido: gela a bebida antes de esquentar</h2>
    <p class="step-sub">Aracaju tá batendo 34°C. Dá 5 toques rápidos pra deixar sua escolha trincando.</p>

    <div class="freezer-card ${state.freezerTaps >= maxTaps ? "is-chilled" : ""}" id="freezer-card">
      <div class="freezer-top">
        <span class="freezer-drink-tag">${escapeHtml(drinkName)}</span>
        <strong class="freezer-temp" id="freezer-temp">34°C</strong>
      </div>

      <div class="freezer-meter" aria-hidden="true">
        <div class="freezer-meter-fill" id="freezer-fill"></div>
      </div>
      <div class="freezer-scale" aria-hidden="true">
        <span>34°C (calor AJU)</span>
        <span>-2°C (trincando)</span>
      </div>

      <p class="freezer-status" id="freezer-status"></p>

      <button type="button" id="btn-freezer-tap" class="freezer-tap-btn">
        <span id="freezer-btn-text">Tocar pra gelar</span>
        <span class="freezer-taps-left" id="freezer-taps-left">5 toques</span>
      </button>
    </div>
  `;

  const card = panel.querySelector("#freezer-card");
  const tempEl = panel.querySelector("#freezer-temp");
  const fillEl = panel.querySelector("#freezer-fill");
  const statusEl = panel.querySelector("#freezer-status");
  const tapBtn = panel.querySelector("#btn-freezer-tap");
  const btnText = panel.querySelector("#freezer-btn-text");
  const tapsLeftEl = panel.querySelector("#freezer-taps-left");

  function syncFreezerUI(animateBump = false) {
    const idx = Math.min(maxTaps, state.freezerTaps);
    const stage = FREEZER_STAGES[idx];
    const remaining = maxTaps - idx;

    tempEl.textContent = `${stage.temp}°C`;
    tempEl.style.setProperty("--temp-color", stage.color);
    fillEl.style.width = `${stage.pct}%`;
    statusEl.textContent = stage.status;
    card.classList.toggle("is-chilled", remaining === 0);

    if (animateBump) {
      tempEl.classList.remove("is-bump");
      void tempEl.offsetWidth;
      tempEl.classList.add("is-bump");
      setTimeout(() => tempEl.classList.remove("is-bump"), 180);
    }

    if (remaining === 0) {
      btnText.textContent = `${drinkName} trincando ✓`;
      tapsLeftEl.textContent = "-2°C";
    } else {
      btnText.textContent = "Tocar pra gelar rápido";
      tapsLeftEl.textContent = remaining === 1 ? "1 toque" : `${remaining} toques`;
    }
  }

  syncFreezerUI(false);

  if (state.freezerTaps >= maxTaps) {
    setReaction(`Temperatura oficial atingida (-2°C). ${drinkName} aprovada pelo controle de qualidade.`);
  } else {
    setReaction(`Sem pressa — 5 toquinhos no botão pra derrubar o calor de Aracaju.`);
  }

  tapBtn.addEventListener("click", () => {
    if (state.freezerTaps >= maxTaps) {
      FX.frostEl(tapBtn, false);
      Sound.iceTick(5);
      setReaction("Calma que se gelar mais vira picolé. Pode avançar!");
      return;
    }

    state.freezerTaps += 1;
    const done = state.freezerTaps >= maxTaps;
    syncFreezerUI(true);

    if (done) {
      Sound.iceDone();
      FX.frostEl(tapBtn, true);
      vibrate([15, 30, 20]);
      setReaction(`Pronto! ${drinkName} oficializada a -2°C. Já pode avançar pro som.`);
    } else {
      Sound.iceTick(state.freezerTaps);
      FX.frostEl(tapBtn, false);
      vibrate(10);
      setReaction(FREEZER_STAGES[state.freezerTaps].status);
    }
  });
}

/* --- ETAPA 4: MÚSICA (VINIL + EQUALIZADOR VIVO + REPEAT) --- */
function renderStepMusic(panel) {
  const bars = Array.from({ length: 14 }, (_, i) => {
    const peakScale = (0.42 + ((i * 23) % 54) / 100).toFixed(2);
    const delay = (-(i * 0.09)).toFixed(2);
    return `<span style="--peak-scale:${peakScale}; --delay:${delay}s"></span>`;
  }).join("");

  const chipsHtml = MUSIC_GENRES.map((g) => {
    const selected = state.music.includes(g.id) ? "is-selected" : "";
    return `
      <button type="button" class="chip-btn ${selected}" data-genre="${g.id}">
        <span>${escapeHtml(g.label)}</span>
      </button>
    `;
  }).join("");

  const isPlaying = state.music.length > 0;
  const lastGenre = MUSIC_GENRES.find((g) => g.id === state.music[state.music.length - 1]);

  panel.innerHTML = `
    <div class="step-kicker">04 • TRILHA SONORA ♪</div>
    <h2 class="step-title">O que costuma tocar no seu fone?</h2>
    <p class="step-sub">Toca nos estilos pra testar o equalizador ao vivo.</p>

    <div class="music-deck ${isPlaying ? "is-playing" : ""}" id="music-deck">
      <div class="vinyl" aria-hidden="true"></div>
      <div class="eq-wrap">
        <div class="eq-meta">
          <span id="eq-label">${isPlaying && lastGenre ? escapeHtml("NO AR: " + lastGenre.label.toUpperCase()) : "AGUARDANDO FAIXA..."}</span>
          <span>♪</span>
        </div>
        <div class="eq-bars" id="eq-bars" aria-hidden="true">${bars}</div>
      </div>
    </div>

    <div class="chip-grid">${chipsHtml}</div>

    <div class="field-block">
      <label class="field-label" for="input-repeat">1 música ou artista no repeat ultimamente (opcional)</label>
      <input
        id="input-repeat"
        class="text-input"
        type="text"
        maxlength="75"
        placeholder="Pode mandar sem medo de julgamento"
        value="${escapeHtml(state.musicaRepeat)}"
      />
    </div>
  `;

  setReaction(
    isPlaying && lastGenre
      ? lastGenre.reaction
      : "Dica: com o som ligado lá em cima, cada gênero solta um acorde sutil."
  );

  const deck = panel.querySelector("#music-deck");
  const eqLabel = panel.querySelector("#eq-label");
  const eqBars = panel.querySelectorAll("#eq-bars span");

  function syncDeck(activeGenre) {
    const playing = state.music.length > 0;
    deck.classList.toggle("is-playing", playing);
    if (playing && activeGenre) {
      eqLabel.textContent = `NO AR: ${activeGenre.label.toUpperCase()}`;
      eqBars.forEach((bar, i) => {
        const peakScale = Math.min(1, ((38 + ((i * 29 + activeGenre.label.length * 7) % 58)) / 100) * activeGenre.energy).toFixed(2);
        bar.style.setProperty("--peak-scale", peakScale);
        bar.style.setProperty("--dur", activeGenre.speed);
      });
    } else if (!playing) {
      eqLabel.textContent = "AGUARDANDO FAIXA...";
    }
  }

  if (isPlaying && lastGenre) {
    syncDeck(lastGenre);
  }

  panel.querySelectorAll("[data-genre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.genre;
      const genre = MUSIC_GENRES.find((g) => g.id === id);
      const exists = state.music.includes(id);

      if (exists) {
        state.music = state.music.filter((x) => x !== id);
        Sound.tap();
      } else {
        state.music.push(id);
        Sound.genreChord(id);
        vibrate(10);
      }

      btn.classList.toggle("is-selected", !exists);
      const latest = MUSIC_GENRES.find((g) => g.id === state.music[state.music.length - 1]);
      syncDeck(latest);

      if (!exists) {
        setReaction(genre.reaction);
      } else if (!state.music.length) {
        setReaction("Pausado. Escolhe pelo menos um estilo pra trilha não ficar no mudo.");
      }
    });
  });

  const input = panel.querySelector("#input-repeat");
  input.addEventListener("input", () => {
    state.musicaRepeat = input.value;
  });
}

/* --- ETAPA 5: COMIDA + LISTA NEGRA (RESTRIÇÕES) --- */
function renderStepFood(panel) {
  const foodsHtml = FOODS.map((f) => {
    const selected = state.foods.includes(f.id) ? "is-selected" : "";
    return `
      <button type="button" class="chip-btn ${selected}" data-food="${f.id}">
        <span>${escapeHtml(f.label)}</span>
      </button>
    `;
  }).join("");

  const bansHtml = FOOD_BANS.map((b) => {
    const selected = state.bans.includes(b.id) ? "is-selected" : "";
    const tone = b.isSafe ? "chip-btn--safe" : "chip-btn--danger";
    return `
      <button type="button" class="chip-btn ${tone} ${selected}" data-ban="${b.id}">
        <span>${escapeHtml(b.label)}</span>
      </button>
    `;
  }).join("");

  panel.innerHTML = `
    <div class="step-kicker">05 • MISSÃO GASTRONÔMICA</div>
    <h2 class="step-title">Comida boa e lista negra oficial</h2>
    <p class="step-sub">Essencial pra não errar o restaurante em Aracaju.</p>

    <div class="chip-group-label">
      <span>O que te faz feliz no rolê</span>
      <span>multi</span>
    </div>
    <div class="chip-grid">${foodsHtml}</div>

    <div class="chip-group-label">
      <span>NÃO entra no prato de jeito nenhum</span>
      <span>alerta tático</span>
    </div>
    <div class="chip-grid">${bansHtml}</div>

    <div class="field-block">
      <label class="field-label" for="input-ban-extra">Algum outro inimigo culinário? (opcional)</label>
      <input
        id="input-ban-extra"
        class="text-input"
        type="text"
        maxlength="60"
        placeholder="Ex: jiló, pimentão, fígado..."
        value="${escapeHtml(state.restricaoExtra)}"
      />
    </div>
  `;

  setReaction(
    state.bans.length
      ? "Radar culinário calibrado. Zero surpresas indesejadas no cardápio."
      : "Marca o que você curte comer e o que precisa ficar a 5km de distância."
  );

  panel.querySelectorAll("[data-food]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.food;
      const food = FOODS.find((f) => f.id === id);
      const exists = state.foods.includes(id);

      if (exists) {
        state.foods = state.foods.filter((x) => x !== id);
        Sound.tap();
      } else {
        state.foods.push(id);
        Sound.select();
        vibrate(10);
        setReaction(food.reaction);
      }
      btn.classList.toggle("is-selected", !exists);
    });
  });

  panel.querySelectorAll("[data-ban]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.ban;
      const ban = FOOD_BANS.find((b) => b.id === id);
      const exists = state.bans.includes(id);

      if (id === "como_tudo") {
        state.bans = exists ? [] : ["como_tudo"];
      } else {
        state.bans = state.bans.filter((x) => x !== "como_tudo");
        if (exists) {
          state.bans = state.bans.filter((x) => x !== id);
        } else {
          state.bans.push(id);
        }
      }

      if (!exists) {
        Sound.select();
        vibrate(12);
        setReaction(ban.reaction);
      } else {
        Sound.tap();
      }

      panel.querySelectorAll("[data-ban]").forEach((b) => {
        b.classList.toggle("is-selected", state.bans.includes(b.dataset.ban));
      });
    });
  });

  const extra = panel.querySelector("#input-ban-extra");
  extra.addEventListener("input", () => {
    state.restricaoExtra = extra.value;
  });
}

/* --- ETAPA 6: BÚSSOLA DO ROLÊ EM ARACAJU --- */
function renderStepCompass(panel) {
  function buildGroup(key, title) {
    const items = COMPASS_OPTIONS[key]
      .map((opt) => {
        const selected = state[key] === opt.id ? "is-selected" : "";
        return `
          <button type="button" class="seg-btn ${selected}" data-compass="${key}" data-val="${escapeHtml(opt.id)}">
            <span>${escapeHtml(opt.label)}</span>
            <small>${escapeHtml(opt.sub)}</small>
          </button>
        `;
      })
      .join("");
    return `
      <div>
        <div class="chip-group-label"><span>${title}</span></div>
        <div class="segmented-row">${items}</div>
      </div>
    `;
  }

  panel.innerHTML = `
    <div class="step-kicker">06 • COORDENADAS ARACAJU (SE)</div>
    <h2 class="step-title">Bússola oficial do rolê</h2>
    <p class="step-sub">Três toques rápidos pra calibrar o mapa da cidade.</p>

    <div class="compass-section">
      ${buildGroup("clima", "Clima ideal")}
      ${buildGroup("regiao", "Região em Aracaju")}
      ${buildGroup("horario", "Melhor horário")}

      <div class="compass-readout" id="compass-readout"></div>
    </div>
  `;

  const readout = panel.querySelector("#compass-readout");

  function syncCompass() {
    const r = state.regiao || "a definir";
    const c = state.clima || "a definir";
    const h = state.horario || "a definir";
    readout.innerHTML = `
      <strong>ROTA AJU:</strong> ${escapeHtml(r)} • ${escapeHtml(c)} • ${escapeHtml(h)}
    `;
  }

  syncCompass();
  setReaction(
    state.clima && state.regiao && state.horario
      ? "Coordenadas travadas com precisão em Aracaju."
      : "Vai tocando nos 3 blocos pra montar a rota ideal."
  );

  panel.querySelectorAll("[data-compass]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.compass;
      const val = btn.dataset.val;
      state[key] = val;
      Sound.select();
      vibrate(10);

      panel.querySelectorAll(`[data-compass="${key}"]`).forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.val === val);
      });
      syncCompass();

      if (key === "regiao" && val === "Tanto faz (surpreenda)") {
        setReaction("Confiança perigosa essa — vou caprichar na escolha pra honrar o voto.");
      } else if (key === "regiao" && val === "Orla / Atalaia") {
        setReaction("Brisa da Orla de Atalaia nunca falha. Clássico aracajuano.");
      } else if (key === "clima" && val === "Tranquilo pra conversar") {
        setReaction("Ótimo. Nada pior que ficar gritando 'QUÊ?!' a noite inteira.");
      } else if (state.clima && state.regiao && state.horario) {
        setReaction("Mapa completo. Já deu pra visualizar o rolê inteiro.");
      } else {
        setReaction("Registrado no radar.");
      }
    });
  });
}

/* --- ETAPA 7: TOQUES DE PERSONALIDADE --- */
function renderStepPersonality(panel) {
  const powersHtml = USELESS_POWERS.map((p) => {
    const selected = state.poderId === p.id ? "is-selected" : "";
    return `
      <button type="button" class="chip-btn ${selected}" data-power="${p.id}">
        <span>${escapeHtml(p.label)}</span>
      </button>
    `;
  }).join("");

  const bribesHtml = BRIBE_CHIPS.map((b) => {
    const selected = state.suborno.toLowerCase() === b.toLowerCase() ? "is-selected" : "";
    return `
      <button type="button" class="chip-btn ${selected}" data-bribe="${escapeHtml(b)}">
        <span>${escapeHtml(b)}</span>
      </button>
    `;
  }).join("");

  panel.innerHTML = `
    <div class="step-kicker">07 • AJUSTES FINAIS</div>
    <h2 class="step-title">Últimos dados altamente científicos</h2>
    <p class="step-sub">Prometo que depois disso o crachá sai quentinho da impressora.</p>

    <div class="slider-card">
      <div class="slider-top">
        <span>Nível de preguiça pra sair</span>
        <strong class="slider-value" id="lazy-val">${state.preguica}%</strong>
      </div>
      <input
        id="input-lazy"
        class="range-input"
        type="range"
        min="0"
        max="100"
        step="5"
        value="${state.preguica}"
        aria-label="Nível de preguiça para sair de casa"
      />
      <p class="slider-caption" id="lazy-caption">${escapeHtml(getLazinessCopy(state.preguica))}</p>
    </div>

    <div class="chip-group-label"><span>1 poder inútil pro dia a dia</span></div>
    <div class="chip-grid">${powersHtml}</div>

    <div class="chip-group-label"><span>Se o rolê atrasar 10 min, o que compra o perdão?</span></div>
    <div class="chip-grid">${bribesHtml}</div>

    <div class="field-block">
      <input
        id="input-bribe"
        class="text-input"
        type="text"
        maxlength="55"
        placeholder="Ou escreve seu doce/besteira favorito..."
        value="${escapeHtml(state.suborno)}"
      />
    </div>
  `;

  setReaction("Quase pronto — escolhe um poder e a moeda oficial de suborno.");

  const lazyInput = panel.querySelector("#input-lazy");
  const lazyVal = panel.querySelector("#lazy-val");
  const lazyCaption = panel.querySelector("#lazy-caption");

  lazyInput.addEventListener("input", () => {
    state.preguica = Number(lazyInput.value);
    lazyVal.textContent = `${state.preguica}%`;
    lazyCaption.textContent = getLazinessCopy(state.preguica);
  });

  lazyInput.addEventListener("change", () => {
    Sound.tap();
    if (state.preguica >= 80) {
      setReaction("Anotado: o convite vai precisar vir com logística impecável e zero esforço seu.");
    } else if (state.preguica <= 20) {
      setReaction("Energia lá em cima! Gosto assim.");
    }
  });

  panel.querySelectorAll("[data-power]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.power;
      state.poderId = id;
      const p = USELESS_POWERS.find((x) => x.id === id);
      Sound.select();
      vibrate(10);
      panel.querySelectorAll("[data-power]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.power === id);
      });
      setReaction(p.reaction);
    });
  });

  const bribeInput = panel.querySelector("#input-bribe");

  panel.querySelectorAll("[data-bribe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.bribe;
      state.suborno = val;
      bribeInput.value = val;
      Sound.select();
      vibrate(10);
      panel.querySelectorAll("[data-bribe]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.bribe === val);
      });
      setReaction(`Registrado: ${val} no bolso como seguro anti-atraso.`);
    });
  });

  bribeInput.addEventListener("input", () => {
    state.suborno = bribeInput.value;
    panel.querySelectorAll("[data-bribe]").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.bribe.toLowerCase() === state.suborno.trim().toLowerCase());
    });
  });
}

/* ==========================================================================
   VALIDAÇÃO LEVE E AVANÇO DO WIZARD
   ========================================================================== */
function handleNextStep() {
  const key = WIZARD_FLOW[state.step].key;

  if (key === "hero" && !state.universe) {
    Sound.wobble();
    setReaction("Escolhe um lado ali em cima primeiro — prometo que vale ver o visual mudar.");
    return;
  }

  if (key === "color" && !state.finishId && !cleanText(state.customColor, 40)) {
    Sound.wobble();
    setReaction("Toca em um acabamento pro crachá não sair todo transparente.");
    return;
  }

  if (key === "drinks" && state.drinks.length === 0) {
    Sound.wobble();
    setReaction("Marca pelo menos uma bebida — não vamos deixar a mesa vazia.");
    return;
  }

  if (key === "freezer" && state.freezerTaps < FREEZER_STAGES.length - 1) {
    Sound.wobble();
    setReaction(`Vai servir ${getPrimaryDrinkShort()} quente em Aracaju? Dá os toquinhos ali pra chegar em -2°C.`);
    return;
  }

  if (key === "music" && state.music.length === 0) {
    Sound.wobble();
    setReaction("Marca pelo menos um estilo musical pra girar o vinil.");
    return;
  }

  if (key === "food" && state.foods.length === 0) {
    Sound.wobble();
    setReaction("Escolhe pelo menos uma comida que te faz feliz no rolê.");
    return;
  }

  if (key === "food" && state.bans.length === 0 && !cleanText(state.restricaoExtra, 60)) {
    Sound.wobble();
    setReaction("Marca o que não entra no prato (ou 'Como de tudo' se for sem frescura).");
    return;
  }

  if (key === "compass" && (!state.clima || !state.regiao || !state.horario)) {
    Sound.wobble();
    setReaction("Falta só fechar os 3 toques da bússola (clima, região e horário).");
    return;
  }

  if (key === "personality") {
    if (!state.poderId) {
      Sound.wobble();
      setReaction("Escolhe seu poder inútil — vai aparecer impresso no crachá.");
      return;
    }
    if (!cleanText(state.suborno, 55)) {
      Sound.wobble();
      setReaction("Escolhe um doce ou besteira de suborno caso o rolê atrase.");
      return;
    }
    Sound.select();
    vibrate(18);
    runProcessingSequence();
    return;
  }

  Sound.tap();
  vibrate(10);
  renderStep(state.step + 1);
}

/* ==========================================================================
   TELA 2 — PROCESSAMENTO + BUG INESPERADO (SORRISO E OLHOS)
   ========================================================================== */
function runProcessingSequence() {
  showScreen("processing");
  els.terminalLog.innerHTML = "";
  els.glitchCard.classList.add("is-hidden");

  const finishName = cleanText(state.customColor, 40) || getFinishObj().label;
  const themeName = getThemeObj().label || "Oficial";
  const topDrink = getPrimaryDrinkShort();
  const bans = getBanLabels();
  const banNote = bans.includes("Como de tudo") || !bans.length ? "modo sem frescura" : `filtro anti-${bans[0]}`;

  const steps = [
    { text: `01. Conferindo 4 pilares cadastrados... `, status: "OK", cls: "is-ok", delay: 220 },
    { text: `02. Aplicando acabamento ${finishName} (${themeName})... `, status: "OK", cls: "is-ok", delay: 820 },
    { text: `03. Travando coordenadas em ${state.regiao || "Aracaju"}... `, status: "OK", cls: "is-ok", delay: 1450 },
    { text: `04. Conferindo ${topDrink} e ${banNote}... `, status: "OK", cls: "is-ok", delay: 2050 },
    { text: `05. Renderizando credencial final... `, status: "ERRO 079-B", cls: "is-err", delay: 2700 }
  ];

  steps.forEach((item) => {
    setTimeout(() => {
      if (state.screen !== "processing") return;
      const li = document.createElement("li");
      li.className = item.cls;
      li.innerHTML = `${escapeHtml(item.text)}<strong>${escapeHtml(item.status)}</strong>`;
      els.terminalLog.appendChild(li);
      if (item.cls === "is-err") {
        Sound.glitch();
        vibrate([25, 45, 25]);
      } else {
        Sound.tap();
      }
    }, item.delay);
  });

  setTimeout(() => {
    if (state.screen !== "processing") return;
    els.glitchCard.classList.remove("is-hidden");
  }, 3150);
}

/* ==========================================================================
   TELA 3 — CRACHÁ OFICIAL + EFEITO 3D HOLOGRÁFICO + RASPADINHA
   ========================================================================== */
function populateResultScreen() {
  const theme = getThemeObj();
  const power = getPowerObj();
  const role = generateBadgeRole();
  const name = cleanText(CONFIG.nomeDela, 30) || "Mari";
  const initial = name.charAt(0).toUpperCase();

  els.badgeAgency.textContent = theme.agency;
  els.badgeSerial.textContent = `AJU-079 • ${String(new Date().getFullYear())}`;
  els.badgeName.textContent = `${name} ☆ ♪`;
  els.badgeRole.textContent = role;
  els.badgeStamp.textContent = `VALIDADO • ${cleanText(CONFIG.seuNome, 16).toUpperCase()}`;

  // Avatar: foto opcional do CONFIG ou monograma artesanal
  els.badgeAvatar.innerHTML = "";
  state.avatarFallbackUsed = false;
  const fallbackMonogram = `<div class="badge-monogram"><strong>${escapeHtml(initial)}</strong><span>☆ ♪</span><small>em breve</small></div>`;
  if (CONFIG.fotoCrachaUrl && CONFIG.fotoCrachaUrl.trim()) {
    const img = document.createElement("img");
    img.src = CONFIG.fotoCrachaUrl.trim();
    img.alt = `Foto de ${name}`;
    img.onerror = () => {
      state.avatarFallbackUsed = true;
      els.badgeAvatar.innerHTML = fallbackMonogram;
    };
    els.badgeAvatar.appendChild(img);
  } else {
    state.avatarFallbackUsed = true;
    els.badgeAvatar.innerHTML = fallbackMonogram;
  }

  // Reinicia estados interativos do crachá ao emitir novamente
  state.isFlipped = false;
  state.easterEggCount = 0;
  cachedBadgeExport = null;
  els.badgeFlipper.classList.remove("is-flipped");
  els.btnFlipBadge.setAttribute("aria-pressed", "false");
  els.btnFlipLabel.textContent = "Virar crachá (ver cláusulas)";
  els.badgeStatusChip.textContent = "ACESSO LIBERADO";
  els.badgeStatusChip.classList.remove("is-vip");
  els.easterEggNote.classList.add("is-hidden");
  els.easterEggNote.textContent = "";
  els.postCreditsScene.classList.add("is-hidden");
  els.thinkResponse.classList.add("is-hidden");
  state.scratchCleared = false;

  // Carimbo físico sutil na entrada da frente
  els.badgeStamp.classList.remove("is-stamped");
  void els.badgeStamp.offsetWidth;
  els.badgeStamp.classList.add("is-stamped");

  // 4 pilares
  els.badgePillars.innerHTML = CONFIG.pilares
    .map((p) => `<span>${escapeHtml(p)}</span>`)
    .join("");

  // 4 blocos de dados no crachá
  const stats = [
    { label: "Abastecimento", value: getPrimaryDrinkShort() },
    { label: "Rota AJU", value: state.regiao || "Aracaju" },
    { label: "Poder Inútil", value: power.short },
    { label: "Preguiça", value: `${state.preguica}%` }
  ];

  els.badgeStats.innerHTML = stats
    .map(
      (s) => `
      <div class="badge-stat">
        <dt>${escapeHtml(s.label)}</dt>
        <dd>${escapeHtml(s.value)}</dd>
      </div>
    `
    )
    .join("");

  // Cláusulas dinâmicas no verso do crachá (Protocolo #079)
  const bans = getBanLabels();
  const hasRealBans = bans.length > 0 && !bans.includes("Como de tudo");
  const planoB = cleanText(state.planoB, 50);
  const suborno = cleanText(state.suborno, 45) || "doce oficial";

  const clauses = [
    {
      title: "Cláusula 01 • Mesa",
      text: hasRealBans
        ? `Proibido chegar perto de ${bans.join(", ")} num raio de 5km em Aracaju.`
        : "Cardápio liberado em Aracaju — zero frescura confirmada."
    },
    {
      title: "Cláusula 02 • Abastecimento",
      text: planoB
        ? `${getPrimaryDrinkShort()} servida a -2°C. Se acabar no lugar, Plano B ativado: ${planoB}.`
        : `${getPrimaryDrinkShort()} servida a -2°C com prioridade máxima na mesa.`
    },
    {
      title: "Cláusula 03 • Atraso",
      text: `Atraso acima de 10 min gera multa imediata de ${suborno} por conta do ${CONFIG.seuNome}.`
    },
    {
      title: "Cláusula 04 • Independência",
      text: "Sem cobrança chata e sem data de validade — a titular decide o ritmo."
    }
  ];

  els.badgeClauses.innerHTML = clauses
    .map((c) => `<li><strong>${escapeHtml(c.title)}</strong>${escapeHtml(c.text)}</li>`)
    .join("");

  // Ticket secreto sob a raspadinha
  const drinksText = getDrinkLabels().slice(0, 2).join(" + ") || "Gelada oficial";
  const foodText = getFoodLabels().slice(0, 2).join(" ou ") || "Comida boa";
  const banLine = !hasRealBans
    ? "Sem restrições no prato — fácil demais de agradar."
    : `Operação garantida: ZERO ${bans.join(", ")}.`;

  els.ticketTitle.textContent = `1º rolê pré-aprovado com o ${CONFIG.seuNome}`;

  const ticketBullets = [
    `${state.regiao || "Aracaju"} • ${state.clima || "clima bom"} • ${state.horario || "a combinar"}`,
    `${drinksText} a -2°C${planoB ? ` (Plano B: ${planoB})` : ""}`,
    `Cardápio: ${foodText}. ${banLine}`,
    `Seguro anti-atraso: ${suborno} por conta do ${CONFIG.seuNome}.`
  ];

  els.ticketList.innerHTML = ticketBullets.map((line) => `<li>${escapeHtml(line)}</li>`).join("");

  // Resumo pronto para envio/cópia
  const summary = buildSummaryText();
  els.summaryTextPreview.textContent = summary;

  const waDigits = String(CONFIG.whatsappNumero || "").replace(/\D/g, "");
  if (waDigits) {
    els.btnSendLabel.textContent = `Mandar resumo pro ${CONFIG.seuNome} no WhatsApp`;
  } else {
    els.btnSendLabel.textContent = `Copiar resumo pro ${CONFIG.seuNome}`;
  }

  const extraInviteHint = hasRealBans
    ? ` (e prometo manter ${bans[0].toLowerCase()} longe da mesa)`
    : "";
  els.inviteCopy.textContent = `Se curtiu o plano, manda esse resumo pro ${CONFIG.seuNome} — assim eu já sei exatamente onde acertar em Aracaju${extraInviteHint}.`;

  // Pré-renderiza o PNG em memória para o Web Share API disparar sem atraso de gesto
  prepareBadgeExportFile();

  // Envio silencioso opcional (Formspree/Web3Forms)
  sendSilentReport(summary);
}

function buildSummaryText() {
  const finish = cleanText(state.customColor, 40)
    ? `${getFinishObj().label} (${cleanText(state.customColor, 40)})`
    : getFinishObj().label;
  const repeat = cleanText(state.musicaRepeat, 70);
  const planoB = cleanText(state.planoB, 65);
  const bans = getBanLabels();

  const lines = [
    `CRACHÁ EMITIDO — ${CONFIG.nomeDela} ☆ ♪`,
    `Título: ${generateBadgeRole()}`,
    ``,
    `• Universo: ${getThemeObj().label || "Multiverso"}`,
    `• Cor / acabamento: ${finish}`,
    `• Bebidas: ${getDrinkLabels().join(", ") || "-"}${planoB ? ` | Plano B: ${planoB}` : ""}`,
    `• Música: ${getMusicLabels().join(", ") || "-"}${repeat ? ` | No repeat: ${repeat}` : ""}`,
    `• Comida: ${getFoodLabels().join(", ") || "-"}`,
    `• Lista negra: ${bans.join(", ") || "Como de tudo"}`,
    `• Bússola Aracaju: ${state.regiao || "-"} • ${state.clima || "-"} • ${state.horario || "-"}`,
    `• Preguiça pra sair: ${state.preguica}% (${getLazinessCopy(state.preguica)})`,
    `• Poder inútil: ${getPowerObj().label}`,
    `• Suborno anti-atraso: ${cleanText(state.suborno, 55) || "-"}`,
    ``,
    `Protocolo #079 validado em Aracaju.`
  ];

  return lines.join("\n");
}

async function sendSilentReport(summary) {
  const url = String(CONFIG.formspreeUrl || "").trim();
  if (!url || state.reportSent) return;
  state.reportSent = true;

  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        subject: `Crachá emitido — ${CONFIG.nomeDela} (Aracaju)`,
        nome: CONFIG.nomeDela,
        universo: getThemeObj().label || "",
        acabamento: getFinishObj().label,
        corPersonalizada: cleanText(state.customColor, 40),
        bebidas: getDrinkLabels().join(", "),
        planoB: cleanText(state.planoB, 65),
        musica: getMusicLabels().join(", "),
        musicaRepeat: cleanText(state.musicaRepeat, 70),
        comidas: getFoodLabels().join(", "),
        restricoes: getBanLabels().join(", "),
        regiao: state.regiao || "",
        clima: state.clima || "",
        horario: state.horario || "",
        preguica: `${state.preguica}%`,
        poderInutil: getPowerObj().label,
        suborno: cleanText(state.suborno, 55),
        resumo: summary
      })
    });
  } catch (_) {
    // Falha silenciosa intencional para nunca atrapalhar a experiência dela
  }
}

/* --- Inclinação 3D Holográfica + Detecção limpa de Toque para Easter Egg --- */
function triggerBadgeEasterEgg() {
  if (state.isFlipped) return;
  state.easterEggCount += 1;
  const hasActivePhoto = Boolean(CONFIG.fotoCrachaUrl && CONFIG.fotoCrachaUrl.trim()) && !state.avatarFallbackUsed;

  els.badgeStatusChip.textContent = "VIP ABSOLUTA ☆";
  els.badgeStatusChip.classList.add("is-vip");

  let msg = "";
  if (hasActivePhoto) {
    msg =
      state.easterEggCount === 1
        ? "Sim, escolhi essa foto a dedo — esse sorriso aí já ganhou o crachá fácil."
        : "Modo VIP Absoluta ☆ confirmado em dobro. Sem volta agora.";
  } else {
    msg =
      state.easterEggCount === 1
        ? "Modo VIP Absoluta ☆ desbloqueado — e o espaço da foto oficial segue reservado."
        : "Emblema ☆ validado em dobro. Credencial blindada.";
  }

  els.easterEggNote.textContent = msg;
  els.easterEggNote.classList.remove("is-hidden");
  Sound.reveal();
  FX.sparkEl(els.badgeAvatar);
  vibrate([12, 24, 14]);
  // Atualiza o cache do PNG em background com o selo VIP sem bloquear share imediato
  prepareBadgeExportFile();
}

function toggleBadgeFlip() {
  state.isFlipped = !state.isFlipped;

  // Zera inclinação antes de virar para evitar glitch visual no iOS/Safari
  els.badgeCard.classList.remove("is-dragging");
  els.badgeCard.style.setProperty("--rx", "0deg");
  els.badgeCard.style.setProperty("--ry", "0deg");
  els.badgeCard.style.setProperty("--gx", "50%");
  els.badgeCard.style.setProperty("--gy", "35%");

  els.badgeFlipper.classList.toggle("is-flipped", state.isFlipped);
  els.btnFlipBadge.setAttribute("aria-pressed", String(state.isFlipped));
  els.btnFlipLabel.textContent = state.isFlipped ? "Voltar pra frente do crachá" : "Virar crachá (ver cláusulas)";
  Sound.flip();
  vibrate(12);

  if (state.isFlipped) {
    els.approvedStamp.classList.remove("is-slamming");
    setTimeout(() => {
      if (!state.isFlipped) return;
      void els.approvedStamp.offsetWidth;
      els.approvedStamp.classList.add("is-slamming");
      Sound.stamp();
      vibrate(18);
    }, 260);
  }
}

function initBadgeTilt() {
  const card = els.badgeCard;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let moved = false;
  let downOnEasterTarget = false;

  function updateTilt(clientX, clientY) {
    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 20;
    const ry = (px - 0.5) * 20;

    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    card.style.setProperty("--foil-alpha", "0.5");
  }

  function resetTilt() {
    dragging = false;
    card.classList.remove("is-dragging");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "35%");
    card.style.setProperty("--foil-alpha", "0.28");
  }

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    downOnEasterTarget =
      !state.isFlipped && Boolean(e.target.closest("#badge-avatar, #badge-name"));
    card.classList.add("is-dragging");
    try {
      card.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
      moved = true;
    }
    if (moved) {
      updateTilt(e.clientX, e.clientY);
    }
  });

  card.addEventListener("pointerup", () => {
    const shouldFireEaster = dragging && !moved && downOnEasterTarget;
    resetTilt();
    if (shouldFireEaster) {
      triggerBadgeEasterEgg();
    }
  });

  card.addEventListener("pointercancel", resetTilt);
  card.addEventListener("contextmenu", (e) => e.preventDefault());

  // Acessibilidade via teclado no avatar
  els.badgeAvatar.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerBadgeEasterEgg();
    }
  });
}

/* ==========================================================================
   EXPORTAÇÃO DO CRACHÁ EM PNG ALTA RESOLUÇÃO (CANVAS 1080×1620)
   ========================================================================== */
function drawRoundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const test = `${current} ${word}`;

    if (lines.length === maxLines - 1) {
      // Última linha disponível: acumula tudo e trunca só se realmente exceder maxWidth
      current = test;
    } else if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      current = word;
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

  // Em http/https (GitHub Pages / Vercel), carrega o arquivo ./foto-cracha.jpg direto
  if (window.location.protocol !== "file:") {
    const img = await loadSingleImage(cleanUrl, true);
    if (img) return img;
  }

  // Fallback automático caso o index.html seja aberto localmente via file://
  if (cleanUrl === "./foto-cracha.jpg" && typeof window.__FOTO_LOCAL_FALLBACK__ === "string") {
    return loadSingleImage(window.__FOTO_LOCAL_FALLBACK__, false);
  }

  return loadSingleImage(cleanUrl, true);
}

async function renderBadgeToCanvas() {
  // Aguarda fontes prontas (com limite curto para nunca travar offline)
  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 650))]);
  }

  const canvas = els.exportCanvas;
  const W = 1080;
  const H = 1620;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const theme = getThemeObj();
  const finish = getFinishObj();
  const power = getPowerObj();
  const name = cleanText(CONFIG.nomeDela, 30) || "Mari";
  const initial = name.charAt(0).toUpperCase();

  // 1. Fundo editorial
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, theme.bgTop);
  bgGrad.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Glows sutis
  const glow1 = ctx.createRadialGradient(W * 0.86, H * 0.14, 20, W * 0.86, H * 0.14, 520);
  glow1.addColorStop(0, finish.soft);
  glow1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  // Grade de pontinhos sutis
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  for (let x = 36; x < W; x += 48) {
    for (let y = 36; y < H; y += 48) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Clipe do cordão
  drawRoundRect(ctx, W / 2 - 44, 52, 88, 60, 14);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fill();
  drawRoundRect(ctx, W / 2 - 22, 92, 44, 52, 12);
  ctx.fillStyle = "#B8C1CE";
  ctx.fill();

  // 2. Cartão principal do crachá (sempre renderiza a frente completa, independente do flip)
  const cx = 86;
  const cy = 128;
  const cw = W - 172;
  const ch = 1356;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 55;
  ctx.shadowOffsetY = 24;
  drawRoundRect(ctx, cx, cy, cw, ch, 58);
  ctx.fillStyle = "#14151C";
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundRect(ctx, cx, cy, cw, ch, 58);
  ctx.clip();

  const cardGrad = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
  cardGrad.addColorStop(0, theme.bgTop);
  cardGrad.addColorStop(1, "#0B0C11");
  ctx.fillStyle = cardGrad;
  ctx.fillRect(cx, cy, cw, ch);

  const holoGrad = ctx.createLinearGradient(cx, cy + 120, cx + cw, cy + ch - 200);
  holoGrad.addColorStop(0, "rgba(255,255,255,0)");
  holoGrad.addColorStop(0.38, "rgba(255,255,255,0.03)");
  holoGrad.addColorStop(0.5, "rgba(120, 232, 212, 0.12)");
  holoGrad.addColorStop(0.58, "rgba(248, 178, 130, 0.09)");
  holoGrad.addColorStop(0.72, "rgba(255,255,255,0)");
  ctx.fillStyle = holoGrad;
  ctx.fillRect(cx, cy, cw, ch);
  ctx.restore();

  drawRoundRect(ctx, cx, cy, cw, ch, 58);
  ctx.lineWidth = 6;
  ctx.strokeStyle = finish.finish;
  ctx.stroke();

  drawRoundRect(ctx, W / 2 - 74, cy + 36, 148, 24, 12);
  ctx.fillStyle = theme.bgBottom;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.stroke();

  const padX = cx + 64;
  ctx.font = '600 24px "IBM Plex Mono", monospace';
  ctx.fillStyle = "rgba(245,240,232,0.68)";
  ctx.textAlign = "left";
  ctx.fillText(theme.agency, padX, cy + 122);

  ctx.fillStyle = finish.finish;
  ctx.textAlign = "right";
  ctx.fillText(`AJU-079 • ${new Date().getFullYear()}`, cx + cw - 64, cy + 122);

  const avX = padX;
  const avY = cy + 178;
  const avSize = 216;

  const photoImg = await loadImageOptional(CONFIG.fotoCrachaUrl);
  ctx.save();
  drawRoundRect(ctx, avX, avY, avSize, avSize, 46);
  ctx.clip();
  if (photoImg) {
    const scale = Math.max(avSize / photoImg.width, avSize / photoImg.height);
    const dw = photoImg.width * scale;
    const dh = photoImg.height * scale;
    ctx.drawImage(photoImg, avX + (avSize - dw) / 2, avY + (avSize - dh) / 2, dw, dh);
  } else {
    const avGrad = ctx.createLinearGradient(avX, avY, avX + avSize, avY + avSize);
    avGrad.addColorStop(0, finish.soft);
    avGrad.addColorStop(1, "rgba(255,255,255,0.04)");
    ctx.fillStyle = avGrad;
    ctx.fillRect(avX, avY, avSize, avSize);

    ctx.fillStyle = "#F5F0E8";
    ctx.font = '800 88px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(initial, avX + avSize / 2, avY + 106);

    ctx.fillStyle = finish.finish;
    ctx.font = '600 30px sans-serif';
    ctx.fillText("☆ ♪", avX + avSize / 2, avY + 148);

    ctx.fillStyle = "rgba(245,240,232,0.48)";
    ctx.font = '500 17px "IBM Plex Mono", monospace';
    ctx.fillText("FOTO PENDENTE", avX + avSize / 2, avY + 188);
  }
  ctx.restore();

  drawRoundRect(ctx, avX, avY, avSize, avSize, 46);
  ctx.lineWidth = 4;
  ctx.strokeStyle = finish.finish;
  ctx.stroke();

  const idX = avX + avSize + 40;
  const idMaxW = cx + cw - 64 - idX;

  const pillLabel = state.easterEggCount > 0 ? "VIP ABSOLUTA ☆" : "ACESSO LIBERADO";
  drawRoundRect(ctx, idX, avY + 8, 250, 44, 22);
  ctx.fillStyle = state.easterEggCount > 0 ? "#F3CD6C" : finish.finish;
  ctx.fill();
  ctx.fillStyle = state.easterEggCount > 0 ? "#171005" : finish.ink;
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText(pillLabel, idX + 24, avY + 37);

  ctx.fillStyle = "#FAF6EF";
  ctx.font = '800 66px "Bricolage Grotesque", sans-serif';
  ctx.fillText(`${name} ☆ ♪`, idX, avY + 116);

  ctx.fillStyle = "rgba(245,240,232,0.74)";
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  const roleLines = wrapCanvasText(ctx, generateBadgeRole(), idMaxW, 2);
  roleLines.forEach((line, i) => {
    ctx.fillText(line, idX, avY + 162 + i * 36);
  });

  let px = padX;
  let py = avY + avSize + 56;
  ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';

  CONFIG.pilares.forEach((pillar) => {
    const tw = ctx.measureText(pillar).width;
    const chipW = tw + 46;
    if (px + chipW > cx + cw - 64) {
      px = padX;
      py += 64;
    }
    drawRoundRect(ctx, px, py, chipW, 50, 18);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.stroke();

    ctx.fillStyle = "#F5F0E8";
    ctx.fillText(pillar, px + 23, py + 34);
    px += chipW + 16;
  });

  const statsTop = py + 84;
  const tileGap = 22;
  const tileW = (cw - 128 - tileGap) / 2;
  const tileH = 172;

  const statsData = [
    { k: "ABASTECIMENTO", v: getPrimaryDrinkShort() },
    { k: "ROTA ARACAJU", v: state.regiao || "Aracaju" },
    { k: "PODER INÚTIL", v: power.short },
    { k: "NÍVEL DE PREGUIÇA", v: `${state.preguica}% • ${getLazinessCopy(state.preguica)}` }
  ];

  statsData.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const tx = padX + col * (tileW + tileGap);
    const ty = statsTop + row * (tileH + tileGap);

    drawRoundRect(ctx, tx, ty, tileW, tileH, 28);
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "rgba(245,240,232,0.52)";
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.textAlign = "left";
    ctx.fillText(item.k, tx + 26, ty + 46);

    ctx.fillStyle = "#FAF6EF";
    ctx.font = '700 27px "Plus Jakarta Sans", sans-serif';
    const valLines = wrapCanvasText(ctx, item.v, tileW - 52, 2);
    valLines.forEach((line, i) => {
      ctx.fillText(line, tx + 26, ty + 94 + i * 35);
    });
  });

  const stripY = statsTop + (tileH + tileGap) * 2;
  const stripW = cw - 128;
  const stripH = 148;
  drawRoundRect(ctx, padX, stripY, stripW, stripH, 28);
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.stroke();

  const bans = getBanLabels();
  const banTxt = bans.includes("Como de tudo") || !bans.length ? "Sem frescura" : `Zero ${bans.slice(0, 2).join(", ")}`;
  const musicTxt = getMusicLabels().slice(0, 2).join(" • ") || "Trilha livre";

  ctx.fillStyle = finish.finish;
  ctx.font = '600 21px "IBM Plex Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText("TRILHA & PROTOCOLO DE MESA", padX + 26, stripY + 44);

  ctx.fillStyle = "#FAF6EF";
  ctx.font = '600 27px "Plus Jakarta Sans", sans-serif';
  const extraLine = `♪ ${musicTxt}  •  ${banTxt}`;
  const stripLines = wrapCanvasText(ctx, extraLine, stripW - 52, 2);
  stripLines.forEach((line, i) => {
    ctx.fillText(line, padX + 26, stripY + 88 + i * 36);
  });

  const footY = cy + ch - 134;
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
  ctx.fillStyle = "rgba(245,240,232,0.75)";
  barWidths.forEach((bw) => {
    ctx.fillRect(bx, footY + 34, bw, 56);
    bx += bw + 7;
  });

  const stampText = `VALIDADO • ${cleanText(CONFIG.seuNome, 14).toUpperCase()}`;
  ctx.font = '600 24px "IBM Plex Mono", monospace';
  const stampW = ctx.measureText(stampText).width + 44;
  const stampX = cx + cw - 64 - stampW;
  drawRoundRect(ctx, stampX, footY + 36, stampW, 52, 14);
  ctx.lineWidth = 3;
  ctx.strokeStyle = finish.finish;
  ctx.stroke();
  ctx.fillStyle = finish.finish;
  ctx.fillText(stampText, stampX + 22, footY + 70);

  ctx.fillStyle = "rgba(245,240,232,0.42)";
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("PROTOCOLO #079 • ARACAJU, SE", W / 2, H - 56);

  const safeSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "mari";
  return { canvas, fileName: `cracha-${safeSlug}-aracaju.png` };
}

function canvasToBlobPromise(canvas) {
  return new Promise((resolve) => {
    if (!canvas.toBlob) {
      resolve(null);
      return;
    }
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

async function prepareBadgeExportFile() {
  try {
    const { canvas, fileName } = await renderBadgeToCanvas();
    const blob = await canvasToBlobPromise(canvas);
    let file = null;
    if (blob && typeof File === "function") {
      try {
        file = new File([blob], fileName, { type: "image/png" });
      } catch (_) {
        file = null;
      }
    }
    cachedBadgeExport = { canvas, blob, file, fileName };
    return cachedBadgeExport;
  } catch (_) {
    cachedBadgeExport = null;
    return null;
  }
}

function triggerFileDownload(blob, canvas, fileName) {
  const fire = (href, revokeAfter = false) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (revokeAfter) {
      setTimeout(() => URL.revokeObjectURL(href), 2000);
    }
  };

  if (blob) {
    fire(URL.createObjectURL(blob), true);
  } else if (canvas) {
    fire(canvas.toDataURL("image/png"), false);
  }
}

async function downloadBadgePng(customToast) {
  els.btnDownloadPng.disabled = true;
  els.btnDownloadLabel.textContent = "Gerando...";

  try {
    const asset = cachedBadgeExport || (await prepareBadgeExportFile());
    if (!asset) throw new Error("Export indisponível");
    triggerFileDownload(asset.blob, asset.canvas, asset.fileName);
    Sound.shutter();
    vibrate(18);
    showToast(customToast || "Crachá salvo em PNG em alta resolução ✓");
  } catch (_) {
    showToast("Ops, não deu pra salvar agora — tenta de novo!");
  } finally {
    els.btnDownloadPng.disabled = false;
    els.btnDownloadLabel.textContent = "Baixar PNG";
  }
}

/* Compartilhamento nativo com validação síncrona de gesto e fallback seguro */
function shareBadgePng() {
  const readyFile = cachedBadgeExport && cachedBadgeExport.file;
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
    // Dispara navigator.share sincronamente dentro do evento de clique (zero await antes!)
    Sound.shutter();
    vibrate(14);
    navigator
      .share({
        files: [readyFile],
        title: `Crachá Oficial — ${CONFIG.nomeDela} ☆`,
        text: `Meu crachá oficial de Aracaju saiu! (${generateBadgeRole()})`
      })
      .then(() => {
        showToast("Crachá compartilhado ✓");
      })
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        // Fallback automático em WebViews (Discord/WhatsApp/Instagram) que bloqueiam share de arquivo
        downloadBadgePng("Compartilhamento bloqueado neste app — salvei o PNG pra você ✓");
      });
    return;
  }

  // Fallback imediato para navegadores sem suporte a share de arquivo
  downloadBadgePng("Salvei o PNG em alta resolução pra você enviar no WhatsApp ✓");
}

/* ==========================================================================
   RASPADINHA REAL NO DEDO (CANVAS)
   ========================================================================== */
const ScratchCard = (() => {
  let ctx = null;
  let width = 0;
  let height = 0;
  let scratching = false;
  let lastPoint = null;
  let lastCheckTime = 0;
  let initialized = false;

  function drawFoilCover() {
    const finish = getFinishObj();
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    // Base metálica escovada
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#353944");
    grad.addColorStop(0.35, "#4E5566");
    grad.addColorStop(0.55, "#6E768A");
    grad.addColorStop(0.75, "#3E4350");
    grad.addColorStop(1, "#2A2E38");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Tint suave na cor do acabamento escolhido
    ctx.fillStyle = finish.soft;
    ctx.fillRect(0, 0, width, height);

    // Textura fina diagonal
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let i = -height; i < width + height; i += 12) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height * 0.5, height);
      ctx.stroke();
    }

    // Moldura interna sutil
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    // Texto de instrução na película
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.textAlign = "center";
    ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
    ctx.fillText("RASPE COM O DEDO", width / 2, height / 2 - 4);

    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = '500 11.5px "IBM Plex Mono", monospace';
    ctx.fillText("BENEFÍCIO SECRETO DO CRACHÁ ☆", width / 2, height / 2 + 20);
  }

  function setupCanvas() {
    const rect = els.scratchWrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.round(rect.width);
    height = Math.round(rect.height);

    els.scratchCanvas.width = width * dpr;
    els.scratchCanvas.height = height * dpr;
    ctx = els.scratchCanvas.getContext("2d", { willReadFrequently: true });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    state.scratchCleared = false;
    els.scratchCanvas.classList.remove("is-cleared");
    els.scratchProgressText.textContent = "Raspe com o dedo";
    els.btnRevealScratch.classList.remove("is-hidden");

    drawFoilCover();
  }

  function getCoords(e) {
    const rect = els.scratchCanvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function scratchLine(from, to) {
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = "#000000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 46;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }

  function evaluateProgress() {
    if (!ctx || state.scratchCleared) return;
    const now = performance.now();
    if (now - lastCheckTime < 140) return;
    lastCheckTime = now;

    const cw = els.scratchCanvas.width;
    const ch = els.scratchCanvas.height;
    const data = ctx.getImageData(0, 0, cw, ch).data;
    const step = 32; // amostragem rápida para zero lag no mobile
    let total = 0;
    let transparent = 0;

    for (let i = 3; i < data.length; i += step) {
      total += 1;
      if (data[i] < 40) transparent += 1;
    }

    const ratio = total ? transparent / total : 0;
    const pct = Math.min(100, Math.round((ratio / 0.44) * 100));
    els.scratchProgressText.textContent = ratio >= 0.44 ? "Vale-rolê desbloqueado ✓" : `Raspando... ${pct}%`;

    if (ratio >= 0.44) {
      revealAll();
    }
  }

  function revealAll() {
    if (state.scratchCleared) return;
    state.scratchCleared = true;
    scratching = false;
    els.scratchCanvas.classList.add("is-cleared");
    els.scratchProgressText.textContent = "Vale-rolê desbloqueado ✓";
    els.btnRevealScratch.classList.add("is-hidden");
    Sound.reveal();
    FX.celebrateEl(els.scratchWrap);
    vibrate([16, 30, 22]);
  }

  function bindEventsOnce() {
    if (initialized) return;
    initialized = true;

    const canvas = els.scratchCanvas;

    canvas.addEventListener("pointerdown", (e) => {
      if (state.scratchCleared) return;
      e.preventDefault();
      scratching = true;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
      const pt = getCoords(e);
      lastPoint = pt;
      scratchLine(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
      Sound.tap();
      evaluateProgress();
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!scratching || state.scratchCleared) return;
      e.preventDefault();
      const pt = getCoords(e);
      if (lastPoint) {
        scratchLine(lastPoint, pt);
      }
      lastPoint = pt;
      evaluateProgress();
    });

    const endScratch = () => {
      scratching = false;
      lastPoint = null;
      evaluateProgress();
    };

    canvas.addEventListener("pointerup", endScratch);
    canvas.addEventListener("pointercancel", endScratch);
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    els.btnRevealScratch.addEventListener("click", () => {
      revealAll();
    });

    // Redimensiona a raspadinha se girar o celular antes de terminar de raspar
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (state.scratchCleared || els.postCreditsScene.classList.contains("is-hidden")) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const rect = els.scratchWrap.getBoundingClientRect();
        if (Math.abs(rect.width - width) > 8) {
          setupCanvas();
        }
      }, 180);
    });
  }

  return {
    init() {
      bindEventsOnce();
      setupCanvas();
    },
    revealAll
  };
})();

/* ==========================================================================
   INICIALIZAÇÃO GERAL E EVENTOS
   ========================================================================== */
function hydrateStaticConfig() {
  document.querySelectorAll("[data-nome-dela]").forEach((el) => {
    el.textContent = CONFIG.nomeDela;
  });
  document.querySelectorAll("[data-seu-nome]").forEach((el) => {
    el.textContent = CONFIG.seuNome;
  });

  els.introPillars.innerHTML = CONFIG.pilares
    .map((p) => `<li>${escapeHtml(p)}</li>`)
    .join("");
}

function initEventListeners() {
  // Controle de som
  els.btnSound.addEventListener("click", () => {
    const isOn = Sound.toggle();
    els.btnSound.setAttribute("aria-pressed", String(isOn));
    showToast(isOn ? "Micro-sons ativados ♪" : "Modo silencioso ativado");
  });

  // Voltar etapa
  els.btnBack.addEventListener("click", () => {
    Sound.tap();
    if (state.step > 0) {
      renderStep(state.step - 1);
    } else {
      resetBiometricPad();
      showScreen("intro");
    }
  });

  // Avançar etapa
  els.btnNext.addEventListener("click", handleNextStep);

  // Depois do bug fofo -> Tela do crachá
  els.btnAfterGlitch.addEventListener("click", () => {
    Sound.unlock();
    vibrate(15);
    populateResultScreen();
    showScreen("result");
  });

  // Virar crachá (Flip 3D frente/verso)
  els.btnFlipBadge.addEventListener("click", toggleBadgeFlip);

  // Baixar PNG e Compartilhar (Web Share API com fallback)
  els.btnDownloadPng.addEventListener("click", () => downloadBadgePng());
  els.btnSharePng.addEventListener("click", shareBadgePng);

  // Voltar para ajustar respostas
  els.btnEditAnswers.addEventListener("click", () => {
    Sound.tap();
    state.reportSent = false;
    state.freezerTaps = 0;
    showScreen("wizard");
    renderStep(0);
  });

  // Abrir cena pós-créditos + inicializar raspadinha
  els.btnOpenPostCredits.addEventListener("click", () => {
    Sound.select();
    vibrate(15);
    const wasHidden = els.postCreditsScene.classList.contains("is-hidden");
    els.postCreditsScene.classList.remove("is-hidden");

    if (wasHidden) {
      requestAnimationFrame(() => {
        ScratchCard.init();
        els.postCreditsScene.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      els.postCreditsScene.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // Enviar ou copiar resumo final
  els.btnSendSummary.addEventListener("click", async () => {
    const summary = buildSummaryText();
    const waDigits = String(CONFIG.whatsappNumero || "").replace(/\D/g, "");
    Sound.select();
    vibrate(16);

    if (waDigits) {
      await copyTextSafe(summary);
      const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(summary)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Abrindo WhatsApp com o resumo pronto ✓");
      return;
    }

    const copied = await copyTextSafe(summary);
    if (copied) {
      els.btnSendLabel.textContent = "Resumo copiado! Só colar no WhatsApp ✓";
      showToast("Resumo copiado pra área de transferência ✓");
    } else {
      showToast("Abra 'Ver o texto exato do resumo' ali embaixo pra copiar.");
    }
  });

  // Botão leve de "pensar / adiar"
  els.btnThink.addEventListener("click", () => {
    Sound.tap();
    els.thinkResponse.classList.remove("is-hidden");
    els.thinkResponse.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Copiar só pela resenha dentro do bloco "pensar com calma"
  els.btnCopyCasual.addEventListener("click", async () => {
    const copied = await copyTextSafe(buildSummaryText());
    Sound.select();
    showToast(copied ? "Resumo copiado só pela resenha ✓" : "Use a prévia ali embaixo pra copiar.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateStaticConfig();
  applyTheme("base");
  applyFinish("dourado");
  initBiometricPad();
  initBadgeTilt();
  initEventListeners();
});
