import { ZikrLanguage } from '../types';
import { sanitizeClonedDocForHtml2Canvas } from './html2canvasSanitizer';
import {
  PdfPreviewBundle,
  renderShareableContentPageImages,
  sanitizeFileName,
  ShareableContent,
} from './shareDownload';

export interface TreeVisualExportOptions {
  title: string;
  subtitle?: string;
  titleAr?: string;
  badge?: string;
  fileNamePrefix?: string;
  lang: ZikrLanguage;
  isDay?: boolean;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * Captures any DOM tree / visual chart element at full unzoomed clarity and wraps it
 * in an ornamental Zikr+ Emerald & Gold framed poster canvas.
 */
export async function captureFramedTreePosterCanvas(
  element: HTMLElement,
  options: TreeVisualExportOptions
): Promise<HTMLCanvasElement> {
  if (typeof document === 'undefined') {
    throw new Error('Document unavailable');
  }

  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    }
  } catch {}

  // Mark target temporarily so onclone can find it reliably and clear zoom transforms
  const prevAttr = element.getAttribute('data-tree-export-target');
  element.setAttribute('data-tree-export-target', 'true');

  // Determine natural unscaled dimensions (prefer inline style width/height if scaled)
  const styleW = parseFloat(element.style.width || '0');
  const styleH = parseFloat(element.style.height || '0');
  const naturalW = Math.max(styleW || 0, element.scrollWidth || element.offsetWidth || 960);
  const naturalH = Math.max(styleH || 0, element.scrollHeight || element.offsetHeight || 680);

  // Keep canvas within safe GPU/memory bounds (~3600px max dimension) while staying ultra-crisp
  const maxDim = Math.max(naturalW, naturalH);
  const captureScale = maxDim > 2000 ? 1.4 : maxDim > 1200 ? 1.8 : 2.2;

  let captured: HTMLCanvasElement;
  try {
    const { default: html2canvas } = await import('html2canvas');
    captured = await html2canvas(element, {
      scale: captureScale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: options.isDay ? '#f6fbf8' : '#041318',
      width: naturalW,
      height: naturalH,
      windowWidth: Math.max(naturalW + 64, 1200),
      scrollX: 0,
      scrollY: 0,
      logging: false,
      onclone: (clonedDoc) => {
        sanitizeClonedDocForHtml2Canvas(clonedDoc);
        const target = clonedDoc.querySelector(
          '[data-tree-export-target="true"]'
        ) as HTMLElement | null;
        if (target) {
          target.style.transform = 'none';
          target.style.transformOrigin = 'top left';
          target.style.width = `${naturalW}px`;
          target.style.height = `${naturalH}px`;
          target.style.maxHeight = 'none';
          target.style.overflow = 'visible';

          // Clear any clipping/max-height on cloned parent wrappers
          let p = target.parentElement;
          while (p && p !== clonedDoc.body) {
            p.style.maxHeight = 'none';
            p.style.overflow = 'visible';
            if (p.style.width && parseFloat(p.style.width) < naturalW) {
              p.style.width = `${naturalW}px`;
            }
            if (p.style.height && parseFloat(p.style.height) < naturalH) {
              p.style.height = `${naturalH}px`;
            }
            p = p.parentElement;
          }
        }
      },
    });
  } finally {
    if (prevAttr === null) element.removeAttribute('data-tree-export-target');
    else element.setAttribute('data-tree-export-target', prevAttr);
  }

  // Wrap inside a clean ornamental Emerald & Gold Poster Frame
  const framePad = Math.max(24, Math.round(captured.width * 0.02));
  const headerH = Math.max(96, Math.round(captured.width * 0.055));
  const footerH = Math.max(46, Math.round(captured.width * 0.028));
  const outW = captured.width + framePad * 2;
  const outH = captured.height + headerH + footerH + framePad * 2;

  const poster = document.createElement('canvas');
  poster.width = outW;
  poster.height = outH;
  const ctx = poster.getContext('2d');
  if (!ctx) return captured;

  // Background fill
  ctx.fillStyle = options.isDay ? '#eef7f3' : '#031217';
  ctx.fillRect(0, 0, outW, outH);

  // Outer emerald-gold frame border
  ctx.strokeStyle = options.isDay ? '#059669' : '#10b981';
  ctx.lineWidth = Math.max(3, Math.round(outW * 0.0025));
  drawRoundedRectPath(ctx, 8, 8, outW - 16, outH - 16, 18);
  ctx.stroke();

  // Header Banner
  const hdrGrad = ctx.createLinearGradient(framePad, framePad, outW - framePad, framePad + headerH);
  hdrGrad.addColorStop(0, '#022c22');
  hdrGrad.addColorStop(0.55, '#064e3b');
  hdrGrad.addColorStop(1, '#042f2e');
  ctx.fillStyle = hdrGrad;
  drawRoundedRectPath(ctx, framePad, framePad, captured.width, headerH - 12, 16);
  ctx.fill();

  // Gold bottom accent on header
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(framePad + 16, framePad + headerH - 15, captured.width - 32, 3);

  const titleFontSize = Math.max(20, Math.min(38, Math.round(outW * 0.019)));
  const subFontSize = Math.max(12, Math.min(20, Math.round(outW * 0.01)));
  const textX = framePad + 24;

  if (options.badge) {
    ctx.fillStyle = '#a7f3d0';
    ctx.font = `700 ${Math.max(11, Math.round(subFontSize * 0.85))}px "Noto Sans Bengali", system-ui, sans-serif`;
    ctx.fillText(options.badge, textX, framePad + Math.round(headerH * 0.27));
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${titleFontSize}px "Noto Sans Bengali", system-ui, sans-serif`;
  ctx.fillText(
    options.title,
    textX,
    framePad + Math.round(headerH * (options.badge ? 0.57 : 0.45)),
    captured.width - 260
  );

  if (options.subtitle) {
    ctx.fillStyle = '#fde68a';
    ctx.font = `600 ${subFontSize}px "Noto Sans Bengali", system-ui, sans-serif`;
    ctx.fillText(
      options.subtitle,
      textX,
      framePad + Math.round(headerH * 0.78),
      captured.width - 260
    );
  }

  // Right Arabic & Zikr+ badge in header
  if (options.titleAr) {
    ctx.save();
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fcd34d';
    ctx.font = `700 ${Math.round(titleFontSize * 0.92)}px "Amiri", serif`;
    ctx.fillText(options.titleAr, outW - framePad - 24, framePad + Math.round(headerH * 0.5));
    ctx.restore();
  }

  // Draw captured tree image cleanly
  ctx.drawImage(captured, framePad, framePad + headerH);

  // Subtle border around tree image
  ctx.strokeStyle = options.isDay ? 'rgba(4, 120, 87, 0.22)' : 'rgba(16, 185, 129, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(framePad, framePad + headerH, captured.width, captured.height);

  // Footer strip
  const footerY = framePad + headerH + captured.height + Math.round(footerH * 0.65);
  ctx.fillStyle = options.isDay ? '#065f46' : '#6ee7b7';
  ctx.font = `800 ${Math.max(12, Math.round(subFontSize * 0.92))}px "Noto Sans Bengali", system-ui, sans-serif`;
  ctx.fillText('Zikr+ Islamic Knowledge Hub · প্রামাণিক বংশলতিকা ও শাজারা সংরক্ষণ', framePad + 6, footerY);

  ctx.save();
  ctx.textAlign = 'right';
  ctx.fillStyle = options.isDay ? '#b45309' : '#fcd34d';
  ctx.font = `700 ${Math.max(11, Math.round(subFontSize * 0.88))}px monospace`;
  ctx.fillText('zikrplus.app', outW - framePad - 6, footerY);
  ctx.restore();

  return poster;
}

export async function downloadTreeVisualAsPng(
  element: HTMLElement,
  options: TreeVisualExportOptions
): Promise<string> {
  const poster = await captureFramedTreePosterCanvas(element, options);
  const dataUrl = poster.toDataURL('image/png', 1.0);
  const prefix = options.fileNamePrefix ? `${options.fileNamePrefix}-` : '';
  const fileName = `${sanitizeFileName(prefix + options.title)}-Tree-ZikrPlus.png`;

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return fileName;
}

/**
 * Generates a combined Multi-Page PDF containing:
 * - Page 1: High-res Visual Tree Diagram (auto-oriented Portrait or Landscape A4)
 * - Pages 2..N: Complete Genealogy Details, Branches & Verified References
 */
export async function generateTreeCombinedPdfBundle(
  element: HTMLElement | null,
  item: ShareableContent,
  options: TreeVisualExportOptions,
  onProgress?: (current: number, total: number) => void
): Promise<PdfPreviewBundle> {
  const prefix = item.fileNamePrefix ? `${item.fileNamePrefix}-` : '';
  const fileName = `${sanitizeFileName(prefix + item.title)}-Tree-ZikrPlus.pdf`;

  const textPageImages = await renderShareableContentPageImages(item, options.lang, (c, t) =>
    onProgress?.(c + (element ? 1 : 0), t + (element ? 1 : 0))
  );
  const { jsPDF } = await import('jspdf');

  let treePosterDataUrl: string | null = null;
  let treeIsLandscape = true;

  if (element) {
    onProgress?.(1, textPageImages.length + 1);
    try {
      const poster = await captureFramedTreePosterCanvas(element, options);
      treePosterDataUrl = poster.toDataURL('image/jpeg', 0.93);
      treeIsLandscape = poster.width >= poster.height;

      const pdf = new jsPDF({
        orientation: treeIsLandscape ? 'landscape' : 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageW = treeIsLandscape ? 297 : 210;
      const pageH = treeIsLandscape ? 210 : 297;
      const margin = 6;
      const availW = pageW - margin * 2;
      const availH = pageH - margin * 2;
      const ratio = Math.min(availW / poster.width, availH / poster.height);
      const drawW = poster.width * ratio;
      const drawH = poster.height * ratio;
      const offsetX = (pageW - drawW) / 2;
      const offsetY = (pageH - drawH) / 2;

      pdf.addImage(treePosterDataUrl, 'JPEG', offsetX, offsetY, drawW, drawH, undefined, 'FAST');

      textPageImages.forEach((imgData) => {
        pdf.addPage('a4', 'portrait');
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      });

      const blob = pdf.output('blob');
      const blobUrl = URL.createObjectURL(blob);
      const fileSizeKb = Math.max(1, Math.round(blob.size / 1024));

      return {
        blob,
        blobUrl,
        fileName,
        fileSizeKb,
        pageCount: 1 + textPageImages.length,
        pageImages: [treePosterDataUrl, ...textPageImages],
      };
    } catch (err) {
      console.warn('Tree visual capture fallback to text-only PDF:', err);
    }
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  textPageImages.forEach((imgData, idx) => {
    if (idx > 0) pdf.addPage('a4', 'portrait');
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const blob = pdf.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const fileSizeKb = Math.max(1, Math.round(blob.size / 1024));

  return {
    blob,
    blobUrl,
    fileName,
    fileSizeKb,
    pageCount: textPageImages.length,
    pageImages: textPageImages,
  };
}
