let animationFrame = 0;
let canvas: HTMLCanvasElement | null = null;
let context: CanvasRenderingContext2D | null = null;
let originalIcon = "/favicon.svg";
let running = false;
let startedAt = 0;

function getIconLink(): HTMLLinkElement | null {
  return document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
}

function drawFrame(timestamp: number) {
  if (!running || !canvas || !context) return;
  const elapsed = timestamp - startedAt;
  context.clearRect(0, 0, 64, 64);
  context.lineWidth = 7;
  context.lineCap = "round";
  context.strokeStyle = "#d1d5db";
  context.beginPath();
  context.arc(32, 32, 23, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = "#2563eb";
  context.beginPath();
  const start = (elapsed / 700) * Math.PI * 2;
  context.arc(32, 32, 23, start, start + Math.PI * 1.35);
  context.stroke();
  const link = getIconLink();
  if (link) link.href = canvas.toDataURL("image/png");
  animationFrame = requestAnimationFrame(drawFrame);
}

export function startTabSpinner() {
  if (typeof document === "undefined" || running) return;
  const link = getIconLink();
  if (link?.href) originalIcon = link.href;
  canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  context = canvas.getContext("2d");
  if (!context) return;
  running = true;
  startedAt = performance.now();
  animationFrame = requestAnimationFrame(drawFrame);
}

export function stopTabSpinner() {
  if (!running) return;
  running = false;
  cancelAnimationFrame(animationFrame);
  const link = getIconLink();
  if (link) link.href = originalIcon;
}
