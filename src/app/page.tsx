'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Music,
  Mic,
  Calendar,
  Monitor,
  Phone,
  Mail,
  Copy,
  Check,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  User,
  Globe,
  Headphones,
  AlertCircle,
  MessageSquare,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ExternalLink,
  MapPin,
} from 'lucide-react';

// ============================================================================
// BRAND DATA & CONSTANTS (Exact Content & Spelling)
// ============================================================================

const BRAND = {
  nameLine1: 'JMC PRODUCTION',
  nameLine2: '& MONETIZATION TOOLS',
  subheading: 'OFFICIAL MUSIC • VIDEO • EVENTS • DIGITAL MEDIA SERVICES',
  slogan: 'CREATING MUSIC • CONNECTING CULTURE • EMPOWERING DIGITAL SUCCESS',
  tagline: 'YOUR MUSIC • YOUR CULTURE • YOUR DIGITAL SUCCESS',
  footerNote:
    'ALL INDIA MUSIC & EVENT BOOKING | PROFESSIONAL MUSIC PRODUCTION | DIGITAL MEDIA | MONETIZATION SUPPORT',
  directorTitle: 'DIRECTOR & FOUNDER',
  directorName: 'BHIKHA KHAN JUNEJA',
  phone: '+91 8107244182',
  phoneHref: 'tel:+918107244182',
  email: 'bhikha16khan@gmail.com',
  emailHref: 'mailto:bhikha16khan@gmail.com',
  facebook: 'Bhikha Khan Juneja',
  facebookUrl: 'https://www.facebook.com/search/top?q=Bhikha%20Khan%20Juneja',
  instagram: 'Bhikha Khan Juneja 01',
  instagramUrl: 'https://www.instagram.com/explore/search/keyword/?q=Bhikha%20Khan%20Juneja%2001',
  address: 'Aasiyana, Dawarka, Sangariya, Jodhpur, Rajasthan, India.',
};

// Build WhatsApp URL dynamically at runtime
const buildWhatsAppUrl = (messageText = '') => {
  const base = ['https://', 'wa.me', '/918107244182'].join('');
  return messageText ? `${base}?text=${encodeURIComponent(messageText)}` : base;
};

const MARQUEE_ITEMS = [
  'Hindi Songs',
  'Sindhi Culture Songs',
  'Marwadi & Rajasthani Folk',
  'Gujarati Songs',
  'Punjabi Songs',
  'Sufi Songs',
  'Live Wedding Events',
  'YouTube, Facebook & Instagram Monetization',
  'Jodhpur HQ',
  'All India Booking',
];

const METRICS_DATA = [
  {
    value: '500+',
    label: 'PROJECTS DELIVERED',
    sublabel: 'Music videos, folk recordings & live shows',
    pct: 92,
    tag: 'CH 01',
    accent: '#F2C96B',
    glow: 'rgba(242, 201, 107, 0.35)',
  },
  {
    value: '28+',
    label: 'STATES COVERED',
    sublabel: 'All India booking — weddings, concerts & cultural events',
    pct: 88,
    tag: 'CH 02',
    accent: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.35)',
  },
  {
    value: '24/7',
    label: 'DIGITAL SUPPORT',
    sublabel: 'Monetization, payouts & account recovery',
    pct: 96,
    tag: 'CH 03',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  {
    value: '48kHz',
    label: 'STUDIO MASTER',
    sublabel: '24-bit recording, mixing & mastering chain',
    pct: 99,
    tag: 'CH 04',
    accent: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.35)',
  },
];

// Category-specific cinematic color grading tokens
const CATEGORY_THEMES = {
  music: {
    name: 'Royal Amber & Gold',
    primary: '#F2C96B',
    secondary: '#D97706',
    deepBg: 'rgba(59, 29, 10, 0.42)',
    border: 'rgba(242, 201, 107, 0.45)',
    conic: 'conic-gradient(from var(--angle), transparent 0deg, #F2C96B 70deg, #D97706 125deg, transparent 190deg, transparent 360deg)',
    chipHover: 'hover:border-[#F2C96B]/60 hover:bg-[#3B1D0A]/55',
    badgeBg: 'bg-[#3B1D0A]/80 border-[#F2C96B]/40 text-[#F2C96B]',
    tabActive: 'from-[#F2C96B] via-[#D97706] to-[#92400E] text-[#07060B]',
    iconBg: 'from-[#F2C96B]/25 to-[#92400E]/40 text-[#F2C96B] border-[#F2C96B]/40',
  },
  events: {
    name: 'Stage Crimson & Rose',
    primary: '#F43F5E',
    secondary: '#9F1239',
    deepBg: 'rgba(42, 10, 20, 0.46)',
    border: 'rgba(244, 63, 94, 0.45)',
    conic: 'conic-gradient(from var(--angle), transparent 0deg, #F43F5E 70deg, #F2C96B 125deg, transparent 190deg, transparent 360deg)',
    chipHover: 'hover:border-[#F43F5E]/60 hover:bg-[#2A0A14]/65',
    badgeBg: 'bg-[#2A0A14]/85 border-[#F43F5E]/40 text-[#FDA4AF]',
    tabActive: 'from-[#F43F5E] via-[#E11D48] to-[#9F1239] text-[#FFF1F2]',
    iconBg: 'from-[#F43F5E]/25 to-[#9F1239]/45 text-[#FDA4AF] border-[#F43F5E]/40',
  },
  digital: {
    name: 'Electric Cyan & Sapphire',
    primary: '#38BDF8',
    secondary: '#0369A1',
    deepBg: 'rgba(8, 27, 46, 0.50)',
    border: 'rgba(56, 189, 248, 0.45)',
    conic: 'conic-gradient(from var(--angle), transparent 0deg, #38BDF8 70deg, #0369A1 125deg, transparent 190deg, transparent 360deg)',
    chipHover: 'hover:border-[#38BDF8]/60 hover:bg-[#081B2E]/65',
    badgeBg: 'bg-[#081B2E]/85 border-[#38BDF8]/40 text-[#7DD3FC]',
    tabActive: 'from-[#38BDF8] via-[#0284C7] to-[#0369A1] text-[#04101A]',
    iconBg: 'from-[#38BDF8]/25 to-[#0369A1]/45 text-[#7DD3FC] border-[#38BDF8]/40',
  },
};

// Complete Service Directory (Exact Verbatim Items)
const SERVICE_CATEGORIES = [
  {
    id: 'music',
    index: '01',
    title: 'Music & Video Production',
    subtitle: 'Studio • Audio • Visuals',
    icon: Music,
    description:
      'End-to-end recording, arrangement, mixing, mastering, and cinematic video production rooted in regional heritage and modern clarity.',
    items: [
      'Hindi Music & Songs',
      'Sindhi Music & Songs',
      'Marwadi & Rajasthani Folk Songs',
      'Gujarati Songs',
      'Punjabi Songs',
      'Sufi Songs',
      'Sindhi Cultural Songs',
      'All Types of Music & Video Production',
      'Professional Recording, Mixing & Mastering',
      'All Musical Instruments Available',
    ],
  },
  {
    id: 'events',
    index: '02',
    title: 'Events & Entertainment',
    subtitle: 'Live Shows • All India Booking',
    icon: Calendar,
    description:
      'Curated live musical performances, wedding celebrations, cultural stages, and direct artist management across India.',
    items: [
      'Wedding & Shadi Events Booking',
      'Live Music Shows',
      'Cultural Programs',
      'Singer & Artist Booking',
      'All Types of Event & Program Booking',
    ],
  },
  {
    id: 'digital',
    index: '03',
    title: 'Digital Media & Monetization',
    subtitle: 'Platforms • Recovery • Support',
    icon: Monitor,
    description:
      'Dedicated technical assistance for creator monetization, payout resolution, and suspended account recovery across major platforms.',
    items: [
      'Facebook Monetization Support',
      'Instagram Monetization Support',
      'YouTube Channel Monetization',
      'Social Media Account Recovery Assistance',
      'Suspended Account Recovery Assistance',
      'Payment & Payout Issues',
      'Monetization Review & Technical Problems',
      'Social Media Account Support',
      'All Types of Digital Media Assistance',
    ],
  },
];

const STUDIO_HIGHLIGHTS = [
  { label: 'Multi-Genre Studio', sub: 'Folk, Sufi & Hindi', icon: Headphones },
  { label: 'All-India Live Shows', sub: 'Weddings & Concerts', icon: Globe },
  { label: 'Digital Monetization Desk', sub: 'YT • FB • Instagram', icon: ShieldCheck },
  { label: 'Direct Founder Access', sub: 'Personal Oversight', icon: User },
];

// ============================================================================
// SECURITY & SANITIZATION UTILITIES
// ============================================================================

const sanitizeInput = (value = '', maxLength = 200) =>
  String(value)
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);

const isValidPhone = (phone) => {
  const digits = String(phone).replace(/[\s\-()]/g, '');
  return /^(\+?\d{10,15})$/.test(digits);
};

const isValidEmail = (email) => {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e) => setPrefersReduced(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler);
      else mq.removeListener(handler);
    };
  }, []);

  return prefersReduced;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
}

function useJodhpurClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/**
 * Lightweight, zero-dependency Web Audio API synthesizer for subtle studio SFX.
 * Respects user mute toggle and browser autoplay policies gracefully.
 */
function useStudioSound(enabled) {
  const ctxRef = useRef(null);

  const getContext = () => {
    if (!enabled || typeof window === 'undefined') return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  };

  const playTone = ({ freq = 440, endFreq = null, duration = 0.09, type = 'sine', volume = 0.045 }) => {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Fail silently if audio context is blocked
    }
  };

  return useMemo(
    () => ({
      click: () => playTone({ freq: 520, endFreq: 340, duration: 0.06, type: 'triangle', volume: 0.035 }),
      tab: () => playTone({ freq: 392, endFreq: 587, duration: 0.11, type: 'sine', volume: 0.04 }),
      copy: () => {
        playTone({ freq: 659, endFreq: 880, duration: 0.08, type: 'sine', volume: 0.04 });
      },
      submit: () => {
        playTone({ freq: 330, endFreq: 440, duration: 0.11, type: 'sine', volume: 0.045 });
        setTimeout(() => playTone({ freq: 523, endFreq: 659, duration: 0.18, type: 'triangle', volume: 0.04 }), 85);
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled]
  );
}

function JmcMonogram({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="8"
        stroke="#F2C96B"
        strokeWidth="1.5"
        fill="#0D0A18"
      />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fill="#F2C96B"
        fontSize="12"
        fontWeight="700"
        fontFamily="Cinzel, Georgia, serif"
        letterSpacing="1"
      >
        JMC
      </text>
    </svg>
  );
}

/**
 * Full-viewport live-video-style Galaxy + Liquid Mirror Reflection background:
 * - Drifting volumetric nebula clouds (obsidian indigo, amber-gold, crimson, starlight blue)
 * - 170+ multi-depth parallax twinkling stars with subtle drift
 * - Occasional diagonal shooting-star streaks with fading trails
 * - Lower-viewport obsidian mirror plane with shimmering horizontally rippled reflections
 * - Subtle dark vignette overlay for crisp headline & service readability
 */
function CinematicStageCanvas({ scrollProgress, pointerRef }) {
  const canvasRef = useRef(null);
  const progressRef = useRef(scrollProgress);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let time = 0;

    // Volumetric drifting nebula clouds
    const nebulas = [
      { x: 0.22, y: 0.26, r: 0.42, vx: 0.00009, vy: 0.00004, color: '11, 8, 29', alpha: 0.72, phase: 0.0 },
      { x: 0.78, y: 0.22, r: 0.36, vx: -0.00007, vy: 0.00005, color: '75, 44, 10', alpha: 0.38, phase: 1.4 },
      { x: 0.52, y: 0.44, r: 0.40, vx: 0.00006, vy: -0.00004, color: '51, 11, 27', alpha: 0.36, phase: 2.8 },
      { x: 0.34, y: 0.52, r: 0.34, vx: -0.00005, vy: 0.00003, color: '14, 31, 58', alpha: 0.40, phase: 4.1 },
      { x: 0.72, y: 0.54, r: 0.30, vx: 0.00008, vy: -0.00003, color: '212, 155, 53', alpha: 0.14, phase: 5.2 },
    ];

    // 170 multi-depth parallax stars
    const stars = Array.from({ length: 170 }, (_, i) => {
      const depth = 0.25 + ((i * 73) % 100) / 130; // 0.25..1.02
      const tintPick = i % 5;
      const color =
        tintPick === 0
          ? '242, 201, 107' // champagne gold
          : tintPick === 1
          ? '255, 240, 200' // warm starlight
          : tintPick === 2
          ? '186, 224, 255' // cool blue-white
          : '246, 242, 234'; // crisp white
      return {
        x: ((i * 197.3) % 1000) / 1000,
        y: ((i * 353.7) % 1000) / 1000,
        size: (0.45 + ((i * 29) % 100) / 95) * (0.65 + depth * 0.65),
        depth,
        speedX: 0.000045 * (0.35 + depth),
        twinkleSpeed: 0.03 + (i % 7) * 0.014,
        twinkleOffset: i * 1.13,
        color,
        baseAlpha: 0.28 + ((i * 41) % 60) / 100,
      };
    });

    // Subtle shooting stars pool
    const shootingStars = [];
    let nextShootTime = 2.8;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
        return;
      }

      // Base deep space obsidian fill
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#05040A');
      skyGrad.addColorStop(0.55, '#090714');
      skyGrad.addColorStop(0.76, '#0E0A16');
      skyGrad.addColorStop(1, '#040308');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      const horizonY = height * 0.72;
      const scrollShift = progressRef.current * 42;
      const p = pointerRef.current;
      const normX = p && p.active && width > 0 ? p.x / width - 0.5 : 0;
      const normY = p && p.active && height > 0 ? p.y / height - 0.5 : 0;

      // 1. Volumetric Drifting Nebula Clouds (Upper Galaxy)
      nebulas.forEach((n, idx) => {
        if (!prefersReduced) {
          n.x += n.vx + Math.sin(time * 0.08 + n.phase) * 0.00004;
          n.y += n.vy + Math.cos(time * 0.06 + n.phase) * 0.00003;
          if (n.x < -0.2) n.x = 1.2;
          if (n.x > 1.2) n.x = -0.2;
          if (n.y < 0.02) n.y = 0.62;
          if (n.y > 0.64) n.y = 0.05;
        }

        const cx = n.x * width + normX * (26 + idx * 10);
        const cy = n.y * height + normY * (18 + idx * 6) - scrollShift * 0.25;
        const radius = Math.max(width, height) * n.r * (0.94 + 0.08 * Math.sin(time * 0.35 + n.phase));
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${n.color}, ${n.alpha})`);
        grad.addColorStop(0.5, `rgba(${n.color}, ${n.alpha * 0.42})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, horizonY + 80);
      });

      // 2. Multi-Depth Parallax Starfield
      stars.forEach((s) => {
        if (!prefersReduced) {
          s.x += s.speedX;
          if (s.x > 1.02) s.x = -0.02;
        }
        const px = s.x * width + normX * s.depth * 28;
        const py = (s.y * horizonY) + normY * s.depth * 18;
        const twinkle = 0.55 + 0.45 * Math.sin(time * s.twinkleSpeed * 18 + s.twinkleOffset);
        const alpha = s.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fill();

        // Soft halo on brighter stars
        if (s.size > 1.45 && alpha > 0.52) {
          ctx.beginPath();
          ctx.arc(px, py, s.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${alpha * 0.16})`;
          ctx.fill();
        }
      });

      // 3. Occasional Diagonal Shooting-Star Streaks
      if (!prefersReduced) {
        if (time >= nextShootTime && shootingStars.length < 2) {
          shootingStars.push({
            x: width * (0.1 + Math.random() * 0.65),
            y: height * (0.04 + Math.random() * 0.28),
            vx: 6.5 + Math.random() * 4.5,
            vy: 2.2 + Math.random() * 2.0,
            life: 0,
            maxLife: 46 + Math.random() * 24,
            length: 85 + Math.random() * 65,
          });
          nextShootTime = time + 3.2 + Math.random() * 4.5;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;

          const progress = st.life / st.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(st.vx, st.vy);
          const tailX = st.x - (st.vx / mag) * st.length;
          const tailY = st.y - (st.vy / mag) * st.length;

          const streakGrad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          streakGrad.addColorStop(0, 'rgba(242, 201, 107, 0)');
          streakGrad.addColorStop(0.7, `rgba(242, 201, 107, ${0.42 * fade})`);
          streakGrad.addColorStop(1, `rgba(255, 250, 232, ${0.9 * fade})`);

          ctx.beginPath();
          ctx.strokeStyle = streakGrad;
          ctx.lineWidth = 1.6;
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
          }
        }
      }

      // 4. Liquid Obsidian Mirror Plane (Lower Viewport Reflection)
      const mirrorHeight = height - horizonY;
      const mirrorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      mirrorGrad.addColorStop(0, 'rgba(18, 13, 30, 0.88)');
      mirrorGrad.addColorStop(0.35, 'rgba(10, 8, 18, 0.94)');
      mirrorGrad.addColorStop(1, 'rgba(4, 3, 8, 0.99)');
      ctx.fillStyle = mirrorGrad;
      ctx.fillRect(0, horizonY, width, mirrorHeight);

      // Reflected shimmering nebula light bands across the mirror floor
      nebulas.slice(1, 5).forEach((n, idx) => {
        const rx = n.x * width + normX * (18 + idx * 6);
        const ry = horizonY + (1 - n.y) * mirrorHeight * 0.65;
        const rw = width * (0.28 + idx * 0.04);
        const rh = 18 + Math.sin(time * 0.9 + idx * 1.6) * 5;
        const rGrad = ctx.createRadialGradient(rx, ry, 0, rx, ry, rw);
        rGrad.addColorStop(0, `rgba(${n.color}, ${n.alpha * 0.45})`);
        rGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save();
        ctx.translate(rx, ry);
        ctx.scale(1, rh / rw);
        ctx.translate(-rx, -ry);
        ctx.fillStyle = rGrad;
        ctx.fillRect(0, horizonY, width, mirrorHeight);
        ctx.restore();
      });

      // Horizontally rippled light-reflection bands & mirrored stars
      for (let i = 0; i < 42; i++) {
        const s = stars[i * 3];
        if (!s) continue;
        const distFromHorizon = Math.max(0.05, 1 - s.y);
        const ry = horizonY + distFromHorizon * mirrorHeight * 0.92;
        const ripple = Math.sin(time * 2.2 + i * 0.85 + ry * 0.08) * (6 + distFromHorizon * 14);
        const rx = s.x * width + normX * s.depth * 20 + ripple;
        const streakW = 10 + distFromHorizon * 44;
        const alpha = s.baseAlpha * (0.18 + 0.14 * Math.sin(time * 1.8 + i)) * (1 - distFromHorizon * 0.55);

        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.fillRect(rx - streakW * 0.5, ry, streakW, 1.15);
      }

      // Faint specular horizon sheen line where galaxy meets obsidian mirror
      const horizonGlow = ctx.createLinearGradient(0, 0, width, 0);
      horizonGlow.addColorStop(0, 'rgba(242, 201, 107, 0)');
      horizonGlow.addColorStop(0.25, 'rgba(242, 201, 107, 0.28)');
      horizonGlow.addColorStop(0.5, 'rgba(255, 240, 200, 0.52)');
      horizonGlow.addColorStop(0.75, 'rgba(244, 63, 94, 0.24)');
      horizonGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');

      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, horizonY - 0.5, width, 1.2);

      // Subtle atmospheric soft band right on the horizon
      const haze = ctx.createLinearGradient(0, horizonY - 22, 0, horizonY + 26);
      haze.addColorStop(0, 'rgba(242, 201, 107, 0)');
      haze.addColorStop(0.5, 'rgba(242, 201, 107, 0.08)');
      haze.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haze;
      ctx.fillRect(0, horizonY - 22, width, 48);

      if (!prefersReduced) {
        time += 0.016;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReduced, pointerRef]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      {/* Subtle dark vignette overlay so every headline and service list stays crisp */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 88% 75% at 50% 42%, transparent 32%, rgba(4, 3, 8, 0.58) 100%)',
        }}
      />
    </>
  );
}

/**
 * Scroll-triggered reveal wrapper respecting prefers-reduced-motion.
 */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
        transition: prefersReduced
          ? 'none'
          : `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Studio console metric card with continuous 4-second sweeping SVG ring gauge.
 */
function ConsoleMetricCard({ item, index }) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (item.pct / 100) * circumference;

  return (
    <Reveal delay={index * 70} className="h-full">
      <div
        className="group h-full p-5 rounded-xl glass-card transition-all duration-300 relative overflow-hidden flex items-start justify-between gap-3"
        style={{ borderColor: `${item.accent}45` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl breath-4s"
          style={{
            background: `radial-gradient(circle, ${item.glow} 0%, transparent 72%)`,
            animationDelay: `${index * 0.5}s`,
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
          }}
        />

        <div className="relative z-10 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full pulse-dot-4s"
              style={{ backgroundColor: item.accent, animationDelay: `${index * 0.4}s` }}
            />
            <span className="font-space text-[9px] uppercase tracking-[0.22em] text-[#A89F91]">
              {item.tag}
            </span>
          </div>
          <p
            className="font-cinzel text-2xl sm:text-3xl font-bold tracking-wide leading-none"
            style={{ color: item.accent }}
          >
            {item.value}
          </p>
          <p className="font-space text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F6F2EA] mt-2 font-semibold">
            {item.label}
          </p>
          <p className="text-[11px] text-[#A89F91] mt-1 leading-snug">
            {item.sublabel}
          </p>
        </div>

        <div className="relative z-10 w-13 h-13 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 54 54" className="w-13 h-13 -rotate-90" aria-hidden="true">
            <circle
              cx="27"
              cy="27"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2.5"
            />
            <circle
              cx="27"
              cy="27"
              r={radius}
              fill="none"
              stroke={item.accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="ring-sweep-4s"
              style={{ animationDelay: `${index * 0.45}s` }}
            />
          </svg>
          <span
            className="absolute text-[9px] font-space font-bold"
            style={{ color: item.accent }}
          >
            {item.pct}%
          </span>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Custom 4-second looping SVG motion-graphic emblem per service category.
 */
function ServiceCategoryEmblem({ categoryId }) {
  if (categoryId === 'music') {
    return (
      <svg viewBox="0 0 112 52" className="w-24 sm:w-28 h-12 shrink-0" aria-hidden="true">
        <g className="spin-4s" style={{ transformOrigin: '24px 26px' }}>
          <circle cx="24" cy="26" r="17" fill="none" stroke="#F2C96B" strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M 24 9 A 17 17 0 0 1 41 26" fill="none" stroke="#F2C96B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 24 43 A 17 17 0 0 1 7 26" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <circle cx="24" cy="26" r="6" fill="#3B1D0A" stroke="#F2C96B" strokeWidth="1.4" />
        <circle cx="24" cy="26" r="2" fill="#F2C96B" />

        {[52, 60, 68, 76, 84, 92, 100].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y={12}
            width="4.5"
            height="28"
            rx="2.2"
            fill={idx % 2 === 0 ? '#F2C96B' : '#D97706'}
            className="eq-bar-4s"
            style={{
              transformOrigin: `${x + 2.25}px 26px`,
              animationDelay: `${idx * 0.28}s`,
            }}
          />
        ))}
      </svg>
    );
  }

  if (categoryId === 'events') {
    return (
      <svg viewBox="0 0 112 52" className="w-24 sm:w-28 h-12 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="stageBeamLeft4s" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stageBeamRight4s" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2C96B" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F2C96B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="beam-sweep-left-4s" style={{ transformOrigin: '24px 6px' }}>
          <polygon points="24,6 64,48 0,48" fill="url(#stageBeamLeft4s)" />
        </g>
        <g className="beam-sweep-right-4s" style={{ transformOrigin: '88px 6px' }}>
          <polygon points="88,6 112,48 48,48" fill="url(#stageBeamRight4s)" />
        </g>
        <circle cx="56" cy="40" r="10" fill="none" stroke="#F43F5E" strokeWidth="1.2" className="radar-ring-4s" />
        <circle cx="56" cy="40" r="10" fill="none" stroke="#F2C96B" strokeWidth="1.2" className="radar-ring-4s" style={{ animationDelay: '2s' }} />
        <circle cx="24" cy="6" r="3" fill="#F43F5E" />
        <circle cx="88" cy="6" r="3" fill="#F2C96B" />
        <line x1="8" y1="48" x2="104" y2="48" stroke="#F43F5E" strokeOpacity="0.4" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 112 52" className="w-24 sm:w-28 h-12 shrink-0" aria-hidden="true">
      <g className="spin-4s" style={{ transformOrigin: '56px 26px' }}>
        <circle cx="56" cy="26" r="20" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeDasharray="5 5" />
        <line x1="56" y1="26" x2="76" y2="26" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="76" cy="26" r="3" fill="#38BDF8" />
        <circle cx="36" cy="26" r="2.2" fill="#F2C96B" />
      </g>
      <circle cx="56" cy="26" r="12" fill="none" stroke="#0369A1" strokeWidth="1.3" strokeOpacity="0.8" />
      <circle cx="56" cy="26" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.1" className="radar-ring-4s" />
      <circle cx="56" cy="26" r="4" fill="#38BDF8" />
      <rect x="0" y="6" width="2.5" height="40" rx="1.2" fill="#38BDF8" fillOpacity="0.5" className="scanline-4s" />
    </svg>
  );
}

/**
 * Hero Motion-Graphic Vinyl / Mandala Sound-Ring with orbiting gold nodes.
 */
function MandalaSoundRing({ isPlaying }) {
  const ticks = useMemo(() => Array.from({ length: 48 }, (_, i) => i), []);
  const nodes = useMemo(
    () => [
      { angle: 0, r: 162, size: 4.5, color: '#F2C96B' },
      { angle: 120, r: 162, size: 3.5, color: '#D49B35' },
      { angle: 240, r: 162, size: 4, color: '#F2C96B' },
      { angle: 60, r: 128, size: 3, color: '#C84B6E' },
      { angle: 210, r: 128, size: 3.5, color: '#F2C96B' },
    ],
    []
  );

  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-square mx-auto flex items-center justify-center select-none">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full blur-3xl opacity-55 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(242,201,107,0.32) 0%, rgba(140,74,14,0.22) 45%, rgba(110,20,50,0.18) 72%, transparent 100%)',
        }}
      />

      <svg
        viewBox="0 0 400 400"
        className="w-full h-full relative z-10 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2C96B" />
            <stop offset="50%" stopColor="#D49B35" />
            <stop offset="100%" stopColor="#8C4A0E" />
          </linearGradient>
          <linearGradient id="ringCrimson" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F2C96B" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#9E2B50" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D49B35" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        <g className={isPlaying ? 'spin-slow' : ''} style={{ transformOrigin: '200px 200px' }}>
          <circle
            cx="200"
            cy="200"
            r="162"
            fill="none"
            stroke="url(#ringGold)"
            strokeWidth="1"
            strokeDasharray="6 10"
            opacity="0.55"
          />
          {nodes.map((node, idx) => {
            const rad = (node.angle * Math.PI) / 180;
            const cx = Number((200 + Math.cos(rad) * node.r).toFixed(2));
            const cy = Number((200 + Math.sin(rad) * node.r).toFixed(2));
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={node.size + 4} fill={node.color} opacity="0.18" />
                <circle cx={cx} cy={cy} r={node.size} fill={node.color} />
              </g>
            );
          })}
        </g>

        <g
          className={isPlaying ? 'spin-reverse-slow' : ''}
          style={{ transformOrigin: '200px 200px' }}
        >
          <circle
            cx="200"
            cy="200"
            r="128"
            fill="none"
            stroke="url(#ringCrimson)"
            strokeWidth="1.2"
            strokeDasharray="24 12 4 12"
            opacity="0.65"
          />
          <polygon
            points="200,82 302,200 200,318 98,200"
            fill="none"
            stroke="#F2C96B"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </g>

        <g style={{ transformOrigin: '200px 200px' }}>
          {ticks.map((i) => {
            const angle = (i / ticks.length) * 360;
            const rad = (angle * Math.PI) / 180;
            const innerR = 98;
            const baseLen = 10 + ((i * 7) % 18);
            const outerR = innerR + baseLen;
            const x1 = Number((200 + Math.cos(rad) * innerR).toFixed(2));
            const y1 = Number((200 + Math.sin(rad) * innerR).toFixed(2));
            const x2 = Number((200 + Math.cos(rad) * outerR).toFixed(2));
            const y2 = Number((200 + Math.sin(rad) * outerR).toFixed(2));
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? '#F2C96B' : i % 3 === 1 ? '#D49B35' : '#9E2B50'}
                strokeWidth={i % 4 === 0 ? '2.5' : '1.4'}
                strokeLinecap="round"
                opacity={i % 2 === 0 ? '0.85' : '0.45'}
                className={isPlaying ? 'eq-tick-pulse' : ''}
                style={{ animationDelay: `${(i % 12) * 0.12}s` }}
              />
            );
          })}
        </g>

        <circle cx="200" cy="200" r="88" fill="#0B0912" stroke="#F2C96B" strokeOpacity="0.35" strokeWidth="1.4" />
        <circle cx="200" cy="200" r="76" fill="none" stroke="#F2C96B" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="200" cy="200" r="64" fill="none" stroke="#D49B35" strokeOpacity="0.15" strokeWidth="1" />
        <circle cx="200" cy="200" r="52" fill="none" stroke="#8C4A0E" strokeOpacity="0.22" strokeWidth="1" />

        <circle cx="200" cy="200" r="42" fill="#140E1C" stroke="url(#ringGold)" strokeWidth="1.6" />
        <text
          x="200"
          y="196"
          textAnchor="middle"
          fill="#F2C96B"
          fontSize="16"
          fontWeight="700"
          fontFamily="Cinzel, serif"
          letterSpacing="3"
        >
          JMC
        </text>
        <text
          x="200"
          y="214"
          textAnchor="middle"
          fill="#A89F91"
          fontSize="7"
          letterSpacing="2.4"
          fontFamily="Space Grotesk, sans-serif"
        >
          MASTER
        </text>
      </svg>
    </div>
  );
}

/**
 * Interactive Studio Audio Spectrum Visualizer Bar.
 */
function SpectrumVisualizer({ isPlaying, onToggle }) {
  const barCount = 24;
  return (
    <div className="glass-card rounded-xl border border-[#F2C96B]/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F2C96B]/70 to-transparent" />

      <div className="flex items-center gap-3.5 shrink-0">
        <button
          type="button"
          onClick={onToggle}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F2C96B] to-[#8C4A0E] text-[#07060B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          aria-label={isPlaying ? 'Pause spectrum visualizer' : 'Play spectrum visualizer'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F2EA] flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-[#F2C96B]" />
            <span>Studio Master Preview</span>
          </p>
          <p className="text-[11px] text-[#A89F91] tracking-wider">
            48kHz / 24-bit &bull; {isPlaying ? 'Live Signal Active' : 'Paused'}
          </p>
        </div>
      </div>

      <div
        className="flex items-end justify-between sm:justify-end gap-1 h-9 flex-1 max-w-full sm:max-w-[260px]"
        aria-hidden="true"
      >
        {Array.from({ length: barCount }, (_, i) => {
          const heightPct = 22 + ((i * 19 + 7) % 74);
          return (
            <span
              key={i}
              className={`w-1.5 rounded-full transition-all duration-300 ${
                isPlaying ? 'spectrum-bar-anim' : ''
              }`}
              style={{
                height: isPlaying ? `${heightPct}%` : '20%',
                background:
                  i % 4 === 0
                    ? 'linear-gradient(to top, #8C4A0E, #F2C96B)'
                    : i % 4 === 2
                    ? 'linear-gradient(to top, #6E1432, #D49B35)'
                    : 'linear-gradient(to top, #D49B35, #F2C96B)',
                animationDelay: `${(i % 8) * 0.11}s`,
                animationDuration: `${0.65 + (i % 5) * 0.14}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Framed Editorial 4:5 Portrait Artwork (dark studio aesthetic, zero dashed borders).
 */
function FounderEditorialPortrait() {
  return (
    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#F2C96B]/45 bg-gradient-to-b from-[#1C1628] via-[#0E0B16] to-[#07060B] shadow-2xl">
      {/* Studio Spotlight Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 24%, rgba(242,201,107,0.22) 0%, rgba(140,74,14,0.12) 45%, transparent 78%)',
        }}
      />

      {/* Sleek Dark-Studio Silhouette & Acoustic Halo SVG */}
      <svg
        viewBox="0 0 360 450"
        className="w-full h-full relative z-10"
        fill="none"
        aria-label="Bhikha Khan Juneja — Director & Founder Studio Portrait Frame"
      >
        <defs>
          <linearGradient id="portraitGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2C96B" />
            <stop offset="50%" stopColor="#D49B35" />
            <stop offset="100%" stopColor="#8C4A0E" />
          </linearGradient>
          <linearGradient id="silhouetteGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#2A2238" />
            <stop offset="60%" stopColor="#120E1C" />
            <stop offset="100%" stopColor="#07060B" />
          </linearGradient>
        </defs>

        {/* Subtle Acoustic Halo Rings */}
        <circle cx="180" cy="170" r="118" stroke="url(#portraitGold)" strokeOpacity="0.18" strokeWidth="1" />
        <circle cx="180" cy="170" r="96" stroke="#F2C96B" strokeOpacity="0.12" strokeDasharray="4 6" strokeWidth="1" />
        <circle cx="180" cy="170" r="76" stroke="#F43F5E" strokeOpacity="0.12" strokeWidth="1" />

        {/* Subtle Studio Mic Icon Accents */}
        <g opacity="0.22">
          <rect x="42" y="190" width="2" height="72" fill="#F2C96B" />
          <rect x="52" y="176" width="2" height="100" fill="#D49B35" />
          <rect x="306" y="182" width="2" height="88" fill="#F2C96B" />
          <rect x="316" y="198" width="2" height="56" fill="#38BDF8" />
        </g>

        {/* Editorial Portrait Silhouette */}
        <circle cx="180" cy="166" r="54" fill="url(#silhouetteGrad)" stroke="url(#portraitGold)" strokeOpacity="0.35" strokeWidth="1.2" />
        <path
          d="M72 390 C72 288, 120 248, 180 248 C240 248, 288 288, 288 390 L288 450 L72 450 Z"
          fill="url(#silhouetteGrad)"
          stroke="url(#portraitGold)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Monogram Crest */}
        <text
          x="180"
          y="330"
          textAnchor="middle"
          fill="#F2C96B"
          fillOpacity="0.16"
          fontSize="42"
          fontWeight="700"
          fontFamily="Cinzel, Georgia, serif"
          letterSpacing="6"
        >
          JMC
        </text>
      </svg>

      {/* Top Location Pill */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07060B]/85 border border-[#F2C96B]/35 text-[10px] font-space uppercase tracking-[0.16em] text-[#F2C96B] backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F2C96B] pulse-dot-4s" />
          Jodhpur, Rajasthan
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#07060B]/80 border border-white/10 text-[9px] font-space uppercase tracking-[0.16em] text-[#A89F91]">
          4:5 Editorial
        </span>
      </div>

      {/* Bottom Gradient Vignette + Caption Badge */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#07060B] via-[#07060B]/92 to-transparent pt-16 pb-5 px-5">
        <p className="font-cinzel text-lg font-bold tracking-[0.06em] gold-gradient-text leading-tight">
          {BRAND.directorName}
        </p>
        <p className="font-space text-[10px] uppercase tracking-[0.22em] text-[#A89F91] mt-1">
          {BRAND.directorTitle} &bull; JMC Studio
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const scrollProgress = useScrollProgress();
  const jodhpurTime = useJodhpurClock();
  const prefersReduced = usePrefersReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [visualizerPlaying, setVisualizerPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [heroReady, setHeroReady] = useState(false);

  const sfx = useStudioSound(soundEnabled);

  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const id = setTimeout(() => setHeroReady(true), 80);
    return () => clearTimeout(id);
  }, []);

  const activeAmbientTheme = useMemo(() => {
    if (hoveredCategory && CATEGORY_THEMES[hoveredCategory]) {
      return CATEGORY_THEMES[hoveredCategory];
    }
    if (activeTab !== 'all' && CATEGORY_THEMES[activeTab]) {
      return CATEGORY_THEMES[activeTab];
    }
    return CATEGORY_THEMES.music;
  }, [hoveredCategory, activeTab]);

  const displayedServices = useMemo(() => {
    if (activeTab === 'all') return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.filter((cat) => cat.id === activeTab);
  }, [activeTab]);

  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef(null);
  const showToast = (message) => {
    setToast({ visible: true, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  const copyText = async (text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      sfx.copy();
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast('Copy unavailable — please select text manually');
    }
  };

  // Booking Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceCategory: '01 / Music & Video Production',
    message: '',
    website: '', // Hidden anti-spam honeypot
  });
  const [formErrors, setFormErrors] = useState({});
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleBookingSubmit = (event) => {
    event.preventDefault();

    // Honeypot anti-spam trap
    if (formData.website.trim() !== '') return;

    const cleanName = sanitizeInput(formData.fullName, 80);
    const cleanPhone = sanitizeInput(formData.phone, 20);
    const cleanEmail = sanitizeInput(formData.email, 120);
    const cleanCategory = sanitizeInput(formData.serviceCategory, 80);
    const cleanMessage = sanitizeInput(formData.message, 800);

    const errors = {};
    if (cleanName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidPhone(cleanPhone)) {
      errors.phone = 'Enter a valid mobile number (e.g., +91 98765 43210).';
    }
    if (!isValidEmail(cleanEmail)) {
      errors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (cleanMessage.length < 8) {
      errors.message = 'Please add brief details about your project or event.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const formattedText = [
      'JMC PRODUCTION & MONETIZATION TOOLS — BOOKING INQUIRY',
      '----------------------------------------------------',
      `Full Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      cleanEmail ? `Email: ${cleanEmail}` : null,
      `Service Category: ${cleanCategory}`,
      `Details: ${cleanMessage}`,
      `Submitted (IST): ${jodhpurTime || 'India Standard Time'}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary({
      category: cleanCategory,
      formattedText,
      whatsAppHref: buildWhatsAppUrl(formattedText),
    });
    sfx.submit();
    showToast('Booking summary generated safely');
  };

  const resetForm = () => {
    setSubmittedSummary(null);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      serviceCategory: '01 / Music & Video Production',
      message: '',
      website: '',
    });
    setFormErrors({});
  };

  const handleMouseMove = (event) => {
    if (!prefersReduced) {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true };
    }
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  const directWhatsAppHref = useMemo(
    () => buildWhatsAppUrl('Hello JMC Production & Monetization Tools, I would like to inquire about booking.'),
    []
  );

  return (
    <div
      className="min-h-[100dvh] w-full relative overflow-x-hidden selection:bg-[#F2C96B] selection:text-[#07060B]"
      style={{
        backgroundColor: '#07060B',
        color: '#F6F2EA',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Inline Styles: Typography, Color Grading, Motion Graphics & Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes borderBeamRotate4s {
          from { --angle: 0deg; }
          to { --angle: 360deg; }
        }

        .conic-border-4s {
          position: relative;
          border-radius: 1.1rem;
          padding: 1.5px;
          animation: borderBeamRotate4s 4s linear infinite;
        }

        @keyframes spin4s {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-4s {
          animation: spin4s 4s linear infinite;
        }

        @keyframes breath4s {
          0%, 100% { opacity: 0.25; transform: scale(0.95); }
          50% { opacity: 0.7; transform: scale(1.08); }
        }
        .breath-4s {
          animation: breath4s 4s ease-in-out infinite;
        }

        @keyframes pulseDot4s {
          0%, 100% { opacity: 0.5; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        .pulse-dot-4s {
          animation: pulseDot4s 4s ease-in-out infinite;
        }

        @keyframes eqBar4s {
          0%, 100% { transform: scaleY(0.28); }
          25% { transform: scaleY(0.95); }
          50% { transform: scaleY(0.45); }
          75% { transform: scaleY(1); }
        }
        .eq-bar-4s {
          animation: eqBar4s 4s ease-in-out infinite;
        }

        @keyframes beamSweepLeft4s {
          0%, 100% { transform: rotate(-16deg); opacity: 0.55; }
          50% { transform: rotate(16deg); opacity: 0.95; }
        }
        .beam-sweep-left-4s {
          animation: beamSweepLeft4s 4s ease-in-out infinite;
        }

        @keyframes beamSweepRight4s {
          0%, 100% { transform: rotate(16deg); opacity: 0.55; }
          50% { transform: rotate(-16deg); opacity: 0.95; }
        }
        .beam-sweep-right-4s {
          animation: beamSweepRight4s 4s ease-in-out infinite;
        }

        @keyframes radarRing4s {
          0% { transform: scale(0.65); opacity: 0.85; }
          100% { transform: scale(1.75); opacity: 0; }
        }
        .radar-ring-4s {
          transform-origin: center;
          animation: radarRing4s 4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        @keyframes scanline4s {
          0%, 100% { transform: translateX(12px); opacity: 0.15; }
          50% { transform: translateX(98px); opacity: 0.75; }
        }
        .scanline-4s {
          animation: scanline4s 4s ease-in-out infinite;
        }

        @keyframes ringSweep4s {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; filter: drop-shadow(0 0 6px currentColor); }
        }
        .ring-sweep-4s {
          animation: ringSweep4s 4s ease-in-out infinite;
        }

        /* Service filter & booking confirmation entrance */
        @keyframes serviceEnter {
          from {
            opacity: 0;
            transform: translate3d(0, 14px, 0) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .service-animate {
          animation: serviceEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .conic-border-4s, .spin-4s, .breath-4s, .pulse-dot-4s,
          .eq-bar-4s, .beam-sweep-left-4s, .beam-sweep-right-4s,
          .radar-ring-4s, .scanline-4s, .ring-sweep-4s,
          .service-animate, .marquee-track, .marquee-track-reverse,
          .spin-slow, .spin-reverse-slow, .eq-tick-pulse,
          .spectrum-bar-anim, .gold-shimmer-text {
            animation: none !important;
          }
        }

        html {
          scroll-behavior: smooth;
          background-color: #07060B;
          -webkit-tap-highlight-color: transparent;
        }
        body {
          overflow-x: hidden;
        }

        .font-cinzel {
          font-family: 'Cinzel', Georgia, serif;
        }

        .font-space {
          font-family: 'Space Grotesk', sans-serif;
        }

        .font-editorial-italic {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
        }

        .gold-shimmer-text {
          background: linear-gradient(
            110deg,
            #D49B35 0%,
            #F2C96B 28%,
            #FFF4D2 48%,
            #F2C96B 66%,
            #8C4A0E 100%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: metallicSweep 5.5s linear infinite;
        }

        .gold-gradient-text {
          background: linear-gradient(125deg, #FFF4D2 0%, #F2C96B 45%, #D49B35 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        @keyframes metallicSweep {
          0% { background-position: 220% center; }
          100% { background-position: -220% center; }
        }

        .glass-card {
          background: linear-gradient(
            165deg,
            rgba(22, 18, 34, 0.72) 0%,
            rgba(12, 10, 18, 0.84) 60%,
            rgba(24, 14, 22, 0.78) 100%
          );
          border: 1px solid rgba(242, 201, 107, 0.22);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 18px 48px -20px rgba(0, 0, 0, 0.85);
        }

        .mask-line {
          overflow: hidden;
          display: block;
        }

        .mask-inner {
          display: block;
          transform: translate3d(0, 106%, 0);
          opacity: 0;
          transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
        }

        .hero-ready .mask-inner {
          transform: translate3d(0, 0, 0);
          opacity: 1;
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-slow {
          animation: spinSlow 28s linear infinite;
        }
        .spin-reverse-slow {
          animation: spinSlow 22s linear infinite reverse;
        }

        @keyframes eqTickPulse {
          0%, 100% { opacity: 0.38; stroke-width: 1.5; }
          50% { opacity: 0.95; stroke-width: 2.8; }
        }
        .eq-tick-pulse {
          animation: eqTickPulse 1.6s ease-in-out infinite;
        }

        @keyframes spectrumBounce {
          0%, 100% { transform: scaleY(0.32); }
          50% { transform: scaleY(1); }
        }
        .spectrum-bar-anim {
          transform-origin: bottom;
          animation: spectrumBounce 0.85s ease-in-out infinite;
        }

        @keyframes jmcMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: jmcMarquee 32s linear infinite;
        }
        .marquee-track-reverse {
          display: flex;
          width: max-content;
          animation: jmcMarquee 38s linear infinite reverse;
        }
        .marquee-wrapper:hover .marquee-track,
        .marquee-wrapper:hover .marquee-track-reverse {
          animation-play-state: paused;
        }
      `}</style>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8C4A0E] via-[#F2C96B] to-[#F43F5E]"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Full-Viewport Animated Canvas Background */}
      <CinematicStageCanvas scrollProgress={scrollProgress} pointerRef={pointerRef} />

      {/* Fixed Translucent Obsidian Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#F2C96B]/20 bg-[#07060B]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={() => sfx.click()}
            className="flex items-center gap-3 shrink-0 group"
          >
            <JmcMonogram className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block font-cinzel text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#F6F2EA]">
                {BRAND.nameLine1}
              </span>
              <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#F2C96B]">
                {BRAND.nameLine2}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 font-space text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
            <a
              href="#services"
              onClick={() => sfx.click()}
              className="hover:text-[#F2C96B] transition-colors"
            >
              Services
            </a>
            <a
              href="#founder"
              onClick={() => sfx.click()}
              className="hover:text-[#F2C96B] transition-colors"
            >
              Founder
            </a>
            <a
              href="#contact"
              onClick={() => sfx.click()}
              className="hover:text-[#F2C96B] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {jodhpurTime && (
              <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F2C96B]/25 bg-[#141126]/70 font-space text-[10px] uppercase tracking-[0.16em] text-[#F2C96B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F2C96B] pulse-dot-4s" />
                <span>Jodhpur &bull; {jodhpurTime}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  setTimeout(() => sfx.click(), 30);
                }
              }}
              className={`p-2 sm:px-3 sm:py-2 rounded-lg border font-space text-[10px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                soundEnabled
                  ? 'border-[#F2C96B]/45 bg-[#141126]/80 text-[#F2C96B]'
                  : 'border-white/15 bg-[#0A0812]/80 text-[#A89F91]'
              }`}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'SFX On' : 'SFX Off'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{soundEnabled ? 'SFX' : 'MUTED'}</span>
            </button>
            <a
              href="#contact"
              onClick={() => sfx.click()}
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-lg font-space text-[11px] uppercase tracking-[0.18em] font-semibold bg-gradient-to-r from-[#F2C96B] to-[#D49B35] text-[#07060B] hover:brightness-110 transition-all shadow-[0_0_20px_-6px_rgba(242,201,107,0.5)]"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={() => {
                sfx.click();
                setMobileMenuOpen((prev) => !prev);
              }}
              className="lg:hidden p-2.5 rounded-lg border border-[#F2C96B]/30 text-[#F2C96B] hover:bg-[#141126] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#F2C96B]/20 bg-[#0A0812]/98 backdrop-blur-2xl px-5 py-5 space-y-3">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-space text-xs uppercase tracking-[0.2em] text-[#F6F2EA] hover:text-[#F2C96B]"
            >
              Services
            </a>
            <a
              href="#founder"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-space text-xs uppercase tracking-[0.2em] text-[#F6F2EA] hover:text-[#F2C96B]"
            >
              Founder
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-space text-xs uppercase tracking-[0.2em] text-[#F6F2EA] hover:text-[#F2C96B]"
            >
              Contact &amp; Booking
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ================================================================= */}
        {/* 2. HERO SECTION + 3. METRICS CONSOLE STRIP                        */}
        {/* ================================================================= */}
        <section id="hero" className="relative pt-32 sm:pt-36 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center ${heroReady ? 'hero-ready' : ''}`}>
              {/* Left Column: Kinetic Headline, Taglines, CTAs & Spectrum Bar */}
              <div className="lg:col-span-7 space-y-6">
                <p className="font-space text-[11px] uppercase tracking-[0.26em] text-[#F2C96B] flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{BRAND.subheading}</span>
                </p>

                <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-[3.35rem] font-bold uppercase leading-[1.1] tracking-[0.04em]">
                  <span className="mask-line">
                    <span className="mask-inner text-[#F6F2EA]">{BRAND.nameLine1}</span>
                  </span>
                  <span className="mask-line">
                    <span className="mask-inner gold-shimmer-text" style={{ transitionDelay: '120ms' }}>
                      {BRAND.nameLine2}
                    </span>
                  </span>
                </h1>

                <p className="font-editorial-italic text-xl sm:text-2xl text-[#F2C96B]/90 tracking-wide">
                  &ldquo;{BRAND.slogan}&rdquo;
                </p>
                <p className="font-space text-xs uppercase tracking-[0.22em] text-[#A89F91]">
                  {BRAND.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#services"
                    className="px-7 py-3.5 rounded-lg font-space text-xs uppercase tracking-[0.2em] font-semibold bg-gradient-to-r from-[#F2C96B] via-[#D49B35] to-[#8C4A0E] text-[#07060B] hover:brightness-110 transition-all shadow-[0_8px_28px_-8px_rgba(242,201,107,0.5)] inline-flex items-center gap-2"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="px-7 py-3.5 rounded-lg font-space text-xs uppercase tracking-[0.2em] font-medium border border-[#F2C96B]/40 text-[#F6F2EA] hover:border-[#F2C96B] hover:bg-[#141126]/60 transition-all inline-flex items-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F2C96B]" />
                    <span>{BRAND.phone}</span>
                  </a>
                </div>

                <div className="pt-4">
                  <SpectrumVisualizer
                    isPlaying={visualizerPlaying}
                    onToggle={() => {
                      sfx.click();
                      setVisualizerPlaying((prev) => !prev);
                    }}
                  />
                </div>
              </div>

              {/* Right Column: Geometric Mandala Sound-Ring */}
              <div className="lg:col-span-5">
                <MandalaSoundRing isPlaying={visualizerPlaying} />
              </div>
            </div>

            {/* 3. Metrics & Trust Studio Console Strip */}
            <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {METRICS_DATA.map((item, idx) => (
                <ConsoleMetricCard key={item.tag} item={item} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. DOUBLE-LAYERED OPPOSITE-SCROLLING MARQUEE RIBBON               */}
        {/* ================================================================= */}
        <section
          aria-label="Capabilities Marquee"
          className="marquee-wrapper border-y border-[#F2C96B]/22 bg-[#0D0A18]/85 backdrop-blur-md py-4 overflow-hidden select-none space-y-2.5"
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`row1-${item}-${idx}`}
                className="flex items-center gap-6 px-5 whitespace-nowrap"
              >
                <span
                  className={
                    idx % 2 === 0
                      ? 'font-editorial-italic text-lg sm:text-xl text-[#F2C96B] tracking-wide'
                      : 'font-space text-xs sm:text-[13px] uppercase tracking-[0.22em] text-[#F6F2EA]/90'
                  }
                >
                  {item}
                </span>
                <span className="text-[#D49B35] text-xs drop-shadow-[0_0_8px_rgba(242,201,107,0.8)]">
                  ◆
                </span>
              </div>
            ))}
          </div>

          <div className="marquee-track-reverse border-t border-[#F2C96B]/10 pt-2.5">
            {[...MARQUEE_ITEMS.slice().reverse(), ...MARQUEE_ITEMS.slice().reverse()].map(
              (item, idx) => (
                <div
                  key={`row2-${item}-${idx}`}
                  className="flex items-center gap-5 px-5 whitespace-nowrap"
                >
                  <span className="font-space text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#A89F91]">
                    {item}
                  </span>
                  <span className="text-[#9E2B50] text-[10px]">◆</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. UPGRADED "CRAFT & CAPABILITIES" SERVICE EXPLORER               */}
        {/* ================================================================= */}
        <section
          id="services"
          className="px-5 sm:px-8 py-24 sm:py-28 relative overflow-hidden transition-colors duration-700"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(ellipse 68% 52% at 50% 38%, ${activeAmbientTheme.deepBg}, transparent 75%)`,
            }}
          />

          <div className="max-w-7xl mx-auto relative z-10">
            <Reveal className="text-center max-w-3xl mx-auto mb-10">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 transition-all duration-500"
                style={{
                  borderColor: activeAmbientTheme.border,
                  backgroundColor: activeAmbientTheme.deepBg,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: activeAmbientTheme.primary }} />
                <span
                  className="font-space text-[10px] sm:text-[11px] uppercase tracking-[0.24em] font-semibold"
                  style={{ color: activeAmbientTheme.primary }}
                >
                  {activeAmbientTheme.name} &bull; Complete Directory
                </span>
              </div>
              <h2 className="font-cinzel text-3xl sm:text-5xl font-bold uppercase tracking-[0.06em] text-[#F6F2EA]">
                Craft &amp;{' '}
                <span style={{ color: activeAmbientTheme.primary }} className="transition-colors duration-500">
                  Capabilities
                </span>
              </h2>
              <p className="mt-3 text-sm text-[#A89F91] max-w-xl mx-auto">
                Hover any category or switch tabs to shift the stage lighting and inspect our 4-second live studio motion modules.
              </p>
            </Reveal>

            {/* Segmented Filter Bar */}
            <div className="flex justify-center mb-12">
              <div
                role="tablist"
                aria-label="Filter service categories"
                className="flex flex-wrap justify-center items-center gap-1.5 p-1.5 glass-card rounded-2xl border border-[#F2C96B]/28"
              >
                {[
                  { id: 'all', label: 'ALL SERVICES', grad: 'from-[#F2C96B] via-[#D49B35] to-[#8C4A0E] text-[#07060B]' },
                  { id: 'music', label: '01 / MUSIC & VIDEO', grad: CATEGORY_THEMES.music.tabActive },
                  { id: 'events', label: '02 / EVENTS & BOOKING', grad: CATEGORY_THEMES.events.tabActive },
                  { id: 'digital', label: '03 / DIGITAL & MONETIZATION', grad: CATEGORY_THEMES.digital.tabActive },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        sfx.tab();
                        setActiveTab(tab.id);
                      }}
                      className={`px-4 sm:px-5 py-2.5 text-[11px] font-space uppercase tracking-[0.14em] font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
                        isActive
                          ? `bg-gradient-to-r ${tab.grad} shadow-lg`
                          : 'text-[#A89F91] hover:text-[#F6F2EA] hover:bg-[#141126]/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Bento Cards with 4s Rotating Conic-Gradient Borders */}
            <div
              className={`grid gap-7 ${
                activeTab === 'all'
                  ? 'grid-cols-1 lg:grid-cols-12'
                  : 'grid-cols-1 max-w-4xl mx-auto'
              }`}
            >
              {displayedServices.map((category, idx) => {
                const IconComponent = category.icon;
                const theme = CATEGORY_THEMES[category.id];
                const spanClass =
                  activeTab === 'all'
                    ? idx === 0
                      ? 'lg:col-span-7'
                      : idx === 1
                      ? 'lg:col-span-5'
                      : 'lg:col-span-12'
                    : '';

                return (
                  <div
                    key={`${category.id}-${activeTab}`}
                    onMouseEnter={() => setHoveredCategory(category.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className={`conic-border-4s service-animate ${spanClass} transition-transform duration-500 hover:-translate-y-1`}
                    style={{
                      backgroundImage: theme.conic,
                      animationDelay: `${idx * 70}ms`,
                    }}
                  >
                    <div
                      className="h-full rounded-[1rem] bg-[#0B0912]/95 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
                      style={{
                        backgroundImage: `linear-gradient(155deg, ${theme.deepBg} 0%, rgba(11, 9, 18, 0.96) 58%, rgba(7, 6, 11, 0.98) 100%)`,
                      }}
                    >
                      <div>
                        <div
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b"
                          style={{ borderColor: theme.border }}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={`w-12 h-12 rounded-xl border bg-gradient-to-br flex items-center justify-center shrink-0 ${theme.iconBg}`}
                            >
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <span
                                  className="font-cinzel text-2xl sm:text-3xl font-bold leading-none"
                                  style={{ color: theme.primary }}
                                >
                                  {category.index}
                                </span>
                                <span
                                  className={`font-space text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full border ${theme.badgeBg}`}
                                >
                                  {category.subtitle}
                                </span>
                              </div>
                              <h3 className="font-cinzel text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[#F6F2EA] mt-1.5">
                                {category.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className="p-2.5 rounded-xl bg-[#07060B]/80 border self-start sm:self-center"
                            style={{ borderColor: theme.border }}
                          >
                            <ServiceCategoryEmblem categoryId={category.id} />
                          </div>
                        </div>

                        <p className="text-sm text-[#A89F91] leading-relaxed mb-6 max-w-3xl">
                          {category.description}
                        </p>

                        <div
                          className={`grid gap-2.5 ${
                            activeTab === 'all' && category.id === 'digital'
                              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                              : 'grid-cols-1 sm:grid-cols-2'
                          }`}
                        >
                          {category.items.map((item, itemIdx) => (
                            <div
                              key={item}
                              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#07060B]/70 border border-white/10 transition-all duration-200 ${theme.chipHover}`}
                            >
                              <span
                                className="font-space text-[10px] font-bold shrink-0"
                                style={{ color: theme.primary }}
                              >
                                {String(itemIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="text-xs sm:text-[13px] text-[#F6F2EA]/92 leading-snug">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        className="mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-3"
                        style={{ borderColor: `${theme.primary}25` }}
                      >
                        <span className="font-space text-[11px] uppercase tracking-[0.16em] text-[#A89F91]">
                          {category.items.length} Specialized Offerings
                        </span>
                        <a
                          href="#contact"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              serviceCategory: `${category.index} / ${category.title}`,
                            }))
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-space text-xs uppercase tracking-[0.16em] font-semibold transition-all group"
                          style={{
                            borderColor: theme.border,
                            color: theme.primary,
                            backgroundColor: 'rgba(7,6,11,0.75)',
                          }}
                        >
                          <span>Book This Category</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. UPGRADED DIRECTOR & FOUNDER SPOTLIGHT                          */}
        {/* ================================================================= */}
        <section
          id="founder"
          className="px-5 sm:px-8 py-24 sm:py-28 border-y border-[#F2C96B]/20 bg-[#0D0A18]/55 backdrop-blur-sm"
        >
          <div className="max-w-7xl mx-auto">
            <div
              className="conic-border-4s rounded-3xl"
              style={{
                backgroundImage:
                  'conic-gradient(from var(--angle), transparent 0deg, #F2C96B 65deg, #F43F5E 125deg, #38BDF8 185deg, transparent 250deg, transparent 360deg)',
              }}
            >
              <div className="rounded-[1.45rem] bg-[#0B0912]/95 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Left: Framed Editorial 4:5 Portrait */}
                  <Reveal className="lg:col-span-5">
                    <div className="relative max-w-sm mx-auto">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-6 rounded-full blur-3xl breath-4s"
                        style={{
                          background:
                            'radial-gradient(circle, rgba(242,201,107,0.28) 0%, rgba(244,63,94,0.22) 45%, rgba(56,189,248,0.18) 72%, transparent 90%)',
                        }}
                      />
                      <FounderEditorialPortrait />
                    </div>
                  </Reveal>

                  {/* Right: Credentials, Copyable Contact & Clickable Social Links */}
                  <Reveal className="lg:col-span-7" delay={100}>
                    <p className="font-space text-[11px] uppercase tracking-[0.26em] text-[#F2C96B] mb-2.5 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{BRAND.directorTitle}</span>
                    </p>
                    <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.04em] text-[#F6F2EA] mb-5">
                      {BRAND.directorName}
                    </h2>
                    <p className="text-sm sm:text-base text-[#A89F91] leading-relaxed max-w-2xl mb-7">
                      Leading{' '}
                      <strong className="text-[#F6F2EA] font-semibold">
                        JMC Production &amp; Monetization Tools
                      </strong>{' '}
                      from Jodhpur, Rajasthan, Bhikha Khan Juneja unites authentic
                      regional and contemporary music production, pan-India cultural live
                      events, and dependable digital media monetization assistance under
                      one roof.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                      {STUDIO_HIGHLIGHTS.map((highlight) => {
                        const Icon = highlight.icon;
                        return (
                          <div
                            key={highlight.label}
                            className="p-3.5 rounded-xl bg-[#07060B]/70 border border-[#F2C96B]/20 flex items-center gap-3.5"
                          >
                            <div className="w-9 h-9 rounded-lg bg-[#141126] border border-[#F2C96B]/30 flex items-center justify-center text-[#F2C96B] shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#F6F2EA]">
                                {highlight.label}
                              </p>
                              <p className="text-[11px] text-[#A89F91]">
                                {highlight.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-[#F2C96B]/18 text-xs sm:text-sm">
                      <button
                        type="button"
                        onClick={() => copyText(BRAND.phone, 'Mobile number')}
                        className="p-3 rounded-lg bg-[#07060B]/75 border border-[#F2C96B]/20 hover:border-[#F2C96B]/55 transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#A89F91]">Mobile</span>
                          <span className="font-semibold text-[#F6F2EA]">{BRAND.phone}</span>
                        </div>
                        <Copy className="w-3.5 h-3.5 text-[#F2C96B] shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => copyText(BRAND.email, 'Email address')}
                        className="p-3 rounded-lg bg-[#07060B]/75 border border-[#F2C96B]/20 hover:border-[#F2C96B]/55 transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#A89F91]">Email</span>
                          <span className="font-medium text-[#F6F2EA] break-all">{BRAND.email}</span>
                        </div>
                        <Copy className="w-3.5 h-3.5 text-[#F2C96B] shrink-0" />
                      </button>

                      <a
                        href={BRAND.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-[#07060B]/75 border border-[#F2C96B]/20 hover:border-[#F2C96B]/55 transition-colors flex items-center justify-between gap-2 text-left group"
                      >
                        <div className="min-w-0">
                          <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#A89F91]">Facebook</span>
                          <span className="font-medium text-[#F6F2EA] group-hover:text-[#F2C96B] transition-colors">{BRAND.facebook}</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#F2C96B] shrink-0" />
                      </a>

                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-[#07060B]/75 border border-[#F2C96B]/20 hover:border-[#F2C96B]/55 transition-colors flex items-center justify-between gap-2 text-left group"
                      >
                        <div className="min-w-0">
                          <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#A89F91]">Instagram</span>
                          <span className="font-medium text-[#F6F2EA] group-hover:text-[#F2C96B] transition-colors">{BRAND.instagram}</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#F2C96B] shrink-0" />
                      </a>

                      <div className="sm:col-span-2 p-3 rounded-lg bg-[#07060B]/75 border border-[#F2C96B]/20 flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#F2C96B] shrink-0 mt-0.5" />
                        <div>
                          <span className="block font-space text-[9px] uppercase tracking-[0.2em] text-[#A89F91]">Office Address</span>
                          <span className="font-medium text-[#F6F2EA]">{BRAND.address}</span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. START YOUR PROJECT (BOOKING FORM)                              */}
        {/* ================================================================= */}
        <section id="contact" className="px-5 sm:px-8 py-24 sm:py-28">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-space text-[11px] uppercase tracking-[0.26em] text-[#F2C96B] mb-2.5">
                  Direct Booking Desk
                </p>
                <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-[0.05em]">
                  Start Your <span className="gold-gradient-text">Project</span>
                </h2>
              </div>

              <div className="space-y-4 pt-3">
                <div className="p-5 rounded-xl glass-card border border-[#F2C96B]/25 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-space text-[10px] uppercase tracking-[0.2em] text-[#A89F91] mb-1">
                      Mobile
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-base sm:text-lg font-semibold text-[#F6F2EA] hover:text-[#F2C96B] transition-colors"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(BRAND.phone, 'Mobile number')}
                    className="p-2.5 rounded-lg border border-[#F2C96B]/30 text-[#F2C96B] hover:bg-[#F2C96B] hover:text-[#07060B] transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy mobile number"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 rounded-xl glass-card border border-[#F2C96B]/25 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-space text-[10px] uppercase tracking-[0.2em] text-[#A89F91] mb-1">
                      Email
                    </p>
                    <a
                      href={BRAND.emailHref}
                      className="text-sm sm:text-base font-medium text-[#F6F2EA] hover:text-[#F2C96B] transition-colors break-all"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(BRAND.email, 'Email address')}
                    className="p-2.5 rounded-lg border border-[#F2C96B]/30 text-[#F2C96B] hover:bg-[#F2C96B] hover:text-[#07060B] transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy email address"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 rounded-xl glass-card border border-[#F2C96B]/20 space-y-4 text-sm">
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-space text-[10px] uppercase tracking-[0.2em] text-[#A89F91] mb-0.5">Facebook</p>
                      <p className="text-[#F6F2EA] font-medium group-hover:text-[#F2C96B] transition-colors">{BRAND.facebook}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#F2C96B]" />
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-t border-[#F2C96B]/15 pt-3 flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-space text-[10px] uppercase tracking-[0.2em] text-[#A89F91] mb-0.5">Instagram</p>
                      <p className="text-[#F6F2EA] font-medium group-hover:text-[#F2C96B] transition-colors">{BRAND.instagram}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#F2C96B]" />
                  </a>
                  <div className="border-t border-[#F2C96B]/15 pt-3">
                    <p className="font-space text-[10px] uppercase tracking-[0.2em] text-[#A89F91] mb-1">
                      Office Address
                    </p>
                    <p className="text-[#F6F2EA] leading-relaxed">
                      {BRAND.address}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <div className="p-7 sm:p-10 rounded-2xl glass-card border border-[#F2C96B]/30 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F2C96B]/80 to-transparent" />
                {submittedSummary ? (
                  <div className="space-y-6 service-animate">
                    <div className="flex items-start gap-4 pb-6 border-b border-[#F2C96B]/18">
                      <div className="w-11 h-11 rounded-full bg-[#F2C96B]/15 border border-[#F2C96B]/50 flex items-center justify-center text-[#F2C96B] shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-cinzel text-2xl font-bold uppercase text-[#F6F2EA]">
                          Booking Ready
                        </h3>
                        <p className="text-sm text-[#A89F91] mt-1">
                          Your sanitized inquiry summary is ready to send via WhatsApp, call, or email.
                        </p>
                      </div>
                    </div>

                    <pre className="p-5 rounded-xl bg-[#07060B]/90 border border-[#F2C96B]/25 text-xs sm:text-sm text-[#F6F2EA]/90 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
                      {submittedSummary.formattedText}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submittedSummary.whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3.5 rounded-lg text-xs font-space uppercase tracking-[0.18em] font-semibold bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-[#041008] hover:brightness-110 transition-all inline-flex items-center gap-2 shadow-lg"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={BRAND.phoneHref}
                        className="px-5 py-3.5 rounded-lg text-xs font-space uppercase tracking-[0.18em] font-medium border border-[#F2C96B]/40 text-[#F6F2EA] hover:border-[#F2C96B] transition-colors inline-flex items-center gap-2"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#F2C96B]" />
                        <span>Call Now</span>
                      </a>

                      <a
                        href={`${BRAND.emailHref}?subject=${encodeURIComponent(
                          `Booking Inquiry — ${submittedSummary.category}`
                        )}&body=${encodeURIComponent(submittedSummary.formattedText)}`}
                        className="px-5 py-3.5 rounded-lg text-xs font-space uppercase tracking-[0.18em] font-medium border border-[#F2C96B]/40 text-[#F6F2EA] hover:border-[#F2C96B] transition-colors inline-flex items-center gap-2"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#F2C96B]" />
                        <span>Open Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => copyText(submittedSummary.formattedText, 'Booking summary')}
                        className="px-5 py-3.5 rounded-lg text-xs font-space uppercase tracking-[0.18em] font-medium border border-white/15 text-[#A89F91] hover:text-[#F2C96B] hover:border-[#F2C96B]/40 transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Summary</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-space uppercase tracking-[0.18em] text-[#A89F91] hover:text-[#F2C96B] transition-colors underline underline-offset-4 cursor-pointer"
                    >
                      Create Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} noValidate className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#F2C96B]/18 pb-5">
                      <div>
                        <h3 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-[#F6F2EA]">
                          Booking &amp; Inquiry Form
                        </h3>
                        <p className="text-xs text-[#A89F91] mt-1">
                          Validated locally &bull; Zero third-party tracking
                        </p>
                      </div>
                      <Mic className="w-5 h-5 text-[#F2C96B]/75 hidden sm:block" />
                    </div>

                    {/* Hidden anti-spam honeypot field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="jmc-website-trap">Leave blank</label>
                      <input
                        id="jmc-website-trap"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) => handleFieldChange('website', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block font-space text-[11px] uppercase tracking-[0.18em] text-[#A89F91] mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          maxLength={80}
                          value={formData.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 rounded-lg bg-[#07060B]/85 border border-[#F2C96B]/25 text-sm text-[#F6F2EA] placeholder-[#A89F91]/55 focus:outline-none focus:border-[#F2C96B] transition-colors"
                        />
                        {formErrors.fullName && (
                          <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{formErrors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block font-space text-[11px] uppercase tracking-[0.18em] text-[#A89F91] mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          maxLength={20}
                          value={formData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-lg bg-[#07060B]/85 border border-[#F2C96B]/25 text-sm text-[#F6F2EA] placeholder-[#A89F91]/55 focus:outline-none focus:border-[#F2C96B] transition-colors"
                        />
                        {formErrors.phone && (
                          <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{formErrors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block font-space text-[11px] uppercase tracking-[0.18em] text-[#A89F91] mb-2"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="email"
                          type="email"
                          maxLength={120}
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-lg bg-[#07060B]/85 border border-[#F2C96B]/25 text-sm text-[#F6F2EA] placeholder-[#A89F91]/55 focus:outline-none focus:border-[#F2C96B] transition-colors"
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{formErrors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="serviceCategory"
                          className="block font-space text-[11px] uppercase tracking-[0.18em] text-[#A89F91] mb-2"
                        >
                          Service Category *
                        </label>
                        <select
                          id="serviceCategory"
                          value={formData.serviceCategory}
                          onChange={(e) => handleFieldChange('serviceCategory', e.target.value)}
                          className="w-full px-4 py-3 rounded-lg bg-[#07060B] border border-[#F2C96B]/25 text-sm text-[#F6F2EA] focus:outline-none focus:border-[#F2C96B] transition-colors"
                        >
                          <option value="01 / Music & Video Production">
                            01 / Music &amp; Video Production
                          </option>
                          <option value="02 / Events & Entertainment">
                            02 / Events &amp; Entertainment
                          </option>
                          <option value="03 / Digital Media & Monetization">
                            03 / Digital Media &amp; Monetization
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-space text-[11px] uppercase tracking-[0.18em] text-[#A89F91] mb-2"
                      >
                        Message / Event Details *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        maxLength={800}
                        value={formData.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Share your song recording details, event date & city, or social media monetization support requirement..."
                        className="w-full px-4 py-3 rounded-lg bg-[#07060B]/85 border border-[#F2C96B]/25 text-sm text-[#F6F2EA] placeholder-[#A89F91]/55 focus:outline-none focus:border-[#F2C96B] transition-colors resize-none"
                      />
                      <div className="mt-1.5 flex items-center justify-between gap-4">
                        {formErrors.message ? (
                          <p className="text-xs text-rose-400 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{formErrors.message}</span>
                          </p>
                        ) : (
                          <span className="text-[11px] text-[#A89F91]">
                            Include preferred dates for fastest booking confirmation.
                          </span>
                        )}
                        <span className="text-[11px] text-[#A89F91] shrink-0">
                          {formData.message.length}/800
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-9 py-4 rounded-lg text-xs font-space uppercase tracking-[0.22em] font-semibold bg-gradient-to-r from-[#F2C96B] via-[#D49B35] to-[#8C4A0E] text-[#07060B] hover:brightness-110 transition-all shadow-[0_8px_28px_-8px_rgba(242,201,107,0.5)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Generate Booking Summary</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* 8. FOOTER (with pb-24 md:pb-10 for Mobile Sticky Bar clearance)   */}
      {/* ================================================================= */}
      <footer className="relative z-20 border-t border-[#F2C96B]/20 bg-[#0A0812]/90 backdrop-blur-md px-5 sm:px-8 pt-12 pb-24 md:pb-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <JmcMonogram className="w-8 h-8" />
              <span className="font-cinzel text-sm font-bold uppercase tracking-[0.1em] text-[#F6F2EA]">
                JMC PRODUCTION &amp; MONETIZATION TOOLS
              </span>
            </div>
            <p className="font-space text-xs sm:text-sm text-[#F2C96B] tracking-[0.06em]">
              &ldquo;{BRAND.slogan}&rdquo;
            </p>
          </div>

          <p className="text-xs text-[#A89F91] flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#F2C96B] shrink-0" />
            <span>{BRAND.address}</span>
          </p>

          <div className="border-t border-[#F2C96B]/15 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 font-space text-[11px] uppercase tracking-[0.14em] text-[#A89F91]">
            <p>{BRAND.footerNote}</p>
            <p className="shrink-0">&copy; 2026 {BRAND.directorName}</p>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* 9. MOBILE STICKY BOTTOM BAR (md:hidden)                           */}
      {/* ================================================================= */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[#F2C96B]/30 bg-[#07060B]/92 backdrop-blur-xl px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] flex items-center gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.65)]">
        <a
          href={BRAND.phoneHref}
          onClick={() => sfx.click()}
          className="flex-1 py-2.5 rounded-lg border border-[#F2C96B]/45 bg-[#141126]/85 text-[#F6F2EA] font-space text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2"
        >
          <Phone className="w-3.5 h-3.5 text-[#F2C96B]" />
          <span>Call Now</span>
        </a>
        <a
          href={directWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sfx.click()}
          className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-[#041008] font-space text-xs uppercase tracking-[0.16em] font-bold flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* ================================================================= */}
      {/* TOAST NOTIFICATION                                                */}
      {/* ================================================================= */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 md:bottom-6 right-5 sm:right-6 z-[70] px-5 py-3 rounded-xl border border-[#F2C96B]/50 bg-[#141126]/95 backdrop-blur-xl text-xs font-space uppercase tracking-[0.14em] text-[#F2C96B] shadow-2xl flex items-center gap-2.5 transition-all duration-300 ${
          toast.visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <Check className="w-4 h-4 text-[#F2C96B]" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}