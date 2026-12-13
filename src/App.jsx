import React, { useState, useEffect, useRef } from 'react';

/**
 * Konfigurasi Tema Warna v3
 * Menyediakan 6 pilihan tema estetik termasuk Cozy Christmas.
 */
const THEMES = {
  pink: {
    label: 'Romantic Pink',
    desc: 'Manis & Lembut',
    bgClass: 'bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 text-rose-950',
    cardClass: 'bg-white/85 border-white/70 text-rose-950',
    btnPrimary: 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-300/50',
    accentText: 'text-rose-600',
    dotActive: 'bg-rose-500',
    previewBg: 'bg-pink-100 border-pink-300 text-rose-950',
    rawBg: 'linear-gradient(135deg, #fce7f3 0%, #fff1f2 50%, #fbcfe8 100%)',
    rawText: '#4c0519',
    rawPrimary: '#f43f5e',
  },
  blue: {
    label: 'Dreamy Blue',
    desc: 'Tenang & Damai',
    bgClass: 'bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-200 text-slate-900',
    cardClass: 'bg-white/85 border-white/70 text-slate-900',
    btnPrimary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-blue-300/50',
    accentText: 'text-blue-600',
    dotActive: 'bg-blue-500',
    previewBg: 'bg-blue-100 border-blue-300 text-slate-900',
    rawBg: 'linear-gradient(135deg, #e0f2fe 0%, #eff6ff 50%, #c7d2fe 100%)',
    rawText: '#0f172a',
    rawPrimary: '#3b82f6',
  },
  dark: {
    label: 'Midnight Star',
    desc: 'Elegan & Syahdu',
    bgClass: 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100',
    cardClass: 'bg-slate-900/75 border-indigo-400/25 text-slate-100',
    btnPrimary: 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-900/50',
    accentText: 'text-indigo-300',
    dotActive: 'bg-indigo-400',
    previewBg: 'bg-slate-800 border-slate-600 text-white',
    rawBg: 'linear-gradient(135deg, #020617 0%, #1e1b4b 50%, #0f172a 100%)',
    rawText: '#f1f5f9',
    rawPrimary: '#6366f1',
  },
  matcha: {
    label: 'Soft Matcha',
    desc: 'Estetik & Adem',
    bgClass: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-100 text-emerald-950',
    cardClass: 'bg-white/85 border-emerald-200/70 text-emerald-950',
    btnPrimary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-300/50',
    accentText: 'text-emerald-700',
    dotActive: 'bg-emerald-600',
    previewBg: 'bg-emerald-100 border-emerald-300 text-emerald-950',
    rawBg: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 50%, #ecfccb 100%)',
    rawText: '#022c22',
    rawPrimary: '#059669',
  },
  sunset: {
    label: 'Warm Sunset',
    desc: 'Hangat & Romantis',
    bgClass: 'bg-gradient-to-br from-orange-100 via-amber-50 to-rose-200 text-orange-950',
    cardClass: 'bg-white/85 border-orange-200/70 text-orange-950',
    btnPrimary: 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-300/50',
    accentText: 'text-orange-600',
    dotActive: 'bg-orange-500',
    previewBg: 'bg-orange-100 border-orange-300 text-orange-950',
    rawBg: 'linear-gradient(135deg, #ffedd5 0%, #fffbeb 50%, #fecdd3 100%)',
    rawText: '#431407',
    rawPrimary: '#f97316',
  },
  christmas: {
    label: 'Cozy Christmas',
    desc: 'Natal Lucu & Hangat',
    isNew: true,
    bgClass: 'bg-christmas-pine text-[#fdf8f0]',
    cardClass: 'bg-[#fffdf7]/95 border-[#e2c285]/70 text-[#1b352b] shadow-2xl',
    btnPrimary: 'bg-[#b8323d] hover:bg-[#9c2731] text-[#fffdf7] shadow-[#b8323d]/30',
    accentText: 'text-[#b8323d]',
    dotActive: 'bg-[#b8323d]',
    previewBg: 'bg-[#16382c] border-[#d9b36c] text-[#fdf8f0]',
    rawBg: 'radial-gradient(ellipse at top, #1b4335 0%, #102a21 55%, #091914 100%)',
    rawText: '#fdf8f0',
    rawPrimary: '#b8323d',
  },
};

/**
 * Pilihan Efek Partikel Jatuh
 */
const EFFECTS = {
  hearts: { label: 'Hujan Love', icon: '💖', symbols: ['💖', '💕', '💗', '❤️'] },
  sakura: { label: 'Kelopak Sakura', icon: '🌸', symbols: ['🌸', '🌷', '💮'] },
  stars: { label: 'Bintang Jatuh', icon: '✨', symbols: ['✨', '⭐', '💫'] },
  snow: { label: 'Salju Natal', icon: '❄️', isSnow: true, symbols: [] },
  none: { label: 'Polos (Tanpa Efek)', icon: '☁️', symbols: [] },
};

/**
 * Preset GIF Karakter Lucu
 */
const PRESET_GIFS = {
  cewe: 'https://media.tenor.com/ef39678c183cf93f9c6d3df3e481b7a2/tenor.gif',
  cowo: 'https://media.tenor.com/mD2I3E8c-wEAAAAi/bear-hug.gif',
};

/**
 * Teks lucu untuk tombol "Nggak" yang menghindar
 */
const DODGE_TEXTS = [
  'Nggak',
  'Yakin nih?',
  'Jangan dong 🥺',
  'Pikir lagi deh',
  'Gabisa diklik wlee 😜',
  'Udah klik Mau aja!',
];

/**
 * Teks lucu khusus tema Natal untuk tombol "Nggak"
 */
const CHRISTMAS_DODGE_TEXTS = [
  'Nggak',
  'Santa liat lho 👀',
  'Nanti ga dapet kado!',
  'Yakin nih? ⛄',
  'Licin kena salju ❄️',
  'Klik Mau aja yuk 🎄',
];

/**
 * Ornamen Vektor Lampu Natal Berkedip (khusus tema Cozy Christmas)
 */
const ChristmasLights = () => (
  <div className="fixed top-0 left-0 right-0 pointer-events-none z-20 overflow-hidden">
    <svg
      viewBox="0 0 1200 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-14 md:h-16 min-w-[640px]"
      preserveAspectRatio="none"
    >
      <path
        d="M0 10 Q 150 48, 300 18 T 600 22 T 900 18 T 1200 14"
        stroke="rgba(226, 194, 133, 0.45)"
        strokeWidth="2"
        fill="none"
      />
      {[
        { cx: 90, cy: 27, color: '#f7d07a', delay: '0s' },
        { cx: 210, cy: 31, color: '#e05a64', delay: '0.6s' },
        { cx: 340, cy: 22, color: '#8fd1a6', delay: '1.1s' },
        { cx: 470, cy: 36, color: '#f7d07a', delay: '0.3s' },
        { cx: 600, cy: 24, color: '#e05a64', delay: '0.9s' },
        { cx: 730, cy: 34, color: '#f7d07a', delay: '1.4s' },
        { cx: 860, cy: 21, color: '#8fd1a6', delay: '0.4s' },
        { cx: 990, cy: 31, color: '#e05a64', delay: '1.0s' },
        { cx: 1110, cy: 23, color: '#f7d07a', delay: '0.2s' },
      ].map((bulb, i) => (
        <g key={i} className="confess-twinkle" style={{ animationDelay: bulb.delay }}>
          <rect x={bulb.cx - 3} y={bulb.cy - 2} width="6" height="5" rx="1" fill="#3a4f46" />
          <circle cx={bulb.cx} cy={bulb.cy + 10} r="12" fill={bulb.color} opacity="0.22" />
          <ellipse cx={bulb.cx} cy={bulb.cy + 9} rx="5" ry="7" fill={bulb.color} />
          <circle cx={bulb.cx - 1.5} cy={bulb.cy + 7} r="1.5" fill="#ffffff" opacity="0.7" />
        </g>
      ))}
    </svg>
  </div>
);

/**
 * Ilustrasi Vektor Kotak Kado Natal Lucu untuk Layar Pembuka
 */
const ChristmasGiftIcon = () => (
  <svg
    viewBox="0 0 120 120"
    className="w-28 h-28 md:w-32 md:h-32 mx-auto drop-shadow-xl"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M60 36 C46 14, 24 22, 34 36 C40 44, 54 40, 60 38 Z" fill="#e2b45a" />
    <path d="M60 36 C74 14, 96 22, 86 36 C80 44, 66 40, 60 38 Z" fill="#f0ca78" />
    <circle cx="60" cy="36" r="6" fill="#d49b38" />
    <rect x="18" y="36" width="84" height="18" rx="6" fill="#c93b47" />
    <rect x="52" y="36" width="16" height="18" fill="#f0ca78" />
    <rect x="24" y="54" width="72" height="52" rx="8" fill="#b02c37" />
    <rect x="52" y="54" width="16" height="52" fill="#e2b45a" />
    <circle cx="40" cy="76" r="3" fill="#fffdf7" />
    <circle cx="80" cy="76" r="3" fill="#fffdf7" />
    <ellipse cx="36" cy="82" rx="4" ry="2.2" fill="#f58b94" opacity="0.65" />
    <ellipse cx="84" cy="82" rx="4" ry="2.2" fill="#f58b94" opacity="0.65" />
    <path d="M56 81 Q60 85 64 81" stroke="#fffdf7" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="90" cy="38" rx="7" ry="4" transform="rotate(-20 90 38)" fill="#2f7d57" />
    <circle cx="85" cy="40" r="2.8" fill="#e05a64" />
  </svg>
);

/**
 * Topi Santa Mungil di Pojok Bingkai Foto
 */
const SantaHatBadge = () => (
  <svg
    viewBox="0 0 64 64"
    className="w-14 h-14 absolute -top-6 -right-5 rotate-12 drop-shadow-md pointer-events-none z-20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 44 C18 18, 42 10, 54 24 C46 28, 44 36, 46 44 Z" fill="#c93b47" />
    <rect x="8" y="40" width="42" height="11" rx="5.5" fill="#fffdf7" stroke="#ece4d5" strokeWidth="1.5" />
    <circle cx="54" cy="24" r="6" fill="#fffdf7" stroke="#ece4d5" strokeWidth="1.5" />
  </svg>
);

/**
 * Helper untuk menghindari XSS saat menanam teks ke dalam Standalone HTML
 */
const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

/**
 * Helper Enkripsi & Dekripsi Link Rahasia (UTF-8 & Emoji-safe Base64URL)
 * Menyembunyikan isi pesan, nama, lagu, dan nomor WA dari tampilan URL.
 */
const encodeConfessData = (data) => {
  try {
    const compactPayload = {
      g: data.gender || 'cewe',
      t: data.theme || 'pink',
      e: data.effect || 'hearts',
      n: (data.name || '').trim(),
      s: (data.sender || '').trim() || 'Seseorang',
      p1: data.p1 || '',
      p2: data.p2 || '',
      p3: data.p3 || '',
      w: (data.wa || '').replace(/[^0-9]/g, ''),
      wr: data.waReply || 'Hai, aku terima confess kamu! ❤️',
    };
    if (data.photo && data.photo.trim()) compactPayload.ph = data.photo.trim();
    if (data.music && data.music.trim()) compactPayload.m = data.music.trim();

    const jsonStr = JSON.stringify(compactPayload);
    const bytes = new TextEncoder().encode(jsonStr);
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });

    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (err) {
    console.error('Gagal mengenkripsi data link:', err);
    return '';
  }
};

const decodeConfessData = (encoded) => {
  try {
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonStr = new TextDecoder().decode(bytes);
    const d = JSON.parse(jsonStr);

    return {
      gender: d.g || 'cewe',
      theme: d.t || 'pink',
      effect: d.e || 'hearts',
      name: d.n || '',
      sender: d.s || 'Seseorang',
      p1: d.p1 || '',
      p2: d.p2 || '',
      p3: d.p3 || '',
      photo: d.ph || '',
      music: d.m || '',
      wa: d.w || '',
      waReply: d.wr || 'Hai, aku terima confess kamu! ❤️',
    };
  } catch (err) {
    console.error('Gagal membaca link rahasia:', err);
    return null;
  }
};

/**
 * Generator Standalone HTML v3
 * Menghasilkan 1 file HTML lengkap yang bisa langsung dibuka di browser mana pun.
 */
const generateStandaloneHTML = (data) => {
  const theme = THEMES[data.theme] || THEMES.pink;
  const effect = EFFECTS[data.effect] || EFFECTS.hearts;
  const photoUrl = data.photo || PRESET_GIFS[data.gender] || PRESET_GIFS.cewe;
  const isDark = data.theme === 'dark';
  const isChristmas = data.theme === 'christmas';
  const isSnow = data.effect === 'snow';
  const activeDodgeTexts = isChristmas ? CHRISTMAS_DODGE_TEXTS : DODGE_TEXTS;

  const safeName = escapeHtml(data.name || 'Kamu');
  const safeSender = escapeHtml(data.sender || 'Seseorang');
  const safeP1 = escapeHtml(data.p1 || 'Sebenernya udah lama aku pengen bilang sesuatu ke kamu...');
  const safeP2 = escapeHtml(data.p2 || 'Setiap ngobrol sama kamu, hari-hariku selalu terasa jauh lebih seru dan hangat.');
  const safeP3 = escapeHtml(data.p3 || 'Kamu mau nggak jadi pacarku? 🥺👉👈');
  const safeWa = escapeHtml((data.wa || '').replace(/[^0-9]/g, ''));
  const safeWaReply = encodeURIComponent(data.waReply || 'Hai, aku terima confess kamu! ❤️');
  const safeMusic = escapeHtml(data.music || '');
  const safePhoto = escapeHtml(photoUrl);
  const symbolsJson = JSON.stringify(effect.symbols);

  const christmasLightsHtml = isChristmas
    ? `<div class="fixed top-0 left-0 right-0 pointer-events-none z-20 overflow-hidden">
        <svg viewBox="0 0 1200 72" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-14 md:h-16 min-w-[640px]" preserveAspectRatio="none">
          <path d="M0 10 Q 150 48, 300 18 T 600 22 T 900 18 T 1200 14" stroke="rgba(226, 194, 133, 0.45)" stroke-width="2" fill="none" />
          <g class="twinkle"><circle cx="90" cy="37" r="12" fill="#f7d07a" opacity="0.22"/><ellipse cx="90" cy="36" rx="5" ry="7" fill="#f7d07a"/></g>
          <g class="twinkle" style="animation-delay:0.6s"><circle cx="250" cy="34" r="12" fill="#e05a64" opacity="0.22"/><ellipse cx="250" cy="33" rx="5" ry="7" fill="#e05a64"/></g>
          <g class="twinkle" style="animation-delay:1.1s"><circle cx="430" cy="36" r="12" fill="#8fd1a6" opacity="0.22"/><ellipse cx="430" cy="35" rx="5" ry="7" fill="#8fd1a6"/></g>
          <g class="twinkle" style="animation-delay:0.3s"><circle cx="600" cy="34" r="12" fill="#f7d07a" opacity="0.22"/><ellipse cx="600" cy="33" rx="5" ry="7" fill="#f7d07a"/></g>
          <g class="twinkle" style="animation-delay:0.9s"><circle cx="770" cy="35" r="12" fill="#e05a64" opacity="0.22"/><ellipse cx="770" cy="34" rx="5" ry="7" fill="#e05a64"/></g>
          <g class="twinkle" style="animation-delay:1.4s"><circle cx="950" cy="33" r="12" fill="#8fd1a6" opacity="0.22"/><ellipse cx="950" cy="32" rx="5" ry="7" fill="#8fd1a6"/></g>
          <g class="twinkle" style="animation-delay:0.4s"><circle cx="1110" cy="33" r="12" fill="#f7d07a" opacity="0.22"/><ellipse cx="1110" cy="32" rx="5" ry="7" fill="#f7d07a"/></g>
        </svg>
      </div>`
    : '';

  const musicHtml = safeMusic
    ? `<audio id="bgMusic" src="${safeMusic}" loop></audio>
      <button id="musicToggle" onclick="toggleMusic()" class="hidden fixed top-4 right-4 z-50 card-glass px-4 py-2 rounded-full text-xs font-semibold shadow-lg transition hover:scale-105 flex items-center gap-1.5">
        <span id="musicIcon">🎵</span>
        <span id="musicLabel">Pause</span>
      </button>`
    : '';

  const envelopeHtml = isChristmas
    ? `<div class="mb-5 float-slow cursor-pointer inline-block" onclick="openEnvelope()">
        <svg viewBox="0 0 120 120" class="w-28 h-28 mx-auto drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M60 36 C46 14, 24 22, 34 36 C40 44, 54 40, 60 38 Z" fill="#e2b45a"/>
          <path d="M60 36 C74 14, 96 22, 86 36 C80 44, 66 40, 60 38 Z" fill="#f0ca78"/>
          <circle cx="60" cy="36" r="6" fill="#d49b38"/>
          <rect x="18" y="36" width="84" height="18" rx="6" fill="#c93b47"/>
          <rect x="52" y="36" width="16" height="18" fill="#f0ca78"/>
          <rect x="24" y="54" width="72" height="52" rx="8" fill="#b02c37"/>
          <rect x="52" y="54" width="16" height="52" fill="#e2b45a"/>
          <circle cx="40" cy="76" r="3" fill="#fffdf7"/>
          <circle cx="80" cy="76" r="3" fill="#fffdf7"/>
          <path d="M56 81 Q60 85 64 81" stroke="#fffdf7" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </div>
      <p class="text-xs uppercase tracking-[0.22em] text-[#e2c285] font-semibold mb-2">Special Delivery • Edisi Natal</p>
      <h1 class="font-festive text-3xl md:text-4xl font-bold mb-3">Hai ${safeName}!</h1>
      <p class="text-base opacity-85 mb-8">Ada kado & surat rahasia dari <strong>${safeSender}</strong> buat kamu...</p>
      <button onclick="openEnvelope()" class="btn-primary px-8 py-4 rounded-full font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition">
        Buka Kadonya 🎁
      </button>`
    : `<div class="text-7xl mb-6 float-slow cursor-pointer" onclick="openEnvelope()">💌</div>
      <p class="text-sm uppercase tracking-widest opacity-70 font-semibold mb-2">Pesan Spesial</p>
      <h1 class="text-3xl md:text-4xl font-extrabold mb-3">Hai ${safeName}!</h1>
      <p class="text-base opacity-80 mb-8">Ada surat rahasia dari <strong>${safeSender}</strong> buat kamu...</p>
      <button onclick="openEnvelope()" class="btn-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition">
        Buka Suratnya ✨
      </button>`;

  const santaHatHtml = isChristmas
    ? `<svg viewBox="0 0 64 64" class="w-14 h-14 absolute -top-6 -right-5 rotate-12 drop-shadow-md pointer-events-none z-20" fill="none">
        <path d="M12 44 C18 18, 42 10, 54 24 C46 28, 44 36, 46 44 Z" fill="#c93b47"/>
        <rect x="8" y="40" width="42" height="11" rx="5.5" fill="#fffdf7" stroke="#ece4d5" stroke-width="1.5"/>
        <circle cx="54" cy="24" r="6" fill="#fffdf7" stroke="#ece4d5" stroke-width="1.5"/>
      </svg>`
    : '';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${isChristmas ? 'Kado Natal Rahasia' : 'Surat Rahasia'} Untuk ${safeName} ${isChristmas ? '🎄' : '💌'}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      background: ${theme.rawBg};
      color: ${theme.rawText};
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      overflow: hidden;
      min-height: 100vh;
    }
    .font-festive {
      font-family: 'Fraunces', Georgia, serif;
    }
    @keyframes fall {
      0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
      15% { opacity: 0.9; }
      100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
    }
    @keyframes snowDrift {
      0% { transform: translate3d(0, -10vh, 0); opacity: 0; }
      15% { opacity: 0.85; }
      50% { transform: translate3d(24px, 50vh, 0); }
      100% { transform: translate3d(-16px, 110vh, 0); opacity: 0; }
    }
    @keyframes twinkle {
      0%, 100% { opacity: 1; filter: drop-shadow(0 0 6px rgba(247, 208, 122, 0.75)); }
      50% { opacity: 0.45; filter: drop-shadow(0 0 2px rgba(247, 208, 122, 0.2)); }
    }
    .twinkle { animation: twinkle 2.4s ease-in-out infinite; }
    .particle {
      position: fixed;
      top: -10vh;
      pointer-events: none;
      z-index: 1;
      animation: fall linear infinite;
    }
    .snow-dot {
      position: fixed;
      top: -10vh;
      border-radius: 9999px;
      background: radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 70%, transparent 100%);
      pointer-events: none;
      z-index: 1;
      animation: snowDrift linear infinite;
    }
    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    .float-slow { animation: floatSlow 3s ease-in-out infinite; }
    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .fade-slide { animation: fadeSlide 0.5s ease forwards; }
    .btn-primary { background-color: ${theme.rawPrimary}; color: #ffffff; }
    .card-glass {
      background: ${isChristmas ? 'rgba(255, 253, 247, 0.96)' : isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.85)'};
      color: ${isChristmas ? '#1b352b' : theme.rawText};
      border: 1px solid ${isChristmas ? 'rgba(226, 194, 133, 0.65)' : isDark ? 'rgba(129, 140, 248, 0.25)' : 'rgba(255, 255, 255, 0.7)'};
      backdrop-filter: blur(16px);
    }
  </style>
</head>
<body class="flex items-center justify-center p-4 relative select-none">

  <div id="particlesContainer" class="fixed inset-0 pointer-events-none overflow-hidden"></div>
  ${christmasLightsHtml}
  ${musicHtml}

  <!-- Screen 0: Amplop / Kado -->
  <div id="screenEnvelope" class="text-center z-10 max-w-md w-full fade-slide">
    ${envelopeHtml}
  </div>

  <!-- Screen 1-3: Kartu Cerita -->
  <div id="screenCard" class="hidden card-glass p-7 md:p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center z-10 fade-slide">
    <div class="relative w-40 h-40 mx-auto mb-5">
      ${santaHatHtml}
      <div class="w-40 h-40 rounded-2xl overflow-hidden shadow-md border-4 ${isChristmas ? 'border-[#e2c285]/60' : 'border-white/50'} bg-black/5">
        <img src="${safePhoto}" alt="Memory" onerror="this.src='${PRESET_GIFS.cewe}'" class="w-full h-full object-cover pointer-events-none" />
      </div>
    </div>

    <div class="flex justify-center gap-2 mb-4">
      <span id="dot1" class="h-2 w-6 rounded-full transition-all btn-primary"></span>
      <span id="dot2" class="h-2 w-2 rounded-full bg-gray-400/40 transition-all"></span>
      <span id="dot3" class="h-2 w-2 rounded-full bg-gray-400/40 transition-all"></span>
    </div>

    <h2 class="${isChristmas ? 'font-festive' : ''} text-2xl font-extrabold mb-3">Hai, ${safeName}! ${isChristmas ? '🎄' : '✨'}</h2>
    <div class="min-h-[100px] flex items-center justify-center mb-6">
      <p id="messageText" class="text-base md:text-lg leading-relaxed font-medium opacity-90"></p>
    </div>

    <div id="nextAction">
      <button onclick="nextStep()" class="btn-primary w-full py-3.5 rounded-full font-bold text-base shadow-lg hover:scale-[1.03] active:scale-95 transition">
        Lanjut ➡️
      </button>
    </div>

    <div id="finalActions" class="hidden flex items-center justify-center gap-3 relative min-h-[60px]">
      <button id="btnYes" onclick="acceptConfess()" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-7 rounded-full shadow-lg transition-transform duration-200 z-20">
        Mau! ❤️
      </button>
      <button id="btnNo" class="bg-rose-500/90 hover:bg-rose-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150">
        Nggak
      </button>
    </div>
  </div>

  <!-- Screen 4: Diterima -->
  <div id="screenAccepted" class="hidden card-glass p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center z-10 fade-slide">
    <div class="text-6xl mb-4 animate-bounce">${isChristmas ? '🎄💖' : '🎉💖'}</div>
    <h2 class="${isChristmas ? 'font-festive' : ''} text-3xl font-extrabold mb-3">${isChristmas ? 'Merry Christmas! ✨' : 'Yeay!!'}</h2>
    <p class="text-base opacity-85 mb-6 leading-relaxed">
      Makasih ya ${safeName} udah bikin ${isChristmas ? 'Natal' : 'hari'} ${safeSender} jadi yang paling bahagia! 🥰
    </p>
    <a href="https://wa.me/${safeWa}?text=${safeWaReply}" target="_blank" rel="noopener noreferrer" class="inline-block w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-full shadow-lg hover:scale-105 transition">
      Kirim Jawaban ke WhatsApp 💬
    </a>
  </div>

  <script>
    const messages = [
      ${JSON.stringify(safeP1)},
      ${JSON.stringify(safeP2)},
      ${JSON.stringify(safeP3)}
    ];
    const dodgeTexts = ${JSON.stringify(activeDodgeTexts)};
    const symbols = ${symbolsJson};
    const isSnow = ${isSnow ? 'true' : 'false'};
    let step = 1;
    let dodgeCount = 0;
    let isPlaying = false;

    const container = document.getElementById('particlesContainer');
    if (isSnow) {
      for (let i = 0; i < 34; i++) {
        const el = document.createElement('div');
        el.className = 'snow-dot';
        const sz = 4 + Math.random() * 8;
        el.style.width = sz + 'px';
        el.style.height = sz + 'px';
        el.style.left = Math.random() * 100 + 'vw';
        el.style.opacity = (0.35 + Math.random() * 0.55).toString();
        el.style.animationDuration = (6 + Math.random() * 8) + 's';
        el.style.animationDelay = (Math.random() * 8) + 's';
        container.appendChild(el);
      }
    } else if (symbols.length > 0) {
      for (let i = 0; i < 20; i++) {
        const el = document.createElement('div');
        el.className = 'particle';
        el.innerText = symbols[i % symbols.length];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.fontSize = (14 + Math.random() * 16) + 'px';
        el.style.animationDuration = (5 + Math.random() * 7) + 's';
        el.style.animationDelay = (Math.random() * 6) + 's';
        container.appendChild(el);
      }
    }

    function openEnvelope() {
      document.getElementById('screenEnvelope').classList.add('hidden');
      document.getElementById('screenCard').classList.remove('hidden');
      renderStep();
      const audio = document.getElementById('bgMusic');
      const toggle = document.getElementById('musicToggle');
      if (audio) {
        if (toggle) toggle.classList.remove('hidden');
        audio.play().then(() => { isPlaying = true; updateMusicUI(); }).catch(() => {});
      }
    }

    function toggleMusic() {
      const audio = document.getElementById('bgMusic');
      if (!audio) return;
      if (audio.paused) {
        audio.play().then(() => { isPlaying = true; updateMusicUI(); }).catch(() => {});
      } else {
        audio.pause();
        isPlaying = false;
        updateMusicUI();
      }
    }

    function updateMusicUI() {
      const label = document.getElementById('musicLabel');
      const icon = document.getElementById('musicIcon');
      if (label) label.innerText = isPlaying ? 'Pause' : 'Play';
      if (icon) icon.innerText = isPlaying ? '🎵' : '🔇';
    }

    function renderStep() {
      const msgEl = document.getElementById('messageText');
      msgEl.innerText = messages[step - 1];
      for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById('dot' + i);
        if (i === step) {
          dot.className = 'h-2 w-6 rounded-full transition-all btn-primary';
        } else {
          dot.className = 'h-2 w-2 rounded-full bg-gray-400/40 transition-all';
        }
      }
      if (step === 3) {
        document.getElementById('nextAction').classList.add('hidden');
        document.getElementById('finalActions').classList.remove('hidden');
      }
    }

    function nextStep() {
      if (step < 3) {
        step++;
        renderStep();
      }
    }

    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');

    function moveNoButton(e) {
      if (e) e.preventDefault();
      dodgeCount++;
      btnNo.innerText = dodgeTexts[dodgeCount % dodgeTexts.length];
      const scale = Math.min(1 + dodgeCount * 0.1, 1.55);
      btnYes.style.transform = 'scale(' + scale + ')';

      const pad = 24;
      const maxX = Math.max(pad, window.innerWidth - btnNo.offsetWidth - pad);
      const maxY = Math.max(pad, window.innerHeight - btnNo.offsetHeight - pad);
      btnNo.style.position = 'fixed';
      btnNo.style.zIndex = '50';
      btnNo.style.left = (pad + Math.random() * (maxX - pad)) + 'px';
      btnNo.style.top = (pad + Math.random() * (maxY - pad)) + 'px';
    }

    btnNo.addEventListener('mouseenter', moveNoButton);
    btnNo.addEventListener('touchstart', moveNoButton, { passive: false });
    btnNo.addEventListener('click', moveNoButton);

    function acceptConfess() {
      document.getElementById('screenCard').classList.add('hidden');
      document.getElementById('screenAccepted').classList.remove('hidden');
      for (let i = 0; i < 25; i++) {
        const el = document.createElement('div');
        el.className = 'particle';
        el.innerText = ['🎉', '💖', '✨', '🥰', '❤️'][i % 5];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.fontSize = (18 + Math.random() * 18) + 'px';
        el.style.animationDuration = (2.5 + Math.random() * 3) + 's';
        container.appendChild(el);
      }
      setTimeout(() => {
        window.open("https://wa.me/${safeWa}?text=${safeWaReply}", "_blank");
      }, 1200);
    }
  </script>
</body>
</html>`;
};

/**
 * Komponen Efek Partikel Jatuh (Love / Sakura / Bintang / Salju Bokeh / Konfeti)
 */
const FallingParticles = ({ effect = 'hearts', celebrate = false }) => {
  const isSnow = effect === 'snow' && !celebrate;
  const symbols = celebrate
    ? ['🎉', '💖', '✨', '🥰', '❤️', '💐']
    : (EFFECTS[effect]?.symbols || []);

  const [particles] = useState(() =>
    Array.from({ length: 32 }, (_, idx) => ({
      id: idx,
      left: Math.random() * 100,
      size: 14 + Math.random() * 16,
      snowSize: 4 + Math.random() * 8,
      opacity: 0.35 + Math.random() * 0.55,
      duration: 5 + Math.random() * 7,
      delay: Math.random() * 6,
    }))
  );

  if (isSnow) {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {particles.map((p) => (
          <span
            key={p.id}
            className="confess-snow"
            style={{
              left: `${p.left}vw`,
              width: `${p.snowSize}px`,
              height: `${p.snowSize}px`,
              opacity: p.opacity,
              animationDuration: `${p.duration + 2}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (symbols.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.slice(0, 24).map((p, idx) => (
        <span
          key={p.id}
          className="confess-particle"
          style={{
            left: `${p.left}vw`,
            fontSize: `${p.size}px`,
            animationDuration: `${celebrate ? p.duration * 0.5 : p.duration}s`,
            animationDelay: `${celebrate ? p.delay * 0.2 : p.delay}s`,
          }}
        >
          {symbols[idx % symbols.length]}
        </span>
      ))}
    </div>
  );
};

/**
 * Komponen Viewer v3 (Tampilan yang dibuka oleh pasangan / gebetan)
 */
const Viewer = ({ data, onExitPreview }) => {
  const theme = THEMES[data.theme] || THEMES.pink;
  const isChristmas = data.theme === 'christmas';
  const activeDodgeTexts = isChristmas ? CHRISTMAS_DODGE_TEXTS : DODGE_TEXTS;
  const photoUrl = data.photo || PRESET_GIFS[data.gender] || PRESET_GIFS.cewe;
  const messages = [
    data.p1 || 'Sebenernya udah lama aku pengen bilang sesuatu ke kamu...',
    data.p2 || 'Setiap ngobrol sama kamu, hari-hariku selalu terasa jauh lebih seru dan hangat.',
    data.p3 || 'Kamu mau nggak jadi pacarku? 🥺👉👈',
  ];

  const [step, setStep] = useState(0); // 0: Amplop/Kado, 1-3: Slide, 4: Diterima
  const [isPlaying, setIsPlaying] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noBtnPos, setNoBtnPos] = useState(null);
  const [imgSrc, setImgSrc] = useState(photoUrl);

  const audioRef = useRef(null);
  const noBtnRef = useRef(null);

  useEffect(() => {
    setImgSrc(photoUrl);
  }, [photoUrl]);

  const handleOpenEnvelope = () => {
    setStep(1);
    if (audioRef.current && data.music) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleDodge = (e) => {
    if (e) e.preventDefault();
    setDodgeCount((c) => c + 1);
    const btnW = noBtnRef.current ? noBtnRef.current.offsetWidth : 120;
    const btnH = noBtnRef.current ? noBtnRef.current.offsetHeight : 48;
    const pad = 24;
    const maxX = Math.max(pad, window.innerWidth - btnW - pad);
    const maxY = Math.max(pad, window.innerHeight - btnH - pad);

    setNoBtnPos({
      left: pad + Math.random() * (maxX - pad),
      top: pad + Math.random() * (maxY - pad),
    });
  };

  const cleanWa = (data.wa || '').replace(/[^0-9]/g, '');
  const waText = encodeURIComponent(data.waReply || 'Hai, aku terima confess kamu! ❤️');
  const waLink = `https://wa.me/${cleanWa}?text=${waText}`;

  const handleAccept = () => {
    setStep(4);
    if (cleanWa && !onExitPreview) {
      setTimeout(() => {
        window.open(waLink, '_blank', 'noopener,noreferrer');
      }, 1200);
    }
  };

  const yesScale = Math.min(1 + dodgeCount * 0.1, 1.5);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-500 select-none ${theme.bgClass}`}>
      <FallingParticles effect={data.effect} celebrate={step === 4} />
      {isChristmas && <ChristmasLights />}

      {/* Tombol Kembali jika sedang dalam mode Live Preview dari Builder */}
      {onExitPreview && (
        <button
          onClick={onExitPreview}
          className="fixed top-4 left-4 z-50 bg-black/75 hover:bg-black text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg backdrop-blur-md transition flex items-center gap-1.5"
        >
          ← Kembali ke Builder
        </button>
      )}

      {/* Audio Player & Tombol Kontrol */}
      {data.music && (
        <>
          <audio ref={audioRef} src={data.music} loop />
          {step > 0 && (
            <button
              onClick={toggleMusic}
              className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-full text-xs font-semibold shadow-lg backdrop-blur-md border transition hover:scale-105 flex items-center gap-1.5 ${theme.cardClass}`}
            >
              <span>{isPlaying ? '🎵' : '🔇'}</span>
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          )}
        </>
      )}

      {/* STEP 0: Amplop / Kado Pembuka */}
      {step === 0 && (
        <div className="z-10 text-center max-w-md w-full confess-fade">
          <button
            onClick={handleOpenEnvelope}
            className="mb-5 inline-block confess-float focus:outline-none hover:scale-105 transition-transform"
            aria-label="Buka Surat"
          >
            {isChristmas ? (
              <ChristmasGiftIcon />
            ) : (
              <span className="text-7xl md:text-8xl block">💌</span>
            )}
          </button>
          <p
            className={`text-xs uppercase tracking-[0.22em] font-bold mb-2 ${
              isChristmas ? 'text-[#e2c285]' : 'opacity-70'
            }`}
          >
            {isChristmas ? 'Special Delivery • Edisi Natal' : 'Pesan Rahasia'}
          </p>
          <h1 className={`${isChristmas ? 'font-festive' : ''} text-3xl md:text-4xl font-extrabold mb-3`}>
            Hai {data.name || 'Kamu'}!
          </h1>
          <p className="text-base opacity-85 mb-8">
            {isChristmas ? 'Ada kado & surat rahasia dari ' : 'Ada surat spesial dari '}
            <span className="font-bold">{data.sender || 'Seseorang'}</span> buat kamu...
          </p>
          <button
            onClick={handleOpenEnvelope}
            className={`px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition ${theme.btnPrimary}`}
          >
            {isChristmas ? 'Buka Kadonya 🎁' : 'Buka Suratnya ✨'}
          </button>
        </div>
      )}

      {/* STEP 1 - 3: Slide Pesan Bertahap */}
      {step >= 1 && step <= 3 && (
        <div
          key={step}
          className={`z-10 max-w-sm w-full p-7 md:p-8 rounded-3xl shadow-2xl border backdrop-blur-xl text-center confess-fade ${theme.cardClass}`}
        >
          <div className="relative w-40 h-40 mx-auto mb-5">
            {isChristmas && <SantaHatBadge />}
            <div
              className={`w-40 h-40 rounded-2xl overflow-hidden shadow-md border-4 bg-black/5 ${
                isChristmas ? 'border-[#e2c285]/70' : 'border-white/50'
              }`}
            >
              <img
                src={imgSrc}
                alt="Confess visual"
                onError={() => setImgSrc(PRESET_GIFS.cewe)}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 mb-4">
            {[1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step === dot ? `w-6 ${theme.dotActive}` : 'w-2 bg-current opacity-25'
                }`}
              />
            ))}
          </div>

          <h2 className={`${isChristmas ? 'font-festive' : ''} text-2xl font-extrabold mb-3`}>
            Hai, {data.name || 'Kamu'}! {isChristmas ? '🎄' : '✨'}
          </h2>

          <div className="min-h-[104px] flex items-center justify-center mb-6">
            <p className="text-base md:text-lg leading-relaxed font-medium opacity-90 whitespace-pre-line">
              {messages[step - 1]}
            </p>
          </div>

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className={`w-full py-3.5 rounded-full font-bold text-base shadow-lg hover:scale-[1.03] active:scale-95 transition ${theme.btnPrimary}`}
            >
              Lanjut ➡️
            </button>
          ) : (
            <div className="flex items-center justify-center gap-3 relative min-h-[60px]">
              <button
                onClick={handleAccept}
                style={{ transform: `scale(${yesScale})` }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-7 rounded-full shadow-lg transition-transform duration-200 z-20"
              >
                Mau! ❤️
              </button>

              <button
                ref={noBtnRef}
                onMouseEnter={handleDodge}
                onTouchStart={handleDodge}
                onClick={handleDodge}
                style={
                  noBtnPos
                    ? {
                        position: 'fixed',
                        left: `${noBtnPos.left}px`,
                        top: `${noBtnPos.top}px`,
                        zIndex: 50,
                      }
                    : {}
                }
                className="bg-rose-500/90 hover:bg-rose-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-150 whitespace-nowrap"
              >
                {activeDodgeTexts[dodgeCount % activeDodgeTexts.length]}
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 4: Layar Selebrasi Diterima */}
      {step === 4 && (
        <div className={`z-10 max-w-sm w-full p-8 rounded-3xl shadow-2xl border backdrop-blur-xl text-center confess-fade ${theme.cardClass}`}>
          <div className="text-6xl mb-4 animate-bounce">{isChristmas ? '🎄💖' : '🎉💖'}</div>
          <h2 className={`${isChristmas ? 'font-festive' : ''} text-3xl font-extrabold mb-3`}>
            {isChristmas ? 'Merry Christmas! ✨' : 'Yeay!!'}
          </h2>
          <p className="text-base opacity-85 mb-6 leading-relaxed">
            Makasih ya <span className="font-bold">{data.name || 'Kamu'}</span> udah bikin{' '}
            {isChristmas ? 'Natal ' : 'hari '}
            <span className="font-bold">{data.sender || 'aku'}</span> jadi yang paling bahagia! 🥰
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-full shadow-lg hover:scale-105 transition"
          >
            Kirim Jawaban ke WhatsApp 💬
          </a>
        </div>
      )}
    </div>
  );
};

/**
 * Komponen Builder v3 (Wizard 4 Langkah untuk membuat & mengkustomisasi Web Confess)
 */
const Builder = ({ onPreview }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gender: 'cewe',
    theme: 'christmas',
    effect: 'snow',
    name: '',
    sender: '',
    p1: 'Sebenernya udah lama aku pengen bilang sesuatu ke kamu...',
    p2: 'Setiap ngobrol sama kamu, hari-hariku selalu terasa jauh lebih seru dan hangat.',
    p3: 'Kamu mau nggak jadi pacarku? 🥺👉👈',
    photo: '',
    music: '',
    wa: '',
    waReply: 'Hai, aku terima confess kamu! ❤️',
  });

  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const updateForm = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleGenerate = () => {
    if (!formData.name.trim()) {
      setErrorMsg('Nama target belum diisi nih!');
      return;
    }
    if (!formData.wa.trim()) {
      setErrorMsg('Nomor WhatsApp kamu wajib diisi ya biar jawabannya masuk.');
      return;
    }

    const baseUrl = window.location.origin + window.location.pathname;
    const secretCode = encodeConfessData(formData);

    if (!secretCode) {
      setErrorMsg('Terjadi kesalahan saat membuat link rahasia. Coba lagi ya.');
      return;
    }

    setGeneratedLink(`${baseUrl}?c=${secretCode}`);
    setStep(4);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = generatedLink;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch (err) {
        console.error('Gagal menyalin link:', err);
      }
      document.body.removeChild(textArea);
    }
  };

  const handleDownloadHTML = () => {
    const htmlContent = generateStandaloneHTML(formData);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeFileName = (formData.name || 'dia').toLowerCase().replace(/[^a-z0-9]+/g, '_');
    a.download = `confess_untuk_${safeFileName}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const stepTitles = [
    'Target & Nuansa',
    'Cerita & Kata-kata',
    'Media & WhatsApp',
    'Siap Dikirim! 🎉',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-rose-50/40 to-indigo-50/50 flex flex-col items-center justify-center p-4 py-10 font-sans text-slate-800">
      <div className="max-w-xl w-full bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-xl border border-slate-200/70">
        {/* Header Badge */}
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
            💌 Web Confess v3
          </span>
          <button
            onClick={() => onPreview(formData)}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full transition"
          >
            👁️ Live Preview
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-7 relative px-1">
          <div className="absolute left-2 right-2 top-1/2 h-1 bg-slate-200 -z-0 -translate-y-1/2 rounded-full" />
          <div
            className="absolute left-2 top-1/2 h-1 bg-rose-500 -z-0 -translate-y-1/2 rounded-full transition-all duration-300"
            style={{ width: `calc(${((step - 1) / 3) * 100}% - 16px)` }}
          />
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => num < 4 && setStep(num)}
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-sm transition-all ${
                step >= num
                  ? 'bg-rose-500 text-white scale-105'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        <h1 className="text-2xl font-extrabold text-center mb-6 text-slate-800">
          {stepTitles[step - 1]}
        </h1>

        {/* STEP 1: Target, Tema & Efek */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Mau confess ke siapa?
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'cewe', emoji: '👧', label: 'Buat Cewe' },
                  { id: 'cowo', emoji: '👦', label: 'Buat Cowo' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateForm('gender', opt.id)}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      formData.gender === opt.id
                        ? 'border-rose-500 bg-rose-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span className="text-3xl">{opt.emoji}</span>
                    <span className="font-bold text-slate-800">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Pilih Tema Warna
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {Object.entries(THEMES).map(([key, t]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      updateForm('theme', key);
                      if (key === 'christmas') {
                        updateForm('effect', 'snow');
                      }
                    }}
                    className={`relative p-3 rounded-2xl border-2 text-left transition-all ${t.previewBg} ${
                      formData.theme === key
                        ? 'ring-2 ring-rose-500 border-rose-500 scale-[1.02]'
                        : 'border-transparent opacity-85 hover:opacity-100'
                    }`}
                  >
                    {t.isNew && (
                      <span className="absolute -top-2 -right-1.5 px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#c93b47] text-white shadow">
                        🎄 Baru
                      </span>
                    )}
                    <div className="font-bold text-sm">{t.label}</div>
                    <div className="text-xs opacity-75">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Efek Animasi Jatuh
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {Object.entries(EFFECTS).map(([key, ef]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updateForm('effect', key)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${
                      formData.effect === key
                        ? 'border-rose-500 bg-rose-50 text-rose-800'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="text-lg">{ef.icon}</span>
                    <span>{ef.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-7 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-md transition"
              >
                Lanjut ➡️
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Nama & Cerita Bertahap */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Target / Gebetan *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                  placeholder="Contoh: Seren"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Kamu (Pengirim)
                </label>
                <input
                  type="text"
                  value={formData.sender}
                  onChange={(e) => updateForm('sender', e.target.value)}
                  placeholder="Contoh: Aku / Nama kamu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none text-sm"
                />
              </div>
            </div>

            <div className="p-4 bg-rose-50/60 border border-rose-100 rounded-2xl space-y-3">
              <p className="text-xs font-bold text-rose-700">
                📝 Atur Cerita Bertahap (Biar makin baper!)
              </p>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Slide 1 — Pembuka
                </label>
                <textarea
                  rows={2}
                  value={formData.p1}
                  onChange={(e) => updateForm('p1', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-400 outline-none text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Slide 2 — Isi Hati
                </label>
                <textarea
                  rows={2}
                  value={formData.p2}
                  onChange={(e) => updateForm('p2', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-400 outline-none text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Slide 3 — Pertanyaan Inti (Nembak)
                </label>
                <textarea
                  rows={2}
                  value={formData.p3}
                  onChange={(e) => updateForm('p3', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-400 outline-none text-sm bg-white"
                />
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold transition"
              >
                ← Kembali
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-7 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-md transition"
              >
                Lanjut ➡️
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Foto/GIF, Lagu & WhatsApp */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Link Foto Kenangan / GIF Custom (Opsional)
              </label>
              <input
                type="url"
                value={formData.photo}
                onChange={(e) => updateForm('photo', e.target.value)}
                placeholder="https://files.catbox.moe/foto.jpg (kosongkan untuk GIF bawaan)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Link Lagu MP3 / Catbox (Opsional)
              </label>
              <input
                type="url"
                value={formData.music}
                onChange={(e) => updateForm('music', e.target.value)}
                placeholder="https://files.catbox.moe/lagu.mp3"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 outline-none text-sm"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Lagu akan otomatis diputar saat dia mengklik tombol "Buka Suratnya".
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nomor WhatsApp Kamu *
              </label>
              <input
                type="tel"
                value={formData.wa}
                onChange={(e) => updateForm('wa', e.target.value)}
                placeholder="628123456789"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 outline-none text-sm"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Awali dengan 62 (tanpa tanda + atau spasi).
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Pesan Balasan Otomatis di WhatsApp
              </label>
              <input
                type="text"
                value={formData.waReply}
                onChange={(e) => updateForm('waReply', e.target.value)}
                placeholder="Hai, aku terima confess kamu! ❤️"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-400 outline-none text-sm"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                ⚠️ {errorMsg}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold transition"
              >
                ← Kembali
              </button>
              <button
                type="button"
                onClick={handleGenerate}
                className="px-7 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-md transition"
              >
                Buat Web Confess! ✨
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Hasil (Preview, Copy Link, Download HTML) */}
        {step === 4 && (
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => onPreview(formData)}
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              👁️ Coba Buka Hasilnya Sekarang (Live Preview)
            </button>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
              <p className="text-xs font-bold text-emerald-800 mb-2">
                🔗 Opsi 1: Copy Link (Gunakan setelah deploy di Vercel)
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  className="flex-1 bg-white border border-emerald-200 px-3 py-2 rounded-xl text-xs text-slate-600 outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shrink-0"
                >
                  {copied ? 'Tersalin ✓' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-center">
              <p className="text-xs font-bold text-sky-800 mb-1">
                📄 Opsi 2: Download File HTML Mandiri (v3)
              </p>
              <p className="text-[11px] text-sky-700/80 mb-3">
                Sudah termasuk amplop/kado, animasi jatuh, slide cerita, musik, dan efek konfeti dalam 1 file.
              </p>
              <button
                type="button"
                onClick={handleDownloadHTML}
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-bold shadow-sm transition"
              >
                ⬇️ Download confess_untuk_{formData.name || 'dia'}.html
              </button>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-slate-500 hover:text-rose-600 underline"
              >
                Edit ulang atau buat confess baru
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Root App Component
 * Mengatur mode Builder vs Viewer (berdasarkan URL params atau Live Preview)
 */
export default function App() {
  const [urlViewData, setUrlViewData] = useState(null);
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const secretCode = params.get('c');

    if (secretCode) {
      const decoded = decodeConfessData(secretCode);
      if (decoded) {
        setUrlViewData(decoded);
        return;
      }
    }

    // Tetap mendukung format link lama agar link sebelumnya tidak rusak
    if (params.get('mode') === 'view' || params.has('name')) {
      setUrlViewData({
        gender: params.get('gender') || 'cewe',
        theme: params.get('theme') || 'pink',
        effect: params.get('effect') || 'hearts',
        name: params.get('name') || '',
        sender: params.get('sender') || 'Seseorang',
        p1: params.get('p1') || '',
        p2: params.get('p2') || '',
        p3: params.get('p3') || '',
        photo: params.get('photo') || '',
        music: params.get('music') || params.get('song') || '',
        wa: params.get('wa') || '',
        waReply: params.get('waReply') || 'Hai, aku terima confess kamu! ❤️',
      });
    }
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .font-festive {
          font-family: 'Fraunces', Georgia, serif;
        }
        .bg-christmas-pine {
          background: radial-gradient(ellipse at top, #1b4335 0%, #102a21 55%, #091914 100%);
        }
        @keyframes confessFall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
          15% { opacity: 0.9; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
        @keyframes confessSnowDrift {
          0% { transform: translate3d(0, -10vh, 0); opacity: 0; }
          15% { opacity: 0.85; }
          50% { transform: translate3d(24px, 50vh, 0); }
          100% { transform: translate3d(-16px, 110vh, 0); opacity: 0; }
        }
        @keyframes confessTwinkle {
          0%, 100% { opacity: 1; filter: drop-shadow(0 0 6px rgba(247, 208, 122, 0.75)); }
          50% { opacity: 0.45; filter: drop-shadow(0 0 2px rgba(247, 208, 122, 0.2)); }
        }
        .confess-twinkle {
          animation: confessTwinkle 2.4s ease-in-out infinite;
        }
        .confess-particle {
          position: fixed;
          top: -10vh;
          pointer-events: none;
          animation: confessFall linear infinite;
        }
        .confess-snow {
          position: fixed;
          top: -10vh;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 70%, transparent 100%);
          pointer-events: none;
          animation: confessSnowDrift linear infinite;
        }
        @keyframes confessFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .confess-float {
          animation: confessFloat 3s ease-in-out infinite;
        }
        @keyframes confessFade {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .confess-fade {
          animation: confessFade 0.45s ease forwards;
        }
      `}</style>

      {urlViewData ? (
        <Viewer data={urlViewData} />
      ) : previewData ? (
        <Viewer data={previewData} onExitPreview={() => setPreviewData(null)} />
      ) : (
        <Builder onPreview={(data) => setPreviewData(data)} />
      )}
    </>
  );
}