let animationFrame = 0;
let canvas: HTMLCanvasElement | null = null;
let context: CanvasRenderingContext2D | null = null;
let originalLinks: Array<{ element: HTMLLinkElement; href: string; type: string | null }> = [];
let running = false;
let startedAt = 0;
let lastIconUpdate = 0;
let iconImage: HTMLImageElement | null = null;

function getIconLinks(): HTMLLinkElement[] {
  return Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel~="shortcut"]'));
}

function drawFrame(timestamp: number) {
  if (!running || !canvas || !context || !iconImage?.complete || iconImage.naturalWidth === 0) {
    if (running) animationFrame = requestAnimationFrame(drawFrame);
    return;
  }

  const elapsed = timestamp - startedAt;
  context.clearRect(0, 0, 64, 64);

  // Rotate the actual TechHub chip favicon.
  context.save();
  context.translate(32, 32);
  context.rotate(-(elapsed / 1200) * Math.PI * 2);
  context.drawImage(iconImage, -25, -25, 50, 50);
  context.restore();

  // Draw a slim cyan activity arc around the rotating favicon.
  const start = -(elapsed / 850) * Math.PI * 2;
  context.lineWidth = 3;
  context.lineCap = "round";
  context.strokeStyle = "#22d3ee";
  context.beginPath();
  context.arc(32, 32, 30, start, start + Math.PI * 1.05);
  context.stroke();

  if (timestamp - lastIconUpdate >= 120) {
    const frameUrl = canvas.toDataURL("image/png");
    for (const link of getIconLinks()) {
      link.type = "image/png";
      link.href = frameUrl;
    }
    lastIconUpdate = timestamp;
  }

  animationFrame = requestAnimationFrame(drawFrame);
}

export function startTabSpinner() {
  if (typeof document === "undefined" || running) return;

  const links = getIconLinks();
  if (!links.length) return;

  originalLinks = links.map((element) => ({
    element,
    href: element.getAttribute("href") || "/favicon.svg",
    type: element.getAttribute("type"),
  }));

  iconImage = new Image();
  iconImage.onload = () => {
    if (!running) return;
    startedAt = performance.now();
    lastIconUpdate = 0;
    animationFrame = requestAnimationFrame(drawFrame);
  };
  iconImage.onerror = () => stopTabSpinner();
  iconImage.src = originalLinks[0].href;

  canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  context = canvas.getContext("2d");
  if (!context) {
    iconImage = null;
    return;
  }

  running = true;
}

export function stopTabSpinner() {
  if (!running) return;
  running = false;
  cancelAnimationFrame(animationFrame);

  for (const item of originalLinks) {
    if (!item.element.isConnected) continue;
    item.element.href = item.href;
    if (item.type) item.element.type = item.type;
    else item.element.removeAttribute("type");
  }

  originalLinks = [];
  canvas = null;
  context = null;
  iconImage = null;
}
