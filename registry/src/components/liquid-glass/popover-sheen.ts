// A small alpha texture supplies the two lighting washes. Glisse still fits the
// rim and refracts the live backdrop at the panel's actual dimensions.
let cached: { light: string; shade: string; image: string } | undefined;

function sheenImage(document: Document, light: string, shade: string) {
  if (cached?.light === light && cached.shade === shade) return cached.image;
  const canvas = document.createElement("canvas");
  const width = (canvas.width = 72);
  const height = (canvas.height = 42);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return;

  const rgba = (color: string) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data;
  };
  const bright = rgba(light);
  const low = rgba(shade);
  const angle = (165 * Math.PI) / 180;
  const dx = Math.sin(angle);
  const dy = -Math.cos(angle);
  const span = Math.abs(width * dx) + Math.abs(height * dy);
  const finish = context.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    const bottom = (low[3] / 255) * Math.max(0, 1 - (height - y - 0.5) / (height * 0.22));
    for (let x = 0; x < width; x++) {
      const along = 0.5 + ((x + 0.5 - width / 2) * dx + (y + 0.5 - height / 2) * dy) / span;
      // Keep the highlight near the curved shoulder so scenery shows through the face.
      const top = ((0.67 * bright[3]) / 255) * Math.max(0, 1 - along / 0.38);
      const below = bottom * (1 - top);
      const alpha = top + below;
      const index = (y * width + x) * 4;
      if (!alpha) continue;
      for (let channel = 0; channel < 3; channel++) {
        finish.data[index + channel] = (bright[channel] * top + low[channel] * below) / alpha;
      }
      finish.data[index + 3] = 255 * alpha;
    }
  }
  context.putImageData(finish, 0, 0);

  const image = `url("${canvas.toDataURL()}")`;
  cached = { light, shade, image };
  return image;
}

export function fitPopoverSheen(surface: HTMLDivElement | null) {
  if (!surface) return;
  const positioner = surface.parentElement ?? surface;
  const theme = surface.closest("[data-lq-theme]");
  const preference = matchMedia("(prefers-color-scheme: dark)");
  const update = () => {
    const style = getComputedStyle(surface);
    const light = style.getPropertyValue("--lq-rim-light").trim();
    const shade = style.getPropertyValue("--lq-rim-low").trim();
    if (!CSS.supports("color", light) || !CSS.supports("color", shade)) {
      positioner.style.removeProperty("--lq-popover-sheen");
      return;
    }
    const image = sheenImage(surface.ownerDocument, light, shade);
    if (image) positioner.style.setProperty("--lq-popover-sheen", image);
  };
  update();
  const observer = new MutationObserver(update);
  if (theme)
    observer.observe(theme, {
      attributes: true,
      attributeFilter: ["class", "style", "data-lq-theme"],
    });
  preference.addEventListener("change", update);
  return () => {
    observer.disconnect();
    preference.removeEventListener("change", update);
    positioner.style.removeProperty("--lq-popover-sheen");
  };
}
