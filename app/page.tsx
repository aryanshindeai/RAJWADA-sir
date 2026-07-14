"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from "motion/react";
import { 
  Volume2, 
  VolumeX, 
  ArrowDown, 
  Sparkles, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Calendar, 
  Users, 
  Check, 
  Compass, 
  Lock, 
  Unlock, 
  Coffee, 
  Sunset, 
  Flame, 
  Wind, 
  Sun, 
  Moon,
  ChevronRight,
  Eye,
  Heart
} from "lucide-react";
import Image from "next/image";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LUXURY AUDIO SYNTHESIZER (Web Audio API)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
class TranquilitySynth {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private oscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private intervals: NodeJS.Timeout[] = [];
  public isPlaying = false;

  start() {
    if (this.isPlaying) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterVolume = this.ctx.createGain();
      this.masterVolume.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterVolume.gain.linearRampToValueAtTime(0.35, this.ctx.currentTime + 3);
      this.masterVolume.connect(this.ctx.destination);

      // Deep warm drone chords in F# Major (transmitting peace, luxury, and wilderness)
      this.playDrone(92.5, 0.15);  // F#2
      this.playDrone(138.6, 0.1);  // C#3
      this.playDrone(185.0, 0.08); // F#3
      this.playDrone(277.18, 0.05); // C#4

      // Gentle random bell-like notes (F# Major Pentatonic scale)
      const scale = [185.0, 207.65, 233.08, 277.18, 311.13, 369.99, 415.30, 466.16];
      const interval = setInterval(() => {
        if (this.ctx && this.isPlaying) {
          const freq = scale[Math.floor(Math.random() * scale.length)];
          this.playChime(freq);
        }
      }, 5000);
      
      this.intervals.push(interval);
      this.isPlaying = true;
    } catch (e) {
      console.error("Web Audio initialization failed", e);
    }
  }

  private playDrone(freq: number, volume: number) {
    if (!this.ctx || !this.masterVolume) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(250, this.ctx.currentTime);

    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVolume);

    osc.start();
    this.oscillators.push({ osc, gain });
  }

  public playChime(freq: number) {
    if (!this.ctx || !this.masterVolume) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(700, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 8);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVolume);

    osc.start();
    osc.stop(now + 8.1);
  }

  stop() {
    if (!this.isPlaying) return;
    const now = this.ctx ? this.ctx.currentTime : 0;
    if (this.masterVolume && this.ctx) {
      this.masterVolume.gain.cancelScheduledValues(now);
      this.masterVolume.gain.setValueAtTime(this.masterVolume.gain.value, now);
      this.masterVolume.gain.linearRampToValueAtTime(0, now + 2);
    }
    setTimeout(() => {
      this.oscillators.forEach(({ osc }) => {
        try { osc.stop(); } catch (e) {}
      });
      this.intervals.forEach(clearInterval);
      if (this.ctx) {
        this.ctx.close();
      }
      this.oscillators = [];
      this.intervals = [];
      this.isPlaying = false;
    }, 2100);
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DRIFTING GOLD PARTICLES COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function DriftingParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
    }[] = [];

    const createParticle = (initY = false) => ({
      x: Math.random() * width,
      y: initY ? Math.random() * height : height + 10,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -(Math.random() * 0.5 + 0.2),
      opacity: Math.random() * 0.5 + 0.1,
      fadeSpeed: Math.random() * 0.002 + 0.001,
    });

    // Seed initial particles
    for (let i = 0; i < 40; i++) {
      particles.push(createParticle(true));
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;

        // Draw soft glowing gold circles
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, `rgba(245, 158, 11, ${p.opacity})`);
        grad.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Regenerate if dead
        if (p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles[idx] = createParticle();
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    drawParticles();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
    />
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LUXURY CUSTOM DATE PICKER COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CustomDatePicker({ 
  value, 
  onChange, 
  onClose, 
  title 
}: { 
  value: string; 
  onChange: (date: string) => void; 
  onClose: () => void; 
  title: string; 
}) {
  const currentDate = value ? new Date(value) : new Date();
  const [year, setYear] = useState(currentDate.getFullYear() || 2026);
  const [month, setMonth] = useState(currentDate.getMonth() || 9); // October default

  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const daysArray = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i);
  }

  const handleDateClick = (day: number) => {
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    onChange(`${year}-${formattedMonth}-${formattedDay}`);
    onClose();
  };

  return (
    <div 
      className="absolute top-full left-0 mt-3 z-50 bg-stone-950 border border-amber-500/30 p-4 w-[280px] shadow-[0_15px_40px_rgba(0,0,0,0.8)] rounded-none font-mono"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-stone-800">
        <span className="text-[10px] text-amber-500 uppercase tracking-widest font-semibold">{title}</span>
        <button type="button" onClick={onClose} className="text-stone-500 hover:text-stone-300 text-xs transition-colors">✕</button>
      </div>
      <div className="flex justify-between items-center mb-2">
        <button type="button" onClick={handlePrevMonth} className="text-amber-500 hover:text-amber-400 text-xs px-2 py-0.5 bg-stone-900/50 border border-stone-800">◀</button>
        <span className="text-[10px] text-stone-200 uppercase tracking-widest">{months[month]} {year}</span>
        <button type="button" onClick={handleNextMonth} className="text-amber-500 hover:text-amber-400 text-xs px-2 py-0.5 bg-stone-900/50 border border-stone-800">▶</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[9px] text-stone-500 uppercase font-bold mb-1">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {daysArray.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-7 w-7" />;
          }
          const formattedMonth = String(month + 1).padStart(2, '0');
          const formattedDay = String(day).padStart(2, '0');
          const dateStr = `${year}-${formattedMonth}-${formattedDay}`;
          const isSelected = dateStr === value;

          return (
            <button
              key={`day-${day}`}
              type="button"
              onClick={() => handleDateClick(day)}
              className={`h-7 w-7 text-[10px] flex items-center justify-center rounded-none transition-all ${
                isSelected 
                  ? "bg-amber-500 text-black font-bold" 
                  : "text-stone-300 hover:bg-stone-900 hover:text-amber-400"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LUXURY GUESTS CONFIG DROP-DOWN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function GuestSuiteDropdown({
  guests,
  setGuests,
  selectedSuite,
  setSelectedSuite,
  onClose
}: {
  guests: string;
  setGuests: (g: string) => void;
  selectedSuite: string;
  setSelectedSuite: (s: string) => void;
  onClose: () => void;
}) {
  const suites = ["Royal Palace Suite", "Wilderness Villa", "Imperial Shikar Tent"];
  
  return (
    <div 
      className="absolute top-full right-0 mt-3 z-50 bg-stone-950 border border-amber-500/30 p-4 w-[300px] shadow-[0_15px_40px_rgba(0,0,0,0.8)] rounded-none font-mono"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-stone-800">
        <span className="text-[10px] text-amber-500 uppercase tracking-widest font-semibold">GUESTS & SUITES</span>
        <button type="button" onClick={onClose} className="text-stone-500 hover:text-stone-300 text-xs transition-colors">✕</button>
      </div>

      <div className="space-y-4">
        {/* Guests Selection */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-widest text-stone-400 block font-bold">SOVEREIGN GUESTS</label>
          <div className="grid grid-cols-5 gap-1">
            {["1", "2", "3", "4", "5+"].map((g) => {
              const isSel = guests === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGuests(g)}
                  className={`py-1.5 text-xs font-mono transition-all border ${
                    isSel 
                      ? "bg-amber-500 text-black border-amber-500 font-bold" 
                      : "bg-stone-900 text-stone-300 border-stone-850 hover:border-stone-700"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sanctuary/Suite Selection */}
        <div className="space-y-1.5">
          <label className="text-[9px] uppercase tracking-widest text-stone-400 block font-bold">PREFERRED SANCTUARY</label>
          <div className="flex flex-col gap-1.5">
            {suites.map((s) => {
              const isSel = selectedSuite === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSuite(s)}
                  className={`p-2.5 text-left text-[10px] transition-all border flex justify-between items-center ${
                    isSel 
                      ? "bg-amber-500/10 text-amber-400 border-amber-500/50 font-bold" 
                      : "bg-stone-900 text-stone-400 border-stone-850 hover:border-stone-700"
                  }`}
                >
                  <span>{s}</span>
                  <span className="text-[8px] opacity-60 font-mono tracking-normal">
                    {s === "Royal Palace Suite" ? "₹45k" : s === "Wilderness Villa" ? "₹55k" : "₹38k"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-2 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-none shadow-[0_4px_12px_rgba(245,158,11,0.15)]"
        >
          APPLY SELECTIONS
        </button>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STORY DECK SPECIFICATION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
interface Act {
  id: string;
  title: string;
  subtitle: string;
  roman: string;
  description: string;
  imgUrl: string;
}

const LACE_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23f59e0b' stroke-opacity='0.12' stroke-width='0.5'%3E%3Cpath d='M24 0 L48 24 L24 48 L0 24 Z'/%3E%3Cpath d='M0 0 L48 48 M48 0 L0 48' stroke-dasharray='1,2'/%3E%3Ccircle cx='24' cy='24' r='8'/%3E%3Ccircle cx='24' cy='24' r='4' stroke-dasharray='1,1'/%3E%3Ccircle cx='0' cy='24' r='4'/%3E%3Ccircle cx='48' cy='24' r='4'/%3E%3Ccircle cx='24' cy='0' r='4'/%3E%3Ccircle cx='24' cy='48' r='4'/%3E%3C/g%3E%3C/svg%3E";

const formatDisplayDate = (dateStr: string) => {
  if (!dateStr) return "Select Date";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIndex = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  if (monthIndex < 0 || monthIndex > 11 || isNaN(day)) return dateStr;
  return `${day} ${monthNames[monthIndex]} ${year}`;
};

const ACTS: Act[] = [
  {
    id: "act-1",
    roman: "I",
    title: "Awakening",
    subtitle: "The Sacred Call",
    description: "Every unforgettable journey begins with a single step.",
    imgUrl: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-2",
    roman: "II",
    title: "The Threshold",
    subtitle: "Ornate Grandeur",
    description: "Witness the monumental royal gateway dividing modern chaos from absolute, serene palace luxury.",
    imgUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-3",
    roman: "III",
    title: "The Approach",
    subtitle: "Whispering Palms",
    description: "Travel down the sunlit, sweeping private driveway where the soft morning breeze rustles through ancient trees.",
    imgUrl: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-4",
    roman: "IV",
    title: "The Welcome",
    subtitle: "Floral Grace",
    description: "Breathe in the signature scent of wild jasmine and orchids. Polished marble pathways reflect the warmth of smiles.",
    imgUrl: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-5",
    roman: "V",
    title: "The Sanctuary",
    subtitle: "Grand Salon",
    description: "Soak in the magnificent lobby. Shafts of morning sunlight play with soft shadows across bespoke regal furniture.",
    imgUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-6",
    roman: "VI",
    title: "The Haven",
    subtitle: "Regal Chamber",
    description: "Feel the morning breeze gently balloon the linen curtains as rich steam rises from your fresh Nilgiri coffee.",
    imgUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-7",
    roman: "VII",
    title: "The Feast",
    subtitle: "Saffron & Smoke",
    description: "Savor gourmet fine dining under a majestic canopy, cooked to perfection by culinary masters.",
    imgUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-8",
    roman: "VIII",
    title: "The Celebration",
    subtitle: "Imperial Banquet",
    description: "Golden chandeliers suspended in mid-air illuminate your most cherished and monumental life milestones.",
    imgUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-9",
    roman: "IX",
    title: "The Twilight",
    subtitle: "Starlit Reflections",
    description: "As twilight settles, watch the majestic hand-carved palace structure ignite with golden warm luxury lanterns.",
    imgUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-10",
    roman: "X",
    title: "The Wilderness",
    subtitle: "Untamed Tadoba",
    description: "Venture where royal luxury meets the wild. The mystical morning fog parts to reveal the jungle's legendary sovereign.",
    imgUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-11",
    roman: "XI",
    title: "The Sanctuary Booking",
    subtitle: "Bespoke Invitation",
    description: "Your chamber is ready. Indulge in the quiet elegance, designed uniquely around your soul's retreat.",
    imgUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "act-12",
    roman: "XII",
    title: "The Legacy",
    subtitle: "Enduring Memories",
    description: "Some places are visited. Some places become memories.",
    imgUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
  }
];

export default function Home() {
  const [activeAct, setActiveAct] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundMode, setSoundMode] = useState<"synth" | "stars" | "campfire">("stars");
  const synthRef = useRef<TranquilitySynth | null>(null);
  const starsAudioRef = useRef<HTMLAudioElement | null>(null);
  const campfireAudioRef = useRef<HTMLAudioElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringSpotlight, setIsHoveringSpotlight] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Act specific states
  const [gateOpen, setGateOpen] = useState(false);
  const [curtainsDrawn, setCurtainsDrawn] = useState(false);
  const [banquetAmbiance, setBanquetAmbiance] = useState<"dawn" | "gala" | "midnight">("gala");
  const [lanternsLit, setLanternsLit] = useState(false);

  // Reservation wizard states
  const [selectedSuite, setSelectedSuite] = useState("Royal Palace Suite");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [fullName, setFullName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  // Custom interactive dropdown and flow states
  const [showArrivalCalendar, setShowArrivalCalendar] = useState(false);
  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [showDetailsForm, setShowDetailsForm] = useState(false);

  // Setup client detection & scroll tracking
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 4);

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    const timer = setTimeout(() => {
      setIsClient(true);
      setCheckIn(formatDate(tomorrow));
      setCheckOut(formatDate(dayAfter));
    }, 0);
    synthRef.current = new TranquilitySynth();
    starsAudioRef.current = new Audio("https://s3-us-west-2.amazonaws.com/s.cdpn.io/1202/A_Sky_Full_Of_Stars.mp3");
    starsAudioRef.current.loop = true;
    starsAudioRef.current.volume = 0.35;

    campfireAudioRef.current = new Audio("https://s3-us-west-2.amazonaws.com/s.cdpn.io/438937/vancity.mp3");
    campfireAudioRef.current.loop = true;
    campfireAudioRef.current.volume = 0.35;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Dynamic scroll tracking to illuminate the active Act index
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const index = Math.round(scrollPos / windowHeight);
      if (index >= 0 && index < ACTS.length) {
        setActiveAct(index);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
      if (synthRef.current) {
        synthRef.current.stop();
      }
      if (starsAudioRef.current) {
        starsAudioRef.current.pause();
      }
      if (campfireAudioRef.current) {
        campfireAudioRef.current.pause();
      }
    };
  }, []);

  const toggleSoundscape = () => {
    if (!synthRef.current || !starsAudioRef.current || !campfireAudioRef.current) return;
    if (soundEnabled) {
      synthRef.current.stop();
      starsAudioRef.current.pause();
      campfireAudioRef.current.pause();
      setSoundEnabled(false);
    } else {
      if (soundMode === "synth") {
        synthRef.current.start();
      } else if (soundMode === "stars") {
        starsAudioRef.current.play().catch(e => console.log("Stars audio play failed:", e));
      } else if (soundMode === "campfire") {
        campfireAudioRef.current.play().catch(e => console.log("Campfire audio play failed:", e));
      }
      setSoundEnabled(true);
    }
  };

  const handleSoundModeChange = (mode: "synth" | "stars" | "campfire") => {
    setSoundMode(mode);
    if (!synthRef.current || !starsAudioRef.current || !campfireAudioRef.current) return;
    if (soundEnabled) {
      synthRef.current.stop();
      starsAudioRef.current.pause();
      campfireAudioRef.current.pause();

      if (mode === "synth") {
        synthRef.current.start();
      } else if (mode === "stars") {
        starsAudioRef.current.play().catch(e => console.log("Stars audio play failed:", e));
      } else if (mode === "campfire") {
        campfireAudioRef.current.play().catch(e => console.log("Campfire audio play failed:", e));
      }
    }
  };

  const handleCheckAvailability = () => {
    if (synthRef.current && soundEnabled) {
      synthRef.current.playChime(329.63); // Beautiful pleasant E note chime
    }
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      setShowDetailsForm(true);
    }, 1500);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setShowDetailsForm(false);
  };

  // Scroll smooth anchor jump
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isClient) {
    return <div className="bg-black min-h-screen" />;
  }

  return (
    <div className="relative bg-[#09090b] text-stone-100 font-sans selection:bg-amber-500/20 selection:text-amber-200">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          GLOBAL CINEMATIC CANVASES & OVERLAYS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <DriftingParticles />

      {/* Luxury Custom Cursor Spotlight Aura */}
      <div 
        className="pointer-events-none fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-radial from-amber-500/5 to-transparent -translate-x-1/2 -translate-y-1/2 z-40 transition-opacity duration-500"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          opacity: isHoveringSpotlight ? 0.9 : 0.4
        }}
      />

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FLOATING BRAND HEADER & NAVIGATION
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header className="fixed top-0 left-0 w-full px-6 py-6 md:px-12 md:py-8 flex justify-between items-center z-50 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col pointer-events-auto cursor-pointer"
          onClick={() => scrollToSection("act-1")}
        >
          <span className="font-serif tracking-[0.3em] text-xs uppercase text-amber-400 font-semibold">
            RAJWADA PALACE
          </span>
          <span className="text-[10px] tracking-[0.4em] uppercase text-stone-500 font-mono mt-1">
            TADOBA WILDERNESS
          </span>
        </motion.div>

        {/* Ambient audio player trigger */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="flex items-center space-x-3 pointer-events-auto"
        >
          <div className="flex flex-col sm:flex-row items-center gap-2 bg-black/75 backdrop-blur-md border border-stone-800/80 rounded-none sm:rounded-full px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <button 
              onClick={toggleSoundscape}
              className="flex items-center space-x-1.5 px-3 py-1 bg-stone-900/60 hover:bg-stone-900 border border-stone-800 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all duration-300 text-stone-300 hover:text-amber-400"
              title="Toggle Audio ON/OFF"
              id="soundscape-btn"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="text-[9px] font-mono font-bold tracking-widest text-amber-400">ACTIVE</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-stone-500" />
                  <span className="text-[9px] font-mono tracking-widest text-stone-500">MUTE</span>
                </>
              )}
            </button>

            {soundEnabled && (
              <div className="flex items-center space-x-1.5 border-t sm:border-t-0 sm:border-l border-stone-850 pt-1.5 sm:pt-0 sm:pl-3">
                {[
                  { id: "stars", label: "Sky Stars", title: "A Sky Full Of Stars (Coldplay)" },
                  { id: "campfire", label: "Folk Vocals", title: "Campfire Melody (Acoustic Vocal)" },
                  { id: "synth", label: "Palace Drone", title: "Mystic Forest (Synth Drone)" }
                ].map((track) => {
                  const active = soundMode === track.id;
                  return (
                    <button
                      key={track.id}
                      onClick={() => handleSoundModeChange(track.id as any)}
                      className={`text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 transition-all rounded-full ${
                        active 
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold" 
                          : "text-stone-500 hover:text-stone-300 border border-transparent"
                      }`}
                      title={track.title}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </header>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          VERTICAL CHAPTER INDEX GUIDE (Right hand navigation)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <nav className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-50">
        {ACTS.map((act, index) => {
          const isActive = activeAct === index;
          return (
            <button
              key={act.id}
              onClick={() => scrollToSection(act.id)}
              className="flex items-center justify-end group focus:outline-none"
              title={act.title}
              id={`nav-dot-${act.id}`}
            >
              <span className={`text-[10px] tracking-widest font-mono mr-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 ${isActive ? "text-amber-400 opacity-100" : "text-stone-400"}`}>
                {act.roman} • {act.title}
              </span>
              <div className="relative flex items-center justify-center">
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${isActive ? "bg-amber-400 scale-125" : "bg-stone-800 group-hover:bg-stone-500"}`} />
                {isActive && (
                  <span className="absolute w-3.5 h-3.5 rounded-full border border-amber-500/40 animate-ping pointer-events-none" />
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 1: AWAKENING (HERO ENTERING PORTAL)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-1" 
        className="min-h-screen w-full relative flex flex-col justify-center items-center px-6 bg-black snap-start"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[0].imgUrl}
            alt="Golden sunrise mist"
            fill
            className="object-cover opacity-30 select-none pointer-events-none scale-105 transition-transform duration-[15000ms] ease-out animate-pulse"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <div className="z-20 text-center max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="mb-8 relative"
          >
            {/* Royal Intertwined Monogram */}
            <svg className="w-16 h-16 md:w-24 md:h-24 text-amber-500 opacity-90 stroke-current stroke-[0.5] fill-none animate-pulse" viewBox="0 0 100 100">
              <path d="M50,15 C50,15 35,35 35,55 C35,70 42,80 50,80 C58,80 65,70 65,55 C65,35 50,15 50,15 Z" />
              <path d="M50,25 C50,25 40,42 40,55 C40,65 45,72 50,72 C55,72 60,65 60,55 C60,42 50,25 50,25 Z" strokeWidth="0.7" />
              <line x1="50" y1="15" x2="50" y2="80" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="1.5" className="fill-amber-400" />
            </svg>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, letterSpacing: "0.4em" }}
            animate={{ opacity: 1, letterSpacing: "0.25em" }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
            className="font-serif text-3xl md:text-5xl lg:text-7xl uppercase text-amber-400/90 font-medium tracking-[0.25em]"
          >
            RAJWADA PALACE
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.8 }}
            className="mt-6 text-stone-400 font-mono text-xs md:text-sm tracking-[0.3em] uppercase"
          >
            TADOBA WILDERNESS • LUXURY SANCTUARY
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1.5 }}
            className="mt-12 max-w-lg md:max-w-xl border-t border-stone-800/80 pt-8"
          >
            <p className="font-serif text-lg md:text-xl italic text-stone-300 font-light leading-relaxed">
              &ldquo;{ACTS[0].description}&rdquo;
            </p>
          </motion.div>

          {/* Interactive Scroll Down Prompt */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 3, repeat: Infinity, duration: 2.5 }}
            className="absolute bottom-10 flex flex-col items-center cursor-pointer pointer-events-auto"
            onClick={() => scrollToSection("act-2")}
          >
            <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-amber-500/80 mb-2">
              SCROLL TO INITIATE
            </span>
            <ArrowDown className="w-4 h-4 text-amber-400/80" />
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 2: THE THRESHOLD (INTERACTIVE SWINGING PALACE GATE)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-2" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-950 snap-start"
      >
        {/* Sunlit Driveway Hidden Behind the Gates */}
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[1].imgUrl}
            alt="Warm sunlit palace grounds"
            fill
            className="object-cover opacity-45 scale-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-transparent to-stone-950" />
        </div>

        {/* Dynamic Slit Royal Gates */}
        <div className="absolute inset-0 z-20 flex pointer-events-none">
          {/* Left Palace Gate */}
          <motion.div 
            animate={{ x: gateOpen ? "-100%" : "0%" }}
            transition={{ duration: 2.5, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-stone-900 border-r border-amber-500/20 shadow-[5px_0_20px_rgba(0,0,0,0.8)] relative flex items-center justify-end pointer-events-auto cursor-pointer group"
            onClick={() => setGateOpen(!gateOpen)}
          >
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-stone-800/20 to-transparent" />
            <div className="mr-8 md:mr-16 text-right">
              <span className="font-mono text-xs text-stone-500 uppercase tracking-widest block mb-2">LEFT PORTAL</span>
              <span className="font-serif text-3xl md:text-5xl text-amber-500/80 font-extralight group-hover:text-amber-400 transition-colors">RAJ</span>
            </div>
            {/* Iron filigree decorative details */}
            <div className="absolute inset-y-12 right-2 w-[1px] bg-amber-500/10" />
          </motion.div>

          {/* Right Palace Gate */}
          <motion.div 
            animate={{ x: gateOpen ? "100%" : "0%" }}
            transition={{ duration: 2.5, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-stone-900 border-l border-amber-500/20 shadow-[-5px_0_20px_rgba(0,0,0,0.8)] relative flex items-center justify-start pointer-events-auto cursor-pointer group"
            onClick={() => setGateOpen(!gateOpen)}
          >
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-stone-800/20 to-transparent" />
            <div className="ml-8 md:ml-16 text-left">
              <span className="font-mono text-xs text-stone-500 uppercase tracking-widest block mb-2">RIGHT PORTAL</span>
              <span className="font-serif text-3xl md:text-5xl text-amber-500/80 font-extralight group-hover:text-amber-400 transition-colors">WADA</span>
            </div>
            {/* Iron filigree decorative details */}
            <div className="absolute inset-y-12 left-2 w-[1px] bg-amber-500/10" />
          </motion.div>
        </div>

        {/* Gate Unlock Overlay Panel */}
        <div className="z-30 text-center max-w-2xl px-6 pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            className="mb-6"
          >
            <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT II</span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wider text-stone-100">
              The Threshold
            </h2>
          </motion.div>

          <p className="text-stone-400 font-light leading-relaxed text-sm md:text-base max-w-lg mx-auto">
            {ACTS[1].description}
          </p>

          <div className="mt-8 pointer-events-auto">
            <button
              onClick={() => setGateOpen(!gateOpen)}
              className="px-6 py-3 bg-black/80 hover:bg-black border border-amber-500/30 hover:border-amber-500 text-amber-400/90 text-xs tracking-widest uppercase font-mono rounded-none transition-all duration-300 flex items-center space-x-3 mx-auto"
              id="gate-trigger"
            >
              {gateOpen ? (
                <>
                  <Unlock className="w-3.5 h-3.5 animate-bounce" />
                  <span>CLOSE THE ROYAL GATES</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>CROSS THE SACRED THRESHOLD</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 3: THE APPROACH (DRIVEWAY PARALLAX & FLIGHT EVENTS)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-3" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-900 snap-start"
      >
        <div className="absolute inset-0 z-0 scale-105">
          <Image
            src={ACTS[2].imgUrl}
            alt="Whispering Palms Driveway"
            fill
            className="object-cover opacity-40 select-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
        </div>

        {/* Ambient Overlay: Floating leaf vector dust or breeze simulator */}
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-12">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono tracking-widest text-stone-500">20° 11&apos; N / 79° 24&apos; E</span>
            <span className="text-[10px] font-mono tracking-widest text-stone-500">DAWN MIST</span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-mono tracking-widest text-stone-500">SILENT ROADWAYS</span>
            <span className="text-[10px] font-mono tracking-widest text-stone-500">ACT III</span>
          </div>
        </div>

        <div className="z-20 text-center px-6 max-w-3xl">
          <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT III</span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wider text-stone-100 mb-6">
            The Approach
          </h2>
          <p className="text-stone-300 font-light text-base md:text-lg italic max-w-xl mx-auto leading-relaxed font-serif">
            &ldquo;{ACTS[2].description}&rdquo;
          </p>

          {/* Interactive Sensory Touch: Breeze pulse */}
          <div className="mt-8">
            <button
              onClick={() => {
                // Simulate soft wind chimes
                if (synthRef.current && soundEnabled) {
                  synthRef.current.playChime(311.13);
                }
              }}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-stone-800 bg-stone-950/80 hover:bg-stone-950 hover:border-amber-500/30 text-[10px] uppercase font-mono tracking-widest text-stone-400 hover:text-amber-400 transition-all duration-300"
              id="breeze-trigger"
            >
              <Wind className="w-3.5 h-3.5 text-amber-500/80" />
              <span>STIR THE CANOPY BREEZE</span>
            </button>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 4: THE WELCOME (RECEPTION JASMINE DETECTOR)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-4" 
        className="min-h-screen w-full relative flex flex-col justify-center items-center bg-stone-950 snap-start px-6"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[3].imgUrl}
            alt="Marble lobby flower design"
            fill
            className="object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/20 to-stone-950" />
        </div>

        <div className="z-20 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block">ACT IV</span>
            <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-stone-100">
              The Welcome
            </h2>
            <p className="text-stone-300 font-light leading-relaxed text-base">
              {ACTS[3].description}
            </p>
            <p className="text-stone-400 text-sm font-light">
              Here, true luxury does not demand attention. It greets you with a soft murmur, fresh floral decorations, and absolute peace.
            </p>

            {/* Interactive Scent Card */}
            <div className="p-6 border border-stone-800 bg-stone-900/60 backdrop-blur-md relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
              <h4 className="font-serif text-lg text-amber-400 mb-2">Olfactory Signature</h4>
              <p className="text-stone-400 text-xs leading-relaxed mb-4">
                Our bespoke luxury atmosphere features notes of freshly cut grand white lilies, pressed dry sandalwood, and wild forest night jasmine.
              </p>
              <button 
                onClick={() => {
                  if (synthRef.current && soundEnabled) {
                    synthRef.current.playChime(369.99);
                  }
                }}
                className="text-[10px] font-mono tracking-widest text-amber-500 uppercase flex items-center space-x-1.5 hover:text-amber-400 transition-colors"
                id="scent-trigger"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>INQUIRE ON THE BOTANICAL BLEND</span>
              </button>
            </div>
          </div>

          <div className="relative h-[300px] md:h-[450px] w-full border border-stone-800/80 p-3 bg-stone-900/30 backdrop-blur-sm">
            <div className="absolute inset-0 border border-amber-500/10 pointer-events-none m-6" />
            <div className="relative w-full h-full overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80"
                alt="Bespoke flower reception"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-[2000ms]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-[10px] text-amber-400 tracking-widest block uppercase mb-1">CRAFT MANIFEST</span>
                <p className="font-serif text-sm italic text-stone-200">Fresh local jasmine renewed twice daily.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 5: THE SANCTUARY (CURSOR LOBBY HOVER LIGHTING)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-5" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-900 snap-start"
        onMouseEnter={() => setIsHoveringSpotlight(true)}
        onMouseLeave={() => setIsHoveringSpotlight(false)}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[4].imgUrl}
            alt="Luxury Palace Lobby Lounge"
            fill
            className="object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-transparent to-stone-950" />
        </div>

        <div className="z-20 text-center px-6 max-w-3xl pointer-events-none">
          <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT V</span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wider text-stone-100 mb-6">
            The Sanctuary
          </h2>
          <p className="text-stone-300 font-light leading-relaxed text-sm md:text-base max-w-xl mx-auto">
            {ACTS[4].description}
          </p>

          <div className="mt-8">
            <span className="inline-block px-4 py-1.5 border border-amber-500/20 bg-amber-500/5 text-amber-400 font-mono text-[9px] tracking-[0.3em] uppercase">
              • SWEEP CURSOR TO CAST WARM GLOW •
            </span>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 6: THE HAVEN (CURTAINS WIND & ACTIVE COFFEE STEAM)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-6" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-950 snap-start"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[5].imgUrl}
            alt="Royal Bedroom sanctuary"
            fill
            className="object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-transparent to-stone-950" />
        </div>

        <div className="z-20 w-full max-w-5xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[250px] md:h-[400px] w-full border border-stone-800/80 p-2 bg-stone-900/30 overflow-hidden">
            {/* Split Curtains overlay simulation */}
            <motion.div 
              animate={{ 
                x: curtainsDrawn ? "-92%" : ["0%", "-1.5%", "1%", "-0.5%", "0%"],
                skewY: curtainsDrawn ? 0 : [0, 0.4, -0.2, 0.1, 0],
                scaleX: curtainsDrawn ? 0.9 : [1, 1.01, 0.99, 1.005, 1]
              }}
              transition={curtainsDrawn ? { duration: 2.2, ease: "easeInOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{
                backgroundImage: `repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.4) 20px, rgba(235,225,205,0.1) 40px, rgba(0,0,0,0.08) 60px, rgba(255,255,255,0) 80px), url("${LACE_SVG}")`,
                backgroundSize: "80px 100%, 24px 24px",
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#fbfaf7]/95 backdrop-blur-[3px] z-20 flex flex-col justify-between items-end py-12 pr-6 border-r-2 border-amber-500/30 shadow-[5px_0_25px_rgba(0,0,0,0.2)]"
            >
              <div className="w-full text-right opacity-30 mt-4">
                <span className="font-mono text-[7px] text-amber-800 tracking-[0.3em] uppercase block">IMPERIAL WEAVE</span>
              </div>
              <span className="font-mono text-[9px] text-amber-800/60 tracking-[0.5em] uppercase font-semibold block [writing-mode:vertical-lr] rotate-180 my-auto">
                SHEER COIL LACE
              </span>
              <div className="w-4 h-12 border-l border-y border-amber-500/20 bg-stone-900/10 rounded-l-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" />
              </div>
            </motion.div>

            <motion.div 
              animate={{ 
                x: curtainsDrawn ? "92%" : ["0%", "1.5%", "-1%", "0.5%", "0%"],
                skewY: curtainsDrawn ? 0 : [0, -0.4, 0.2, -0.1, 0],
                scaleX: curtainsDrawn ? 0.9 : [1, 1.01, 0.99, 1.005, 1]
              }}
              transition={curtainsDrawn ? { duration: 2.2, ease: "easeInOut" } : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={{
                backgroundImage: `repeating-linear-gradient(-90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.4) 20px, rgba(235,225,205,0.1) 40px, rgba(0,0,0,0.08) 60px, rgba(255,255,255,0) 80px), url("${LACE_SVG}")`,
                backgroundSize: "80px 100%, 24px 24px",
              }}
              className="absolute inset-y-0 right-0 w-1/2 bg-[#fbfaf7]/95 backdrop-blur-[3px] z-20 flex flex-col justify-between items-start py-12 pl-6 border-l-2 border-amber-500/30 shadow-[-5px_0_25px_rgba(0,0,0,0.2)]"
            >
              <div className="w-full text-left opacity-30 mt-4">
                <span className="font-mono text-[7px] text-amber-800 tracking-[0.3em] uppercase block">IMPERIAL WEAVE</span>
              </div>
              <span className="font-mono text-[9px] text-amber-800/60 tracking-[0.5em] uppercase font-semibold block [writing-mode:vertical-lr] my-auto">
                SHEER COIL LACE
              </span>
              <div className="w-4 h-12 border-r border-y border-amber-500/20 bg-stone-900/10 rounded-r-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40" />
              </div>
            </motion.div>

            <Image 
              src="https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80"
              alt="Majestic leopard in Tadoba forest seen through sheer curtains"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 z-30">
              <span className="text-[10px] font-mono tracking-widest bg-black/80 px-3 py-1 border border-stone-800 text-amber-400">
                TADOBA WILDLIFE VIEW
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block">ACT VI</span>
            <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-stone-100">
              The Haven
            </h2>
            <p className="text-stone-300 font-light leading-relaxed">
              {ACTS[5].description}
            </p>

            {/* Coffee Steam Interaction */}
            <div className="flex items-center space-x-4 p-4 border border-stone-800/60 bg-stone-900/40 rounded-none relative">
              <div className="relative flex-shrink-0 w-12 h-12 rounded-full border border-stone-800 bg-stone-950 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-amber-500" />
                {/* Simulated Steaming Particles */}
                <span className="absolute top-1 w-1.5 h-1.5 bg-amber-400/30 rounded-full animate-ping" />
                <span className="absolute top-2 left-3 w-1 h-2 bg-amber-400/20 rounded-full animate-bounce" />
              </div>
              <div>
                <h5 className="font-mono text-xs text-stone-300 uppercase tracking-wider">Nilgiri Gold Roast</h5>
                <p className="text-[11px] text-stone-500">Freshly brewed and placed on your mahogany side table exactly at dawn.</p>
              </div>
            </div>

            <button
              onClick={() => {
                setCurtainsDrawn(!curtainsDrawn);
                if (synthRef.current && soundEnabled) {
                  synthRef.current.playChime(277.18);
                }
              }}
              className="px-6 py-3 border border-amber-500/30 hover:border-amber-500 text-amber-400/90 text-xs tracking-widest uppercase font-mono rounded-none transition-all duration-300 flex items-center space-x-2"
              id="curtains-trigger"
            >
              {curtainsDrawn ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>DRAW SHEER CURTAINS</span>
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5 animate-pulse" />
                  <span>OPEN BALCONY TO THE BREEZE</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 7: THE FEAST (RESTAURANT TABLE SELECTION)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-7" 
        className="min-h-screen w-full relative flex flex-col justify-center items-center bg-stone-900 snap-start px-6"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[6].imgUrl}
            alt="Fine Dining Table Setting"
            fill
            className="object-cover opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
        </div>

        <div className="z-20 w-full max-w-5xl text-center mb-12">
          <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT VII</span>
          <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-stone-100">
            The Feast
          </h2>
          <p className="text-stone-300 font-light max-w-2xl mx-auto mt-4 leading-relaxed text-sm md:text-base">
            {ACTS[6].description} Every culinary creation is a tribute to heritage, highlighting organic local saffron, freshly picked forest honey, and ancient cooking techniques.
          </p>
        </div>

        {/* Masterful Food Cards Interactive Carousel */}
        <div className="z-20 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Saffron Royal Consommé",
              type: "AMUSE-BOUCHE",
              desc: "Infused with premium hand-harvested Kashmiri saffron and golden mountain honey essence.",
              freq: 415.30
            },
            {
              title: "Charcoal Smoked Forest Venison",
              type: "SIGNATURE MAINS",
              desc: "Slow-roasted for twelve hours over aromatic, aged teakwood coals and glazed with wild berries.",
              freq: 466.16
            },
            {
              title: "White Truffle Shrikhand",
              type: "DESSERT ART",
              desc: "Traditional strained luxury yogurt elevated with fine white truffles and delicate golden flakes.",
              freq: 369.99
            }
          ].map((dish, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -6 }}
              className="p-6 border border-stone-800 bg-stone-950/80 hover:border-amber-500/30 transition-all duration-300 text-left relative flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[9px] text-amber-500 tracking-widest uppercase block mb-2">{dish.type}</span>
                <h4 className="font-serif text-xl text-stone-100 mb-3">{dish.title}</h4>
                <p className="text-stone-400 text-xs leading-relaxed mb-6">{dish.desc}</p>
              </div>
              <button 
                onClick={() => {
                  if (synthRef.current && soundEnabled) {
                    synthRef.current.playChime(dish.freq);
                  }
                }}
                className="text-[9px] font-mono tracking-widest text-amber-400/80 uppercase hover:text-amber-400 transition-colors inline-flex items-center space-x-1"
                id={`feast-item-${i}`}
              >
                <Sparkles className="w-3 h-3" />
                <span>INQUIRE METHOD</span>
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 8: THE CELEBRATION (BANQUET LIGHTING SHIFTER)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-8" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-950 snap-start px-6"
      >
        {/* Absolute Background image reacting to the banquetAmbiance state */}
        <div className="absolute inset-0 z-0 transition-all duration-[2000ms]">
          <Image
            src={ACTS[7].imgUrl}
            alt="Royal Imperial Banquet Hall"
            fill
            className={`object-cover transition-all duration-[2000ms] ${
              banquetAmbiance === "dawn" ? "brightness-90 contrast-95 sepia-0" :
              banquetAmbiance === "gala" ? "brightness-75 contrast-100 sepia-[0.1]" :
              "brightness-40 contrast-125 saturate-75 hue-rotate-15"
            }`}
            referrerPolicy="no-referrer"
          />
          {/* Layered color tint simulators */}
          <div className={`absolute inset-0 transition-all duration-[2000ms] ${
            banquetAmbiance === "dawn" ? "bg-amber-100/5 mix-blend-soft-light" :
            banquetAmbiance === "gala" ? "bg-amber-500/10 mix-blend-color-burn" :
            "bg-blue-950/25 mix-blend-overlay"
          }`} />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
        </div>

        <div className="z-20 w-full max-w-4xl text-center flex flex-col items-center">
          <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT VIII</span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wider text-stone-100 mb-6">
            The Celebration
          </h2>
          <p className="text-stone-300 font-light leading-relaxed max-w-xl mx-auto mb-10 text-sm md:text-base">
            {ACTS[7].description} Every crystal chandelier and flower arrangement is crafted to tell a timeless story of union and legacy.
          </p>

          {/* Interactive Ambiance Swapper Controls */}
          <div className="p-4 border border-stone-800 bg-stone-950/90 backdrop-blur-md max-w-md w-full">
            <span className="font-mono text-[9px] text-stone-500 uppercase tracking-[0.3em] block mb-4">
              ADJUST CELEBRATION LIGHTING INDEX
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "dawn", label: "Neutral Dawn", icon: Sun, freq: 466.16 },
                { id: "gala", label: "Imperial Gala", icon: Flame, freq: 369.99 },
                { id: "midnight", label: "Midnight Ball", icon: Moon, freq: 277.18 }
              ].map((opt) => {
                const Icon = opt.icon;
                const isSel = banquetAmbiance === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setBanquetAmbiance(opt.id as any);
                      if (synthRef.current && soundEnabled) {
                        synthRef.current.playChime(opt.freq);
                      }
                    }}
                    className={`flex flex-col items-center justify-center p-3 border text-center transition-all duration-500 ${
                      isSel ? "border-amber-500 bg-amber-500/5 text-amber-400" : "border-stone-800 bg-stone-900/30 text-stone-400 hover:text-stone-200 hover:border-stone-700"
                    }`}
                    id={`banquet-opt-${opt.id}`}
                  >
                    <Icon className="w-4 h-4 mb-1" />
                    <span className="text-[9px] font-mono tracking-widest uppercase">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 9: THE TWILIGHT (LANTERNS INTERACTION)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-9" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-900 snap-start px-6"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[8].imgUrl}
            alt="Palace facade reflected in infinity pool"
            fill
            className="object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
        </div>

        {/* Ambient floating lanterns overlay when lanternsLit is true */}
        <AnimatePresence>
          {lanternsLit && (
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              {[...Array(12)].map((_, idx) => {
                const xVal = `${((idx * 37) % 90) + 5}%`;
                const offsetVal = `${(((idx * 17) % 30) - 15)}%`;
                const durationVal = 12 + ((idx * 7) % 8);
                return (
                  <motion.div
                    key={idx}
                    initial={{ y: "100vh", opacity: 0, x: xVal }}
                    animate={{ y: "-10vh", opacity: [0, 0.7, 0.7, 0], x: ["0%", offsetVal] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: durationVal, repeat: Infinity, ease: "linear", delay: idx * 1.5 }}
                    className="absolute w-2 h-3.5 bg-amber-500/35 rounded-sm shadow-[0_0_10px_#f59e0b] filter blur-[0.5px]"
                  />
                );
              })}
            </div>
          )}
        </AnimatePresence>

        <div className="z-20 text-center max-w-3xl">
          <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT IX</span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-wider text-stone-100 mb-6">
            The Twilight
          </h2>
          <p className="text-stone-300 font-light leading-relaxed max-w-xl mx-auto mb-8 text-sm md:text-base">
            {ACTS[8].description} Watch the quiet embers rise up from the infinity water edges and paint the indigo night sky.
          </p>

          <button
            onClick={() => {
              setLanternsLit(!lanternsLit);
              if (synthRef.current && soundEnabled) {
                synthRef.current.playChime(466.16);
              }
            }}
            className="px-6 py-3 border border-amber-500/30 hover:border-amber-500 text-amber-400/90 text-xs tracking-widest uppercase font-mono rounded-none bg-stone-950/80 hover:bg-stone-950 transition-all duration-300 flex items-center space-x-2 mx-auto"
            id="lanterns-trigger"
          >
            <Flame className={`w-3.5 h-3.5 ${lanternsLit ? "text-amber-500 animate-pulse" : "text-stone-400"}`} />
            <span>{lanternsLit ? "EXTINGUISH THE RISING LANTERNS" : "LIGHT THE REFLECTION LANTERNS"}</span>
          </button>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 10: THE WILDERNESS (TADOBA TIGER RESPLENDENT BACKDROP)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-10" 
        className="min-h-screen w-full relative flex items-center justify-center bg-stone-950 snap-start px-6 overflow-hidden"
      >
        {/* Breathtaking background of morning-mist Tadoba forest with golden light rays */}
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[9].imgUrl}
            alt="The Wilderness Tadoba Forest"
            fill
            className="object-cover opacity-60 saturate-[1.1] contrast-[1.15] scale-100 transition-all duration-[3000ms]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/20 to-stone-950" />
        </div>

        {/* Soft elegant golden spotlight glow following mouse cursor */}
        <div 
          className="absolute inset-0 z-10 pointer-events-none transition-all duration-300"
          style={{
            background: `radial-gradient(circle 280px at ${mousePos.x}px ${mousePos.y}px, rgba(245,158,11,0.12) 0%, rgba(12,10,9,0.2) 50%, rgba(12,10,9,0.85) 100%)`
          }}
        />

        {/* Left Margin Act Indicator */}
        <div className="absolute left-6 md:left-12 bottom-16 z-20 hidden md:block select-none">
          <span className="font-mono text-[9px] text-amber-500/70 tracking-[0.4em] uppercase block [writing-mode:vertical-lr] rotate-180">
            THE WILDERNESS
          </span>
        </div>

        {/* Bottom Center Scroll to Travel Indicator */}
        <div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-auto cursor-pointer opacity-70 hover:opacity-100 transition-all group"
          onClick={() => scrollToSection("act-11")}
        >
          <span className="font-mono text-[8px] text-amber-500/80 tracking-[0.5em] uppercase font-medium">SCROLL TO TRAVEL</span>
          <ArrowDown className="w-3.5 h-3.5 text-amber-400 mt-1 animate-bounce group-hover:text-amber-300" />
        </div>

        {/* Centered Luxury Typography and Quotes */}
        <div className="z-20 text-center max-w-2xl pointer-events-none px-4 space-y-6">
          <span className="font-mono text-[10px] text-amber-500 tracking-[0.5em] uppercase block">ACT X</span>
          <h2 className="font-serif text-4xl md:text-6xl text-stone-100 tracking-wide leading-tight">
            The Wilderness
          </h2>
          <p className="font-serif text-base md:text-lg italic text-amber-400/90 leading-relaxed font-light select-none">
            &ldquo;A morning mist rises. The ancient forest stirs. Here, luxury does not break nature&mdash;it bows to it.&rdquo;
          </p>
          <p className="text-stone-300 font-light leading-relaxed max-w-md mx-auto text-xs md:text-sm">
            Experience deep, unforgettable safaris into the dense bamboo clusters of Tadoba National Park, then retreat back into absolute royal safety.
          </p>
        </div>

        {/* Majestic Tiger Overlay - Placed bottom-right, blended into the forest scenery with reflections */}
        <div className="absolute bottom-12 right-6 md:right-16 lg:right-24 w-[280px] h-[180px] md:w-[360px] md:h-[230px] z-25 overflow-hidden border border-amber-500/10 bg-stone-950/25 backdrop-blur-[2px] shadow-[0_20px_50px_rgba(0,0,0,0.7)] group pointer-events-auto transition-all duration-700 hover:border-amber-500/30">
          <Image
            src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80"
            alt="Royal Bengal Tiger in Tadoba"
            fill
            className="object-cover opacity-75 mix-blend-lighten transition-transform duration-[1500ms] group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center select-none">
            <span className="font-mono text-[8px] text-amber-500/80 tracking-[0.2em] uppercase font-semibold">TADOBA RESERVES</span>
            <span className="font-serif text-[10px] italic text-stone-300">The Sovereign Bengal Tiger</span>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ACT 11: THE RESERVATION (BESPOKE WIZARD & DIRECTIONS)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-11" 
        className="min-h-screen w-full relative flex flex-col justify-center items-center bg-stone-900 snap-start px-6 py-16"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[10].imgUrl}
            alt="Luxury forest infinity pool"
            fill
            className="object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950" />
        </div>

        <div className="z-20 w-full max-w-5xl">
          <div className="text-center mb-12">
            <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block mb-3">ACT XI</span>
            <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-stone-100">
              Begin Your Chapter
            </h2>
            <p className="text-stone-400 font-light text-xs md:text-sm max-w-xl mx-auto mt-3 tracking-wide leading-relaxed italic">
              &ldquo;An invitation to slow down, secure your dates, and step into the memory of Rajwada Palace.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Elegant Interactive Form */}
            <div className="lg:col-span-8 bg-stone-950/90 border border-stone-850 p-6 md:p-8 relative min-h-[460px] flex flex-col justify-between overflow-visible">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-500" />
              
              <AnimatePresence mode="wait">
                {isBooked ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full border border-amber-500/30 bg-amber-500/5 flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6 text-amber-400 animate-pulse" />
                    </div>
                    <h3 className="font-serif text-2xl text-amber-400">Your Sanctuary is Drafted</h3>
                    <div className="font-mono text-[9px] text-stone-500 tracking-[0.25em] uppercase space-y-1">
                      <div>GUEST: {fullName || "Sovereign"}</div>
                      <div>SANCTUARY: {selectedSuite}</div>
                      <div>DATES: {formatDisplayDate(checkIn)} — {formatDisplayDate(checkOut)}</div>
                    </div>
                    <p className="text-stone-300 text-xs max-w-md mx-auto leading-relaxed font-light">
                      A dedicated Rajwada Palace Butler has been assigned to your reservation. A personalized luxury itinerary is being structured for your arrival. We are ready to receive you.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                      <a 
                        href="https://wa.me/918005557259" 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-6 py-2.5 bg-green-600/20 border border-green-500/40 hover:border-green-400 hover:bg-green-600/30 text-green-300 text-[10px] uppercase font-mono tracking-widest transition-all duration-300 flex items-center space-x-2"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Confirmation</span>
                      </a>
                      <button 
                        type="button"
                        onClick={() => {
                          setIsBooked(false);
                          setShowDetailsForm(false);
                          setFullName("");
                          setContactInfo("");
                        }}
                        className="px-6 py-2.5 bg-stone-900 border border-stone-800 hover:border-amber-500/40 text-stone-300 text-[10px] uppercase font-mono tracking-widest transition-all duration-300"
                      >
                        Book Another Stay
                      </button>
                    </div>
                  </motion.div>
                ) : showDetailsForm ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="border border-amber-500/20 bg-stone-900/40 p-4 font-mono text-[10px] text-stone-300 space-y-2">
                      <span className="text-amber-500 uppercase tracking-widest block font-bold mb-1">Stay Configuration Summary</span>
                      <div className="grid grid-cols-2 gap-2 text-stone-400">
                        <div>Sanctuary: <span className="text-stone-200">{selectedSuite}</span></div>
                        <div>Sovereigns: <span className="text-stone-200">{guests} Guest(s)</span></div>
                        <div>Arrival Dawn: <span className="text-stone-200">{formatDisplayDate(checkIn)}</span></div>
                        <div>Departure Sunset: <span className="text-stone-200">{formatDisplayDate(checkOut)}</span></div>
                      </div>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-400">Sovereign&apos;s Full Name</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 p-3 text-xs text-stone-100 font-mono focus:border-amber-500 focus:outline-none placeholder:text-stone-600 rounded-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] uppercase font-mono tracking-widest text-stone-400">Sovereign Contact Info</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Phone / Envoy email address"
                            value={contactInfo}
                            onChange={(e) => setContactInfo(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 p-3 text-xs text-stone-100 font-mono focus:border-amber-500 focus:outline-none placeholder:text-stone-600 rounded-none"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-stone-900 border border-stone-800 text-[10px] text-amber-400 font-mono flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 flex-shrink-0" />
                        <span>Complimentary luxury butler services and morning safari passes are appended.</span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowDetailsForm(false)}
                          className="flex-1 py-3.5 bg-stone-900 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-200 text-[10px] font-mono tracking-widest uppercase transition-all duration-300"
                        >
                          Change Search
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] py-3.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-mono tracking-widest uppercase transition-all duration-300 font-bold shadow-[0_4px_15px_rgba(245,158,11,0.2)]"
                        >
                          DRAFT YOUR ROYAL SANCTUARY
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 flex flex-col justify-between h-full"
                  >
                    {/* Golden Horizontal Reservation Bar Mockup Simulation */}
                    <div className="space-y-2">
                      <span className="font-mono text-[9px] text-amber-500 tracking-[0.25em] uppercase block mb-1">SELECT PREFERENCES</span>
                      <div className="border border-amber-500/25 bg-black/40 backdrop-blur-md rounded-none overflow-visible">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-stone-800">
                          
                          {/* Arrival Date Column */}
                          <div 
                            className="relative p-4 md:p-5 flex flex-col justify-center cursor-pointer hover:bg-stone-900/30 transition-all group overflow-visible"
                            onClick={() => {
                              setShowArrivalCalendar(!showArrivalCalendar);
                              setShowDepartureCalendar(false);
                              setShowGuestsDropdown(false);
                            }}
                          >
                            <div className="flex items-center space-x-2 text-amber-500 mb-1.5">
                              <Calendar className="w-3.5 h-3.5 text-amber-500/70 group-hover:text-amber-400 transition-colors" />
                              <span className="text-[9px] uppercase font-mono tracking-widest font-semibold text-amber-500/80 group-hover:text-amber-400 transition-colors">Arrival Date</span>
                            </div>
                            <div className="text-xs font-mono text-stone-100 font-medium tracking-wider">
                              {formatDisplayDate(checkIn)}
                            </div>

                            {showArrivalCalendar && (
                              <CustomDatePicker
                                value={checkIn}
                                onChange={(date) => {
                                  setCheckIn(date);
                                  // Ensure checkout is after checkin
                                  if (new Date(date) >= new Date(checkOut)) {
                                    const nextDay = new Date(date);
                                    nextDay.setDate(nextDay.getDate() + 3);
                                    setCheckOut(nextDay.toISOString().split("T")[0]);
                                  }
                                }}
                                onClose={() => setShowArrivalCalendar(false)}
                                title="Arrival Dawn"
                              />
                            )}
                          </div>

                          {/* Departure Date Column */}
                          <div 
                            className="relative p-4 md:p-5 flex flex-col justify-center cursor-pointer hover:bg-stone-900/30 transition-all group overflow-visible"
                            onClick={() => {
                              setShowDepartureCalendar(!showDepartureCalendar);
                              setShowArrivalCalendar(false);
                              setShowGuestsDropdown(false);
                            }}
                          >
                            <div className="flex items-center space-x-2 text-amber-500 mb-1.5">
                              <Calendar className="w-3.5 h-3.5 text-amber-500/70 group-hover:text-amber-400 transition-colors" />
                              <span className="text-[9px] uppercase font-mono tracking-widest font-semibold text-amber-500/80 group-hover:text-amber-400 transition-colors">Departure Date</span>
                            </div>
                            <div className="text-xs font-mono text-stone-100 font-medium tracking-wider">
                              {formatDisplayDate(checkOut)}
                            </div>

                            {showDepartureCalendar && (
                              <CustomDatePicker
                                value={checkOut}
                                onChange={(date) => setCheckOut(date)}
                                onClose={() => setShowDepartureCalendar(false)}
                                title="Departure Sunset"
                              />
                            )}
                          </div>

                          {/* Guests & Suites Column */}
                          <div 
                            className="relative p-4 md:p-5 flex flex-col justify-center cursor-pointer hover:bg-stone-900/30 transition-all group overflow-visible"
                            onClick={() => {
                              setShowGuestsDropdown(!showGuestsDropdown);
                              setShowArrivalCalendar(false);
                              setShowDepartureCalendar(false);
                            }}
                          >
                            <div className="flex items-center space-x-2 text-amber-500 mb-1.5">
                              <Users className="w-3.5 h-3.5 text-amber-500/70 group-hover:text-amber-400 transition-colors" />
                              <span className="text-[9px] uppercase font-mono tracking-widest font-semibold text-amber-500/80 group-hover:text-amber-400 transition-colors">Guests & Suite</span>
                            </div>
                            <div className="text-xs font-mono text-stone-100 font-medium tracking-wider flex justify-between items-center">
                              <span>{guests} {parseInt(guests) === 1 ? "Guest" : "Guests"}, {selectedSuite.replace(" Suite", "").replace(" Villa", "").replace(" Tent", "")}</span>
                              <ChevronRight className="w-3 h-3 text-stone-500 group-hover:text-amber-500 transition-all transform rotate-90" />
                            </div>

                            {showGuestsDropdown && (
                              <GuestSuiteDropdown
                                guests={guests}
                                setGuests={setGuests}
                                selectedSuite={selectedSuite}
                                setSelectedSuite={setSelectedSuite}
                                onClose={() => setShowGuestsDropdown(false)}
                              />
                            )}
                          </div>

                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4">
                      <button
                        type="button"
                        onClick={handleCheckAvailability}
                        className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono tracking-[0.2em] uppercase rounded-none transition-all duration-300 font-bold flex items-center justify-center space-x-2 group shadow-[0_4px_20px_rgba(245,158,11,0.15)]"
                      >
                        <span>CHECK AVAILABILITY</span>
                        <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                      </button>
                      <div className="text-center">
                        <span className="text-[8px] font-mono text-stone-500 uppercase tracking-widest">• TAXES & CHAUFFEUR TRANSFER CALCULATED AT NEXT STAGE •</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Luxury Loading Layer Overlay */}
              {isChecking && (
                <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center space-y-4">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-amber-500/10 border-t-amber-500 animate-spin" />
                    <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] animate-pulse">Consulting Royal Ledgers</p>
                    <p className="text-[8px] font-mono text-stone-500 uppercase tracking-widest">VERIFYING SANCTUARY CAPACITY...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Google Maps Location Info Sidebar */}
            <div className="lg:col-span-4 bg-stone-950/60 border border-stone-850 p-5 flex flex-col justify-between h-full min-h-[460px] space-y-6">
              <div>
                <span className="font-mono text-[9px] text-amber-500 tracking-[0.3em] uppercase block mb-2">LOCATION MAP</span>
                <h3 className="font-serif text-xl text-stone-100 uppercase mb-3 tracking-wide">The Estate Coordinates</h3>
                <p className="text-stone-400 text-[11px] leading-relaxed mb-4">
                  Rajwada Palace sits elegantly at the southern gateway of Tadoba National Park, Maharashtra, India.
                </p>

                {/* Styled Map Block Integration */}
                <div className="relative w-full h-[150px] bg-stone-900 border border-stone-800 overflow-hidden mb-4 flex items-center justify-center group">
                  <iframe 
                    title="Rajwada Palace Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15024.1685375497!2d79.4005!3d20.1204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302cf30000000001%3A0x0!2sTadoba-Andhari+Tiger+Reserve!5e0!3m2!1sen!2sin!4v1542314831000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(85%) contrast(100%)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute inset-0 bg-amber-500/5 mix-blend-color pointer-events-none" />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2 py-0.5 border border-stone-800 pointer-events-none flex items-center space-x-1.5">
                    <MapPin className="w-2.5 h-2.5 text-amber-500" />
                    <span className="text-[8px] font-mono tracking-widest text-stone-300">TADOBA BUFFER ZONE</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-start space-x-2.5 text-[11px] text-stone-300">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-[9px] text-stone-500 uppercase">Resort Location</p>
                      <p className="font-light">Moharli Gate Road, Tadoba, Maharashtra 442404</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5 text-[11px] text-stone-300">
                    <Compass className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-[9px] text-stone-500 uppercase">Access Portals</p>
                      <p className="font-light">Nagpur Airport, followed by a chauffeured 2-hour transfer.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-850 flex flex-col sm:flex-row gap-2">
                <a 
                  href="https://maps.google.com/?q=Tadoba-Andhari+Tiger+Reserve" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 px-4 py-2 bg-stone-900 border border-stone-800 hover:border-amber-500/40 text-stone-300 text-[9px] uppercase font-mono tracking-widest transition-all duration-300 text-center"
                >
                  Directions
                </a>
                <a 
                  href="https://wa.me/918005557259?text=Hello%20Rajwada%20Palace%20Concierge"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 px-4 py-2 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-400 text-[9px] uppercase font-mono tracking-widest transition-all duration-300 text-center"
                >
                  WhatsApp Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FINAL ACT: THE LEGACY (CINEMATIC SUNSET ENDING CARD)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section 
        id="act-12" 
        className="min-h-screen w-full relative flex flex-col justify-center items-center bg-black snap-start"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ACTS[11].imgUrl}
            alt="Palace Sunset golden sky"
            fill
            className="object-cover opacity-30 scale-105 transition-transform duration-[12000ms] ease-out animate-pulse"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <div className="z-20 text-center max-w-4xl mx-auto flex flex-col items-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="space-y-6"
          >
            <span className="font-mono text-xs text-amber-500 tracking-[0.4em] uppercase block">ACT XII • THE END</span>
            <div className="space-y-4 max-w-2xl mx-auto border-y border-stone-800/80 py-12 px-4">
              <p className="font-serif text-3xl md:text-5xl italic text-stone-200 font-light leading-snug">
                &ldquo;Some places are visited. <br />Some places become memories.&rdquo;
              </p>
            </div>
            
            <h3 className="font-serif text-2xl tracking-[0.2em] uppercase text-amber-400 pt-6">RAJWADA PALACE</h3>
            
            <div className="pt-8">
              <button
                onClick={() => scrollToSection("act-11")}
                className="px-10 py-4 bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono tracking-[0.2em] uppercase rounded-none transition-all duration-300 font-bold shadow-[0_0_25px_rgba(245,158,11,0.2)]"
                id="final-book-btn"
              >
                BOOK YOUR SANCTUARY JOURNEY
              </button>
            </div>
          </motion.div>
        </div>

        {/* Cinematic Credit footer */}
        <footer className="absolute bottom-6 left-0 w-full px-12 flex justify-between items-center text-stone-600 text-[10px] font-mono tracking-widest">
          <span>PROJECT MONARCH</span>
          <span>© {new Date().getFullYear()} RAJWADA PALACE. ALL LEGACIES PRESERVED.</span>
        </footer>
      </section>
    </div>
  );
}
