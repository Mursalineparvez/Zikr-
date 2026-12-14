import { CityOption, FormattedPrayerTimes } from './prayerTimes';
import { getBanglaDate } from './bengaliCalendar';

export type WidgetPresetId = 'horizon_slim' | 'waqt_pro' | 'command_dock' | 'micro_duo';
export type WidgetSurfaceTheme = 'frosted' | 'obsidian' | 'emerald' | 'snow';

export async function exportWidgetElementAsPng(
  element: HTMLElement,
  fileName: string
): Promise<boolean> {
  try {
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(element, {
      backgroundColor: null,
      scale: 3,
      useCORS: true,
      logging: false,
    });
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${fileName}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (err) {
    console.error('Failed to export widget PNG:', err);
    return false;
  }
}

export function buildOfflineHtmlWidgetFile(options: {
  presetId: WidgetPresetId;
  surface: WidgetSurfaceTheme;
  city: CityOption;
  prayerData: FormattedPrayerTimes;
  hijriStr: string;
  banglaDateStr: string;
  gregorianStr: string;
  appUrl: string;
}): string {
  const { presetId, surface, city, prayerData, hijriStr, banglaDateStr, gregorianStr, appUrl } = options;
  const bangla = getBanglaDate(new Date());

  const themeVars: Record<WidgetSurfaceTheme, { bg: string; fg: string; muted: string; accent: string; border: string; activeBg: string }> = {
    frosted: {
      bg: 'rgba(255, 255, 255, 0.88)',
      fg: '#0f172a',
      muted: '#475569',
      accent: '#006A4E',
      border: 'rgba(15, 23, 42, 0.1)',
      activeBg: 'rgba(0, 106, 78, 0.14)',
    },
    obsidian: {
      bg: 'linear-gradient(135deg, #091217 0%, #0d1f26 100%)',
      fg: '#f8fafc',
      muted: '#94a3b8',
      accent: '#f59e0b',
      border: 'rgba(245, 158, 11, 0.28)',
      activeBg: 'rgba(245, 158, 11, 0.16)',
    },
    emerald: {
      bg: 'linear-gradient(135deg, #032e22 0%, #064e3b 65%, #075e46 100%)',
      fg: '#ffffff',
      muted: '#a7f3d0',
      accent: '#fbbf24',
      border: 'rgba(251, 191, 36, 0.35)',
      activeBg: 'rgba(255, 255, 255, 0.14)',
    },
    snow: {
      bg: '#ffffff',
      fg: '#0f172a',
      muted: '#64748b',
      accent: '#059669',
      border: 'rgba(5, 150, 105, 0.18)',
      activeBg: '#ecfdf5',
    },
  };

  const t = themeVars[surface];

  const prayerArrayJson = JSON.stringify([
    { id: 'Fajr', name: 'ফজর', startMs: prayerData.fajrDate.getTime(), time: prayerData.fajr.replace(/ AM| PM/g, '') },
    { id: 'Dhuhr', name: 'যুহর', startMs: prayerData.dhuhrDate.getTime(), time: prayerData.dhuhr.replace(/ AM| PM/g, '') },
    { id: 'Asr', name: 'আসর', startMs: prayerData.asrDate.getTime(), time: prayerData.asr.replace(/ AM| PM/g, '') },
    { id: 'Maghrib', name: 'মাগরিব', startMs: prayerData.maghribDate.getTime(), time: prayerData.maghrib.replace(/ AM| PM/g, '') },
    { id: 'Isha', name: 'ইশা', startMs: prayerData.ishaDate.getTime(), time: prayerData.isha.replace(/ AM| PM/g, '') },
  ]);

  return `<!doctype html>
<html lang="bn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
<title>Zikr+ Live Slim Widget — ${city.name}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Noto Sans Bengali','Segoe UI',sans-serif}
  body{min-height:100vh;display:flex;align-items:center;justify-content:center;background:transparent;padding:8px}
  .widget{width:100%;max-width:410px;background:${t.bg};color:${t.fg};border:1px solid ${t.border};border-radius:22px;padding:12px 14px;box-shadow:0 12px 30px -10px rgba(0,0,0,.28);backdrop-filter:blur(16px);overflow:hidden}
  .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .dates{font-size:11px;line-height:1.35;color:${t.muted}}
  .dates strong{color:${t.fg};font-size:12px;display:block}
  .sun{text-align:right;font-size:10.5px;color:${t.muted};font-variant-numeric:tabular-nums}
  .waqts{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:10px 0 8px}
  .w-item{text-align:center;padding:6px 2px;border-radius:12px;transition:.2s}
  .w-item.active{background:${t.activeBg};outline:1px solid ${t.border}}
  .w-name{font-size:10px;font-weight:700;opacity:.85}
  .w-time{font-size:11.5px;font-weight:800;margin-top:2px;font-variant-numeric:tabular-nums}
  .w-item.active .w-name,.w-item.active .w-time{color:${t.accent}}
  .bar-wrap{height:3px;border-radius:99px;background:${t.border};overflow:hidden;margin:6px 0}
  .bar-fill{height:100%;background:${t.accent};border-radius:99px;width:45%;transition:width .6s ease}
  .footer{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;font-weight:700;color:${t.muted}}
  .dock{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid ${t.border}}
  .dock a{text-decoration:none;color:${t.fg};font-size:9.5px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 2px;border-radius:11px;background:${t.activeBg}}
  .tap-btn{border:none;background:${t.accent};color:#fff;font-size:11px;font-weight:800;padding:4px 10px;border-radius:99px;cursor:pointer}
</style>
</head>
<body>
  <div class="widget" data-preset="${presetId}">
    <div class="row">
      <div class="dates">
        <strong>${hijriStr}</strong>
        <span>${bangla.formattedBnWithDay} · ${gregorianStr}</span>
      </div>
      <div class="sun">
        <div>☀️ ${prayerData.sunrise} · 🌇 ${prayerData.sunsetRange.split('-')[0].trim()}</div>
        <div>📍 ${city.name}</div>
      </div>
    </div>

    <div class="waqts" id="waqts"></div>
    <div class="bar-wrap"><div class="bar-fill" id="progressBar"></div></div>

    <div class="footer">
      <span id="liveTimer">সক্রিয় ওয়াক্ত গণনা হচ্ছে...</span>
      <button class="tap-btn" id="tasbeehBtn">+১ জিকির (<span id="zikrCount">0</span>)</button>
    </div>

    <div class="dock">
      <a href="${appUrl}?tab=quran">📖 কুরআন</a>
      <a href="${appUrl}?tab=salat">🕌 সালাত</a>
      <a href="${appUrl}?tab=hadith">📚 হাদিস</a>
      <a href="${appUrl}?tab=dua">🤲 দোয়া</a>
      <a href="${appUrl}?tab=seerat">🌱 সীরাত</a>
      <a href="${appUrl}?tab=zikr">📿 জিকির</a>
    </div>
  </div>

<script>
(function(){
  const toBn = s => String(s).replace(/\\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const prayers = ${prayerArrayJson};
  const waqtsEl = document.getElementById('waqts');
  const timerEl = document.getElementById('liveTimer');
  const barEl = document.getElementById('progressBar');
  const countEl = document.getElementById('zikrCount');
  let zCount = Number(localStorage.getItem('zikr_widget_tap') || '0');
  countEl.textContent = toBn(zCount);
  document.getElementById('tasbeehBtn').addEventListener('click', () => {
    zCount += 1;
    localStorage.setItem('zikr_widget_tap', String(zCount));
    countEl.textContent = toBn(zCount);
  });

  function tick(){
    const now = Date.now();
    let activeIdx = 0;
    for(let i=0;i<prayers.length;i++){
      if(now >= prayers[i].startMs) activeIdx = i;
    }
    const active = prayers[activeIdx];
    const nextIdx = (activeIdx + 1) % prayers.length;
    const nextMs = nextIdx === 0 && now >= prayers[4].startMs ? prayers[0].startMs + 86400000 : prayers[nextIdx].startMs;
    const total = Math.max(1, nextMs - active.startMs);
    const elapsed = Math.max(0, now - active.startMs);
    const remain = Math.max(0, nextMs - now);
    const pct = Math.min(100, Math.max(4, Math.round((elapsed / total) * 100)));

    waqtsEl.innerHTML = prayers.map((p, idx) =>
      '<div class="w-item'+(idx===activeIdx?' active':'')+'">' +
        '<div class="w-name">'+p.name+'</div>' +
        '<div class="w-time">'+toBn(p.time)+'</div>' +
      '</div>'
    ).join('');

    const fmt = ms => {
      const s = Math.floor(ms/1000);
      const h = Math.floor(s/3600);
      const m = Math.floor((s%3600)/60);
      const sec = s%60;
      return (h>0?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
    };
    timerEl.textContent = active.name + ' · অতিবাহিত ' + toBn(fmt(elapsed)) + ' · বাকি ' + toBn(fmt(remain));
    barEl.style.width = pct + '%';
  }
  tick();
  setInterval(tick, 1000);
})();
</script>
</body>
</html>`;
}

export function downloadOfflineHtmlWidget(
  fileName: string,
  htmlContent: string
): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadAndroidAppWidgetKit(city: CityOption): void {
  const kitText = `========================================================================
Zikr+ Native Android AppWidgetProvider Starter Kit (Kotlin + XML)
City Default: ${city.name} (${city.lat}, ${city.lng})
Drop these files into your Android Studio / Capacitor / TWA project
so Zikr+ appears natively inside Android's "Apps | Widgets" menu.
========================================================================

------------------------------------------------------------------------
1) AndroidManifest.xml (Add inside <application>...</application>)
------------------------------------------------------------------------
<receiver
    android:name=".widgets.ZikrSlimHorizonWidgetProvider"
    android:exported="true"
    android:label="Zikr+ স্লিম নূর হরাইজন (৪×১)">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/zikr_widget_horizon_info" />
</receiver>

<receiver
    android:name=".widgets.ZikrWaqtProWidgetProvider"
    android:exported="true"
    android:label="Zikr+ পাঁচ ওয়াক্ত স্লিম প্রো (৪×২)">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/zikr_widget_waqt_info" />
</receiver>

------------------------------------------------------------------------
2) res/xml/zikr_widget_horizon_info.xml
------------------------------------------------------------------------
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="64dp"
    android:targetCellWidth="4"
    android:targetCellHeight="1"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/widget_horizon_slim"
    android:resizeMode="horizontal"
    android:widgetCategory="home_screen" />

------------------------------------------------------------------------
3) res/xml/zikr_widget_waqt_info.xml
------------------------------------------------------------------------
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="250dp"
    android:minHeight="110dp"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:initialLayout="@layout/widget_waqt_pro_slim"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen" />

------------------------------------------------------------------------
4) res/layout/widget_horizon_slim.xml (4x1 Ultra-Slim Capsule)
------------------------------------------------------------------------
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_root"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="@drawable/zikr_slim_glass_bg"
    android:orientation="horizontal"
    android:padding="12dp"
    android:gravity="center_vertical">

    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:orientation="vertical">

        <TextView
            android:id="@+id/tv_active_waqt"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="আসর · ০৪:১১"
            android:textColor="#006A4E"
            android:textSize="13sp"
            android:textStyle="bold" />

        <ProgressBar
            android:id="@+id/pb_waqt_progress"
            style="?android:attr/progressBarStyleHorizontal"
            android:layout_width="match_parent"
            android:layout_height="4dp"
            android:layout_marginTop="4dp"
            android:max="100"
            android:progress="55" />

        <TextView
            android:id="@+id/tv_tri_dates"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:text="হিজরি · বাংলা বঙ্গাব্দ"
            android:textColor="#475569"
            android:textSize="10sp" />
    </LinearLayout>

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginStart="10dp"
        android:gravity="end"
        android:orientation="vertical">

        <TextView
            android:id="@+id/tv_sun_times"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="০৬:২২ / ০৫:১১"
            android:textColor="#0F172A"
            android:textSize="10sp"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/tv_city"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="${city.name}"
            android:textColor="#006A4E"
            android:textSize="10sp" />
    </LinearLayout>
</LinearLayout>

------------------------------------------------------------------------
5) app/src/main/java/.../widgets/ZikrSlimHorizonWidgetProvider.kt
------------------------------------------------------------------------
package app.zikrplus.widgets

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.RemoteViews
import app.zikrplus.R

class ZikrSlimHorizonWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            val views = RemoteViews(context.packageName, R.layout.widget_horizon_slim)
            val launchIntent = Intent(Intent.ACTION_VIEW, Uri.parse("https://zikrplus.app/?tab=salat"))
            val pending = PendingIntent.getActivity(
                context,
                appWidgetId,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_root, pending)
            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}
`;
  const blob = new Blob([kitText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ZikrPlus-Android-Native-Widgets-Kit.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
