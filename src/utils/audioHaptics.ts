// Web Audio API, Velvet Acoustic Studio Voice & Haptics Utility

export type VoiceGender = 'male' | 'female';
export type VoiceMode = 'tajweed' | 'arabic' | 'narration';
export type SpeechLang = 'ar' | 'bn' | 'en' | 'ur';

export interface PlayVoiceOptions {
  mode?: VoiceMode;
  lang?: SpeechLang;
  rate?: number;
  ambientWarmth?: boolean;
}

export interface PlayMayabiVoiceParams extends PlayVoiceOptions {
  text: string;
  gender?: VoiceGender;
  onEnd?: () => void;
}

class SoundAndHapticEngine {
  private audioCtx: AudioContext | null = null;

  public getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  public unlockAudioSync() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {}
  }

  // Play realistic organic wooden tasbeeh bead click
  playBeadClick() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.045);
    } catch {
      // Audio not supported or blocked
    }
  }

  playTap() {
    this.playBeadClick();
  }

  // Play a soft uplifting chime when milestone/target is reached (e.g. 33, 99)
  playTargetChime() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 chord

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.18, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.52);
      });
    } catch {
      // Audio context error
    }
  }

  playMilestone() {
    this.playTargetChime();
  }

  playReset() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(250, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.11);
    } catch {}
  }

  // Trigger haptic vibration on mobile
  triggerVibration(type: 'tap' | 'decrement' | 'target' | 'reset' = 'tap') {
    if (typeof navigator === 'undefined' || !navigator.vibrate) return;

    try {
      switch (type) {
        case 'tap':
          navigator.vibrate(25);
          break;
        case 'decrement':
          navigator.vibrate(40);
          break;
        case 'target':
          navigator.vibrate([40, 50, 40, 50, 90]);
          break;
        case 'reset':
          navigator.vibrate([30, 40, 30]);
          break;
      }
    } catch {}
  }

  vibrate(pattern: number | number[]) {
    if (typeof navigator === 'undefined' || !navigator.vibrate) return;
    try {
      navigator.vibrate(pattern);
    } catch {}
  }
}

export const soundHaptics = new SoundAndHapticEngine();

// ============================================================================
// PREFERRED VOICE GENDER SYNC
// ============================================================================
let preferredVoiceGender: VoiceGender | null = null;

export function setPreferredVoiceGender(gender: VoiceGender) {
  const normalized: VoiceGender = gender === 'female' ? 'female' : 'male';
  preferredVoiceGender = normalized;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('noor_zikr_settings');
      const parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === 'object') {
        parsed.voiceGender = normalized;
        window.localStorage.setItem('noor_zikr_settings', JSON.stringify(parsed));
      }
    } catch {}
  }
}

export function getPreferredVoiceGender(): VoiceGender {
  if (preferredVoiceGender) return preferredVoiceGender;
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('noor_zikr_settings');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.voiceGender === 'female') return 'female';
        if (parsed?.voiceGender === 'male') return 'male';
      }
    } catch {}
  }
  return 'male';
}

// ============================================================================
// ARABIC LETTER & TAJWEED PRONUNCIATION CLARITY MAP
// ============================================================================
const BARE_ARABIC_LETTER_NAMES: Record<string, string> = {
  'ا': 'أَلِفْ',
  'أ': 'أَلِفْ هَمْزَة',
  'إ': 'إِ هَمْزَة',
  'آ': 'آ مَدَّة',
  'ء': 'هَمْزَة',
  'ب': 'بَاءْ',
  'ت': 'تَاءْ',
  'ث': 'ثَاءْ',
  'ج': 'جِيمْ',
  'ح': 'حَاءْ',
  'خ': 'خَاءْ',
  'د': 'دَالْ',
  'ذ': 'ذَالْ',
  'ر': 'رَاءْ',
  'ز': 'زَايْ',
  'س': 'سِينْ',
  'ش': 'شِينْ',
  'ص': 'صَادْ',
  'ض': 'ضَادْ',
  'ط': 'طَاءْ',
  'ظ': 'ظَاءْ',
  'ع': 'عَيْنْ',
  'غ': 'غَيْنْ',
  'ف': 'فَاءْ',
  'ق': 'قَافْ',
  'ك': 'كَافْ',
  'ل': 'لَامْ',
  'م': 'مِيمْ',
  'ن': 'نُونْ',
  'ه': 'هَاءْ',
  'ة': 'تَاءْ مَرْبُوطَة',
  'و': 'وَاوْ',
  'ي': 'يَاءْ',
  'ى': 'أَلِفْ مَقْصُورَة',
};

const ARABIC_VOWEL_MARK_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;

export function prepareTtsText(rawText: string, lang: SpeechLang): string {
  const normalized = rawText
    .replace(/[\n\r\t]+/g, ' ')
    .replace(/[\u06D6-\u06DC\u06DD\u06DE\u06E9\uFD3E\uFD3F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized || lang !== 'ar') return normalized;

  // Single bare Arabic letter without harakat -> expand to full classical letter name
  if (BARE_ARABIC_LETTER_NAMES[normalized] && !ARABIC_VOWEL_MARK_REGEX.test(normalized)) {
    return BARE_ARABIC_LETTER_NAMES[normalized];
  }

  // Comma or space separated sequence of bare Arabic letters (e.g., "ب ، ت ، ث")
  const tokens = normalized.split(/\s*[،,]\s*|\s+/).filter(Boolean);
  if (
    tokens.length > 1 &&
    tokens.length <= 16 &&
    tokens.every((tk) => Boolean(BARE_ARABIC_LETTER_NAMES[tk]) && !ARABIC_VOWEL_MARK_REGEX.test(tk))
  ) {
    return tokens.map((tk) => BARE_ARABIC_LETTER_NAMES[tk]).join('، ');
  }

  return normalized;
}

// ============================================================================
// BROWSER SPEECH SYNTHESIS FALLBACK (CLEAN & NATURAL PITCH)
// ============================================================================
let cachedSystemVoices: SpeechSynthesisVoice[] = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    cachedSystemVoices = window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      cachedSystemVoices = window.speechSynthesis.getVoices();
    };
  } catch {}
}

function getSystemVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  if (!cachedSystemVoices || cachedSystemVoices.length === 0) {
    cachedSystemVoices = window.speechSynthesis.getVoices();
  }
  return cachedSystemVoices || [];
}

function isFemaleVoice(v: SpeechSynthesisVoice): boolean {
  const n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase();
  return (
    n.includes('female') ||
    n.includes('#female') ||
    n.includes('zariyah') ||
    n.includes('laila') ||
    n.includes('salma') ||
    n.includes('zeina') ||
    n.includes('mariam') ||
    n.includes('maryam') ||
    n.includes('hoda') ||
    n.includes('fatima') ||
    n.includes('amina') ||
    n.includes('noura') ||
    n.includes('rana') ||
    n.includes('lana') ||
    n.includes('zahra') ||
    n.includes('ayesha') ||
    n.includes('tanishaa') ||
    n.includes('nabanita') ||
    n.includes('zira') ||
    n.includes('samantha') ||
    n.includes('victoria') ||
    n.includes('karen') ||
    n.includes('aria') ||
    n.includes('jenny')
  );
}

function isMaleVoice(v: SpeechSynthesisVoice): boolean {
  const n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase();
  return (
    n.includes('male') ||
    n.includes('#male') ||
    n.includes('shakir') ||
    n.includes('hamed') ||
    n.includes('maged') ||
    n.includes('majed') ||
    n.includes('tarik') ||
    n.includes('tariq') ||
    n.includes('naif') ||
    n.includes('youssef') ||
    n.includes('hamza') ||
    n.includes('hany') ||
    n.includes('faisal') ||
    n.includes('omar') ||
    n.includes('bassel') ||
    n.includes('pradeep') ||
    n.includes('bashkar') ||
    n.includes('standard-b') ||
    n.includes('standard-c') ||
    n.includes('standard-d') ||
    n.includes('wavenet-b') ||
    n.includes('wavenet-c') ||
    n.includes('wavenet-d') ||
    n.includes('neural2-b') ||
    n.includes('neural2-c') ||
    n.includes('neural2-d') ||
    n.includes('david') ||
    n.includes('george') ||
    n.includes('daniel') ||
    n.includes('guy')
  );
}

function voiceQualityScore(v: SpeechSynthesisVoice): number {
  const n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase();
  let score = 0;
  if (n.includes('natural') || n.includes('neural') || n.includes('online')) score += 40;
  if (n.includes('google') || n.includes('microsoft') || n.includes('apple')) score += 20;
  if (n.includes('enhanced') || n.includes('premium') || n.includes('studio')) score += 25;
  if (v.localService === false) score += 10;
  return score;
}

function pickBestSystemVoice(lang: SpeechLang, gender: VoiceGender): SpeechSynthesisVoice | null {
  const voices = getSystemVoices();
  if (!voices.length) return null;

  const langMatches = voices.filter((v) => {
    const l = (v.lang || '').toLowerCase();
    if (lang === 'ar') return l.startsWith('ar');
    if (lang === 'bn') return l.startsWith('bn');
    if (lang === 'ur') return l.startsWith('ur');
    return l.startsWith('en');
  });

  if (langMatches.length === 0) return null;

  const ranked = [...langMatches].sort((a, b) => voiceQualityScore(b) - voiceQualityScore(a));
  if (gender === 'female') {
    return (
      ranked.find((v) => isFemaleVoice(v)) ||
      ranked.find((v) => !isMaleVoice(v)) ||
      null
    );
  }
  return (
    ranked.find((v) => isMaleVoice(v) && !isFemaleVoice(v)) ||
    ranked.find((v) => !isFemaleVoice(v)) ||
    null
  );
}

function speakViaWebSpeech(
  text: string,
  lang: SpeechLang,
  gender: VoiceGender,
  mode: VoiceMode,
  customRate?: number
): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'bn' ? 'bn-BD' : lang === 'ur' ? 'ur-PK' : lang === 'en' ? 'en-US' : 'ar-SA';

      const pickedVoice = pickBestSystemVoice(lang, gender);
      if (pickedVoice) {
        utterance.voice = pickedVoice;
      }

      // Distinct strong pitch separation for male vs female
      if (gender === 'female') {
        utterance.pitch = 1.35;
        utterance.rate = customRate ?? (mode === 'tajweed' ? 0.82 : lang === 'ar' ? 0.88 : 0.94);
      } else {
        utterance.pitch = 0.65;
        utterance.rate = customRate ?? (mode === 'tajweed' ? 0.76 : lang === 'ar' ? 0.82 : 0.88);
      }

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve();
      };
      utterance.onend = done;
      utterance.onerror = done;

      window.speechSynthesis.speak(utterance);
    } catch {
      resolve();
    }
  });
}

// ============================================================================
// STUDIO NEURAL TTS + VELVET SANCTUARY ACOUSTIC ENGINE
// ============================================================================
const CLIENT_WAV_CACHE_LIMIT = 160;
const clientWavCache = new Map<string, ArrayBuffer>();

let activePlaybackToken = 0;
let activeFetchController: AbortController | null = null;
let activeAudioSource: AudioBufferSourceNode | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeHtmlAudioUrl: string | null = null;
let activeAudioCleanupTimeout: ReturnType<typeof setTimeout> | null = null;
let activePlaybackDoneCb: (() => void) | undefined;
let cachedSanctuaryImpulse: AudioBuffer | null = null;
let cachedImpulseSampleRate = 0;

function getSanctuaryImpulseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedSanctuaryImpulse && cachedImpulseSampleRate === ctx.sampleRate) {
    return cachedSanctuaryImpulse;
  }
  const durationSec = 0.62;
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Smooth exponential decay with gentle soft attack so consonants stay crisp
      const fadeIn = Math.min(1, i / (ctx.sampleRate * 0.015));
      const envelope = fadeIn * Math.pow(1 - t, 2.75);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28; // warm low-pass damped reflection
      channelData[i] = lp * envelope * 0.65;
    }
  }

  cachedSanctuaryImpulse = impulse;
  cachedImpulseSampleRate = ctx.sampleRate;
  return impulse;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function storeWavCache(key: string, buffer: ArrayBuffer) {
  if (clientWavCache.size >= CLIENT_WAV_CACHE_LIMIT) {
    const oldest = clientWavCache.keys().next().value;
    if (oldest) clientWavCache.delete(oldest);
  }
  clientWavCache.set(key, buffer);
}

export function stopAllVoicePlayback() {
  activePlaybackToken += 1;

  if (activeFetchController) {
    try {
      activeFetchController.abort();
    } catch {}
    activeFetchController = null;
  }

  if (activeAudioSource) {
    try {
      activeAudioSource.onended = null;
      activeAudioSource.stop();
      activeAudioSource.disconnect();
    } catch {}
    activeAudioSource = null;
  }

  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.src = '';
    } catch {}
    activeHtmlAudio = null;
  }

  if (activeHtmlAudioUrl) {
    try {
      URL.revokeObjectURL(activeHtmlAudioUrl);
    } catch {}
    activeHtmlAudioUrl = null;
  }

  if (activeAudioCleanupTimeout) {
    clearTimeout(activeAudioCleanupTimeout);
    activeAudioCleanupTimeout = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }

  if (activePlaybackDoneCb) {
    const cb = activePlaybackDoneCb;
    activePlaybackDoneCb = undefined;
    try {
      cb();
    } catch {}
  }
}

const inFlightTtsRequests = new Map<string, Promise<ArrayBuffer | null>>();

function requestNeuralTtsOnce(
  cacheKey: string,
  text: string,
  gender: VoiceGender,
  lang: SpeechLang,
  mode: VoiceMode
): Promise<ArrayBuffer | null> {
  const existing = inFlightTtsRequests.get(cacheKey);
  if (existing) return existing;

  const task = (async (): Promise<ArrayBuffer | null> => {
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 16000);

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, gender, lang, mode }),
        signal: timeoutController.signal,
      });

      if (!res.ok) return null;
      const data = (await res.json()) as { audioBase64?: string };
      if (!data?.audioBase64) return null;

      const wavBuffer = base64ToArrayBuffer(data.audioBase64);
      storeWavCache(cacheKey, wavBuffer);
      return wavBuffer;
    } catch {
      return null;
    } finally {
      clearTimeout(timeoutId);
      inFlightTtsRequests.delete(cacheKey);
    }
  })();

  inFlightTtsRequests.set(cacheKey, task);
  return task;
}

async function fetchNeuralTtsBuffer(
  text: string,
  gender: VoiceGender,
  lang: SpeechLang,
  mode: VoiceMode,
  signal: AbortSignal
): Promise<ArrayBuffer | null> {
  const cacheKey = `v3::${gender}::${lang}::${mode}::${text}`;
  const cached = clientWavCache.get(cacheKey);
  if (cached) return cached;
  if (signal.aborted) return null;

  return await new Promise<ArrayBuffer | null>((resolve) => {
    let settled = false;
    const finish = (buf: ArrayBuffer | null) => {
      if (settled) return;
      settled = true;
      signal.removeEventListener('abort', onAbort);
      resolve(buf);
    };
    const onAbort = () => finish(null);
    signal.addEventListener('abort', onAbort, { once: true });

    void requestNeuralTtsOnce(cacheKey, text, gender, lang, mode).then((buf) => finish(buf));
  });
}

export function prewarmArabicVoice(
  text: string,
  gender: VoiceGender = 'male',
  options?: { lang?: SpeechLang; mode?: VoiceMode }
) {
  if (typeof window === 'undefined') return;
  const lang: SpeechLang = options?.lang || 'ar';
  const mode: VoiceMode = options?.mode || 'tajweed';
  const preparedText = prepareTtsText(text, lang);
  if (!preparedText) return;
  const cacheKey = `v3::${gender}::${lang}::${mode}::${preparedText}`;
  if (clientWavCache.has(cacheKey) || inFlightTtsRequests.has(cacheKey)) return;
  void requestNeuralTtsOnce(cacheKey, preparedText, gender, lang, mode);
}

async function playWavViaHtmlAudio(
  wavBuffer: ArrayBuffer,
  rate: number | undefined,
  token: number
): Promise<boolean> {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return false;
  try {
    const blob = new Blob([wavBuffer], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    if (token !== activePlaybackToken) {
      URL.revokeObjectURL(url);
      return true;
    }

    return await new Promise<boolean>((resolve) => {
      const audio = new Audio(url);
      if (rate && rate >= 0.7 && rate <= 1.35) {
        audio.playbackRate = rate;
      }
      activeHtmlAudio = audio;
      activeHtmlAudioUrl = url;

      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (activeHtmlAudio === audio) activeHtmlAudio = null;
        if (activeHtmlAudioUrl === url) activeHtmlAudioUrl = null;
        try {
          URL.revokeObjectURL(url);
        } catch {}
        resolve(ok);
      };

      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      audio.play().catch(() => done(false));
    });
  } catch {
    return false;
  }
}

async function playBufferThroughVelvetChain(
  wavBuffer: ArrayBuffer,
  gender: VoiceGender,
  rate: number | undefined,
  ambientWarmth: boolean,
  token: number
): Promise<boolean> {
  const ctx = soundHaptics.getAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === 'suspended') {
      await Promise.race([
        ctx.resume().catch(() => {}),
        new Promise<void>((r) => setTimeout(r, 400)),
      ]);
    }
    if (ctx.state !== 'running') {
      return false;
    }
    const decoded = await ctx.decodeAudioData(wavBuffer.slice(0));
    if (token !== activePlaybackToken) return true;

    return await new Promise<boolean>((resolve) => {
      const source = ctx.createBufferSource();
      source.buffer = decoded;
      if (rate && rate >= 0.7 && rate <= 1.35) {
        source.playbackRate.value = rate;
      }

      // 1. Warm Chest Low-Shelf EQ
      const warmthEq = ctx.createBiquadFilter();
      warmthEq.type = 'lowshelf';
      warmthEq.frequency.value = gender === 'female' ? 245 : 155;
      warmthEq.gain.value = gender === 'female' ? 1.2 : 3.4;

      // 2. Crisp Makhraj Clarity Presence EQ
      const clarityEq = ctx.createBiquadFilter();
      clarityEq.type = 'peaking';
      clarityEq.frequency.value = gender === 'female' ? 3200 : 2500;
      clarityEq.Q.value = 0.95;
      clarityEq.gain.value = 1.9;

      // 3. Smooth Studio Master Limiter
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 12;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.16;

      source.connect(warmthEq);
      warmthEq.connect(clarityEq);

      if (ambientWarmth) {
        const dryGain = ctx.createGain();
        dryGain.gain.value = 0.94;

        const wetGain = ctx.createGain();
        wetGain.gain.value = 0.13;

        const reverbTone = ctx.createBiquadFilter();
        reverbTone.type = 'lowpass';
        reverbTone.frequency.value = 2700;

        const convolver = ctx.createConvolver();
        convolver.buffer = getSanctuaryImpulseBuffer(ctx);

        clarityEq.connect(dryGain);
        dryGain.connect(compressor);

        clarityEq.connect(convolver);
        convolver.connect(reverbTone);
        reverbTone.connect(wetGain);
        wetGain.connect(compressor);
      } else {
        clarityEq.connect(compressor);
      }

      compressor.connect(ctx.destination);

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (activeAudioSource === source) activeAudioSource = null;
        if (activeAudioCleanupTimeout) {
          clearTimeout(activeAudioCleanupTimeout);
          activeAudioCleanupTimeout = null;
        }
        resolve(true);
      };

      source.onended = finish;
      activeAudioSource = source;
      const expectedMs = Math.ceil((decoded.duration / (source.playbackRate.value || 1)) * 1000) + 600;
      activeAudioCleanupTimeout = setTimeout(finish, expectedMs);

      source.start(0);
    });
  } catch {
    return false;
  }
}

function splitSpeechChunks(text: string, maxChunkLen = 480): string[] {
  if (text.length <= maxChunkLen) return [text];
  const sentences = text.split(/(?<=[।.!?؟،,])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if (!s) continue;
    if ((current + ' ' + s).trim().length <= maxChunkLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxChunkLen) {
        current = s;
      } else {
        // Hard wrap overly long unpunctuated chunk on spaces
        const words = s.split(/\s+/);
        let part = '';
        for (const w of words) {
          if ((part + ' ' + w).trim().length <= maxChunkLen) {
            part = (part + ' ' + w).trim();
          } else {
            if (part) chunks.push(part);
            part = w;
          }
        }
        current = part;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks.length ? chunks : [text.slice(0, maxChunkLen)];
}

export function playMayabiVoice({
  text,
  gender,
  lang = 'ar',
  mode = 'arabic',
  rate,
  ambientWarmth = true,
  onEnd,
}: PlayMayabiVoiceParams) {
  if (typeof window === 'undefined') return;

  stopAllVoicePlayback();
  soundHaptics.unlockAudioSync();

  const effectiveGender: VoiceGender = gender || getPreferredVoiceGender();
  const preparedText = prepareTtsText(text, lang);
  if (!preparedText) {
    onEnd?.();
    return;
  }

  const myToken = activePlaybackToken;
  activePlaybackDoneCb = onEnd;
  const controller = new AbortController();
  activeFetchController = controller;

  const chunks = splitSpeechChunks(preparedText, 480);

  void (async () => {
    try {
      for (let idx = 0; idx < chunks.length; idx++) {
        if (myToken !== activePlaybackToken) return;
        const chunkText = chunks[idx];

        let wavBuffer = await fetchNeuralTtsBuffer(
          chunkText,
          effectiveGender,
          lang,
          mode,
          controller.signal
        );
        if (!wavBuffer && myToken === activePlaybackToken && !controller.signal.aborted) {
          wavBuffer = await fetchNeuralTtsBuffer(
            chunkText,
            effectiveGender,
            lang,
            mode,
            controller.signal
          );
        }
        if (myToken !== activePlaybackToken) return;

        let playedViaNeural = false;
        if (wavBuffer) {
          playedViaNeural = await playBufferThroughVelvetChain(
            wavBuffer,
            effectiveGender,
            rate,
            ambientWarmth,
            myToken
          );
          if (!playedViaNeural && myToken === activePlaybackToken) {
            playedViaNeural = await playWavViaHtmlAudio(wavBuffer, rate, myToken);
          }
        }

        if (myToken !== activePlaybackToken) return;

        if (!playedViaNeural) {
          await speakViaWebSpeech(chunkText, lang, effectiveGender, mode, rate);
        }
      }
    } finally {
      if (myToken === activePlaybackToken) {
        if (activeFetchController === controller) {
          activeFetchController = null;
        }
        const cb = activePlaybackDoneCb;
        activePlaybackDoneCb = undefined;
        cb?.();
      }
    }
  })();
}

// High-fidelity Arabic Recitation Utility supporting Male (পুরুষ কণ্ঠ) and Female (নারী কণ্ঠ)
export function playArabicVoice(
  text: string,
  gender?: VoiceGender,
  onEnd?: () => void,
  options?: PlayVoiceOptions
) {
  playMayabiVoice({
    text,
    gender: gender || getPreferredVoiceGender(),
    lang: options?.lang || 'ar',
    mode: options?.mode || 'arabic',
    rate: options?.rate,
    ambientWarmth: options?.ambientWarmth ?? true,
    onEnd,
  });
}

export function speakArabicMaleVoice(text: string, onEnd?: () => void) {
  playArabicVoice(text, 'male', onEnd);
}
