import { Howl, Howler } from 'howler';
import { saveManager } from './SaveManager.js';

function encodeWavDataUri(samples, sampleRate = 22050) {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return 'data:audio/wav;base64,' + btoa(binary);
}

function synthTone(duration, fn, sampleRate = 22050) {
  const len = Math.floor(duration * sampleRate);
  const arr = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    arr[i] = fn(t, duration, i);
  }
  return encodeWavDataUri(arr, sampleRate);
}

function buildAmbientLoop(notes, baseFreq, shimmerFreq, duration = 6.4) {
  const sr = 22050;
  const len = Math.floor(duration * sr);
  const arr = new Float32Array(len);
  const stepDur = duration / notes.length;

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const stepIdx = Math.min(notes.length - 1, Math.floor(t / stepDur));
    const localT = t - stepIdx * stepDur;
    const freq = notes[stepIdx];
    const env = Math.sin((Math.PI * Math.min(localT, stepDur)) / stepDur);
    const pad =
      Math.sin(2 * Math.PI * baseFreq * t) * 0.14 +
      Math.sin(2 * Math.PI * shimmerFreq * t) * 0.06;
    const melody =
      (Math.sin(2 * Math.PI * freq * t) * 0.22 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.06) *
      Math.exp(-localT * 2.2) *
      env;

    const fade = Math.min(1, t / 0.15, (duration - t) / 0.15);
    arr[i] = (pad + melody) * fade * 0.65;
  }
  return encodeWavDataUri(arr, sr);
}

class AudioManager {
  constructor() {
    this.initialized = false;
    this.unlocked = false;
    this.sfx = {};
    this.music = {};
    this.currentMusicKey = null;
    this.adPaused = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    this.sfx.jump = new Howl({
      src: [synthTone(0.16, (t, d) => Math.sin(2 * Math.PI * (260 + t * 900) * t) * (1 - t / d) * 0.35)]
    });
    this.sfx.doubleJump = new Howl({
      src: [synthTone(0.2, (t, d) => Math.sin(2 * Math.PI * (420 + t * 1100) * t) * (1 - t / d) * 0.35)]
    });
    this.sfx.land = new Howl({
      src: [synthTone(0.1, (t, d) => (Math.random() * 2 - 1) * Math.exp(-t * 35) * 0.28 + Math.sin(2 * Math.PI * 110 * t) * (1 - t / d) * 0.25)]
    });
    this.sfx.step = new Howl({
      src: [synthTone(0.06, (t, d) => (Math.random() * 2 - 1) * Math.exp(-t * 55) * 0.14)]
    });
    this.sfx.fold = new Howl({
      src: [synthTone(0.22, (t, d) => {
        const crisp = (Math.random() * 2 - 1) * Math.exp(-Math.abs(t - 0.08) * 32) * 0.25;
        const chime = Math.sin(2 * Math.PI * (380 + t * 700) * t) * (1 - t / d) * 0.28;
        return crisp + chime;
      })]
    });
    this.sfx.shard = new Howl({
      src: [synthTone(0.38, (t, d) => {
        const f = t < 0.12 ? 660 : t < 0.24 ? 880 : 1320;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 5) * 0.38;
      })]
    });
    this.sfx.switch = new Howl({
      src: [synthTone(0.24, (t, d) => Math.sin(2 * Math.PI * (t < 0.1 ? 330 : 495) * t) * (1 - t / d) * 0.35)]
    });
    this.sfx.break = new Howl({
      src: [synthTone(0.26, (t, d) => (Math.random() * 2 - 1) * Math.exp(-t * 14) * 0.45)]
    });
    this.sfx.checkpoint = new Howl({
      src: [synthTone(0.45, (t, d) => {
        const f = t < 0.15 ? 523.25 : t < 0.3 ? 659.25 : 783.99;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 3.5) * 0.35;
      })]
    });
    this.sfx.victory = new Howl({
      src: [synthTone(0.75, (t, d) => {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        const idx = Math.min(3, Math.floor(t / 0.17));
        return Math.sin(2 * Math.PI * notes[idx] * t) * (1 - t / d) * 0.38;
      })]
    });
    this.sfx.hurt = new Howl({
      src: [synthTone(0.28, (t, d) => Math.sin(2 * Math.PI * (220 - t * 380) * t) * (1 - t / d) * 0.4)]
    });
    this.sfx.ui = new Howl({
      src: [synthTone(0.08, (t, d) => Math.sin(2 * Math.PI * 720 * t) * Math.exp(-t * 35) * 0.25)]
    });
    this.sfx.flap = new Howl({
      src: [synthTone(0.14, (t, d) => (Math.random() * 2 - 1) * Math.sin((Math.PI * t) / d) * 0.22)]
    });
    this.sfx.pageTurn = new Howl({
      src: [synthTone(0.45, (t, d) => (Math.random() * 2 - 1) * Math.sin((Math.PI * t) / d) * 0.28 + Math.sin(2 * Math.PI * (340 + t * 420) * t) * (1 - t / d) * 0.22)]
    });

    this.music.music_forest = new Howl({
      src: [buildAmbientLoop([261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63], 130.81, 196.0, 6.4)],
      loop: true
    });
    this.music.music_cave = new Howl({
      src: [buildAmbientLoop([220.0, 261.63, 329.63, 493.88, 392.0, 329.63, 246.94, 293.66], 110.0, 164.81, 6.4)],
      loop: true
    });
    this.music.music_sky = new Howl({
      src: [buildAmbientLoop([293.66, 369.99, 440.0, 587.33, 523.25, 440.0, 392.0, 440.0], 146.83, 220.0, 6.4)],
      loop: true
    });
    this.music.music_clockwork = new Howl({
      src: [buildAmbientLoop([196.0, 246.94, 293.66, 246.94, 220.0, 293.66, 329.63, 246.94], 98.0, 146.83, 6.4)],
      loop: true
    });
    this.music.music_mirror = new Howl({
      src: [buildAmbientLoop([329.63, 415.3, 493.88, 659.25, 554.37, 493.88, 415.3, 369.99], 164.81, 246.94, 6.4)],
      loop: true
    });
    this.music.music_abyss = new Howl({
      src: [buildAmbientLoop([174.61, 207.65, 261.63, 233.08, 196.0, 233.08, 174.61, 155.56], 87.31, 130.81, 6.4)],
      loop: true
    });
    this.music.music_fractured = new Howl({
      src: [buildAmbientLoop([246.94, 369.99, 311.13, 493.88, 415.3, 277.18, 369.99, 246.94], 123.47, 185.0, 6.4)],
      loop: true
    });
    this.music.music_temple = new Howl({
      src: [buildAmbientLoop([220.0, 261.63, 277.18, 329.63, 277.18, 261.63, 220.0, 196.0], 110.0, 164.81, 6.4)],
      loop: true
    });
    this.music.music_cosmic = new Howl({
      src: [buildAmbientLoop([293.66, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 349.23], 146.83, 220.0, 6.4)],
      loop: true
    });
    this.music.music_final = new Howl({
      src: [buildAmbientLoop([329.63, 440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 440.0], 164.81, 261.63, 6.4)],
      loop: true
    });

    this.applySettings();
  }

  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    this.init();
    if (Howler.ctx && Howler.ctx.state === 'suspended') {
      Howler.ctx.resume().catch(() => {});
    }
    if (this.currentMusicKey && this.music[this.currentMusicKey]) {
      const track = this.music[this.currentMusicKey];
      if (!track.playing()) track.play();
    }
  }

  applySettings() {
    const s = saveManager.getSettings();
    Howler.mute(Boolean(s.muted || this.adPaused));
    Howler.volume(s.masterVolume);

    for (const key of Object.keys(this.sfx)) {
      this.sfx[key].volume(s.sfxVolume);
    }
    for (const key of Object.keys(this.music)) {
      this.music[key].volume(s.musicVolume);
    }
  }

  setAdPaused(paused) {
    this.adPaused = paused;
    this.applySettings();
  }

  playSfx(name) {
    if (!this.unlocked) return;
    this.init();
    const sound = this.sfx[name];
    if (sound) sound.play();
  }

  playMusic(key) {
    this.init();
    if (this.currentMusicKey === key) {
      if (this.unlocked && this.music[key] && !this.music[key].playing()) {
        this.music[key].play();
      }
      return;
    }

    if (this.currentMusicKey && this.music[this.currentMusicKey]) {
      this.music[this.currentMusicKey].stop();
    }
    this.currentMusicKey = key;
    if (this.unlocked && this.music[key]) {
      this.music[key].play();
    }
  }

  stopMusic() {
    if (this.currentMusicKey && this.music[this.currentMusicKey]) {
      this.music[this.currentMusicKey].stop();
    }
    this.currentMusicKey = null;
  }
}

export const audioManager = new AudioManager();
