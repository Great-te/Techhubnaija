let animationFrame = 0;
let canvas: HTMLCanvasElement | null = null;
let context: CanvasRenderingContext2D | null = null;
let originalIcon = "/favicon.svg";
let running = false;
let startedAt = 0;
let lastIconUpdate = 0;

function getIconLink(): HTMLLinkElement | null {
  return document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
}

function drawFrame(timestamp: number) {
  if (!running || !canvas || !context) return;

  const elapsed = timestamp - startedAt;
  context.clearRect(0, 0, 64, 64);
  context.lineWidth = 8;
  context.lineCap = "round";
  context.strokeStyle = "#263449";
  context.beginPath();
  context.arc(32, 32, 23, 0, Math.PI * 2);
  context.stroke();

  const start = -(elapsed / 650) * Math.PI * 2;
  context.strokeStyle = "#22d3ee";
  context.beginPath();
  context.arc(32, 32, 23, start, start + Math.PI * 1.35);
  context.stroke();

  context.strokeStyle = "#3b82f6";
  context.lineWidth = 4;
  context.beginPath();
  context.arc(32, 32, 13, -start * 0.7, -start * 0.7 + Math.PI * 0.7);
  context.stroke();

  // Updating a favicon on every animation frame is wasteful and often
  // throttled by browsers. Ten updates per second is smoother and lighter.
  if (timestamp - lastIconUpdate >= 100) {
    const link = getIconLink();
    if (link) link.href = canvas.toDataURL("image/png");
    lastIconUpdate = timestamp;
  }

  animationFrame = requestAnimationFrame(drawFrame);
}

export function startTabSpinner() {
  if (typeof document === "undefined" || running) return;

  const link = getIconLink();
  if (link) originalIcon = link.getAttribute("href") || "/favicon.svg";

  canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  context = canvas.getContext("2d");
  if (!context) return;

  running = true;
  startedAt = performance.now();
  lastIconUpdate = 0;
  animationFrame = requestAnimationFrame(drawFrame);
}

export function stopTabSpinner() {
  if (!running) return;

  running = false;
  cancelAnimationFrame(animationFrame);

  const link = getIconLink();
  if (link) link.href = originalIcon;

  canvas = null;
  context = null;
}
