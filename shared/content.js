/* Single source of truth for Muhammad Nouman's verified portfolio data.
   Order everywhere: 01 Caliber (flagship) → 02 Pico → 03 ClipPulse.
   Language: Pure, clean, premium English.
   NO fake testimonials, clients, prices, or unverified personal facts. */
window.PORTFOLIO_DATA = {
  owner: {
    name: 'Muhammad Nouman',
    heroHeadline: "It's Muhammad Nouman",
    initials: 'MN',
    role: 'Android App Developer',
    roles: ['Android Developer', 'Utility Engineer', 'Offline AI Builder', 'Video Toolmaker'],
    eyebrow: 'Android App Developer · Free Direct APKs',
    pitch: 'Three focused, ad-free Android apps built for real phones: Caliber v11.4 (84 quality tools + a high-speed parallel batch & whole-account video downloader), Pico (100% offline Glass UI AI chat), and ClipPulse v2.3 (free online Clip Studio using your own Gemini API key). Zero ads, zero trackers, zero forced logins.',
    email: 'noumanbtw@gmail.com',
    whatsappUrl: 'https://wa.me/923363745165',
    whatsappLabel: 'WhatsApp',
    githubUrl: 'https://github.com/noumanbtw',
    githubHandle: 'github.com/noumanbtw',
    year: 2026
  },
  about: {
    kicker: 'About Muhammad Nouman',
    heading: 'Builder of Caliber, Pico, and ClipPulse.',
    intro: 'Muhammad Nouman is the independent Android app builder behind Caliber, Pico, and ClipPulse — focused on fast, clean, ad-free utilities with zero tracking SDKs and zero forced accounts.',
    detail: 'Each app ships directly as a free APK: Caliber combines 84 quality tools with a smart parallel batch and whole-account downloader, Pico runs local AI offline inside a Glass UI workspace, and ClipPulse turns long videos into vertical shorts online using your own Gemini API key.',
    pillars: [
      { idx: '01', name: 'Caliber', role: 'v11.4 · 84 Quality Tools · Downloader', desc: '84 quality tools (most offline) plus a smart parallel batch downloader for tens of videos at once or a whole supported account in one shot.' },
      { idx: '02', name: 'Pico', role: 'Offline AI · Glass UI', desc: 'On-device llama.cpp chat with 20 verified GGUF presets, persistent local memory, and confirmation-first Whitelisted Agent Tools.' },
      { idx: '03', name: 'ClipPulse', role: 'v2.3 · Online Video Studio', desc: 'Free vertical clip studio powered online by your own Gemini API key — now with an embedded yt-dlp link engine, smart face-tracking, auto captions, and zero trackers.' }
    ]
  },
  stats: [
    { value: 3, suffix: '', label: 'Free Android Apps' },
    { value: 84, suffix: '', label: 'Quality Tools in Caliber' },
    { value: 20, suffix: '', label: 'Offline AI Presets (Pico)' },
    { value: 0, suffix: '', label: 'Ads, Trackers or Logins' }
  ],
  apps: [
    {
      id: 'caliber',
      index: '01',
      name: 'Caliber',
      accentWord: 'beast',
      category: 'v11.4 · 84 Quality Tools · Parallel Batch Downloader',
      tagline: 'Built like a Swiss Army knife strapped to a jetpack: 84 quality tools plus a Superman-speed parallel downloader that grabs tens of videos at once — or an entire supported account in one shot.',
      summary: 'Meet the flagship of the lineup. Caliber pairs 84 quality everyday utilities (most running fully offline) with a beast-mode media downloader powered by a live yt-dlp Nightly + aria2c 16× turbo engine. Instead of babying links one by one, queue tens of videos at once or grab a whole supported account in a single pass. Choose Best, 1080p, 720p, 480p, M4A, MP3, or Thumbnail — zero watermarks on supported links, Skip Ads / SponsorBlock, automatic 7-day engine updates, zero ads, zero tracking, and zero login. Actual transfer speed depends on your internet connection and the source server.',
      icon: 'assets/icon-caliber.png',
      iconAlt: 'Caliber app icon',
      screenshot: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/home_studio.png',
      screenshotAlt: 'Caliber v11.4 home screen showing 84 quality tools studio',
      apkUrl: 'https://drive.google.com/file/d/1MxCOfFxRdY_0n8azItAcBilMPDpQWTCa/view?usp=drivesdk',
      repoUrl: 'https://github.com/muhammadnoumanfb-create/caliber-app',
      statusTag: 'New · Caliber v11.4 — Creator, Media & Privacy Studio',
      updateNote: 'Caliber v11.4 — Creator, Media & Privacy Studio: better, more polished quality improvements across the studio, now a focused set of 84 quality tools (most offline). Turbo Media Link Studio with yt-dlp Nightly + FFmpeg + aria2c 16×, up to 3 parallel downloads, whole-account/playlist grabs (10 / 25 / 50 / All + Only New), in-app YouTube login with private on-device cookies, subtitles/transcript-only saves, instant thumbnails, Quick Share presets, home widget, Quick Settings tile, download scheduler, PIN-locked Private Vault and JSON backup. Creator studio adds Auto Captions (12 styles, RTL Urdu/Arabic), Audio Pro noise/vocal/music remover, Video Compressor to exact MB, Document Scanner PDF, Photo Privacy Blur, and EXIF GPS city/street/country with Open in Maps. Zero ads, zero tracking, zero login; actual speeds depend on your connection and source.',
      isStar: true,
      beastBadge: 'Faster Than One-by-One Downloading',
      beastHeadline: 'Download TENS of videos at once — or grab a WHOLE ACCOUNT in ONE SHOT.',
      beastLead: 'Up, up, and away from one-by-one copy-pasting! Caliber unleashes Superman-speed energy through a smart parallel download queue (1×, 2×, or 3× Turbo) — firing tens of videos together or pulling a whole supported account in one shot, with multiple files flying side by side. (Honest note: downloads run in a parallel smart queue, and real speed depends on your internet connection and the source server.)',
      beastStats: [
        { val: 'Tens', label: 'Videos queued together in a single batch' },
        { val: 'One Shot', label: 'Grab a whole supported account feed' },
        { val: 'Parallel', label: 'Smart multi-file queue (up to 3× Turbo)' },
        { val: '84', count: 84, label: 'Quality tools in the same clean APK' }
      ],
      specs: [
        { k: 'Version', v: 'v11.4 · Creator, Media & Privacy Studio' },
        { k: 'Engine', v: 'yt-dlp nightly · aria2c 16×' },
        { k: 'Toolbox', v: '84 quality tools (most offline)' },
        { k: 'Privacy', v: 'No ads · No tracking · No login' }
      ],
      highlights: [
        'Download tens of videos at once — a whole batch kicked off in one go',
        'Grab a whole supported account’s videos in one shot, zero manual looping',
        'Smart parallel queue (1× / 2× / 3× Turbo) moves many files side by side',
        '84 quality tools, SponsorBlock, no-watermark saves, and 7-day auto-updating engine'
      ],
      howItWorks: [
        { step: '01', title: 'Paste Links or an Account', desc: 'Drop a single clip, paste tens of video links at once, or paste a supported creator profile URL in one shot.' },
        { step: '02', title: 'Pick Quality & Parallel Mode', desc: 'Choose Best, 1080p, 720p, 480p, M4A, MP3, or Thumbnail — and run jobs in parallel at 1×, 2×, or 3× Turbo.' },
        { step: '03', title: 'Clean Output + Skip Ads', desc: 'Save clean, no-watermark files from TikTok and supported apps, auto-named into your chosen folder with WhatsApp Ready & Skip Ads options.' },
        { step: '04', title: 'Switch to 84 Quality Tools Anytime', desc: 'Jump straight into Beat & Lo-Fi Maker, Voice Studio & FX, Photo Enhancer, Photo Text Editor, search, Saved favorites, and local Vault.' }
      ],
      features: [
        { title: 'Download Tens of Videos at Once', desc: 'Launch an entire batch of tens of videos in one go instead of waiting clip by clip. Actual speed depends on your connection and source.' },
        { title: 'Whole Account in One Shot', desc: 'Paste a supported profile link and queue the whole account’s videos in one shot — no tedious manual copying.' },
        { title: 'yt-dlp + aria2c Parallel Engine', desc: 'Auto-updating yt-dlp Nightly paired with aria2c 16× turbo, 1× / 2× / 3× Turbo concurrency, file-name templates, and custom save folders.' },
        { title: 'TikTok Save, Audio & SponsorBlock', desc: 'Clean no-watermark video (Best to 480p), M4A/MP3 audio, thumbnails, WhatsApp Ready preset, and Skip Ads / SponsorBlock support.' },
        { title: '84 Quality Tools (Most Offline)', desc: 'Beat & Lo-Fi Maker, Voice Studio & FX, Photo Enhancer, Photo Text Editor, instant search, random dice picker, Saved & Recent, and Vault.' },
        { title: 'Auto Update · Zero Ads · Zero Login', desc: 'Silent 7-day engine auto-updates plus background scheduling tips — with zero ads, zero tracking SDKs, and zero forced accounts.' }
      ],
      crops: [
        { src: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/home_studio.png', full: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/home_studio.png', label: '01 · Home', title: 'Caliber v11.4 — 84 Quality Tools Home', caption: 'New home studio from the Caliber GitHub repo: 84 quality tools across creator, media, PDF, wallpaper and privacy — most fully offline.', alt: 'Caliber v11.4 home screen showing 84 quality tools', w: 720, h: 1448 },
        { src: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/media_studio.png', full: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/media_studio.png', label: '02 · Media Studio', title: 'Caliber — Media Link Studio Downloader', caption: 'Turbo downloader: yt-dlp Nightly + FFmpeg + aria2c 16×, parallel queue, whole-account and playlist grabs, subtitles and thumbnails.', alt: 'Caliber Media Link Studio downloader screen', w: 720, h: 1448 },
        { src: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/auto_captions.png', full: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/auto_captions.png', label: '03 · Captions', title: 'Caliber — Auto Captions Studio', caption: 'Multi-language dictation, SRT import, 12 caption presets and RTL Urdu/Arabic overlay burn-in into MP4, fully on-device.', alt: 'Caliber Auto Captions Studio screen', w: 720, h: 1448 },
        { src: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/audio_pro.png', full: 'https://raw.githubusercontent.com/muhammadnoumanfb-create/caliber-app/ce62af18c347a7968998eedfe606b6a5d00b11d5/screenshots/audio_pro.png', label: '04 · Audio Pro', title: 'Caliber — Audio Pro & Remover', caption: 'Lossless video-to-audio plus DSP noise remover, vocal remover for karaoke, and music remover for voice-only audio.', alt: 'Caliber Audio Pro and remover screen', w: 720, h: 1448 }
      ]
    },
    {
      id: 'pico',
      index: '02',
      name: 'Pico',
      accentWord: 'glass AI',
      category: 'Offline AI · Glass UI',
      tagline: '100% offline AI chat inside a sleek Glass UI workspace — runs directly on your Android device with no cloud, no account, and no trackers.',
      summary: 'Pico embeds a local llama.cpp engine right inside your phone. Download a compact verified GGUF model once — such as Dolphin 3.0 Qwen2.5 1.5B (894.1 MB) or Gemma-3 1B-IT QAT — and chat privately even in airplane mode. Its refreshed Glass UI organizes Chat, Memory, Skills, Whitelisted Agent Tools, and Offline Models behind translucent cards and a floating 5-tab bar.',
      icon: 'assets/icon-pico.png',
      iconAlt: 'Pico app icon',
      screenshot: 'assets/pico-glass-chat.jpg',
      screenshotAlt: 'Pico Android app screenshot — Glass UI offline llama.cpp chat screen',
      apkUrl: 'https://drive.google.com/file/d/1qA_M9M3Du5-lzyreZozUU3ORH13wzxyO/view?usp=drivesdk',
      specs: [
        { k: 'Engine', v: 'llama.cpp on-device' },
        { k: 'Models', v: '20 verified GGUF presets' },
        { k: 'Privacy', v: 'Offline · No trackers' }
      ],
      highlights: [
        'Local llama.cpp inference with compact GGUF models (~894 MB)',
        'Translucent Glass UI across Chat, Memory, Skills, Tools, and Settings',
        'Whitelisted Agent Tools that ask your confirmation before every action',
        '20 verified download presets + custom .gguf import and HF Token support'
      ],
      howItWorks: [
        { step: '01', title: 'Pick a Model Once', desc: 'Open Offline Models, browse 20 verified presets with Fast CDN and language filters, or import your own .gguf file.' },
        { step: '02', title: 'Load the Local Engine', desc: 'Tap Load Engine on the ChatML status card to boot llama.cpp locally on your phone processor.' },
        { step: '03', title: 'Chat & Store Local Memory', desc: 'Ask questions, toggle Web ON, Studio, Auto, or Short modes, dictate by voice, and keep memories strictly on-device.' },
        { step: '04', title: 'Approve Agent Tools', desc: 'Trigger Reminders, Calendar Events, Open URL, Open App, Live Call, or Image Studio — always behind explicit user approval.' }
      ],
      features: [
        { title: '100% On-Device AI Chat', desc: 'Verified local GGUF models run on your phone hardware for private conversations with zero cloud dependency.' },
        { title: 'Refreshed Glass UI Workspace', desc: 'Translucent stacked cards, crisp status badges, quick mode chips, and a floating 5-tab navigation bar.' },
        { title: 'Whitelisted Agent Tools', desc: 'Live Call, Image Studio, Reminder Notification (AlarmManager), Calendar Event, Open URL, and Open App — always confirmed first.' },
        { title: '20 Offline Model Presets', desc: 'Switch smoothly between downloaded GGUFs or pick new mirrors using Fast CDN and multilingual filters, plus Import .gguf and HF Token.' },
        { title: 'Persistent Local Memory', desc: 'Preferences and saved facts stay strictly inside your phone storage — never synced to remote servers.' },
        { title: 'Voice & Response Modes', desc: 'Hands-free mic input, audio read-aloud, quick copy, and instant switching between Web ON, Studio, Auto, and Short replies.' }
      ],
      crops: [
        {
          src: 'assets/pico-glass-chat.jpg',
          full: 'assets/pico-glass-chat.jpg',
          label: 'Glass Chat',
          title: 'Pico — Glass UI Offline Chat',
          caption: 'Dolphin 3.0 Qwen2.5 1.5B (ChatML, 894.1 MB) llama.cpp READY card, Web ON / Studio / Auto / Short modes, voice bar, and 5-tab glass navigation.',
          alt: 'Pico Glass UI chat interface showing llama.cpp READY status and voice prompt bar',
          w: 720, h: 1467
        },
        {
          src: 'assets/pico-glass-tools.jpg',
          full: 'assets/pico-glass-tools.jpg',
          label: 'Agent Tools',
          title: 'Pico — Whitelisted Agent Tools',
          caption: 'Explicit confirmation before every action: Live Call, Image Studio, Reminder Notification (AlarmManager), Calendar Event, Open URL, and Open App.',
          alt: 'Pico Glass UI Whitelisted Agent Tools screen with Live Call, Image Studio, and device actions',
          w: 720, h: 1467
        },
        {
          src: 'assets/pico-glass-models.jpg',
          full: 'assets/pico-glass-models.jpg',
          label: 'Offline Models',
          title: 'Pico — Offline Models Manager',
          caption: 'Downloaded on Device (894.1 MB), 20 Verified Download Presets with Fast CDN and language filters, Import .gguf, HF Token, and Gemma-3 1B-IT QAT.',
          alt: 'Pico Glass UI Offline Models manager showing 20 verified GGUF presets and download controls',
          w: 720, h: 1467
        }
      ]
    },
    {
      id: 'clippulse',
      index: '03',
      name: 'ClipPulse',
      accentWord: 'online',
      category: 'v2.3 · Online Video Studio',
      tagline: 'Turn long videos into sharp, captioned vertical shorts — powered online by your own Gemini API key, totally free, with zero trackers.',
      summary: 'ClipPulse v2.3 is a completely free online Clip Studio built around your own Gemini API key — no subscriptions, no paywalls, no tracking SDKs, and no forced accounts. Import MP4, MOV, or MKV footage through Android Photo Picker or paste a YouTube, TikTok, Reels, or web link for the embedded yt-dlp + FFmpeg + aria2c engine, then let smart face-tracking, verbatim auto captions in 12+ languages, and the AI Auto-Edit Director handle framing, pacing, zoom punches, SFX, and Voice DSP.',
      icon: 'assets/icon-clippulse.png',
      iconAlt: 'ClipPulse app icon',
      screenshot: 'assets/clippulse-studio.jpg',
      screenshotAlt: 'ClipPulse Android app screenshot — online Clip Studio controls and presets',
      apkUrl: 'https://drive.google.com/file/d/1tL92G0QT2xVMk1FuO14Qr1oiFOJ903iY/view?usp=drivesdk',
      repoUrl: 'https://github.com/muhammadnoumanfb-create/clippulse-app',
      statusTag: 'New · ClipPulse v2.3 — 30/60 FPS GPU Fix & UI Polish',
      updateNote: 'What is new in v2.3: 30/60 FPS GPU crash fix and UI polish, on top of 5×–10× smoother active-speaker face-tracking, 30–50% faster clip analysis, embedded yt-dlp + FFmpeg + aria2c 16× link engine with private in-app YouTube login, Gemini multi-model auto-fallback, share-to-ClipPulse, and your Gemini key encrypted on-device (AES-256-GCM). Works online with your own key — free, zero trackers.',
      specs: [
        { k: 'Version', v: 'v2.3 · GPU Fix & UI Polish' },
        { k: 'Mode', v: 'Online · Your Gemini key' },
        { k: 'Formats', v: 'MP4 · MOV · MKV' },
        { k: 'Privacy', v: 'Free · No trackers' }
      ],
      highlights: [
        'Bring-your-own Gemini API key — zero subscription or app paywall',
        'Android Photo Picker import (MP4, MOV, MKV) plus Paste Link tab',
        'One-toggle Auto Best Edit Engine with Dual Split vs Face Crop',
        'Creator Content Presets: Auto Viral, Podcast, and Nature',
        'v2.3: 30/60 FPS GPU fix, smoother face-tracking, faster analysis'
      ],
      howItWorks: [
        { step: '01', title: 'Add Your Gemini API Key', desc: 'Connect your personal Gemini API key in Settings so ClipPulse runs online under your own quota with zero middleman fees.' },
        { step: '02', title: 'Upload Video or Paste Link', desc: 'Select MP4, MOV, or MKV securely with Android Photo Picker or switch to the Paste Link tab.' },
        { step: '03', title: 'Toggle Auto Best Edit Engine', desc: 'Enable per-clip framing (Dual Split vs Face Crop), 1.15x pace, synced zoom punches, SFX, and Voice DSP.' },
        { step: '04', title: 'Pick a Preset & Export Shorts', desc: 'Switch between Auto Viral, Podcast, or Nature presets, review History, and save crisp captioned vertical clips.' }
      ],
      features: [
        { title: 'BYO Gemini API Key', desc: 'Runs online using your own Gemini API key — the app stays completely free with zero locked tiers or watermarks.' },
        { title: 'Auto Best Edit Engine', desc: 'A single toggle refines every vertical cut automatically for cleaner pacing and stronger viewer retention.' },
        { title: 'Dual Split vs Face Crop', desc: 'Adapts cleanly between dual-speaker split layouts and tight face-centered vertical framing.' },
        { title: '1.15x Pace & Zoom Punches', desc: 'Subtle speed tightening and synced zoom punches keep talking-head and reaction moments lively.' },
        { title: 'SFX, Voice DSP & Captions', desc: 'Polishes speech clarity while layering subtle sound effects and readable vertical captions.' },
        { title: 'Presets, History & Zero Trackers', desc: 'One-tap Auto Viral, Podcast, and Nature presets with dedicated History and Settings tabs — zero tracking SDKs.' }
      ],
      crops: [
        {
          src: 'assets/clippulse-crop-upload.jpg',
          full: 'assets/clippulse-studio.jpg',
          label: 'Import flow',
          title: 'ClipPulse — Upload or Paste Link',
          caption: 'Secure native Android Photo Picker supporting MP4, MOV, and MKV files, plus a quick Paste Link tab.',
          alt: 'Close-up of ClipPulse video upload and paste link tabs',
          w: 640, h: 470
        },
        {
          src: 'assets/clippulse-crop-engine.jpg',
          full: 'assets/clippulse-studio.jpg',
          label: 'Edit engine',
          title: 'ClipPulse — Auto Best Edit Engine',
          caption: 'Per-clip toggle combining Dual Split vs Face Crop, 1.15x pace, synced zoom punches, SFX, and Voice DSP.',
          alt: 'Close-up of ClipPulse Auto Best Edit Engine toggle switch',
          w: 640, h: 275
        },
        {
          src: 'assets/clippulse-crop-presets.jpg',
          full: 'assets/clippulse-studio.jpg',
          label: 'Presets',
          title: 'ClipPulse — Creator Content Presets',
          caption: 'Fast switching between Auto Viral, Podcast, and Nature presets alongside History and Settings tabs.',
          alt: 'Close-up of ClipPulse Creator Content Presets bar',
          w: 640, h: 294
        }
      ]
    }
  ],
  skills: [
    {
      index: '01',
      title: 'Android & Glass UI Craft',
      desc: 'Native Android interfaces built around 60fps gestures, disciplined typography, and modern scoped storage.',
      items: ['Kotlin & Coroutines', 'Jetpack Compose & Material 3', 'Translucent Glass UI Systems', 'Android Photo Picker', 'Custom Type & Micro-motion']
    },
    {
      index: '02',
      title: 'Queue Engines, On-Device AI & Video',
      desc: 'Parallel yt-dlp + aria2c downloads in Caliber, local llama.cpp inference in Pico, and Gemini-powered online editing in ClipPulse.',
      items: ['Parallel Batch Downloader (Caliber)', 'SponsorBlock & aria2c 16× (Caliber)', 'llama.cpp & GGUF Models (Pico)', 'Whitelisted Agent Tools (Pico)', 'BYO Gemini API Key (ClipPulse)']
    },
    {
      index: '03',
      title: 'Privacy & Transparent Design',
      desc: 'Clear product boundaries: zero ads, zero tracking SDKs, zero forced accounts — and user-owned API keys wherever online access is needed.',
      items: ['Offline-Capable Core (Caliber & Pico)', 'No Tracking · No Ads · No Login', 'Built-In Auto Update (Caliber)', 'Local Vault & Persistent Memory', 'Free Direct Signed APK Releases']
    }
  ],
  process: [
    { num: '01', title: 'Idea', desc: 'Every build begins with a real everyday annoyance: one-by-one video downloading buried in ads, private offline AI, or slow clip editing.' },
    { num: '02', title: 'Design', desc: 'Give each app its own personality — clean editorial utility, sleek Glass UI, thumb-first navigation, and zero clutter.' },
    { num: '03', title: 'Build', desc: 'Native Android engineering: parallel download queue with SponsorBlock, local llama.cpp engine, Gemini API workflow, and local Vault.' },
    { num: '04', title: 'Ship', desc: 'Publish free direct signed APKs with zero logins, zero trackers, and built-in engine auto updates inside Caliber.' }
  ],
  faqs: [
    {
      q: 'How do I install these Android APKs?',
      a: 'Download the APK from its Google Drive link, tap it in your Downloads folder, and allow "Install unknown apps" for your browser or file manager when Android prompts. You can turn that permission back off right after installing.'
    },
    {
      q: 'How fast is Caliber’s batch & account downloader?',
      a: 'Caliber runs downloads in parallel through a smart queue powered by yt-dlp nightly and aria2c 16× turbo (with 1×, 2×, and 3× Turbo concurrency), so you can launch tens of videos at once — or queue a whole supported account in one shot — instead of grabbing clips one by one. Actual speed depends on your internet connection and the source server; it never claims instant or guaranteed speeds or bypassing platform restrictions.'
    },
    {
      q: 'Does Caliber include offline tools and no-watermark downloads?',
      a: 'Yes! Caliber packs 84 quality tools (most running fully offline) alongside its no-watermark downloader for TikTok and other supported apps, M4A/MP3 audio and thumbnail saves, Skip Ads / SponsorBlock support, and 7-day engine auto updates — all with zero ads, zero tracking, and zero login.'
    },
    {
      q: 'Is Pico truly 100% offline?',
      a: 'Yes! Pico runs a local llama.cpp engine on your phone processor. Once you download a compact GGUF model, chat, local memory, reminders, and whitelisted device tools run completely offline — no cloud, no account, and no trackers. (Live Call and Image Studio also include optional online modes.)'
    },
    {
      q: 'What is inside Pico’s Glass UI and 20 model presets?',
      a: 'The Glass UI organizes Chat, Whitelisted Agent Tools, and Offline Models behind translucent cards and a floating 5-tab bar. Offline Models includes 20 verified download presets (with Fast CDN and multilingual filters), custom .gguf import, and optional HF Token support.'
    },
    {
      q: 'Is ClipPulse offline, and is it free?',
      a: 'ClipPulse v2.3 works online and uses your own Gemini API key. The app itself is completely free — zero ads, zero tracking SDKs, and zero forced accounts. (Offline mode applies to most of Caliber’s 84 quality tools and Pico.)'
    },
    {
      q: 'Where can I reach Muhammad Nouman or follow updates?',
      a: 'Email noumanbtw@gmail.com, message directly on WhatsApp (wa.me/923363745165), or follow releases on GitHub at github.com/noumanbtw — Caliber source at github.com/muhammadnoumanfb-create/caliber-app and ClipPulse source at github.com/muhammadnoumanfb-create/clippulse-app.'
    }
  ]
};
