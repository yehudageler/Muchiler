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
  bg.addColorStop(0, "#173752");
  bg.addColorStop(1, "#0e2436");
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  const cx = x + w / 2;
  const cy = y + h * 0.42;

  ctx.fillStyle = "#e8bc4a";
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

  // PHOTO ID label
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = "800 20px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PHOTO ID", cx, cy + 104);
}

/**
 * Renders a crisp 1044x654 (2x Retina of 522x327) Deep Navy & Gold MuchiCard VIP PNG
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
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  const displayName = fullNameEn.trim().toUpperCase() || "ISRAELI TRAVELER";

  // 1. Card rounded container clip + unified Deep Navy gradient (#0e2436 -> #15334d -> #0a1b29)
  ctx.save();
  drawRoundedRectPath(ctx, 2, 2, width - 4, height - 4, 28);
  ctx.clip();

  const cardGrad = ctx.createLinearGradient(0, 0, width, height);
  cardGrad.addColorStop(0, "#0e2436");
  cardGrad.addColorStop(0.5, "#15334d");
  cardGrad.addColorStop(1, "#0a1b29");
  ctx.fillStyle = cardGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft gold & light ambient glow
  const topRightGlow = ctx.createRadialGradient(
    width - 60,
    40,
    10,
    width - 60,
    40,
    260
  );
  topRightGlow.addColorStop(0, "rgba(232, 188, 74, 0.14)");
  topRightGlow.addColorStop(1, "rgba(232, 188, 74, 0)");
  ctx.fillStyle = topRightGlow;
  ctx.beginPath();
  ctx.arc(width - 60, 40, 260, 0, Math.PI * 2);
  ctx.fill();

  const bottomLeftGlow = ctx.createRadialGradient(
    260,
    height + 10,
    10,
    260,
    height + 10,
    250
  );
  bottomLeftGlow.addColorStop(0, "rgba(255, 255, 255, 0.08)");
  bottomLeftGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = bottomLeftGlow;
  ctx.beginPath();
  ctx.arc(260, height + 10, 250, 0, Math.PI * 2);
  ctx.fill();

  // 2. Left Column: MEMBER ID + Portrait Frame + VALID THRU
  const photoX = 48;
  const photoY = 86;
  const photoW = 296;
  const photoH = 382;

  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.font = "700 18px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MEMBER ID", photoX + photoW / 2, 56);

  // Photo box clip
  ctx.save();
  drawRoundedRectPath(ctx, photoX, photoY, photoW, photoH, 20);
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

  // Clean gold VERIFIED badge at bottom-right of portrait
  const badgeW = 166;
  const badgeH = 38;
  const badgeX = photoX + photoW - badgeW - 14;
  const badgeY = photoY + photoH - badgeH - 14;
  drawRoundedRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 10);
  ctx.fillStyle = "#e8bc4a";
  ctx.fill();

  ctx.fillStyle = "#0e2436";
  ctx.font = "900 19px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✓ VERIFIED", badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);

  ctx.restore(); // end photo clip

  // Refined gold border around portrait frame
  drawRoundedRectPath(ctx, photoX, photoY, photoW, photoH, 20);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(232, 188, 74, 0.55)";
  ctx.stroke();

  // VALID THRU beneath photo
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
  ctx.font = "700 18px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("VALID THRU", photoX, photoY + photoH + 34);

  ctx.fillStyle = "#e8bc4a";
  ctx.font = "900 28px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(validThru, photoX, photoY + photoH + 62);

  // 3. Right Column: Brand Mark, Member Name, Pill, Bottom Row
  const rightX = 392;
  const rightEnd = width - 48;
  const rightW = rightEnd - rightX;

  // MUCHI CARD typography matching homepage VIP card
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = "900 38px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("MUCHI", rightX, 78);
  const muchiW = ctx.measureText("MUCHI ").width;
  ctx.fillStyle = "#e8bc4a";
  ctx.fillText("CARD", rightX + muchiW, 78);

  // LATAM VIP pill at top-right
  const clubPillW = 190;
  const clubPillH = 44;
  drawRoundedRectPath(ctx, rightEnd - clubPillW, 56, clubPillW, clubPillH, 12);
  ctx.fillStyle = "rgba(232, 188, 74, 0.15)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(232, 188, 74, 0.45)";
  ctx.stroke();

  ctx.fillStyle = "#e8bc4a";
  ctx.font = "800 18px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("LATAM VIP", rightEnd - clubPillW / 2, 79);

  // Uppercase fullNameEn with smooth auto-scaling if > 15 chars
  let nameFontSize =
    displayName.length > 15
      ? Math.max(26, Math.round(50 * (15 / displayName.length)))
      : 50;
  ctx.font = `900 ${nameFontSize}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;
  while (ctx.measureText(displayName).width > rightW && nameFontSize > 24) {
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(displayName, rightX, 272);

  // VIP MEMBER CARD subtitle
  ctx.fillStyle = "rgba(232, 188, 74, 0.92)";
  ctx.font = "800 24px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("VIP MEMBER CARD", rightX, 326);

  // Frosted pill: 800+ Discounts · 10%–25% OFF
  const pillText = "800+ Discounts · 10%-25% OFF";
  ctx.font = "800 21px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  const pillTextW = ctx.measureText(pillText).width;
  const memberPillW = Math.min(rightW, pillTextW + 38);
  drawRoundedRectPath(ctx, rightX, 366, memberPillW, 46, 10);
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(pillText, rightX + memberPillW / 2, 390, memberPillW - 20);

  // Bottom divider + row
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rightX, height - 92);
  ctx.lineTo(rightEnd, height - 92);
  ctx.stroke();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.font = "600 21px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Show at reception", rightX, height - 56);

  ctx.textAlign = "right";
  ctx.fillStyle = "#e8bc4a";
  ctx.font = "900 25px system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("MUCHILER.CO.IL", rightEnd, height - 56);

  ctx.restore(); // end outer clip

  // Refined gold outer border
  drawRoundedRectPath(ctx, 2, 2, width - 4, height - 4, 28);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(232, 188, 74, 0.45)";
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
