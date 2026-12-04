/**
 * Fast ambient-blur helper: draws the source image onto a tiny offscreen canvas
 * and scales it up, avoiding slow CPU full-resolution ctx.filter blurs.
 */
function drawBlurredBackdrop(ctx, img, targetWidth, targetHeight) {
  const thumbW = Math.max(48, Math.round(targetWidth / 16));
  const thumbH = Math.max(48, Math.round(targetHeight / 16));
  const small = document.createElement('canvas');
  small.width = thumbW;
  small.height = thumbH;
  const sCtx = small.getContext('2d');
  if (sCtx) {
    sCtx.filter = 'blur(3px) brightness(0.72)';
    const bgScale = Math.max(thumbW / img.width, thumbH / img.height);
    const bw = img.width * bgScale;
    const bh = img.height * bgScale;
    sCtx.drawImage(img, (thumbW - bw) / 2, (thumbH - bh) / 2, bw, bh);
    ctx.drawImage(small, 0, 0, targetWidth, targetHeight);
  }
}

function canvasToWebpFile(canvas, originalName, suffix, quality = 0.86) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to process image'));
          return;
        }
        const baseName = originalName.replace(/\.[^.]+$/, '');
        resolve(new File([blob], `${baseName}-${suffix}.webp`, { type: 'image/webp' }));
      },
      'image/webp',
      quality
    );
  });
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Invalid image file'));
    };
    img.src = objectUrl;
  });
}

/**
 * Resizes an uploaded image File to exact target dimensions (e.g. 1920x800 or 1080x1350).
 * If the image aspect ratio differs significantly from the target, it renders the full
 * uncropped image centered over a smooth blurred ambient backdrop so no faces or text are cut off.
 */
export async function resizePosterImage(file, targetWidth, targetHeight) {
  const img = await loadImageElement(file);
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');

  const srcRatio = img.width / img.height;
  const dstRatio = targetWidth / targetHeight;
  const ratioDiff = Math.abs(srcRatio - dstRatio) / dstRatio;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (ratioDiff <= 0.25) {
    let drawW, drawH, offsetX, offsetY;
    if (srcRatio > dstRatio) {
      drawH = targetHeight;
      drawW = img.width * (targetHeight / img.height);
      offsetX = (targetWidth - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = targetWidth;
      drawH = img.height * (targetWidth / img.width);
      offsetX = 0;
      offsetY = (targetHeight - drawH) * 0.25;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  } else {
    drawBlurredBackdrop(ctx, img, targetWidth, targetHeight);
    const fitScale = Math.min(targetWidth / img.width, targetHeight / img.height);
    const fgW = img.width * fitScale;
    const fgH = img.height * fitScale;
    ctx.drawImage(img, (targetWidth - fgW) / 2, (targetHeight - fgH) / 2, fgW, fgH);
  }

  return canvasToWebpFile(canvas, file.name, `${targetWidth}x${targetHeight}`, 0.88);
}

/**
 * Downscales & WebP-compresses large admin uploads (Gallery / Yoga) before sending
 * over the network so multi-MB camera/design files upload almost instantaneously.
 */
export async function compressUploadImage(file, maxDimension = 1600) {
  if (!file || (file.type === 'image/webp' && file.size <= 350 * 1024)) {
    return file;
  }
  const img = await loadImageElement(file);
  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const targetW = Math.max(1, Math.round(img.width * scale));
  const targetH = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const compressed = await canvasToWebpFile(canvas, file.name, 'opt', 0.85);
  return compressed.size < file.size || scale < 1 ? compressed : file;
}
