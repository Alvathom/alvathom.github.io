// Player Alvathom Music — WaveSurfer.js v7, instância única.
// ---------------------------------------------------------------------------
// COMO ATIVAR UMA FAIXA NO PLAYER
// Coloque o mp3 em musicas/ no repositório e troque `src: null` por
// `src: "musicas/nome-do-arquivo.mp3"` na linha da música abaixo.
// Não é preciso mexer em mais nada: o player passa a tocar a faixa, desenhar
// a onda e incluí-la no avançar/voltar automático.
// ---------------------------------------------------------------------------
// REALIDADE DOS ÁUDIOS (10/12/2026, noite): 16 das 17 faixas têm mp3 no site
// (pasta musicas/). Só "Risada e Saudade" ainda não foi enviada — ela segue
// com `src: null` e o link real "Ouvir no Spotify" copiado da discografia.
// Nenhuma URL de mp3 foi inventada aqui.

import WaveSurfer from "./vendor/wavesurfer.esm.js";

export const MP3_PISADINHA =
  "https://studioalvathommusic.com.br/musicas/pisadinha-do-coracao-eletrico.mp3";

// Estas duas já foram enviadas pelo Carlos e estão no site desde 10/12/2026.
// Durações reais medidas nos arquivos enviados: Chama 145,58s (2:25),
// Quem Mandou 169,96s (2:49 no site). As demais durações são as do player
// de vinil do site (commit a09fd2bd).
export const MP3_CHAMA_NO_OLHAR =
  "https://studioalvathommusic.com.br/musicas/chama-no-olhar-arrocha.mp3";
export const MP3_QUEM_MANDOU =
  "https://studioalvathommusic.com.br/musicas/quem-mandou-se-apaixonar.mp3";

// Mp3s enviados pelo Carlos em 10/12/2026 — conferidos na pasta musicas/ do repositório.
export const MP3_EU_SOU_O_SEU_CHAO =
  "https://studioalvathommusic.com.br/musicas/eu-sou-o-seu-chao.mp3";
export const MP3_REVOADA_COMECOU =
  "https://studioalvathommusic.com.br/musicas/revoada-comecou.mp3";
export const MP3_PERDIDO_ENTRE_MEUS_MUNDOS =
  "https://studioalvathommusic.com.br/musicas/perdido-entre-meus-mundos.mp3";
export const MP3_ARROCHA_PIZERO =
  "https://studioalvathommusic.com.br/musicas/arrocha-pizero.mp3";
export const MP3_ROMANCE_ANTIGO =
  "https://studioalvathommusic.com.br/musicas/romance-antigo.mp3";
export const MP3_VEM_QUE_NAO_CANSA =
  "https://studioalvathommusic.com.br/musicas/vem-que-nao-cansa-raiz.mp3";
export const MP3_RAP_QUE_MANDOU =
  "https://studioalvathommusic.com.br/musicas/rap-que-mandou-se-apaixonar.mp3";
export const MP3_ANTHEM =
  "https://studioalvathommusic.com.br/musicas/alvathom-the-anthem.mp3";
export const MP3_ALEM_DO_ECLIPSE =
  "https://studioalvathommusic.com.br/musicas/alem-do-eclipse.mp3";
export const MP3_ECLIPSE_LUNAR =
  "https://studioalvathommusic.com.br/musicas/eclipse-lunar.mp3";
export const MP3_PRETA_DO_BALANCO =
  "https://studioalvathommusic.com.br/musicas/preta-do-balanco.mp3";
export const MP3_NEGA_ELI =
  "https://studioalvathommusic.com.br/musicas/nega-eli-do-balanco.mp3";
export const MP3_SUPERADO_COM_DEBOCHE =
  "https://studioalvathommusic.com.br/musicas/superado-com-deboche.mp3";

export const TRACKS = [
  // Abre o player com ela (igual ao disco do site).
  { t: "Pisadinha do Coração Elétrico", estilo: "Pisadinha", data: "Ouça aqui no site", dur: "2:28", src: MP3_PISADINHA, spotify: null },
  // Discografia — links do Spotify continuam como alternativa; quem tem mp3 toca no player.
  { t: "Eu sou o seu chão", estilo: "Balada cristã", data: "13 out 2026", dur: "4:12", src: MP3_EU_SOU_O_SEU_CHAO, spotify: "https://open.spotify.com/album/6lcW5JE6TqPWIUQ0qH5WZe" },
  { t: "Chama no Olhar (versão Arrocha)", estilo: "Arrocha", data: "13 out 2026", dur: "2:25", src: MP3_CHAMA_NO_OLHAR, spotify: "https://open.spotify.com/search/Chama%20no%20Olhar%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Revoada Começou", estilo: "", data: "6 out 2026", dur: "3:38", src: MP3_REVOADA_COMECOU, spotify: "https://open.spotify.com/search/Revoada%20Come%C3%A7ou%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Perdido Entre Meus Mundos", estilo: "", data: "29 set 2026", dur: "4:02", src: MP3_PERDIDO_ENTRE_MEUS_MUNDOS, spotify: "https://open.spotify.com/search/Perdido%20Entre%20Meus%20Mundos%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Arrocha Pizero", estilo: "", data: "26 set 2026", dur: "2:32", src: MP3_ARROCHA_PIZERO, spotify: "https://open.spotify.com/search/Arrocha%20Pizero%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Romance Antigo", estilo: "", data: "6 jul 2026", dur: "3:51", src: MP3_ROMANCE_ANTIGO, spotify: "https://open.spotify.com/search/Romance%20Antigo%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Vem Que Não Cansa (Raiz)", estilo: "", data: "16 abr 2026", dur: "3:11", src: MP3_VEM_QUE_NAO_CANSA, spotify: "https://open.spotify.com/search/Vem%20Que%20N%C3%A3o%20Cansa%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Rap Que Mandou Se Apaixonar", estilo: "", data: "16 abr 2026", dur: "2:04", src: MP3_RAP_QUE_MANDOU, spotify: "https://open.spotify.com/search/Rap%20Que%20Mandou%20Se%20Apaixonar%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Alvathom — The Anthem", estilo: "", data: "16 abr 2026", dur: "3:27", src: MP3_ANTHEM, spotify: "https://open.spotify.com/search/Alvathom%20%20The%20Anthem%20Alvathom" },
  { t: "Além do Eclipse", estilo: "", data: "15 abr 2026", dur: "4:37", src: MP3_ALEM_DO_ECLIPSE, spotify: "https://open.spotify.com/search/Al%C3%A9m%20do%20Eclipse%20Alvathom" },
  { t: "Eclipse Lunar", estilo: "", data: "15 abr 2026", dur: "3:53", src: MP3_ECLIPSE_LUNAR, spotify: "https://open.spotify.com/search/Eclipse%20Lunar%20Alvathom" },
  { t: "Risada e Saudade", estilo: "", data: "13 abr 2026", dur: null, src: null, spotify: "https://open.spotify.com/search/Risada%20e%20Saudade%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Quem Mandou Se Apaixonar", estilo: "", data: "13 abr 2026", dur: "2:49", src: MP3_QUEM_MANDOU, spotify: "https://open.spotify.com/search/Quem%20Mandou%20Se%20Apaixonar%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Preta do Balanço (Clube Instrumental)", estilo: "", data: "13 abr 2026", dur: "3:26", src: MP3_PRETA_DO_BALANCO, spotify: "https://open.spotify.com/search/Preta%20do%20Balan%C3%A7o%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Nega Eli do Balanço", estilo: "", data: "11 abr 2026", dur: "3:17", src: MP3_NEGA_ELI, spotify: "https://open.spotify.com/search/Nega%20Eli%20do%20Balan%C3%A7o%20Carlos%20Roberto%20In%C3%A1cio" },
  { t: "Superado com Deboche", estilo: "", data: "11 abr 2026", dur: "2:19", src: MP3_SUPERADO_COM_DEBOCHE, spotify: "https://open.spotify.com/search/Superado%20com%20Deboche%20Carlos%20Roberto%20In%C3%A1cio" },
];

// Permite ao ambiente de teste trocar a URL do mp3 sem tocar no código
// (ex.: test.html aponta para uma cópia local do mesmo arquivo).
if (typeof window !== "undefined" && window.ALVATHOM_SRC_OVERRIDE) {
  for (const faixa of TRACKS) {
    const novo = window.ALVATHOM_SRC_OVERRIDE[faixa.t];
    if (novo) faixa.src = novo;
  }
}

// Cores do site (iguais às variáveis --accent/--fg de index.html).
// Claro: roxo #7b3fe4 · Escuro: roxo #a565ff. A onda sem tocar é discreta.
const PALETTES = {
  light: { waveColor: "rgba(20,26,51,.28)", progressColor: "#7b3fe4", cursorColor: "#141a33" },
  dark: { waveColor: "rgba(238,240,255,.30)", progressColor: "#a565ff", cursorColor: "#eef0ff" },
};

function currentTheme() {
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "dark" || t === "light") return t;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};

const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function initPlayer(ids) {
  const $ = (id) => document.getElementById(id);
  const playBtn = $(ids.playBtn), titleEl = $(ids.title), genreEl = $(ids.genre),
    curTimeEl = $(ids.curTime), durEl = $(ids.duration), statusEl = $(ids.status),
    listEl = $(ids.list), spotifyBtn = $(ids.spotifyBtn), prevBtn = $(ids.prevBtn),
    nextBtn = $(ids.nextBtn);

  let currentIndex = 0;
  let ready = false;

  const wavesurfer = WaveSurfer.create({
    container: "#" + ids.waveform,
    ...PALETTES[currentTheme()],
    barWidth: 2,
    barGap: 2,
    barRadius: 2,
    height: 54,
    normalize: true,
  });

  // Troca de tema do site (botão Noturno/Claro): recolore a onda sem recarregar.
  const themeObserver = new MutationObserver(() => {
    wavesurfer.setOptions(PALETTES[currentTheme()]);
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const playableIndexes = () => TRACKS.map((f, i) => (f.src ? i : -1)).filter((i) => i >= 0);

  function renderList() {
    listEl.innerHTML = TRACKS.map((f, i) => {
      const sub = [f.estilo, f.data].filter(Boolean).join(" · ");
      const right = f.src
        ? `<span class="dur">${esc(f.dur || "")}</span>`
        : `<span class="no-audio">Sem áudio aqui</span>`;
      return `<div class="track-item" data-i="${i}" role="button" tabindex="0">
        <div><strong>${esc(f.t)}</strong><small>${esc(sub)}</small></div>${right}</div>`;
    }).join("");
  }

  function markActive() {
    listEl.querySelectorAll(".track-item").forEach((el, i) =>
      el.classList.toggle("active", i === currentIndex));
  }

  function showSpotifyLink(faixa) {
    if (spotifyBtn) {
      if (faixa.spotify) {
        spotifyBtn.href = faixa.spotify;
        spotifyBtn.hidden = false;
      } else {
        spotifyBtn.hidden = true;
      }
    }
  }

  function loadTrack(index, autoPlay = false) {
    currentIndex = (index + TRACKS.length) % TRACKS.length;
    const faixa = TRACKS[currentIndex];
    titleEl.textContent = faixa.t;
    genreEl.textContent = [faixa.estilo, faixa.data].filter(Boolean).join(" · ") || "Alvathom";
    markActive();
    showSpotifyLink(faixa);

    if (!faixa.src) {
      // Sem mp3: não chama wavesurfer.load — não há o que tocar.
      try { wavesurfer.pause(); } catch (e) {}
      wavesurfer.empty();
      ready = false;
      playBtn.disabled = true;
      playBtn.textContent = "Sem áudio";
      curTimeEl.textContent = "0:00";
      durEl.textContent = faixa.dur || "--:--";
      statusEl.textContent = "Esta música ainda não tem áudio aqui no site — ouça no Spotify.";
      return;
    }

    ready = false;
    playBtn.disabled = true;
    playBtn.textContent = "Carregando...";
    statusEl.textContent = "Gerando onda...";
    durEl.textContent = faixa.dur || "--:--";
    wavesurfer.load(faixa.src);

    wavesurfer.once("ready", () => {
      ready = true;
      playBtn.disabled = false;
      durEl.textContent = fmt(wavesurfer.getDuration());
      statusEl.textContent = "Pronto";
      if (autoPlay) {
        wavesurfer.play();
        playBtn.textContent = "Pausar";
      } else {
        playBtn.textContent = "Tocar";
      }
    });
  }

  function stepPlayable(dir) {
    const list = playableIndexes();
    if (!list.length) return;
    const pos = list.indexOf(currentIndex);
    const next = pos === -1 ? (dir > 0 ? list[0] : list[list.length - 1])
      : list[(pos + dir + list.length) % list.length];
    loadTrack(next, true);
  }

  listEl.addEventListener("click", (e) => {
    const item = e.target.closest(".track-item");
    if (!item) return;
    loadTrack(+item.dataset.i, true);
  });
  listEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const item = e.target.closest(".track-item");
    if (!item) return;
    e.preventDefault();
    loadTrack(+item.dataset.i, true);
  });

  playBtn.addEventListener("click", () => {
    if (!ready) return;
    wavesurfer.playPause();
    playBtn.textContent = wavesurfer.isPlaying() ? "Pausar" : "Tocar";
  });
  prevBtn.addEventListener("click", () => stepPlayable(-1));
  nextBtn.addEventListener("click", () => stepPlayable(1));

  wavesurfer.on("timeupdate", (time) => {
    curTimeEl.textContent = fmt(time);
  });

  wavesurfer.on("finish", () => {
    // Vai para a próxima faixa COM áudio; se não houver outra, para no início.
    const list = playableIndexes();
    const pos = list.indexOf(currentIndex);
    if (list.length > 1) {
      loadTrack(list[(pos + 1) % list.length], true);
    } else {
      wavesurfer.setTime(0);
      wavesurfer.pause();
      playBtn.textContent = "Tocar";
      statusEl.textContent = "Fim da faixa";
    }
  });

  wavesurfer.on("error", (err) => {
    statusEl.textContent = "Não foi possível carregar o áudio. Tente de novo.";
    playBtn.disabled = true;
    playBtn.textContent = "Erro";
    if (typeof console !== "undefined") console.error("WaveSurfer error:", err);
  });

  renderList();
  loadTrack(0, false);

  const api = {
    wavesurfer,
    TRACKS,
    loadTrack,
    stepPlayable,
    getState: () => ({
      currentIndex,
      title: TRACKS[currentIndex].t,
      ready,
      isPlaying: (() => { try { return wavesurfer.isPlaying(); } catch (e) { return false; } })(),
      currentTime: (() => { try { return wavesurfer.getCurrentTime(); } catch (e) { return 0; } })(),
      duration: (() => { try { return wavesurfer.getDuration(); } catch (e) { return 0; } })(),
      playDisabled: playBtn.disabled,
      playLabel: playBtn.textContent,
      status: statusEl.textContent,
      spotifyVisible: !!(spotifyBtn && !spotifyBtn.hidden),
      spotifyHref: spotifyBtn ? spotifyBtn.href : null,
      waveformBars: (() => {
        // WaveSurfer v7: o canvas fica no shadow DOM do div que ele cria
        // dentro do container (#waveform > div).
        const c = document.getElementById(ids.waveform);
        const host = c ? c.firstElementChild : null;
        const root = host && host.shadowRoot ? host.shadowRoot : null;
        return root ? root.querySelectorAll("canvas").length : 0;
      })(),
    }),
  };
  window.__alvathomPlayer = api;
  return api;
}
