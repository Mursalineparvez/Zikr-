import { useEffect, useState, useCallback } from 'react';

const PROFILE_PHOTO_CACHE_KEY = 'zikrmate_cached_profile_photo_v1';
export const AVATAR_SW_CACHE_NAME = 'zikrmate-media-v1';

interface CachedPhotoRecord {
  sourceUrl: string;
  dataUrl: string;
  updatedAt: number;
}

function readCachedPhotoRecord(): CachedPhotoRecord | null {
  try {
    const raw = localStorage.getItem(PROFILE_PHOTO_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.sourceUrl === 'string' &&
      typeof parsed.dataUrl === 'string' &&
      parsed.dataUrl.startsWith('data:image/')
    ) {
      return parsed as CachedPhotoRecord;
    }
  } catch {}
  return null;
}

function writeCachedPhotoRecord(sourceUrl: string, dataUrl: string): void {
  try {
    const payload: CachedPhotoRecord = {
      sourceUrl,
      dataUrl,
      updatedAt: Date.now(),
    };
    localStorage.setItem(PROFILE_PHOTO_CACHE_KEY, JSON.stringify(payload));
  } catch {}
}

export function getCachedOfflinePhotoUrl(sourceUrl?: string): string {
  if (!sourceUrl) return '';
  if (sourceUrl.startsWith('data:')) return sourceUrl;
  const record = readCachedPhotoRecord();
  if (record && record.sourceUrl === sourceUrl && record.dataUrl) {
    return record.dataUrl;
  }
  return '';
}

function drawBlobOrImageToDataUrl(img: HTMLImageElement): string {
  const maxDim = 192;
  const w = img.naturalWidth || img.width || maxDim;
  const h = img.naturalHeight || img.height || maxDim;
  const scale = Math.min(1, maxDim / Math.max(w, h));
  const targetW = Math.max(1, Math.round(w * scale));
  const targetH = Math.max(1, Math.round(h * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(img, 0, 0, targetW, targetH);
  return canvas.toDataURL('image/jpeg', 0.82);
}

async function convertRemoteImageToDataUrl(url: string): Promise<string> {
  // Strategy 1: CORS fetch -> Blob -> FileReader / Canvas resize
  try {
    const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (res.ok) {
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      try {
        const dataUrl = await new Promise<string>((resolve) => {
          const img = new Image();
          img.onload = () => {
            try {
              resolve(drawBlobOrImageToDataUrl(img));
            } catch {
              resolve('');
            }
          };
          img.onerror = () => resolve('');
          img.src = objectUrl;
        });
        if (dataUrl) return dataUrl;
      } finally {
        URL.revokeObjectURL(objectUrl);
      }

      // Raw FileReader fallback if canvas fails
      const readerUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        reader.onerror = () => resolve('');
        reader.readAsDataURL(blob);
      });
      if (readerUrl && readerUrl.length <= 120000) return readerUrl;
    }
  } catch {}

  // Strategy 2: <img crossOrigin="anonymous"> -> Canvas
  try {
    const viaImg = await new Promise<string>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          resolve(drawBlobOrImageToDataUrl(img));
        } catch {
          resolve('');
        }
      };
      img.onerror = () => resolve('');
      img.src = url;
    });
    if (viaImg) return viaImg;
  } catch {}

  return '';
}

const inFlightWarmups = new Map<string, Promise<string>>();

export async function warmProfilePhotoCache(photoUrl?: string): Promise<string> {
  if (!photoUrl) return '';
  if (photoUrl.startsWith('data:')) return photoUrl;

  // 1. Warm Service Worker / Cache API even for opaque responses
  if (typeof window !== 'undefined' && 'caches' in window && navigator.onLine !== false) {
    caches
      .open(AVATAR_SW_CACHE_NAME)
      .then(async (cache) => {
        const hit = await cache.match(photoUrl, { ignoreSearch: false });
        if (!hit) {
          const req = new Request(photoUrl, { mode: 'no-cors', credentials: 'omit' });
          const res = await fetch(req);
          if (res && (res.status === 200 || res.type === 'opaque')) {
            await cache.put(photoUrl, res);
          }
        }
      })
      .catch(() => {});
  }

  // 2. Check existing base64 localStorage cache
  const existing = getCachedOfflinePhotoUrl(photoUrl);
  if (existing) return existing;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return '';
  }

  const running = inFlightWarmups.get(photoUrl);
  if (running) return running;

  const task = convertRemoteImageToDataUrl(photoUrl)
    .then((dataUrl) => {
      if (dataUrl && dataUrl.startsWith('data:image/')) {
        writeCachedPhotoRecord(photoUrl, dataUrl);
      }
      return dataUrl;
    })
    .catch(() => '')
    .finally(() => {
      inFlightWarmups.delete(photoUrl);
    });

  inFlightWarmups.set(photoUrl, task);
  return task;
}

/**
 * Resolves a profile photo URL into an offline-safe src so user avatars continue displaying
 * cleanly even when mobile data or Wi-Fi is off.
 */
export function useOfflineSafePhoto(photoUrl?: string): {
  src: string;
  hasPhoto: boolean;
  onError: () => void;
} {
  const [cachedDataUrl, setCachedDataUrl] = useState<string>(() => getCachedOfflinePhotoUrl(photoUrl));
  const [remoteFailed, setRemoteFailed] = useState(false);

  useEffect(() => {
    setRemoteFailed(false);
    const localHit = getCachedOfflinePhotoUrl(photoUrl);
    setCachedDataUrl(localHit);

    if (!photoUrl || photoUrl.startsWith('data:')) return;

    let cancelled = false;
    warmProfilePhotoCache(photoUrl).then((resolved) => {
      if (!cancelled && resolved) {
        setCachedDataUrl(resolved);
      }
    });

    const handleOnline = () => {
      setRemoteFailed(false);
      warmProfilePhotoCache(photoUrl).then((resolved) => {
        if (!cancelled && resolved) {
          setCachedDataUrl(resolved);
        }
      });
    };

    window.addEventListener('online', handleOnline);
    return () => {
      cancelled = true;
      window.removeEventListener('online', handleOnline);
    };
  }, [photoUrl]);

  const onError = useCallback(() => {
    setRemoteFailed(true);
  }, []);

  if (!photoUrl) {
    return { src: '', hasPhoto: false, onError };
  }

  if (photoUrl.startsWith('data:')) {
    return { src: photoUrl, hasPhoto: true, onError };
  }

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  // Prefer cached local data URL whenever offline or if remote load fails
  if ((isOffline || remoteFailed) && cachedDataUrl) {
    return { src: cachedDataUrl, hasPhoto: true, onError };
  }

  // If remote image already failed and no local data URL exists, hide broken image cleanly
  if (remoteFailed && !cachedDataUrl) {
    return { src: '', hasPhoto: false, onError };
  }

  // When online and not failed, prefer live URL (or cachedDataUrl if offline fallback needed)
  return { src: photoUrl || cachedDataUrl, hasPhoto: Boolean(photoUrl || cachedDataUrl), onError };
}
