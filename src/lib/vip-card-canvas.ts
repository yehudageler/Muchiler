export interface DownloadVipCardPngParams {
  fullNameEn: string;
  validThru: string;
  selfieUrl: string | null;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (/^https?:/i.test(src)) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(img);
      } else {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawFallbackPortrait(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, "#bae6fd");
  bg.addColorStop(1, "#38bdf8");
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  const cx = x + w / 2;
  const cy = y + h * 0.42;

  ctx.fillStyle = "#0f172a";
  // Head
  ctx.beginPath();
  ctx.arc(cx, cy - 36, 40, 0, Math.PI * 2);
  ctx.fill();

  // Shoulders
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy + 70);
  ctx.quadraticCurveTo(cx - 72, cy + 16, cx, cy + 16);
  ctx.quadraticCurveTo(cx + 72, cy + 16, cx + 72, cy + 70);
  ctx.closePath();
  ctx.fill();

  // VERIFIED label
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 20px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VERIFIED", cx, cy + 102);
}

/**
 * Renders a crisp 1044x654 (2x Retina of 522x327) royal-blue & gold MuchiCard VIP PNG
 * and triggers an offline-ready download to the user's device.
 */
export async function downloadVipCardPng({
  fullNameEn,
  validThru,
  selfieUrl,
}: DownloadVipCardPngParams): Promise<void> {
  if (typeof document === "undefined") return;

  const width = 1044;
  const height = 654;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const displayName = fullNameEn.trim().toUpperCase() || "ISRAELI TRAVELER";

  // 1. Card rounded container clip + royal-blue gradient
  ctx.save();
  drawRoundedRectPath(ctx, 2, 2, width - 4, height - 4, 36);
  ctx.clip();

  const cardGrad = ctx.createLinearGradient(0, 0, width, height);
  cardGrad.addColorStop(0, "#2962b8");
  cardGrad.addColorStop(0.5, "#1b468c");
  cardGrad.addColorStop(1, "#0e2956");
  ctx.fillStyle = cardGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft decorative translucent circles
  const topRightGlow = ctx.createRadialGradient(
    width - 60,
    40,
    10,
    width - 60,
    40,
    240
  );
  topRightGlow.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  topRightGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = topRightGlow;
  ctx.beginPath();
  ctx.arc(width - 60, 40, 240, 0, Math.PI * 2);
  ctx.fill();

  const bottomLeftGlow = ctx.createRadialGradient(
    260,
    height + 10,
    10,
    260,
    height + 10,
    250
  );
  bottomLeftGlow.addColorStop(0, "rgba(56, 189, 248, 0.2)");
  bottomLeftGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = bottomLeftGlow;
  ctx.beginPath();
  ctx.arc(260, height + 10, 250, 0, Math.PI * 2);
  ctx.fill();

  // 2. Left Column: INTL MEMBERSHIP ID + Portrait Frame + VALID THRU
  const photoX = 48;
  const photoY = 86;
  const photoW = 296;
  const photoH = 382;

  ctx.fillStyle = "#bae6fd";
  ctx.font = "700 15px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("INTL MEMBERSHIP ID", photoX + photoW / 2, 56);

  // Photo box clip
  ctx.save();
  drawRoundedRectPath(ctx, photoX, photoY, photoW, photoH, 24);
  ctx.clip();

  const loadedImg = selfieUrl ? await loadImage(selfieUrl) : null;
  if (loadedImg) {
    const imgAspect = loadedImg.naturalWidth / loadedImg.naturalHeight;
    const frameAspect = photoW / photoH;
    let sx = 0;
    let sy = 0;
    let sw = loadedImg.naturalWidth;
    let sh = loadedImg.naturalHeight;

    if (imgAspect > frameAspect) {
      sw = loadedImg.naturalHeight * frameAspect;
      sx = (loadedImg.naturalWidth - sw) / 2;
    } else {
      sh = loadedImg.naturalWidth / frameAspect;
      sy = (loadedImg.naturalHeight - sh) / 2;
    }
    ctx.drawImage(loadedImg, sx, sy, sw, sh, photoX, photoY, photoW, photoH);
  } else {
    drawFallbackPortrait(ctx, photoX, photoY, photoW, photoH);
  }

  // Top-right holographic circle (✓) inside photo frame
  const holoX = photoX + photoW - 36;
  const holoY = photoY + 36;
  const holoGrad = ctx.createLinearGradient(
    holoX - 24,
    holoY + 24,
    holoX + 24,
    holoY - 24
  );
  holoGrad.addColorStop(0, "#fcd34d");
  holoGrad.addColorStop(0.5, "#6ee7b7");
  holoGrad.addColorStop(1, "#7dd3fc");
  ctx.fillStyle = holoGrad;
  ctx.beginPath();
  ctx.arc(holoX, holoY, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#020617";
  ctx.font = "900 22px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✓", holoX, holoY + 1);

  // Diagonal red ORIGINAL stamp at bottom of photo frame
  ctx.save();
  ctx.translate(photoX + photoW / 2, photoY + photoH - 46);
  ctx.rotate((-6 * Math.PI) / 180);
  drawRoundedRectPath(ctx, -120, -20, 240, 40, 8);
  ctx.fillStyle = "rgba(225, 29, 72, 0.92)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#fb7185";
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 19px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ORIGINAL", 0, 1);
  ctx.restore();

  ctx.restore(); // end photo clip

  // White border around portrait frame
  drawRoundedRectPath(ctx, photoX, photoY, photoW, photoH, 24);
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.stroke();

  // VALID THRU beneath photo
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#bae6fd";
  ctx.font = "700 15px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("VALID THRU", photoX, photoY + photoH + 34);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "900 28px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`► ${validThru}`, photoX, photoY + photoH + 62);

  // 3. Right Column: Brand Mark, Member Name, Pill, Bottom Row
  const rightX = 392;
  const rightEnd = width - 48;
  const rightW = rightEnd - rightX;

  // MUCHI white translucent badge + golden #f6c915 CARD badge inline
  drawRoundedRectPath(ctx, rightX, 52, 162, 58, 14);
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 34px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MUCHI", rightX + 81, 82);

  drawRoundedRectPath(ctx, rightX + 174, 57, 114, 48, 12);
  ctx.fillStyle = "#f6c915";
  ctx.fill();

  ctx.fillStyle = "#020617";
  ctx.font = "900 24px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("CARD", rightX + 174 + 57, 82);

  // LATAM CLUB pill at top-right
  const clubPillW = 196;
  const clubPillH = 44;
  drawRoundedRectPath(ctx, rightEnd - clubPillW, 56, clubPillW, clubPillH, 22);
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.fill();

  ctx.fillStyle = "#fcd34d";
  ctx.font = "700 18px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("●  LATAM CLUB", rightEnd - clubPillW / 2, 79);

  // Uppercase fullNameEn with smooth auto-scaling if > 15 chars
  let nameFontSize =
    displayName.length > 15
      ? Math.max(24, Math.round(48 * (15 / displayName.length)))
      : 48;
  ctx.font = `900 ${nameFontSize}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;
  while (ctx.measureText(displayName).width > rightW && nameFontSize > 22) {
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(displayName, rightX, 272);

  // VIP MEMBER CARD subtitle
  ctx.fillStyle = "#bae6fd";
  ctx.font = "800 23px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("VIP MEMBER CARD", rightX, 326);

  // White Official Muchiler Member • 10%–25% OFF pill
  const pillText = "Official Muchiler Member • 10%–25% OFF";
  ctx.font = "800 20px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  const pillTextW = ctx.measureText(pillText).width;
  const memberPillW = Math.min(rightW, pillTextW + 34);
  drawRoundedRectPath(ctx, rightX, 366, memberPillW, 44, 10);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.fillStyle = "#020617";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(pillText, rightX + memberPillW / 2, 389, memberPillW - 20);

  // Bottom divider + row
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rightX, height - 92);
  ctx.lineTo(rightEnd, height - 92);
  ctx.stroke();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(186, 230, 253, 0.92)";
  ctx.font = "600 20px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Show at reception", rightX, height - 56);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.font = "900 25px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("MUCHILER.CO.IL", rightEnd, height - 56);

  ctx.restore(); // end outer clip

  // Outer royal-blue border
  drawRoundedRectPath(ctx, 2, 2, width - 4, height - 4, 36);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#1e4b8f";
  ctx.stroke();

  // Trigger download
  const safeName =
    displayName.replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "") || "MEMBER";
  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `MuchiCard-VIP-${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
