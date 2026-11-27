// Unbiased CSPRNG helpers using crypto.getRandomValues

export function randomFloat(): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] / 4294967296;
}

export function randomInt(min: number, max: number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  const range = hi - lo + 1;
  const maxValid = Math.floor(4294967296 / range) * range;
  const arr = new Uint32Array(1);
  let val = 0;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= maxValid);
  return lo + (val % range);
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickOne<T>(items: T[]): T | undefined {
  if (!items.length) return undefined;
  return items[randomInt(0, items.length - 1)];
}

export function playTone(freq: number, durationMs = 60, type: OscillatorType = 'triangle', volume = 0.06): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = (window as any).__spAudioCtx || new AudioCtx();
    (window as any).__spAudioCtx = ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playWinChime(): void {
  playTone(523.25, 90, 'sine', 0.07);
  setTimeout(() => playTone(659.25, 90, 'sine', 0.07), 80);
  setTimeout(() => playTone(783.99, 180, 'sine', 0.08), 160);
}

export function launchConfetti(container: HTMLElement | null): void {
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#5341cd', '#006b55', '#f0bf63', '#6c5ce7', '#4bddb7', '#ba1a1a'];
  const canvas = document.createElement('canvas');
  canvas.width = container.clientWidth || 400;
  canvas.height = container.clientHeight || 300;
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:25;';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  const particles = Array.from({ length: 42 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: (randomFloat() - 0.5) * 10,
    vy: (randomFloat() - 0.85) * 9,
    size: 5 + randomFloat() * 5,
    color: colors[randomInt(0, colors.length - 1)],
    life: 55 + randomInt(0, 20),
  }));
  let frame = 0;
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.life -= 1;
      ctx.globalAlpha = Math.max(0, p.life / 70);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.65);
    }
    frame += 1;
    if (alive && frame < 90) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  };
  requestAnimationFrame(tick);
}
