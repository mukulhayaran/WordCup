/**
 * Turns an opened gift into a keepsake picture, drawn on a canvas in the
 * phone, then saves it to Photos (via the share sheet) or downloads it.
 */
export type KeepsakeInput = {
  /** The gift's drawing as shown on screen, copied into the picture. */
  art: SVGSVGElement | null;
  giftName: string;
  line: string;
  message: string | null;
  fromName: string;
  toName: string;
  weekNumber: number | null;
  openedAt: string;
};

const W = 1080;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split(/\n/)) {
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    lines.push(line);
  }
  return lines;
}

async function artImage(svg: SVGSVGElement | null, color: string): Promise<HTMLImageElement | null> {
  if (!svg) return null;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", "420");
  copy.setAttribute("height", "420");
  copy.style.color = color;
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } catch {
    return null;
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function drawKeepsake(input: KeepsakeInput): Promise<Blob> {
  const font = getComputedStyle(document.body).fontFamily || "sans-serif";
  const css = getComputedStyle(document.documentElement);
  const accent = css.getPropertyValue("--correct").trim() || "#c93d66";
  const ink = css.getPropertyValue("--ink").trim() || "#5a2a3a";
  const muted = css.getPropertyValue("--muted").trim() || "#8a5566";

  const canvas = document.createElement("canvas");
  canvas.width = W;
  const ctx = canvas.getContext("2d")!;
  // Measure first, so the picture is exactly as tall as what's on it.
  ctx.font = `400 40px ${font}`;
  const lineRows = wrap(ctx, input.line, W - 300);
  ctx.font = `400 48px ${font}`;
  const msgRows = input.message ? wrap(ctx, input.message, W - 360).slice(0, 7) : [];
  const lineEnd = 800 + (lineRows.length - 1) * 52;
  const boxTop = lineEnd + 70;
  const boxH = msgRows.length ? 90 + msgRows.length * 64 : 0;
  const H = (msgRows.length ? boxTop + boxH : lineEnd) + 280;
  canvas.height = H;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#ffe0ea");
  bg.addColorStop(1, "#fff1df");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffffff";
  roundedRect(ctx, 70, 80, W - 140, H - 160, 64);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = accent;
  ctx.font = `600 40px ${font}`;
  ctx.fillText(input.weekNumber ? `WORD CUP · WEEK ${input.weekNumber}` : "WORD CUP", W / 2, 200);

  const img = await artImage(input.art, accent);
  if (img) ctx.drawImage(img, W / 2 - 190, 250, 380, 380);

  ctx.fillStyle = ink;
  ctx.font = `700 84px ${font}`;
  ctx.fillText(input.giftName, W / 2, 730);
  ctx.fillStyle = muted;
  ctx.font = `400 40px ${font}`;
  lineRows.forEach((l, i) => ctx.fillText(l, W / 2, 800 + i * 52));

  if (msgRows.length) {
    ctx.font = `400 48px ${font}`;
    ctx.fillStyle = "#fff8ec";
    roundedRect(ctx, 140, boxTop, W - 280, boxH, 40);
    ctx.fill();
    ctx.fillStyle = ink;
    msgRows.forEach((l, i) => ctx.fillText(l, W / 2, boxTop + 75 + i * 64));
  }

  ctx.fillStyle = "#a8730f";
  ctx.font = `italic 500 42px ${font}`;
  ctx.fillText(`For ${input.toName}, from ${input.fromName}`, W / 2, H - 200);
  ctx.fillStyle = muted;
  ctx.font = `400 34px ${font}`;
  const date = new Date(input.openedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  ctx.fillText(date, W / 2, H - 145);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no image"))), "image/png"));
}

/** On a phone, opens the share sheet (Save Image, WhatsApp…). On a laptop, downloads the picture. */
export async function saveKeepsake(blob: Blob, name: string): Promise<"shared" | "downloaded" | "cancelled"> {
  const file = new File([blob], name, { type: "image/png" });
  const phone = window.matchMedia("(pointer: coarse)").matches;
  if (phone && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (e) {
      if ((e as Error).name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return "downloaded";
}
