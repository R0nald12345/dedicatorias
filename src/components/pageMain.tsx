import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,500&family=Dancing+Script:wght@600;700&display=swap');

  :root {
    --rose: #e8436a;
    --blush: #f9a8c0;
    --petal: #fde8ef;
    --gold: #d4a843;
    --gold-light: #f0d080;
    --deep: #1a0a12;
    --lilac: #c084fc;
    --mint: #6ee7b7;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--deep);
    font-family: 'Cormorant Garamond', serif;
    overflow-x: hidden;
    cursor: none;
  }

  .cursor {
    position: fixed;
    width: 18px;
    height: 18px;
    background: radial-gradient(circle, #f9a8c0, #e8436a);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease;
    box-shadow: 0 0 12px #e8436a88;
  }

  .page-wrapper {
    position: relative;
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #3d1229 0%, #1a0a12 40%, #0d0510 100%);
    overflow: hidden;
  }

  /* ---- FLOATING PETALS ---- */
  @keyframes petalFall {
    0% { transform: translateY(-80px) rotate(0deg) translateX(0); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 0.7; }
    100% { transform: translateY(110vh) rotate(720deg) translateX(60px); opacity: 0; }
  }

  @keyframes petalSway {
    0%, 100% { margin-left: 0; }
    50% { margin-left: 40px; }
  }

  .petal {
    position: fixed;
    top: -60px;
    pointer-events: none;
    z-index: 1;
    animation: petalFall linear infinite, petalSway ease-in-out infinite;
  }

  /* ---- SPARKLES ---- */
  @keyframes sparkle {
    0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
    50% { opacity: 1; transform: scale(1) rotate(180deg); }
  }

  .sparkle {
    position: fixed;
    pointer-events: none;
    z-index: 2;
    animation: sparkle ease-in-out infinite;
  }

  /* ---- HERO ---- */
  .hero {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 40px 20px;
    text-align: center;
  }

  /* ---- CROWN / TIARA ---- */
  @keyframes glow-pulse {
    0%, 100% { filter: drop-shadow(0 0 8px #d4a843) drop-shadow(0 0 20px #f0d08044); }
    50% { filter: drop-shadow(0 0 16px #d4a843) drop-shadow(0 0 40px #f0d080aa); }
  }

  .crown-svg {
    animation: glow-pulse 2.5s ease-in-out infinite;
    margin-bottom: -10px;
  }

  /* ---- DATE BADGE ---- */
  @keyframes badge-in {
    from { opacity: 0; transform: translateY(-20px) scale(0.8); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .date-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: linear-gradient(135deg, #d4a843, #f0d080, #d4a843);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    font-weight: 300;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    animation: badge-in 0.8s ease forwards;
    margin-bottom: 16px;
  }

  /* ---- MAIN TITLE ---- */
  @keyframes title-reveal {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .main-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.8rem, 8vw, 6.5rem);
    font-weight: 700;
    line-height: 1.05;
    color: white;
    animation: title-reveal 1s ease 0.3s both;
    position: relative;
  }

  .main-title .accent {
    color: var(--blush);
    font-style: italic;
  }

  .main-title .gold-text {
    background: linear-gradient(135deg, #d4a843 0%, #f0d080 50%, #d4a843 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ---- NAME ---- */
  @keyframes name-glow {
    0%, 100% { text-shadow: 0 0 30px #e8436a55, 0 0 60px #e8436a22; }
    50% { text-shadow: 0 0 50px #e8436a99, 0 0 100px #e8436a44; }
  }

  .name-display {
    font-family: 'Dancing Script', cursive;
    font-size: clamp(3rem, 10vw, 8rem);
    font-weight: 700;
    color: var(--blush);
    animation: title-reveal 1s ease 0.6s both, name-glow 3s ease-in-out infinite 1s;
    margin: 8px 0 0;
    position: relative;
  }

  /* ---- DIVIDER ---- */
  .floral-divider {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 28px auto;
    width: 100%;
    max-width: 400px;
    animation: title-reveal 1s ease 0.8s both;
  }

  .divider-line {
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, transparent, #d4a843aa, transparent);
  }

  /* ---- MESSAGE ---- */
  @keyframes fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .message-card {
    position: relative;
    max-width: 620px;
    margin: 0 auto;
    padding: 36px 40px;
    animation: fade-up 1.2s ease 1s both;
  }

  .message-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 24px;
    background: linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
    border: 1px solid rgba(244, 168, 192, 0.2);
    backdrop-filter: blur(12px);
  }

  .message-card::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 24px;
    background: linear-gradient(135deg, rgba(212,168,67,0.3), transparent, rgba(232,67,106,0.2));
    z-index: -1;
    filter: blur(8px);
  }

  .quote-mark {
    font-family: 'Playfair Display', serif;
    font-size: 5rem;
    line-height: 0.5;
    color: var(--rose);
    opacity: 0.4;
    position: absolute;
    top: 20px;
    left: 28px;
  }

  .message-text {
    position: relative;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    font-style: italic;
    font-weight: 300;
    color: rgba(255,255,255,0.88);
    line-height: 1.8;
    text-align: center;
    z-index: 1;
  }

  .message-text .highlight {
    color: var(--blush);
    font-weight: 500;
    font-style: normal;
  }

  /* ---- FLOWERS SECTION ---- */
  @keyframes float-up-down {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
  }

  @keyframes float-up-down-2 {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(-5deg); }
  }

  .flowers-row {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    gap: 20px;
    margin: 24px 0;
    animation: fade-up 1.2s ease 1.2s both;
    flex-wrap: wrap;
  }

  .flower-item:nth-child(odd) { animation: float-up-down 4s ease-in-out infinite; }
  .flower-item:nth-child(even) { animation: float-up-down-2 5s ease-in-out infinite; }
  .flower-item:nth-child(3n) { animation: float-up-down 3.5s ease-in-out infinite 1s; }

  /* ---- RIBBON BANNER ---- */
  @keyframes ribbon-in {
    from { opacity: 0; scaleX: 0; }
    to { opacity: 1; scaleX: 1; }
  }

  .ribbon-banner {
    position: relative;
    background: linear-gradient(135deg, #e8436a, #c0204a);
    padding: 14px 60px;
    margin: 10px auto;
    display: inline-block;
    animation: fade-up 1.2s ease 1.4s both;
    box-shadow: 0 8px 30px rgba(232,67,106,0.4);
  }

  .ribbon-banner::before,
  .ribbon-banner::after {
    content: '';
    position: absolute;
    top: 0;
    border-style: solid;
    border-color: transparent;
  }

  .ribbon-banner::before {
    left: -20px;
    border-width: 0 0 50px 20px;
    border-bottom-color: #c0204a;
  }

  .ribbon-banner::after {
    right: -20px;
    border-width: 50px 20px 0 0;
    border-top-color: #c0204a;
  }

  .ribbon-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    font-weight: 300;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.95);
  }

  /* ---- BOTTOM SCENE ---- */
  .bottom-scene {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 20px 60px;
    animation: fade-up 1.2s ease 1.6s both;
  }

  .trait-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin: 16px 0;
  }

  .trait-chip {
    padding: 8px 20px;
    border-radius: 999px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.95rem;
    font-style: italic;
    letter-spacing: 0.05em;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .trait-chip:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 8px 20px rgba(0,0,0,0.3);
  }

  .chip-rose { background: rgba(232,67,106,0.15); border: 1px solid rgba(232,67,106,0.4); color: #f9a8c0; }
  .chip-gold { background: rgba(212,168,67,0.15); border: 1px solid rgba(212,168,67,0.4); color: #f0d080; }
  .chip-lilac { background: rgba(192,132,252,0.15); border: 1px solid rgba(192,132,252,0.4); color: #d8b4fe; }
  .chip-mint { background: rgba(110,231,183,0.15); border: 1px solid rgba(110,231,183,0.4); color: #6ee7b7; }

  /* ---- HEARTS ---- */
  @keyframes heart-float {
    0% { transform: translateY(0) scale(1); opacity: 0.8; }
    100% { transform: translateY(-80px) scale(0.3); opacity: 0; }
  }

  .floating-heart {
    position: absolute;
    font-size: 1.2rem;
    animation: heart-float 2.5s ease-out forwards;
    pointer-events: none;
    z-index: 100;
  }

  /* ---- SIGNATURE ---- */
  .signature-area {
    margin-top: 32px;
    text-align: center;
    animation: fade-up 1.2s ease 1.8s both;
  }

  .signature-line {
    width: 180px;
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(212,168,67,0.6), transparent);
    margin: 12px auto;
  }

  .sig-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.85rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
  }

  /* ---- BG ORBS ---- */
  .bg-orb {
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(80px);
  }

  .orb-1 {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(232,67,106,0.12), transparent 70%);
    top: -200px; left: -200px;
    animation: float-up-down 8s ease-in-out infinite;
  }

  .orb-2 {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(192,132,252,0.1), transparent 70%);
    bottom: 0; right: -150px;
    animation: float-up-down-2 10s ease-in-out infinite;
  }

  .orb-3 {
    width: 350px; height: 350px;
    background: radial-gradient(circle, rgba(212,168,67,0.08), transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    animation: float-up-down 12s ease-in-out infinite;
  }

  /* ---- BUTTON ---- */
  .celebrate-btn {
    position: relative;
    padding: 14px 40px;
    border: none;
    border-radius: 999px;
    background: linear-gradient(135deg, #e8436a, #c0204a);
    color: white;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    cursor: pointer;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    margin-top: 10px;
    box-shadow: 0 4px 20px rgba(232,67,106,0.4);
  }

  .celebrate-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(232,67,106,0.6);
  }

  .celebrate-btn:active {
    transform: scale(0.97);
  }

  .celebrate-btn::before {
    content: '';
    position: absolute;
    top: -50%; left: -60%;
    width: 200%; height: 200%;
    background: linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%);
    transform: rotate(30deg) translateX(-100%);
    transition: transform 0.5s ease;
  }

  .celebrate-btn:hover::before {
    transform: rotate(30deg) translateX(100%);
  }

  @keyframes confetti-pop {
    0% { transform: scale(0) rotate(0); opacity: 1; }
    100% { transform: scale(2) rotate(360deg); opacity: 0; }
  }
`;

// SVG Flower components
const Rose = ({ size = 60, color1 = "#e8436a", color2 = "#c0204a", color3 = "#fde8ef" }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="40" cy="44" rx="18" ry="22" fill={color1} opacity="0.9"/>
    <ellipse cx="28" cy="38" rx="14" ry="18" fill={color1} transform="rotate(-30 28 38)"/>
    <ellipse cx="52" cy="38" rx="14" ry="18" fill={color1} transform="rotate(30 52 38)"/>
    <ellipse cx="22" cy="50" rx="12" ry="16" fill={color2} transform="rotate(-60 22 50)" opacity="0.8"/>
    <ellipse cx="58" cy="50" rx="12" ry="16" fill={color2} transform="rotate(60 58 50)" opacity="0.8"/>
    <ellipse cx="40" cy="32" rx="12" ry="15" fill={color2} opacity="0.85"/>
    <circle cx="40" cy="40" r="10" fill={color3}/>
    <circle cx="40" cy="40" r="6" fill={color1}/>
    <circle cx="40" cy="40" r="3" fill={color2}/>
    {/* Stem */}
    <path d="M40 66 Q38 72 35 76" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <ellipse cx="33" cy="73" rx="5" ry="3" fill="#4a7c59" transform="rotate(-30 33 73)" opacity="0.8"/>
  </svg>
);

const Tulip = ({ size = 55, color = "#c084fc" }) => (
  <svg width={size} height={size} viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M35 40 Q20 28 22 14 Q28 6 35 8 Q42 6 48 14 Q50 28 35 40Z" fill={color}/>
    <path d="M35 40 Q20 28 22 14 Q28 6 35 8" fill={color} opacity="0.7"/>
    <path d="M22 14 Q14 20 16 32 Q20 38 35 40 Q20 28 22 14Z" fill={color} opacity="0.85"/>
    <path d="M48 14 Q56 20 54 32 Q50 38 35 40 Q50 28 48 14Z" fill={color} opacity="0.85"/>
    <path d="M35 40 L35 68" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round"/>
    <ellipse cx="29" cy="58" rx="6" ry="3" fill="#4a7c59" transform="rotate(-20 29 58)" opacity="0.8"/>
    <ellipse cx="41" cy="62" rx="6" ry="3" fill="#4a7c59" transform="rotate(20 41 62)" opacity="0.8"/>
  </svg>
);

const Daisy = ({ size = 50, centerColor = "#f0d080" }) => (
  <svg width={size} height={size} viewBox="0 0 70 80" fill="none">
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle, i) => (
      <ellipse key={i} cx="35" cy="22" rx="5" ry="12" fill="white" opacity="0.85"
        transform={`rotate(${angle} 35 35)`}/>
    ))}
    <circle cx="35" cy="35" r="9" fill={centerColor}/>
    <circle cx="35" cy="35" r="5" fill="#d4a843"/>
    <path d="M35 44 L35 72" stroke="#4a7c59" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const Sunflower = ({ size = 58 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    {[0,22.5,45,67.5,90,112.5,135,157.5,180,202.5,225,247.5,270,292.5,315,337.5].map((angle, i) => (
      <ellipse key={i} cx="40" cy="20" rx="5" ry="13" fill="#f0d080" opacity="0.9"
        transform={`rotate(${angle} 40 40)`}/>
    ))}
    <circle cx="40" cy="40" r="12" fill="#7c4a1c"/>
    <circle cx="40" cy="40" r="8" fill="#5c3010"/>
    {[...Array(8)].map((_, i) => (
      <circle key={i} cx={40 + 5*Math.cos(i*Math.PI/4)} cy={40 + 5*Math.sin(i*Math.PI/4)} r="1.5" fill="#f0d080" key={i}/>
    ))}
  </svg>
);

const Crown = () => (
  <svg className="crown-svg" width="120" height="70" viewBox="0 0 160 90" fill="none">
    <path d="M10 80 L10 40 L40 10 L80 55 L120 10 L150 40 L150 80 Z" fill="url(#crownGrad)" stroke="#d4a843" strokeWidth="2"/>
    <defs>
      <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d4a843"/>
        <stop offset="50%" stopColor="#f0d080"/>
        <stop offset="100%" stopColor="#d4a843"/>
      </linearGradient>
    </defs>
    {/* Gems */}
    <circle cx="80" cy="52" r="8" fill="#e8436a" opacity="0.9"/>
    <circle cx="80" cy="52" r="4" fill="#fde8ef"/>
    <circle cx="35" cy="55" r="5" fill="#c084fc" opacity="0.9"/>
    <circle cx="125" cy="55" r="5" fill="#6ee7b7" opacity="0.9"/>
    {/* Stars on tips */}
    <polygon points="40,10 42,16 48,16 43,20 45,26 40,22 35,26 37,20 32,16 38,16" fill="#f0d080" opacity="0.8"/>
    <polygon points="80,2 82,8 88,8 83,12 85,18 80,14 75,18 77,12 72,8 78,8" fill="#f0d080"/>
    <polygon points="120,10 122,16 128,16 123,20 125,26 120,22 115,26 117,20 112,16 118,16" fill="#f0d080" opacity="0.8"/>
    {/* Base line detail */}
    <line x1="10" y1="70" x2="150" y2="70" stroke="#f0d080" strokeWidth="1.5" opacity="0.6"/>
    <line x1="10" y1="80" x2="150" y2="80" stroke="#f0d080" strokeWidth="1.5" opacity="0.4"/>
  </svg>
);

const PetalSVG = ({ color, size }: { color: string; size: number }) => (
  <svg width={size} height={size * 1.5} viewBox="0 0 20 30" fill="none">
    <ellipse cx="10" cy="15" rx="8" ry="13" fill={color} opacity="0.7"/>
  </svg>
);

// ======== MAIN COMPONENT ========
export default function DiaMujer() {
  const [hearts, setHearts] = useState<{id:number, x:number, y:number}[]>([]);
  const [petals, setPetals] = useState<{id:number,x:number,color:string,size:number,duration:number,delay:number,sway:number}[]>([]);
  const [sparkles, setSparkles] = useState<{id:number,x:number,y:number,size:number,delay:number}[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const heartIdRef = useRef(0);

  // Cursor tracking
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Generate petals
  useEffect(() => {
    const petalColors = ["#f9a8c0","#fde8ef","#c084fc","#fbbf24","#e8436a","#f0d080","#a78bfa"];
    const generated = Array.from({length: 22}, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      size: 8 + Math.random() * 14,
      duration: 6 + Math.random() * 10,
      delay: Math.random() * 12,
      sway: 3 + Math.random() * 5,
    }));
    setPetals(generated);
  }, []);

  // Generate sparkles
  useEffect(() => {
    const generated = Array.from({length: 18}, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 6 + Math.random() * 10,
      delay: Math.random() * 4,
    }));
    setSparkles(generated);
  }, []);

  // Click hearts
  const handleClick = (e: React.MouseEvent) => {
    const id = ++heartIdRef.current;
    const x = e.clientX;
    const y = e.clientY;
    setHearts(h => [...h, {id, x, y}]);
    setTimeout(() => setHearts(h => h.filter(hh => hh.id !== id)), 2500);
  };

  const handleCelebrate = (e: React.MouseEvent) => {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const id = ++heartIdRef.current;
        const x = e.clientX + (Math.random() - 0.5) * 200;
        const y = e.clientY + (Math.random() - 0.5) * 100;
        setHearts(h => [...h, {id, x, y}]);
        setTimeout(() => setHearts(h => h.filter(hh => hh.id !== id)), 2500);
      }, i * 80);
    }
  };

  const traits = [
    { label: "✨ Brillante", cls: "chip-gold" },
    { label: "🌸 Única", cls: "chip-rose" },
    { label: "💜 Valiente", cls: "chip-lilac" },
    { label: "🌿 Empoderada", cls: "chip-mint" },
    { label: "🌹 Increíble", cls: "chip-rose" },
    { label: "⭐ Extraordinaria", cls: "chip-gold" },
    { label: "💫 Poderosa", cls: "chip-lilac" },
    { label: "🌺 Especial", cls: "chip-mint" },
  ];

  return (
    <>
      <style>{style}</style>
      <div className="page-wrapper" onClick={handleClick}>

        {/* Cursor */}
        <div className="cursor" ref={cursorRef} />

        {/* BG Orbs */}
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />

        {/* Falling petals */}
        {petals.map(p => (
          <div key={p.id} className="petal" style={{
            left: `${p.x}%`,
            animationDuration: `${p.duration}s, ${p.sway}s`,
            animationDelay: `-${p.delay}s, -${p.delay * 0.5}s`,
          }}>
            <PetalSVG color={p.color} size={p.size} />
          </div>
        ))}

        {/* Sparkles */}
        {sparkles.map(s => (
          <div key={s.id} className="sparkle" style={{
            left: `${s.x}%`, top: `${s.y}%`,
            animationDuration: `${2 + Math.random()*2}s`,
            animationDelay: `${s.delay}s`,
          }}>
            <svg width={s.size} height={s.size} viewBox="0 0 20 20" fill="none">
              <path d="M10 0 L11.5 8.5 L20 10 L11.5 11.5 L10 20 L8.5 11.5 L0 10 L8.5 8.5 Z" fill="#f0d080" opacity="0.6"/>
            </svg>
          </div>
        ))}

        {/* Click hearts */}
        {hearts.map(h => (
          <div key={h.id} className="floating-heart" style={{left: h.x, top: h.y}}>
            {["🌸","💖","✨","🌹","💕","🌺"][Math.floor(Math.random()*6)]}
          </div>
        ))}

        {/* HERO */}
        <div className="hero">
          <Crown />

          <div className="date-badge">
            ✦ 8 de Marzo · 2026 · Día Internacional de la Mujer ✦
          </div>

          <div className="main-title">
            <div>Feliz <span className="accent">Día</span></div>
            <div><span className="gold-text">de la Mujer</span></div>
          </div>

          <div className="name-display">Yoselin Calle</div>

          {/* Floral divider */}
          <div className="floral-divider">
            <div className="divider-line"/>
            <span style={{fontSize:"1.4rem"}}>🌹</span>
            <span style={{fontSize:"1rem", color:"#f9a8c0"}}>✦</span>
            <span style={{fontSize:"1.4rem"}}>🌸</span>
            <span style={{fontSize:"1rem", color:"#f9a8c0"}}>✦</span>
            <span style={{fontSize:"1.4rem"}}>🌺</span>
            <div className="divider-line"/>
          </div>

          {/* Flowers row */}
          <div className="flowers-row">
            <div className="flower-item"><Tulip size={50} color="#c084fc"/></div>
            <div className="flower-item"><Rose size={55} color1="#e8436a" color2="#c0204a" color3="#fde8ef"/></div>
            <div className="flower-item"><Sunflower size={58}/></div>
            <div className="flower-item"><Rose size={65} color1="#f472b6" color2="#db2777" color3="#fdf2f8"/></div>
            <div className="flower-item"><Daisy size={50}/></div>
            <div className="flower-item"><Tulip size={50} color="#a78bfa"/></div>
            <div className="flower-item"><Rose size={55} color1="#fb7185" color2="#e11d48" color3="#fff1f2"/></div>
          </div>

          {/* Message card */}
          <div className="message-card">
            <div className="quote-mark">"</div>
            <p className="message-text">
              Hoy y siempre, <span className="highlight">Yoselin</span>, el mundo es más hermoso
              porque tú estás en él. Eres fuerza, gracia y luz pura.
              <br/><br/>
              En este día tan especial quiero que sepas que eres{" "}
              <span className="highlight">admirada, valorada y celebrada</span>{" "}
              por todo lo que eres y todo lo que das.
              <br/><br/>
              ¡Que este 8 de marzo sea tan extraordinario como tú! 🌹
            </p>
          </div>

          {/* Ribbon */}
          <div style={{margin:"20px 0", position:"relative", zIndex:10}}>
            <div className="ribbon-banner">
              <span className="ribbon-text">🌸 Con todo el cariño del mundo 🌸</span>
            </div>
          </div>

          {/* Traits */}
          <div className="bottom-scene">
            <div className="trait-chips">
              {traits.map((t,i) => (
                <span key={i} className={`trait-chip ${t.cls}`}>{t.label}</span>
              ))}
            </div>

            <button className="celebrate-btn" onClick={handleCelebrate}>
              🎊 ¡Celebrar a Yoselin! 🎊
            </button>

            {/* Extra flower row */}
            <div className="flowers-row" style={{marginTop:24}}>
              <div className="flower-item"><Daisy size={38} centerColor="#e8436a"/></div>
              <div className="flower-item"><Rose size={44} color1="#c084fc" color2="#7c3aed" color3="#faf5ff"/></div>
              <div className="flower-item"><Tulip size={42} color="#f472b6"/></div>
              <div className="flower-item"><Sunflower size={40}/></div>
              <div className="flower-item"><Rose size={44} color1="#6ee7b7" color2="#059669" color3="#f0fdf4"/></div>
            </div>

            {/* Signature */}
            <div className="signature-area">
              <div className="signature-line"/>
              <p className="sig-text">Hecho con 💖 · 8 · III · MMXXVI</p>
              <div className="signature-line"/>
              <p style={{
                fontFamily:"'Dancing Script', cursive",
                fontSize:"1.5rem",
                color:"rgba(249,168,192,0.6)",
                marginTop:8,
                fontStyle:"italic"
              }}>para siempre especial</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}