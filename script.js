/* ==========================================================================
   BRIGGITE & DANIEL — INTERACTIVE ANIMATIONS, GALLERIES, SNOW & AUDIO
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CURATED DATA — ALL 29 IMAGES SEPARATED BY CATEGORY
        - principal.jpeg -> Animated Intro Letter
        - Numeric (24)   -> La Pedida
        - e_* (2)        -> Momentos Especiales
        - d_* (2)        -> Momentos Divertidos
  ------------------------------------------------------------------------ */
  const PROPOSAL_PHOTOS = [
    {
      src: 'Imgs/27.jpg',
      w: 2000,
      h: 3000,
      focal: 'center 24%',
      title: 'Caminando hacia nuestro para siempre',
      desc: 'De la mano por el pasillo de rosas rojas y velas, rumbo a la noche más mágica.',
      group: 'pregunta',
      highlight: true,
    },
    {
      src: 'Imgs/12.jpg',
      w: 2000,
      h: 3000,
      title: 'Frente al corazón de rosas',
      desc: 'Nuestros recuerdos iluminando el camino hacia “Briggite & Daniel”.',
      group: 'pregunta',
      highlight: false,
    },
    {
      src: 'Imgs/11.jpg',
      w: 3000,
      h: 2000,
      title: 'Nuestras miradas lo decían todo',
      desc: 'El brillo dorado del letrero y dos corazones latiendo al mismo ritmo.',
      group: 'pregunta',
      highlight: false,
    },
    {
      src: 'Imgs/13.jpg',
      w: 3000,
      h: 2000,
      title: 'Sonrisas que iluminan la noche',
      desc: 'Manos entrelazadas bajo un corazón gigante de rosas rojas.',
      group: 'pregunta',
      highlight: false,
    },
    {
      src: 'Imgs/14.jpg',
      w: 3000,
      h: 2000,
      focal: 'center 42%',
      title: 'El instante que tanto soñamos',
      desc: 'Con el mar de fondo, velas encendidas y la pregunta de toda una vida.',
      group: 'pregunta',
      highlight: true,
    },
    {
      src: 'Imgs/21.jpg',
      w: 3000,
      h: 2000,
      focal: 'center 35%',
      title: 'La pregunta más importante',
      desc: 'Rodilla en la arena y la cajita rosa abierta con todo mi corazón.',
      group: 'pregunta',
      highlight: true,
    },
    {
      src: 'Imgs/22.jpg',
      w: 2000,
      h: 3000,
      title: '¿Quieres casarte conmigo?',
      desc: 'La sonrisa más hermosa mientras el tiempo parecía detenerse.',
      group: 'pregunta',
      highlight: false,
    },
    {
      src: 'Imgs/23.jpg',
      w: 3000,
      h: 2000,
      focal: 'center 34%',
      title: '¡Sí, mil veces sí!',
      desc: 'Emoción pura frente a las luces que preguntaban nuestro futuro.',
      group: 'pregunta',
      highlight: true,
    },
    {
      src: 'Imgs/24.jpg',
      w: 3000,
      h: 2000,
      title: 'Lágrimas de felicidad',
      desc: 'Ese segundo mágico en que los sueños se vuelven realidad.',
      group: 'anillo',
      highlight: false,
    },
    {
      src: 'Imgs/25.jpg',
      w: 3000,
      h: 2000,
      focal: 'center 50%',
      title: 'El anillo rosa de nuestros sueños',
      desc: 'Un destello rosado sellando nuestra promesa de amor eterno.',
      group: 'anillo',
      highlight: true,
    },
    {
      src: 'Imgs/31.jpg',
      w: 2000,
      h: 3000,
      title: 'Mano con mano, para siempre',
      desc: 'El brillo del anillo y nuestras manos unidas para toda la vida.',
      group: 'anillo',
      highlight: false,
    },
    {
      src: 'Imgs/19.jpg',
      w: 3000,
      h: 2000,
      title: 'La mirada del “Sí”',
      desc: 'Brillo en los ojos y la certeza de habernos encontrado.',
      group: 'anillo',
      highlight: false,
    },
    {
      src: 'Imgs/20.jpg',
      w: 3000,
      h: 2000,
      title: 'En tus brazos, mi hogar',
      desc: 'Un abrazo que guarda todas las promesas de nuestro mañana.',
      group: 'anillo',
      highlight: false,
    },
    {
      src: 'Imgs/26.jpg',
      w: 2000,
      h: 3000,
      focal: 'center 34%',
      title: 'Un beso bajo las estrellas',
      desc: 'Silueta dorada que parece sacada de nuestra película favorita.',
      group: 'anillo',
      highlight: true,
    },
    {
      src: 'Imgs/9.jpeg',
      w: 702,
      h: 1041,
      title: 'Destello eterno',
      desc: 'Un instante íntimo envuelto en luz cálida y amor infinito.',
      group: 'anillo',
      highlight: false,
    },
    {
      src: 'Imgs/15.jpg',
      w: 3000,
      h: 2000,
      title: 'Chispas de amor en la arena',
      desc: 'Cuando las fuentes de chispas doradas celebraron nuestro abrazo.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/16.jpg',
      w: 3000,
      h: 2000,
      focal: 'center 46%',
      title: 'Brillando juntos en la playa',
      desc: 'Fuego, rosas, brisa nocturna y el inicio de nuestro nuevo capítulo.',
      group: 'celebracion',
      highlight: true,
    },
    {
      src: 'Imgs/32.jpg',
      w: 842,
      h: 1264,
      focal: 'center 36%',
      title: 'El cielo celebró nuestro amor',
      desc: 'Fuegos artificiales iluminando el cielo sobre nuestro abrazo.',
      group: 'celebracion',
      highlight: true,
    },
    {
      src: 'Imgs/17.jpg',
      w: 2000,
      h: 3000,
      title: 'Mi futura esposa',
      desc: 'Radiante con su ramo rosado y esa luz propia que me enamora.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/18.jpg',
      w: 2000,
      h: 3000,
      title: 'Briggite & Daniel',
      desc: 'Juntos frente a nuestros nombres iluminados sobre la arena.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/28.jpg',
      w: 2000,
      h: 3000,
      title: 'Abrazados al futuro',
      desc: 'Llevando siempre en el pecho a quienes nos bendicen desde el cielo.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/29.jpg',
      w: 3000,
      h: 2000,
      title: 'Cómplices de vida',
      desc: 'Mirándonos con la alegría tranquila de saber que nos tenemos.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/30.jpg',
      w: 2000,
      h: 3000,
      title: 'Frente a frente, corazón a corazón',
      desc: 'El viento en tu cabello, tu mano en mi pecho y toda una vida por delante.',
      group: 'celebracion',
      highlight: false,
    },
    {
      src: 'Imgs/4.jpeg',
      w: 702,
      h: 924,
      title: 'Presumiendo nuestro compromiso',
      desc: 'Sonrisa radiante y el anillo rosa brillando con orgullo.',
      group: 'celebracion',
      highlight: false,
    },
  ];

  const SPECIAL_PHOTOS = [
    {
      src: 'Imgs/e_1.jpeg',
      w: 1600,
      h: 1200,
      badge: 'Detalle del Corazón',
      scriptLabel: 'Mi presente favorito',
      title: 'Coleccionando Aventuras Juntos',
      desc: 'Un regalo que conecta los recuerdos más bonitos con todo el futuro que estamos construyendo juntos. Cada detalle tuyo, cada polaroid y cada palabra se quedan guardados para siempre en mi corazón.',
      quote: '“Eres mi presente favorito y el futuro con quien quiero coleccionar millones de aventuras más.”',
    },
    {
      src: 'Imgs/e_2.jpeg',
      w: 1186,
      h: 1599,
      badge: 'Nuestra Meta 21K',
      scriptLabel: 'Juntos llegamos más lejos',
      title: 'Cada Kilómetro de Tu Mano',
      desc: 'Celebrando juntos la medalla de los 21K con sonrisas enormes. Porque la vida contigo es mi carrera favorita: apoyándonos en cada paso, celebrando cada triunfo y cruzando todas las metas juntos.',
      quote: '“Contigo cada esfuerzo vale la pena y cada llegada a la meta se siente el doble de feliz.”',
    },
  ];

  const FUNNY_PHOTOS = [
    {
      src: 'Imgs/d_1.jpeg',
      sticker: 'Acto 1 • ¡Anillo Talla XL! 💍',
      bubble: '“¿Seguro que esta es mi talla de anillo? 😂💖”',
      scriptTitle: 'El anillo gigante',
      desc: 'Cuando el anillo de compromiso venía en versión inflable XL y decidimos probar si también servía como sombrero oficial de novia.',
      tiltClass: 'tilt-left',
    },
    {
      src: 'Imgs/d_2.jpeg',
      sticker: 'Acto 2 • ¡She Said Yes! 🎈',
      bubble: '“¡Dijo que SÍ con globo, confeti y sonrisa imparable! 🎉”',
      scriptTitle: '¡Ella dijo que SÍ!',
      desc: 'Entre lluvia de confeti, un globo rosado gigante y la mejor expresión de felicidad… ¡así se celebra un compromiso con humor y amor!',
      tiltClass: 'tilt-right',
    },
  ];

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES & STATE
  ------------------------------------------------------------------------ */
  const introStage = document.getElementById('intro-stage');
  const envelopeScene = document.getElementById('envelope-scene');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const envelopeFlap = document.getElementById('envelope-flap');
  const envelopeInnerSheet = document.getElementById('envelope-inner-sheet');
  const waxSeal = document.getElementById('wax-seal');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const letterReveal = document.getElementById('letter-reveal');
  const btnVerSorpresa = document.getElementById('btn-ver-sorpresa');
  const mainSite = document.getElementById('main-site');

  const proposalSwiperWrapper = document.getElementById('proposal-swiper-wrapper');
  const proposalGrid = document.getElementById('proposal-grid');
  const specialGrid = document.getElementById('special-grid');
  const funnyGrid = document.getElementById('funny-grid');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxLoveBtn = document.getElementById('lightbox-love-btn');

  let envelopeOpened = false;
  let siteRevealed = false;
  let introTl = null;
  let swiperInstance = null;

  const lightboxState = {
    items: [],
    index: 0,
    category: '',
  };

  /* ------------------------------------------------------------------------
     3. SAFELY INIT LUCIDE ICONS
  ------------------------------------------------------------------------ */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     4. VINTAGE CHILDHOOD CHRISTMAS MUSIC BOX & CELESTA ENGINE (INSTRUMENTAL)
        Pure acoustic-style synthesis: steel comb tine pluck, celesta octave,
        warm arpeggiated harp chords & cozy stereo living-room reverb.
  ------------------------------------------------------------------------ */
  let audioCtx = null;
  let masterMusicGain = null;
  let activeTrackGain = null;
  let reverbNode = null;
  let musicPlaying = false;
  let userPausedMusic = false;
  let schedulerTimer = null;
  let currentTrackIdx = 0;
  let currentEventIdx = 0;
  let nextEventTime = 0;

  const NOTE_SEMITONES = {
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
    'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
  };

  function noteToFreq(note) {
    if (!note || note === 'R') return 0;
    const m = /^([A-G](?:#|b)?)(-?\d)$/.exec(note);
    if (!m) return 0;
    const midi = (Number(m[2]) + 1) * 12 + NOTE_SEMITONES[m[1]];
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function createWarmRoomReverb(ctx) {
    const duration = 2.3;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.7);
        const white = (Math.random() * 2 - 1) * decay;
        // Soft low-pass smoothing for warm wooden-room resonance
        prev = prev * 0.72 + white * 0.28;
        data[i] = prev * 0.85;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();

      masterMusicGain = audioCtx.createGain();
      masterMusicGain.gain.setValueAtTime(0.68, audioCtx.currentTime);

      const dryGain = audioCtx.createGain();
      dryGain.gain.setValueAtTime(0.74, audioCtx.currentTime);

      const wetGain = audioCtx.createGain();
      wetGain.gain.setValueAtTime(0.42, audioCtx.currentTime);

      reverbNode = createWarmRoomReverb(audioCtx);

      masterMusicGain.connect(dryGain);
      masterMusicGain.connect(reverbNode);
      reverbNode.connect(wetGain);
      dryGain.connect(audioCtx.destination);
      wetGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getActiveBus() {
    const ctx = ensureAudioCtx();
    if (!ctx) return null;
    if (!activeTrackGain) {
      activeTrackGain = ctx.createGain();
      activeTrackGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      activeTrackGain.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 0.45);
      activeTrackGain.connect(masterMusicGain);
    }
    return activeTrackGain;
  }

  function fadeOutCurrentBus() {
    if (!audioCtx || !activeTrackGain) return;
    const oldBus = activeTrackGain;
    activeTrackGain = null;
    const now = audioCtx.currentTime;
    try {
      oldBus.gain.cancelScheduledValues(now);
      oldBus.gain.setValueAtTime(Math.max(oldBus.gain.value, 0.0001), now);
      oldBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      setTimeout(() => {
        try { oldBus.disconnect(); } catch (_) {}
      }, 320);
    } catch (_) {}
  }

  // Authentic Swiss Music-Box steel comb tine + celesta shimmer
  function playMusicBoxTine(freq, startTime, duration = 1.9, peak = 0.075, pan = 0.08, destBus = null) {
    const ctx = ensureAudioCtx();
    const bus = destBus || getActiveBus();
    if (!ctx || !bus || !freq) return;

    const ring = Math.max(duration * 1.45, 1.85);
    const noteOut = ctx.createGain();
    noteOut.gain.setValueAtTime(0.0001, startTime);
    noteOut.gain.linearRampToValueAtTime(peak, startTime + 0.007);
    noteOut.gain.exponentialRampToValueAtTime(peak * 0.42, startTime + 0.28);
    noteOut.gain.exponentialRampToValueAtTime(0.0001, startTime + ring);

    // Warm fundamental tine
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    // Sweet celesta octave partial
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.15, startTime);
    g2.gain.exponentialRampToValueAtTime(0.001, startTime + Math.min(ring * 0.6, 1.1));

    // Tiny mechanical pin-pluck metallic sparkle (decays in 80ms)
    const pluck = ctx.createOscillator();
    pluck.type = 'sine';
    pluck.frequency.setValueAtTime(freq * 5.41, startTime);
    const gPluck = ctx.createGain();
    gPluck.gain.setValueAtTime(0.048, startTime);
    gPluck.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.085);

    osc1.connect(noteOut);
    osc2.connect(g2);
    g2.connect(noteOut);
    pluck.connect(gPluck);
    gPluck.connect(noteOut);

    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(pan, startTime);
      noteOut.connect(panner);
      panner.connect(bus);
    } else {
      noteOut.connect(bus);
    }

    osc1.start(startTime);
    osc2.start(startTime);
    pluck.start(startTime);
    osc1.stop(startTime + ring + 0.04);
    osc2.stop(startTime + ring + 0.04);
    pluck.stop(startTime + 0.11);
  }

  // Warm rolled accompaniment chord voice (cradles the childhood music-box melody)
  function playWarmAccompaniment(notes, startTime, duration = 2.1, peak = 0.032, bus = null) {
    const ctx = ensureAudioCtx();
    const target = bus || getActiveBus();
    if (!ctx || !target || !notes || !notes.length) return;

    notes.forEach((n, idx) => {
      const freq = noteToFreq(n);
      if (!freq) return;
      const t = startTime + idx * 0.062; // Gentle human music-box arpeggio roll
      const ring = Math.max(duration * 1.25, 1.9);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const warmTri = ctx.createOscillator();
      warmTri.type = 'triangle';
      warmTri.frequency.setValueAtTime(freq, t);

      const triFilter = ctx.createBiquadFilter();
      triFilter.type = 'lowpass';
      triFilter.frequency.setValueAtTime(1400, t);

      const triGain = ctx.createGain();
      triGain.gain.setValueAtTime(0.22, t);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + 0.022);
      env.gain.exponentialRampToValueAtTime(0.0001, t + ring);

      osc.connect(env);
      warmTri.connect(triFilter);
      triFilter.connect(triGain);
      triGain.connect(env);
      env.connect(target);

      osc.start(t);
      warmTri.start(t);
      osc.stop(t + ring + 0.05);
      warmTri.stop(t + ring + 0.05);
    });
  }

  function playRevealChime() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    const notes = ['C5', 'E5', 'G5', 'C6', 'E6', 'G6'];
    notes.forEach((n, i) => {
      playMusicBoxTine(noteToFreq(n), now + i * 0.085, 1.4, 0.048, (i - 2.5) * 0.12, masterMusicGain);
    });
  }

  /* ------------------------------------------------------------------------
     4 CLASSIC CHILDHOOD CHRISTMAS INSTRUMENTAL PIECES
     Format per event: [melodyNote, beats, optionalChordArray, optionalSparkleNote]
  ------------------------------------------------------------------------ */
  const CHILDHOOD_CHRISTMAS_TRACKS = [
    {
      title: 'Noche de Paz',
      subtitle: 'Cajita Musical de Niñez',
      beatSec: 0.56, // Tender 3/4 Christmas Eve lullaby
      events: [
        // "Noche de paz, noche de amor..."
        ['G5', 1.5, ['C4', 'E4', 'G4']], ['A5', 0.5], ['G5', 1.0],
        ['E5', 3.0, ['C4', 'G4', 'C5'], 'C6'],
        ['G5', 1.5, ['C4', 'E4', 'G4']], ['A5', 0.5], ['G5', 1.0],
        ['E5', 3.0, ['C4', 'G4', 'C5'], 'G6'],
        // "Todo duerme en derredor..."
        ['D6', 2.0, ['G3', 'D4', 'B4']], ['D6', 1.0],
        ['B5', 3.0, ['G3', 'F4', 'G4'], 'D6'],
        ['C6', 2.0, ['C4', 'E4', 'G4']], ['C6', 1.0],
        ['G5', 3.0, ['C4', 'E4', 'C5'], 'E6'],
        // "Entre los astros que esparcen su luz..."
        ['A5', 2.0, ['F3', 'C4', 'A4']], ['A5', 1.0],
        ['C6', 1.5, ['F3', 'C4', 'F4']], ['B5', 0.5], ['A5', 1.0],
        ['G5', 1.5, ['C4', 'E4', 'G4']], ['A5', 0.5], ['G5', 1.0],
        ['E5', 3.0, ['C4', 'G4', 'C5'], 'C6'],
        // "Bella anunciando al niñito Jesús..."
        ['A5', 2.0, ['F3', 'C4', 'A4']], ['A5', 1.0],
        ['C6', 1.5, ['F3', 'C4', 'F4']], ['B5', 0.5], ['A5', 1.0],
        ['G5', 1.5, ['C4', 'E4', 'G4']], ['A5', 0.5], ['G5', 1.0],
        ['E5', 3.0, ['C4', 'G4', 'C5'], 'G6'],
        // "Brilla la estrella de paz..."
        ['D6', 2.0, ['G3', 'D4', 'B4']], ['D6', 1.0],
        ['F6', 1.5, ['G3', 'F4', 'B4']], ['D6', 0.5], ['B5', 1.0],
        ['C6', 3.0, ['C4', 'E4', 'G4'], 'G6'],
        ['E6', 3.0, ['A3', 'E4', 'C5'], 'A6'],
        // "Brilla la estrella de paz..."
        ['C6', 1.5, ['C4', 'G4', 'E5']], ['G5', 0.5], ['E5', 1.0],
        ['G5', 1.5, ['G3', 'D4', 'B4']], ['F5', 0.5], ['D5', 1.0],
        ['C5', 3.0, ['C4', 'G4', 'E5'], 'G5'],
        ['R', 2.2, ['C4', 'E4', 'C6'], 'E6'],
      ],
    },
    {
      title: 'Hada de Azúcar • Cascanueces',
      subtitle: 'Celesta Mágica de Cuento',
      beatSec: 0.28, // Iconic Tchaikovsky fairy-tale celesta
      events: [
        ['R', 1.0, ['E3', 'B3', 'G4']], ['G5', 0.5], ['E5', 0.5], ['G5', 1.0, ['E3', 'C4', 'A4']], ['F#5', 1.0],
        ['D#5', 0.5, ['E3', 'B3', 'G4']], ['E5', 0.5], ['D5', 1.0, ['E3', 'B3', 'G#4']], ['D5', 1.0], ['D5', 1.0],
        ['C#5', 1.0, ['E3', 'A3', 'G4']], ['C#5', 1.0], ['C#5', 1.0], ['C5', 1.0, ['E3', 'A3', 'F#4']],
        ['B4', 0.5, ['E3', 'B3', 'G4']], ['E5', 0.5], ['C5', 0.5], ['E5', 0.5], ['B4', 2.5, ['B3', 'F#4', 'A4'], 'B5'],

        ['R', 1.0, ['E3', 'B3', 'G4']], ['G5', 0.5], ['E5', 0.5], ['G5', 1.0, ['B3', 'F#4', 'A4']], ['F#5', 1.0],
        ['G#5', 0.5, ['E3', 'B3', 'G4']], ['A5', 0.5], ['G5', 1.0, ['C4', 'G4', 'C5']], ['G5', 1.0], ['G5', 1.0],
        ['F#5', 1.0, ['A3', 'E4', 'C5']], ['F#5', 1.0], ['F#5', 1.0], ['F5', 1.0, ['B3', 'F#4', 'D5']],
        ['E5', 0.5, ['E4', 'B4', 'G5']], ['A5', 0.5], ['F5', 0.5], ['A5', 0.5], ['E5', 2.5, ['E4', 'G4', 'B4'], 'E6'],

        // Magical twinkling celesta cascade
        ['E6', 0.5, ['E4', 'B4']], ['D#6', 0.5], ['D6', 0.5], ['C#6', 0.5],
        ['C6', 0.5, ['A3', 'E4']], ['B5', 0.5], ['A#5', 0.5], ['A5', 0.5],
        ['G5', 0.5, ['B3', 'F#4']], ['F#5', 0.5], ['E5', 1.0, ['E3', 'B3', 'G4']], ['B4', 1.0],
        ['E5', 3.0, ['E4', 'G4', 'B4'], 'E6'],
      ],
    },
    {
      title: 'Cascabeles de Nieve',
      subtitle: 'Cajita de Cristal',
      beatSec: 0.37, // Gentle nostalgic childhood Jingle Bells
      events: [
        ['E5', 1.0, ['C4', 'G4', 'C5']], ['E5', 1.0], ['E5', 2.0, null, 'C6'],
        ['E5', 1.0, ['C4', 'G4', 'C5']], ['E5', 1.0], ['E5', 2.0, null, 'G6'],
        ['E5', 1.0, ['C4', 'G4', 'E5']], ['G5', 1.0], ['C5', 1.5], ['D5', 0.5],
        ['E5', 4.0, ['C4', 'E4', 'G4'], 'C6'],

        ['F5', 1.0, ['F3', 'C4', 'A4']], ['F5', 1.0], ['F5', 1.5], ['F5', 0.5],
        ['F5', 1.0, ['C4', 'E4', 'G4']], ['E5', 1.0], ['E5', 1.0], ['E5', 0.5], ['E5', 0.5],
        ['E5', 1.0, ['D4', 'F#4', 'C5']], ['D5', 1.0], ['D5', 1.0], ['E5', 1.0],
        ['D5', 2.0, ['G3', 'D4', 'B4']], ['G5', 2.0, null, 'G6'],

        ['E5', 1.0, ['C4', 'G4', 'C5']], ['E5', 1.0], ['E5', 2.0, null, 'C6'],
        ['E5', 1.0, ['C4', 'G4', 'C5']], ['E5', 1.0], ['E5', 2.0, null, 'G6'],
        ['E5', 1.0, ['C4', 'G4', 'E5']], ['G5', 1.0], ['C5', 1.5], ['D5', 0.5],
        ['E5', 4.0, ['C4', 'E4', 'G4'], 'C6'],

        ['F5', 1.0, ['F3', 'C4', 'A4']], ['F5', 1.0], ['F5', 1.5], ['F5', 0.5],
        ['F5', 1.0, ['C4', 'E4', 'G4']], ['E5', 1.0], ['E5', 1.0], ['E5', 0.5], ['E5', 0.5],
        ['G5', 1.0, ['G3', 'D4', 'B4']], ['G5', 1.0], ['F5', 1.0], ['D5', 1.0],
        ['C5', 4.0, ['C4', 'G4', 'E5'], 'C6'],
      ],
    },
    {
      title: 'Vals de Nochebuena',
      subtitle: 'Cajita de Cuerda Clásica',
      beatSec: 0.44, // We Wish You a Merry Christmas 3/4 waltz
      events: [
        ['G5', 1.0],
        ['C6', 1.0, ['C4', 'E4', 'G4']], ['C6', 0.5], ['D6', 0.5], ['C6', 0.5], ['B5', 0.5],
        ['A5', 1.0, ['F3', 'C4', 'A4']], ['A5', 1.0], ['A5', 1.0],
        ['D6', 1.0, ['D4', 'F#4', 'C5']], ['D6', 0.5], ['E6', 0.5], ['D6', 0.5], ['C6', 0.5],
        ['B5', 1.0, ['G3', 'D4', 'B4']], ['G5', 1.0], ['G5', 1.0],
        ['E6', 1.0, ['E4', 'G#4', 'D5']], ['E6', 0.5], ['F6', 0.5], ['E6', 0.5], ['D6', 0.5],
        ['C6', 1.0, ['A3', 'E4', 'C5']], ['A5', 1.0], ['G5', 0.5], ['G5', 0.5],
        ['A5', 1.0, ['F3', 'D4', 'A4']], ['D6', 1.0, ['G3', 'D4', 'B4']], ['B5', 1.0],
        ['C6', 2.0, ['C4', 'E4', 'G4'], 'G6'], ['G5', 1.0],

        // Bridge
        ['C6', 1.0, ['C4', 'E4', 'G4']], ['C6', 1.0], ['C6', 1.0],
        ['B5', 2.0, ['G3', 'D4', 'G4']], ['B5', 1.0],
        ['C6', 1.0, ['A3', 'E4', 'C5']], ['B5', 1.0], ['A5', 1.0, ['D4', 'F#4', 'C5']],
        ['G5', 2.0, ['G3', 'D4', 'B4']], ['D6', 1.0],
        ['E6', 1.0, ['C4', 'E4', 'G4']], ['D6', 0.5], ['D6', 0.5], ['C6', 0.5], ['C6', 0.5],
        ['G6', 1.0, ['G3', 'E4', 'C5']], ['G5', 1.0], ['G5', 0.5], ['G5', 0.5],
        ['A5', 1.0, ['F3', 'D4', 'A4']], ['D6', 1.0, ['G3', 'D4', 'B4']], ['B5', 1.0],
        ['C6', 3.5, ['C4', 'G4', 'E5'], 'C7'],
      ],
    },
  ];

  function updateMusicUI() {
    const navBtn = document.getElementById('btn-toggle-music');
    const widget = document.getElementById('music-box-widget');
    const mbPlayBtn = document.getElementById('mb-play-btn');
    const mbStatus = document.getElementById('mb-status-label');
    const mbTitle = document.getElementById('mb-track-title');
    const track = CHILDHOOD_CHRISTMAS_TRACKS[currentTrackIdx];

    if (mbTitle && track) {
      mbTitle.textContent = track.title;
    }

    if (musicPlaying) {
      if (widget) widget.classList.add('is-playing');
      if (mbStatus && track) mbStatus.textContent = `🎵 ${track.subtitle}`;
      if (mbPlayBtn) mbPlayBtn.setAttribute('aria-pressed', 'true');
      if (navBtn) {
        navBtn.classList.add('active');
        navBtn.setAttribute('aria-pressed', 'true');
        navBtn.innerHTML = '<i data-lucide="volume-2"></i>';
      }
    } else {
      if (widget) widget.classList.remove('is-playing');
      if (mbStatus) {
        mbStatus.textContent = userPausedMusic ? 'Cajita en pausa • Toca para oír' : 'Toca para oír cajita navideña';
      }
      if (mbPlayBtn) mbPlayBtn.setAttribute('aria-pressed', 'false');
      if (navBtn) {
        navBtn.classList.remove('active');
        navBtn.setAttribute('aria-pressed', 'false');
        navBtn.innerHTML = '<i data-lucide="volume-x"></i>';
      }
    }
    refreshIcons();
  }

  function runMusicScheduler() {
    if (!musicPlaying) return;
    const ctx = ensureAudioCtx();
    if (!ctx || ctx.state !== 'running') return;

    const bus = getActiveBus();
    const lookaheadWindow = 0.32;

    while (nextEventTime < ctx.currentTime + lookaheadWindow) {
      const track = CHILDHOOD_CHRISTMAS_TRACKS[currentTrackIdx];
      const ev = track.events[currentEventIdx];
      const [melodyNote, beats, chord, sparkle] = ev;
      const durSec = beats * track.beatSec;

      if (melodyNote && melodyNote !== 'R') {
        const freq = noteToFreq(melodyNote);
        const humanVel = 0.064 + Math.random() * 0.012;
        playMusicBoxTine(freq, nextEventTime, durSec, humanVel, 0.1, bus);
      }
      if (chord && chord.length) {
        playWarmAccompaniment(chord, nextEventTime, Math.max(durSec, 1.5), 0.028, bus);
      }
      if (sparkle) {
        playMusicBoxTine(noteToFreq(sparkle), nextEventTime + durSec * 0.42, 1.5, 0.032, 0.24, bus);
      }

      nextEventTime += durSec;
      currentEventIdx++;

      // End of current classic melody -> gentle breath and flow into next nostalgic track
      if (currentEventIdx >= track.events.length) {
        currentEventIdx = 0;
        currentTrackIdx = (currentTrackIdx + 1) % CHILDHOOD_CHRISTMAS_TRACKS.length;
        nextEventTime += 1.15;
        window.setTimeout(updateMusicUI, 400);
      }
    }

    schedulerTimer = window.setTimeout(runMusicScheduler, 95);
  }

  function startChildhoodMusic(fromAutoGesture = false) {
    if (fromAutoGesture && userPausedMusic) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const launch = () => {
      if (musicPlaying) return;
      if (ctx.state !== 'running') return;
      musicPlaying = true;
      clearTimeout(schedulerTimer);
      getActiveBus();
      nextEventTime = ctx.currentTime + 0.08;
      updateMusicUI();
      runMusicScheduler();
    };

    if (ctx.state === 'running') {
      launch();
    } else {
      ctx.resume().then(launch).catch(() => {});
    }
  }

  function pauseChildhoodMusic() {
    musicPlaying = false;
    userPausedMusic = true;
    clearTimeout(schedulerTimer);
    fadeOutCurrentBus();
    updateMusicUI();
  }

  function toggleFestiveMusic() {
    if (musicPlaying) {
      pauseChildhoodMusic();
    } else {
      userPausedMusic = false;
      startChildhoodMusic(false);
    }
  }

  function nextChildhoodTrack() {
    clearTimeout(schedulerTimer);
    fadeOutCurrentBus();
    currentTrackIdx = (currentTrackIdx + 1) % CHILDHOOD_CHRISTMAS_TRACKS.length;
    currentEventIdx = 0;
    userPausedMusic = false;

    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const startNext = () => {
      musicPlaying = true;
      getActiveBus();
      nextEventTime = ctx.currentTime + 0.1;
      updateMusicUI();
      runMusicScheduler();
    };
    if (ctx.state === 'running') {
      startNext();
    } else {
      ctx.resume().then(startNext).catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     5. CONFETTI & FIREWORKS CELEBRATION HELPERS (canvas-confetti CDN)
  ------------------------------------------------------------------------ */
  const THEME_CONFETTI_COLORS = ['#E86A98', '#FFD7E6', '#C81D3A', '#E6C27A', '#FFFFFF', '#268C64'];

  function fireCelebrationConfetti(mode = 'surprise') {
    if (typeof window.confetti !== 'function') return;

    if (mode === 'surprise') {
      window.confetti({
        particleCount: 95,
        spread: 76,
        origin: { y: 0.6 },
        colors: THEME_CONFETTI_COLORS,
      });
      setTimeout(() => {
        window.confetti({
          particleCount: 55,
          angle: 60,
          spread: 58,
          origin: { x: 0.05, y: 0.72 },
          colors: THEME_CONFETTI_COLORS,
        });
        window.confetti({
          particleCount: 55,
          angle: 120,
          spread: 58,
          origin: { x: 0.95, y: 0.72 },
          colors: THEME_CONFETTI_COLORS,
        });
      }, 240);
    } else if (mode === 'fireworks') {
      const end = Date.now() + 2200;
      (function frame() {
        window.confetti({
          particleCount: 28,
          startVelocity: 34,
          spread: 360,
          ticks: 70,
          origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.42 },
          colors: ['#E6C27A', '#FFF0C4', '#E86A98', '#FFD7E6', '#D9264A'],
        });
        if (Date.now() < end) {
          setTimeout(frame, 360);
        }
      })();
    } else {
      // Party burst for Funny section
      window.confetti({
        particleCount: 110,
        spread: 110,
        startVelocity: 42,
        origin: { y: 0.62 },
        colors: ['#FF5D9E', '#FFD7E6', '#E6C27A', '#FFFFFF', '#C81D3A'],
      });
    }
  }

  function spawnFloatingHeart(x, y, symbol = '💖') {
    const el = document.createElement('span');
    el.className = 'floating-heart-burst';
    el.textContent = symbol;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  /* ------------------------------------------------------------------------
     6. FALLING SNOW & ROSE-GOLD SPARKLE CANVAS
  ------------------------------------------------------------------------ */
  const snowCanvas = document.getElementById('snow-canvas');
  const snowCtx = snowCanvas.getContext('2d');
  let snowEnabled = true;
  let flakes = [];

  function resizeSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    const targetCount = window.innerWidth < 640 ? 48 : 88;
    flakes = Array.from({ length: targetCount }, () => ({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: 1.1 + Math.random() * 2.9,
      vy: 0.45 + Math.random() * 1.15,
      vx: -0.35 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() < 0.24 ? 'rgba(255, 215, 230, 0.85)' : Math.random() < 0.14 ? 'rgba(255, 240, 196, 0.82)' : 'rgba(255, 255, 255, 0.82)',
    }));
  }

  function renderSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (snowEnabled) {
      for (const f of flakes) {
        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.35;

        if (f.y > snowCanvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width + 6) f.x = -6;
        if (f.x < -6) f.x = snowCanvas.width + 6;

        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = f.tint;
        snowCtx.fill();
      }
    }
    requestAnimationFrame(renderSnow);
  }

  /* ------------------------------------------------------------------------
     7. INTRO ANIMATED ENVELOPE & LETTER CHOREOGRAPHY (GSAP)
  ------------------------------------------------------------------------ */
  function openAnimatedLetter() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    startChildhoodMusic(true);

    const hasGSAP = typeof window.gsap !== 'undefined';

    if (!hasGSAP) {
      envelopeScene.style.display = 'none';
      letterReveal.classList.add('is-active');
      letterReveal.style.opacity = '1';
      letterReveal.setAttribute('aria-hidden', 'false');
      return;
    }

    if (introTl) introTl.kill();
    const tl = window.gsap.timeline({ defaults: { ease: 'power3.inOut' } });
    introTl = tl;

    tl.to(openEnvelopeBtn, { opacity: 0, y: 10, duration: 0.28 })
      .to(waxSeal, { scale: 1.25, opacity: 0, rotate: 24, duration: 0.42 }, '<0.05')
      .to(envelopeFlap, { rotateX: -180, duration: 0.72, ease: 'power2.inOut' }, '-=0.15')
      .set(envelopeFlap, { zIndex: 1 })
      .to(envelopeInnerSheet, { yPercent: -52, scale: 1.06, duration: 0.68, ease: 'back.out(1.25)' }, '-=0.22')
      .to(envelopeScene, {
        opacity: 0,
        scale: 0.9,
        y: -24,
        duration: 0.45,
        onComplete: () => {
          envelopeScene.style.display = 'none';
          letterReveal.classList.add('is-active');
          letterReveal.setAttribute('aria-hidden', 'false');
        },
      })
      .fromTo(
        letterReveal,
        { opacity: 0, y: 38, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', clearProps: 'transform' }
      )
      .fromTo(
        '.letter-photo-frame',
        { opacity: 0, y: 24, rotate: -5 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.7, ease: 'back.out(1.3)', clearProps: 'transform,opacity' },
        '-=0.45'
      )
      .fromTo(
        '.letter-message-col > *',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, stagger: 0.09, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' },
        '-=0.5'
      );
  }

  function revealMainWebsite() {
    startChildhoodMusic(true);
    startSurpriseCinema();
  }

  /* ------------------------------------------------------------------------
     7B. FULLSCREEN BLACK TRIBUTE -> 5-4-3-2-1 COUNTDOWN -> VIDEO (abuelos.mp4)
  ------------------------------------------------------------------------ */
  const surpriseCinema = document.getElementById('surprise-cinema');
  const cinemaHeartsLayer = document.getElementById('cinema-hearts-layer');
  const cinemaMessageStage = document.getElementById('cinema-message-stage');
  const cinemaMsgProgress = document.getElementById('cinema-msg-progress');
  const cinemaCountdownStage = document.getElementById('cinema-countdown-stage');
  const countdownNumberEl = document.getElementById('countdown-number');
  const countdownRingEl = document.getElementById('countdown-progress-ring');
  const cinemaVideoStage = document.getElementById('cinema-video-stage');
  const surpriseVideo = document.getElementById('surprise-video');
  const cinemaVideoFallback = document.getElementById('cinema-video-play-fallback');
  const cinemaVideoProgressFill = document.getElementById('cinema-video-progress-fill');
  const cinemaVideoMuteBtn = document.getElementById('cinema-video-mute-btn');
  const cinemaSkipBtn = document.getElementById('cinema-skip-btn');

  let cinemaRunning = false;
  let cinemaWasMusicPlaying = false;
  let cinemaTimers = [];

  function clearCinemaTimers() {
    cinemaTimers.forEach((id) => clearTimeout(id));
    cinemaTimers = [];
  }

  function populateCinemaHearts() {
    if (!cinemaHeartsLayer) return;
    cinemaHeartsLayer.innerHTML = '';
    const symbols = ['💖', '♥', '💕', '💗', '✨'];
    const total = window.innerWidth < 640 ? 18 : 28;
    for (let i = 0; i < total; i++) {
      const span = document.createElement('span');
      span.className = 'cinema-floating-heart';
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${4 + Math.random() * 92}%`;
      span.style.fontSize = `${1.05 + Math.random() * 1.45}rem`;
      span.style.setProperty('--dur', `${5.2 + Math.random() * 4.5}s`);
      span.style.setProperty('--delay', `${(Math.random() * 4.2).toFixed(2)}s`);
      span.style.setProperty('--drift', `${Math.round(Math.random() * 64 - 32)}px`);
      cinemaHeartsLayer.appendChild(span);
    }
  }

  function resetCinemaStages() {
    [cinemaMessageStage, cinemaCountdownStage, cinemaVideoStage].forEach((stage) => {
      if (!stage) return;
      stage.classList.remove('is-active');
      stage.setAttribute('aria-hidden', 'true');
      stage.style.opacity = '';
    });
    if (cinemaMsgProgress) cinemaMsgProgress.style.width = '0%';
    if (cinemaVideoProgressFill) cinemaVideoProgressFill.style.width = '0%';
    if (cinemaVideoFallback) cinemaVideoFallback.hidden = true;
    if (surpriseVideo) {
      try {
        surpriseVideo.pause();
        surpriseVideo.currentTime = 0;
        surpriseVideo.muted = false;
      } catch (_) {}
    }
    if (cinemaVideoMuteBtn) {
      cinemaVideoMuteBtn.innerHTML = '<i data-lucide="volume-2"></i>';
    }
    refreshIcons();
  }

  function startSurpriseCinema() {
    if (cinemaRunning || !surpriseCinema) return;
    cinemaRunning = true;
    clearCinemaTimers();
    resetCinemaStages();
    populateCinemaHearts();

    // Show pure black fullscreen overlay immediately
    surpriseCinema.classList.add('is-active');
    surpriseCinema.setAttribute('aria-hidden', 'false');
    cinemaMessageStage.classList.add('is-active');
    cinemaMessageStage.setAttribute('aria-hidden', 'false');

    const hasGSAP = typeof window.gsap !== 'undefined';

    if (hasGSAP) {
      window.gsap.fromTo(
        surpriseCinema,
        { opacity: 0 },
        { opacity: 1, duration: 0.75, ease: 'power2.inOut' }
      );
      window.gsap.fromTo(
        ['.cinema-heart-emblem', '#cinema-msg-line-1', '#cinema-msg-line-2'],
        { opacity: 0, y: 26, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.95, stagger: 0.55, ease: 'power3.out', delay: 0.35 }
      );
      window.gsap.fromTo(
        cinemaMsgProgress,
        { width: '0%' },
        { width: '100%', duration: 6.2, ease: 'none', delay: 0.6 }
      );
    } else if (cinemaMsgProgress) {
      cinemaMsgProgress.style.width = '100%';
    }

    // Also hide the letter card behind the black screen cleanly
    const hideIntro = () => introStage.classList.add('is-hidden');
    cinemaTimers.push(window.setTimeout(hideIntro, 760));

    // After reading tribute (~6.8s), transition into 5-4-3-2-1 countdown
    cinemaTimers.push(window.setTimeout(startCinemaCountdown, 6800));
  }

  function startCinemaCountdown() {
    if (!cinemaRunning) return;
    const CIRC = 2 * Math.PI * 80; // ~502.65
    const goCountdown = () => {
      cinemaMessageStage.classList.remove('is-active');
      cinemaMessageStage.setAttribute('aria-hidden', 'true');
      cinemaCountdownStage.classList.add('is-active');
      cinemaCountdownStage.setAttribute('aria-hidden', 'false');

      let count = 5;
      const runStep = () => {
        if (!cinemaRunning) return;
        if (count <= 0) {
          startSurpriseVideo();
          return;
        }

        if (countdownNumberEl) {
          countdownNumberEl.textContent = String(count);
        }

        // Subtle warm chime tick on each countdown second
        const tickNotes = { 5: 'G5', 4: 'A5', 3: 'B5', 2: 'C6', 1: 'E6' };
        if (musicPlaying || audioCtx) {
          playMusicBoxTine(noteToFreq(tickNotes[count] || 'G5'), ensureAudioCtx().currentTime + 0.02, 0.75, 0.045, 0, masterMusicGain);
        }

        if (typeof window.gsap !== 'undefined') {
          window.gsap.fromTo(
            countdownNumberEl,
            { scale: 1.55, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' }
          );
          if (countdownRingEl) {
            const fromOffset = CIRC * (1 - count / 5);
            const toOffset = CIRC * (1 - (count - 1) / 5);
            window.gsap.fromTo(
              countdownRingEl,
              { strokeDashoffset: fromOffset },
              { strokeDashoffset: toOffset, duration: 0.96, ease: 'linear' }
            );
          }
        }

        count -= 1;
        cinemaTimers.push(window.setTimeout(runStep, 1000));
      };

      runStep();
    };

    if (typeof window.gsap !== 'undefined') {
      window.gsap.to(cinemaMessageStage, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: goCountdown,
      });
    } else {
      goCountdown();
    }
  }

  function startSurpriseVideo() {
    if (!cinemaRunning) return;

    // Fade out music box so the video audio plays clearly
    cinemaWasMusicPlaying = musicPlaying;
    if (musicPlaying) {
      musicPlaying = false;
      clearTimeout(schedulerTimer);
      fadeOutCurrentBus();
    }

    const showVideo = () => {
      cinemaCountdownStage.classList.remove('is-active');
      cinemaCountdownStage.setAttribute('aria-hidden', 'true');
      cinemaVideoStage.classList.add('is-active');
      cinemaVideoStage.setAttribute('aria-hidden', 'false');
      if (cinemaHeartsLayer) cinemaHeartsLayer.style.opacity = '0';

      if (!surpriseVideo) {
        finishSurpriseCinema();
        return;
      }

      surpriseVideo.currentTime = 0;
      const playPromise = surpriseVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay with audio was blocked, show clear play button
          if (cinemaVideoFallback) cinemaVideoFallback.hidden = false;
        });
      }
    };

    if (typeof window.gsap !== 'undefined') {
      window.gsap.to(cinemaCountdownStage, {
        opacity: 0,
        scale: 1.08,
        duration: 0.5,
        ease: 'power2.in',
        onComplete: showVideo,
      });
      window.gsap.fromTo(cinemaVideoStage, { opacity: 0 }, { opacity: 1, duration: 0.65, delay: 0.45 });
    } else {
      showVideo();
    }
  }

  function finishSurpriseCinema() {
    if (!cinemaRunning) return;
    cinemaRunning = false;
    clearCinemaTimers();

    if (surpriseVideo) {
      try { surpriseVideo.pause(); } catch (_) {}
    }

    // Prepare main site underneath
    const isFirst = !siteRevealed;
    siteRevealed = true;
    document.body.classList.remove('intro-locked');
    introStage.classList.add('is-hidden');
    mainSite.classList.add('is-revealed');
    mainSite.setAttribute('aria-hidden', 'false');

    const cleanup = () => {
      surpriseCinema.classList.remove('is-active');
      surpriseCinema.setAttribute('aria-hidden', 'true');
      if (cinemaHeartsLayer) cinemaHeartsLayer.style.opacity = '';
      resetCinemaStages();
      initMainExperience(isFirst);

      // Resume childhood music box & launch celebration!
      if (cinemaWasMusicPlaying || !userPausedMusic) {
        userPausedMusic = false;
        startChildhoodMusic(false);
      }
      playRevealChime();
      fireCelebrationConfetti('surprise');
    };

    if (typeof window.gsap !== 'undefined') {
      window.gsap.to(surpriseCinema, {
        opacity: 0,
        duration: 0.75,
        ease: 'power3.inOut',
        onComplete: cleanup,
      });
    } else {
      cleanup();
    }
  }

  function replayIntroLetter() {
    if (introTl) introTl.kill();
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.body.classList.add('intro-locked');
    introStage.classList.remove('is-hidden');
    envelopeOpened = false;

    // Reset envelope state cleanly (stays closed until the user clicks on it)
    envelopeScene.style.display = 'flex';
    letterReveal.classList.remove('is-active');
    letterReveal.setAttribute('aria-hidden', 'true');

    if (typeof window.gsap !== 'undefined') {
      window.gsap.set(introStage, { opacity: 1, scale: 1 });
      window.gsap.set(envelopeScene, { opacity: 1, scale: 1, y: 0 });
      window.gsap.set(openEnvelopeBtn, { opacity: 1, y: 0 });
      window.gsap.set(waxSeal, { scale: 1, opacity: 1, rotate: 0 });
      window.gsap.set(envelopeFlap, { rotateX: 0, zIndex: 5 });
      window.gsap.set(envelopeInnerSheet, { yPercent: 0, scale: 1 });
      window.gsap.set(letterReveal, { opacity: 0, y: 30, scale: 0.94 });
      window.gsap.from(envelopeWrapper, { scale: 0.88, opacity: 0, duration: 0.65, ease: 'back.out(1.4)' });
    }
  }

  /* ------------------------------------------------------------------------
     8. RENDER ALL 3 SEPARATED GALLERIES
  ------------------------------------------------------------------------ */
  function renderProposalSection() {
    // 1) Highlight 3D Coverflow Swiper
    const highlights = PROPOSAL_PHOTOS.map((p, idx) => ({ ...p, originalIndex: idx })).filter((p) => p.highlight);
    proposalSwiperWrapper.innerHTML = highlights
      .map(
        (photo) => `
        <div class="swiper-slide" data-proposal-index="${photo.originalIndex}">
          <div class="swiper-card-media">
            <img src="${photo.src}" alt="${photo.title}" style="object-position: ${photo.focal || 'center 35%'}" loading="eager" decoding="async" />
          </div>
          <div class="swiper-card-caption">
            <div>
              <h4>${photo.title}</h4>
              <p>${photo.desc}</p>
            </div>
            <span class="swiper-zoom-badge" aria-hidden="true">
              <i data-lucide="maximize-2"></i>
            </span>
          </div>
        </div>`
      )
      .join('');

    // 2) Full 24-Photo Masonry Grid
    renderProposalGrid('all');
  }

  function renderProposalGrid(filter) {
    const indexed = PROPOSAL_PHOTOS.map((item, idx) => ({ ...item, idx }));
    const filtered = filter === 'all' ? indexed : indexed.filter((item) => item.group === filter);

    proposalGrid.innerHTML = filtered
      .map((photo, displayPos) => {
        const num = String(photo.idx + 1).padStart(2, '0');
        return `
          <article class="proposal-card" data-proposal-index="${photo.idx}" tabindex="0" role="button" aria-label="Ver foto ${num}: ${photo.title}">
            <div class="proposal-card-media" style="aspect-ratio: ${photo.w} / ${photo.h}">
              <span class="proposal-number-stamp">${num}</span>
              <img
                src="${photo.src}"
                width="${photo.w}"
                height="${photo.h}"
                alt="${photo.title}"
                loading="${displayPos < 6 ? 'eager' : 'lazy'}"
                decoding="async"
              />
            </div>
            <div class="proposal-card-overlay">
              <div>
                <h4>${photo.title}</h4>
                <p>${photo.desc}</p>
              </div>
              <span class="proposal-expand-icon" aria-hidden="true">
                <i data-lucide="expand"></i>
              </span>
            </div>
          </article>`;
      })
      .join('');

    // Attach smooth image load fade-in
    proposalGrid.querySelectorAll('.proposal-card-media img').forEach((img) => {
      const markLoaded = () => img.parentElement.classList.add('is-loaded');
      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markLoaded, { once: true });
      }
    });

    // Attach click/Enter to open Lightbox scoped to La Pedida (all 24 photos)
    proposalGrid.querySelectorAll('.proposal-card').forEach((card) => {
      const open = () => {
        const idx = Number(card.dataset.proposalIndex);
        openLightbox(PROPOSAL_PHOTOS, idx, 'La Pedida');
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    refreshIcons();

    if (typeof window.gsap !== 'undefined' && siteRevealed) {
      window.gsap.fromTo(
        proposalGrid.querySelectorAll('.proposal-card'),
        { opacity: 0, y: 26, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' }
      );
      if (window.ScrollTrigger) {
        requestAnimationFrame(() => window.ScrollTrigger.refresh());
      }
    }
  }

  function renderSpecialSection() {
    specialGrid.innerHTML = SPECIAL_PHOTOS.map(
      (item, idx) => `
      <article class="special-spread reveal-up ${idx % 2 === 1 ? 'is-reversed' : ''}">
        <div class="special-photo-col">
          <div class="special-frame-card" data-special-index="${idx}" role="button" tabindex="0" aria-label="Ampliar: ${item.title}">
            <span class="washi-tape" aria-hidden="true"></span>
            <div class="special-img-box" style="aspect-ratio: ${item.w} / ${item.h}">
              <img src="${item.src}" width="${item.w}" height="${item.h}" alt="${item.title}" loading="lazy" decoding="async" />
            </div>
            <div class="special-frame-footer">
              <span>${item.scriptLabel}</span>
              <span class="special-zoom-hint"><i data-lucide="zoom-in"></i> Ver grande</span>
            </div>
          </div>
        </div>

        <div class="special-story-col">
          <span class="special-chapter-badge">
            <i data-lucide="heart"></i> ${item.badge}
          </span>
          <h3>${item.title}</h3>
          <p class="special-story-text">${item.desc}</p>
          <blockquote class="special-quote-card">${item.quote}</blockquote>
          <div class="special-actions-row">
            <button type="button" class="btn-heart-memory" data-love-memory="${idx}">
              <i data-lucide="heart"></i>
              <span>Guardar en el corazón</span>
            </button>
            <button type="button" class="btn-open-special" data-special-index="${idx}">
              <i data-lucide="maximize-2"></i>
              <span>Ver fotografía completa</span>
            </button>
          </div>
        </div>
      </article>`
    ).join('');

    specialGrid.querySelectorAll('[data-special-index]').forEach((el) => {
      const open = () => {
        const idx = Number(el.dataset.specialIndex);
        openLightbox(SPECIAL_PHOTOS, idx, 'Momentos Especiales');
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    specialGrid.querySelectorAll('[data-love-memory]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        btn.classList.toggle('is-loved');
        const label = btn.querySelector('span');
        if (btn.classList.contains('is-loved')) {
          label.textContent = '¡Guardado en el corazón!';
          for (let i = 0; i < 5; i++) {
            setTimeout(() => {
              spawnFloatingHeart(
                e.clientX + (Math.random() * 54 - 27),
                e.clientY + (Math.random() * 20 - 10),
                i % 2 === 0 ? '💖' : '✨'
              );
            }, i * 85);
          }
        } else {
          label.textContent = 'Guardar en el corazón';
        }
      });
    });
  }

  function renderFunnySection() {
    funnyGrid.innerHTML = FUNNY_PHOTOS.map(
      (item, idx) => `
      <article class="funny-polaroid ${item.tiltClass} reveal-up" data-funny-index="${idx}" role="button" tabindex="0" aria-label="Ver foto divertida: ${item.scriptTitle}">
        <span class="funny-sticker">${item.sticker}</span>
        <div class="funny-img-frame">
          <img src="${item.src}" alt="${item.scriptTitle}" loading="lazy" decoding="async" />
          <div class="funny-speech-bubble">${item.bubble}</div>
        </div>
        <div class="funny-caption-box">
          <h3>${item.scriptTitle}</h3>
          <p>${item.desc}</p>
        </div>
      </article>`
    ).join('');

    funnyGrid.querySelectorAll('.funny-polaroid').forEach((card) => {
      const open = () => {
        const idx = Number(card.dataset.funnyIndex);
        const mapped = FUNNY_PHOTOS.map((f) => ({
          src: f.src,
          title: f.scriptTitle,
          desc: f.desc,
        }));
        openLightbox(mapped, idx, 'Momentos Divertidos');
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. SWIPER 3D COVERFLOW & SCROLL ANIMATIONS (Initialized on Reveal)
  ------------------------------------------------------------------------ */
  let animationsInitialized = false;

  function initMainExperience(firstReveal) {
    if (!swiperInstance && typeof window.Swiper !== 'undefined') {
      swiperInstance = new window.Swiper('#proposal-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        speed: 650,
        autoplay: {
          delay: 4200,
          disableOnInteraction: true,
        },
        coverflowEffect: {
          rotate: 22,
          stretch: 0,
          depth: 160,
          modifier: 1,
          slideShadows: true,
        },
        pagination: {
          el: '.proposal-swiper .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.proposal-swiper .swiper-button-next',
          prevEl: '.proposal-swiper .swiper-button-prev',
        },
      });

      // Clicking any Swiper slide opens Lightbox on that exact photo
      proposalSwiperWrapper.addEventListener('click', (e) => {
        const slide = e.target.closest('.swiper-slide');
        if (!slide) return;
        const idx = Number(slide.dataset.proposalIndex);
        if (!Number.isNaN(idx)) {
          openLightbox(PROPOSAL_PHOTOS, idx, 'La Pedida');
        }
      });
    } else if (swiperInstance) {
      swiperInstance.update();
    }

    if (typeof window.gsap === 'undefined') return;

    // Hero dramatic entrance
    if (firstReveal) {
      window.gsap.from('.hero-anim', {
        opacity: 0,
        y: 34,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }

    if (animationsInitialized) {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      return;
    }
    animationsInitialized = true;

    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      document.querySelectorAll('.reveal-up').forEach((el) => {
        window.gsap.from(el, {
          opacity: 0,
          y: 42,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Highlight active navbar link per visible section
      const sectionIds = ['inicio', 'pedida', 'especiales', 'divertidas', 'navidad'];
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        window.ScrollTrigger.create({
          trigger: sec,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveNav(id),
          onEnterBack: () => setActiveNav(id),
        });
      });

      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
  }

  /* Interactive 3D magnetic tilt on Special Scrapbook & Funny Polaroid cards */
  function attachMagneticTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.special-frame-card, .funny-polaroid').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* Subtle festive rose-gold cursor stardust on desktop */
  function attachCursorSparkles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let lastTime = 0;
    const colors = ['#F6A5C2', '#FFE6A1', '#FFD7E6', '#E86A98'];
    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastTime < 55) return;
      lastTime = now;
      const dot = document.createElement('span');
      dot.className = 'cursor-sparkle';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      dot.style.boxShadow = `0 0 10px ${dot.style.background}`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 820);
    }, { passive: true });
  }

  function setActiveNav(sectionId) {
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  /* ------------------------------------------------------------------------
     10. FULLSCREEN LIGHTBOX LOGIC
  ------------------------------------------------------------------------ */
  function openLightbox(items, startIndex, category) {
    lightboxState.items = items;
    lightboxState.index = startIndex;
    lightboxState.category = category;
    updateLightboxSlide();

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof window.gsap !== 'undefined') {
      window.gsap.fromTo(
        '.lightbox-stage',
        { opacity: 0, scale: 0.93 },
        { opacity: 1, scale: 1, duration: 0.32, ease: 'power2.out' }
      );
    }
  }

  function updateLightboxSlide() {
    const current = lightboxState.items[lightboxState.index];
    if (!current) return;

    lightboxImg.src = current.src;
    lightboxImg.alt = current.title;
    lightboxTitle.textContent = current.title;
    lightboxDesc.textContent = current.desc;
    lightboxCategory.textContent = lightboxState.category;
    lightboxCounter.textContent = `${lightboxState.index + 1} / ${lightboxState.items.length}`;
    lightboxLoveBtn.classList.remove('is-loved');
  }

  function stepLightbox(delta) {
    const total = lightboxState.items.length;
    if (!total) return;
    lightboxState.index = (lightboxState.index + delta + total) % total;
    updateLightboxSlide();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (!document.body.classList.contains('intro-locked')) {
      document.body.style.overflow = '';
    }
  }

  /* ------------------------------------------------------------------------
     11. WIRE UP ALL EVENTS & INITIAL BOOTSTRAP
  ------------------------------------------------------------------------ */
  function bindEvents() {
    // Open envelope early on click / keyboard
    envelopeScene.addEventListener('click', openAnimatedLetter);
    envelopeScene.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAnimatedLetter();
      }
    });
    openEnvelopeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openAnimatedLetter();
    });

    // "Ver sorpresa" launches the black tribute -> countdown -> fullscreen video sequence!
    btnVerSorpresa.addEventListener('click', revealMainWebsite);

    // Surprise Cinema video events
    if (surpriseVideo) {
      surpriseVideo.addEventListener('ended', finishSurpriseCinema);
      surpriseVideo.addEventListener('timeupdate', () => {
        if (!surpriseVideo.duration || !cinemaVideoProgressFill) return;
        const pct = Math.min(100, (surpriseVideo.currentTime / surpriseVideo.duration) * 100);
        cinemaVideoProgressFill.style.width = `${pct}%`;
      });
    }
    if (cinemaVideoFallback) {
      cinemaVideoFallback.addEventListener('click', () => {
        if (!surpriseVideo) return;
        surpriseVideo.play().then(() => {
          cinemaVideoFallback.hidden = true;
        }).catch(() => {});
      });
    }
    if (cinemaVideoMuteBtn && surpriseVideo) {
      cinemaVideoMuteBtn.addEventListener('click', () => {
        surpriseVideo.muted = !surpriseVideo.muted;
        cinemaVideoMuteBtn.innerHTML = surpriseVideo.muted
          ? '<i data-lucide="volume-x"></i>'
          : '<i data-lucide="volume-2"></i>';
        refreshIcons();
      });
    }
    if (cinemaSkipBtn) {
      cinemaSkipBtn.addEventListener('click', finishSurpriseCinema);
    }

    // Replay intro letter buttons
    document.getElementById('btn-replay-letter').addEventListener('click', replayIntroLetter);
    document.getElementById('btn-finale-letter').addEventListener('click', replayIntroLetter);

    // Audio & Snow toggles + Childhood Music-Box Widget
    document.getElementById('btn-toggle-music').addEventListener('click', toggleFestiveMusic);
    document.getElementById('mb-play-btn').addEventListener('click', toggleFestiveMusic);
    document.getElementById('mb-info-trigger').addEventListener('click', toggleFestiveMusic);
    document.getElementById('mb-info-trigger').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFestiveMusic();
      }
    });
    document.getElementById('mb-next-btn').addEventListener('click', nextChildhoodTrack);

    // Unlock & immediately start childhood music box on very first interaction if browser blocked autoplay
    const unlockOnFirstGesture = (e) => {
      if (e.target && e.target.closest && e.target.closest('#music-box-widget, #btn-toggle-music')) {
        return;
      }
      startChildhoodMusic(true);
      if (musicPlaying) {
        document.removeEventListener('pointerdown', unlockOnFirstGesture);
        document.removeEventListener('click', unlockOnFirstGesture);
        document.removeEventListener('touchstart', unlockOnFirstGesture);
        document.removeEventListener('keydown', unlockOnFirstGesture);
      }
    };
    document.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    document.addEventListener('click', unlockOnFirstGesture, { passive: true });
    document.addEventListener('touchstart', unlockOnFirstGesture, { passive: true });
    document.addEventListener('keydown', unlockOnFirstGesture);
    const snowBtn = document.getElementById('btn-toggle-snow');
    snowBtn.addEventListener('click', () => {
      snowEnabled = !snowEnabled;
      snowBtn.classList.toggle('active', snowEnabled);
      snowBtn.setAttribute('aria-pressed', String(snowEnabled));
    });

    // Mobile nav drawer
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileDrawer = document.getElementById('mobile-drawer');
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });

    // Proposal filter tabs
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((p) => {
          p.classList.remove('active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-selected', 'true');
        renderProposalGrid(pill.dataset.filter);
      });
    });

    // Celebration & Party buttons
    document.getElementById('btn-hero-celebrate').addEventListener('click', () => {
      playRevealChime();
      fireCelebrationConfetti('surprise');
    });

    document.getElementById('btn-funny-confetti').addEventListener('click', () => {
      fireCelebrationConfetti('party');
    });

    document.getElementById('btn-funny-shuffle').addEventListener('click', () => {
      const cards = funnyGrid.querySelectorAll('.funny-polaroid');
      if (typeof window.gsap !== 'undefined') {
        window.gsap.fromTo(
          cards,
          { rotate: (i) => (i === 0 ? -9 : 9), y: -14 },
          { rotate: (i) => (i === 0 ? -2.8 : 2.8), y: (i) => (i === 0 ? 0 : 22), duration: 0.75, ease: 'elastic.out(1, 0.45)' }
        );
      }
      fireCelebrationConfetti('party');
    });

    document.getElementById('btn-finale-fireworks').addEventListener('click', () => {
      playRevealChime();
      fireCelebrationConfetti('fireworks');
    });

    // Lightbox controls
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));

    lightboxLoveBtn.addEventListener('click', (e) => {
      lightboxLoveBtn.classList.toggle('is-loved');
      if (lightboxLoveBtn.classList.contains('is-loved')) {
        spawnFloatingHeart(e.clientX, e.clientY, '💖');
        spawnFloatingHeart(e.clientX - 24, e.clientY + 8, '💍');
        spawnFloatingHeart(e.clientX + 24, e.clientY + 6, '✨');
      }
    });

    // Keyboard & touch swipe support for Lightbox
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 48) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    }, { passive: true });

    window.addEventListener('resize', resizeSnow);
  }

  function init() {
    resizeSnow();
    renderSnow();

    renderProposalSection();
    renderSpecialSection();
    renderFunnySection();
    attachMagneticTilt();
    attachCursorSparkles();
    bindEvents();
    updateMusicUI();
    startChildhoodMusic(true);
    refreshIcons();

    // Gentle entrance for the envelope — stays closed until the user clicks on it
    if (typeof window.gsap !== 'undefined') {
      window.gsap.from(envelopeWrapper, {
        opacity: 0,
        scale: 0.84,
        y: 34,
        duration: 0.85,
        ease: 'back.out(1.4)',
      });
    }

    // Also attempt autoplay once page finishes loading
    window.addEventListener('load', () => startChildhoodMusic(true), { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
