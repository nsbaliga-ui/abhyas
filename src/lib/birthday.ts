import { getState } from './store';

/** Birthday details are typed in by a parent in Settings and stay on this device only. */
export function birthdayInfo(now = new Date()) {
  const { birthdayDate, birthdayName } = getState().settings;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthdayDate);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const isToday = now.getMonth() + 1 === mo && now.getDate() === d;
  const born = new Date(y, mo - 1, d);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const age = now.getFullYear() - y - (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d) ? 1 : 0);
  const days = Math.round((start.getTime() - born.getTime()) / 86_400_000);
  return { isToday, name: birthdayName.trim(), age: age > 0 && age < 100 ? age : null, days: days > 0 ? days : null, year: now.getFullYear() };
}

export const openBirthday = () => window.dispatchEvent(new Event('abhyas:birthday'));

let ctx: AudioContext | null = null;

/** "Happy Birthday to You" (public domain), played on a tap. */
export function playBirthdaySong() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    return;
  }
  const G4 = 392, A4 = 440, B4 = 494, C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784;
  const beat = 0.42;
  const tune: [number, number][] = [
    [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
    [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
    [G4, 0.75], [G4, 0.25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2],
    [F5, 0.75], [F5, 0.25], [E5, 1], [C5, 1], [D5, 1], [C5, 3],
  ];
  let t = ctx.currentTime + 0.05;
  for (const [f, len] of tune) {
    const dur = len * beat;
    for (const [mult, vol, type] of [[1, 0.16, 'triangle'], [2, 0.03, 'sine']] as const) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.95);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur);
    }
    t += dur;
  }
}

/** A happy little "whoosh" when a candle is blown out. */
export function puff() {
  try {
    ctx ??= new AudioContext();
    const len = 0.25;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    g.gain.value = 0.12;
    src.buffer = buf;
    src.connect(g).connect(ctx.destination);
    src.start();
  } catch {
    /* no sound is fine */
  }
}
