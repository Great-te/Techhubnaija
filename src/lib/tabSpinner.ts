let animationFrame = 0;
let canvas: HTMLCanvasElement | null = null;
let context: CanvasRenderingContext2D | null = null;
let originalIcon = "/favicon.svg";
let running = false;
let startedAt = 0;
let lastIconUpdate = 0;
let iconImage: HTMLImageElement | null = null;

function getIconLink(): HTMLLinkElement | null {
  return document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
}

function drawFrame(timestamp: number) {
  if (!running || !canvas || !context) return;

  const elapsed = timestamp - startedAt;
  context.clearRect(0, 0, 64, 64);

  // Rotate the actual TechHub chip favicon counter-clockwise.
  if (iconImage?.complete && iconImage.naturalWidth > 0) {
    context.save();
    context.translate(32, 32);
    context.rotate(-(elapsed / 900) * Math.PI * 2);
    context.drawImage(iconImage, -25, -25, 50, 50);
    context.restore();
  }

  // Keep a slim cyan/blue activity arc around the rotating favicon.
  const start = -(elapsed / 650) * Math.PI * 2;
  context.lineWidth = 3;
  context.lineCap = "round";
  context.strokeStyle = "#22d3ee";
  context.beginPath();
  context.arc(32, 32, 30, start, start + Math.PI * 1.05);
  context.stroke();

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

  iconImage = new Image();
  iconImage.src = originalIcon;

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
  iconImage = null;
}
