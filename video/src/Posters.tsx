// README için durağan posterler: `npm run posters` hepsini ../docs/marketing/ altına PNG olarak çizer.
import type { ReactNode } from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { AdaScreen, CardScreen, ImpactScreen, SH, SW, UpcycleScreen } from './Screens';
import { C, fontFamily } from './theme';

const LEVELS = ['Çaylak Ayrıştırıcı', 'Bilinçli Toplayıcı', 'Dönüştürücü', 'Atık Kıran', 'Sıfır Atık Ustası'];
const KG = ['Başlangıç', '0,3 kg', '1,5 kg', '5 kg', '10 kg'];

function Phone({ children, w = 400, tilt = 0 }: { children: ReactNode; w?: number; tilt?: number }) {
  const h = w * 2.1, b = w * 0.0325;
  const scale = (w - 2 * b) / SW;
  return (
    <div style={{ width: w, height: h, position: 'relative', transform: `rotate(${tilt}deg)`, flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: w * 0.165, background: C.ink, boxShadow: '0 50px 90px rgba(24,32,27,0.32), 0 12px 24px rgba(24,32,27,0.18), inset 0 0 0 2px #3A4540' }} />
      <div style={{ position: 'absolute', left: b, top: b, width: w - 2 * b, height: h - 2 * b, borderRadius: w * 0.135, overflow: 'hidden', background: C.paper }}>
        <div style={{ width: SW, height: SH, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'relative', fontFamily }}>{children}</div>
        <div style={{ position: 'absolute', top: w * 0.03, left: '50%', marginLeft: -w * 0.1375, width: w * 0.275, height: w * 0.08, borderRadius: 20, background: '#0B0F0C' }} />
      </div>
    </div>
  );
}

function Rings({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.lineStrong} strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r * 1.36} fill="none" stroke={C.line} strokeWidth="2" strokeDasharray="2 18" strokeLinecap="round" />
      <circle cx={cx + r} cy={cy} r="9" fill={C.moss} />
    </svg>
  );
}

function Brand({ size = 34 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.4 }}>
      <Img src={staticFile('island-bowl.png')} style={{ width: size * 1.6, height: size * 1.6 }} />
      <span style={{ fontSize: size, fontWeight: 700, letterSpacing: -size * 0.03, color: C.ink }}>Eco Island</span>
    </div>
  );
}

const Eyebrow = ({ children, color = C.moss, size = 26 }: { children: ReactNode; color?: string; size?: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <span style={{ width: 34, height: 4, borderRadius: 2, background: C.lime }} />
    <span style={{ fontSize: size, fontWeight: 600, color }}>{children}</span>
  </div>
);

/* ---------- Hero: 2400 × 1200 ---------- */
export function HeroPoster() {
  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily, color: C.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 1530 - 560, top: 600 - 560, width: 1120, height: 1120, borderRadius: 999, background: 'radial-gradient(circle, rgba(212,227,154,0.6) 0%, rgba(212,227,154,0.2) 45%, rgba(242,238,229,0) 70%)' }} />
      <Rings cx={1530} cy={600} r={520} />
      <div style={{ position: 'absolute', left: 140, top: 100 }}><Brand size={40} /></div>
      <div style={{ position: 'absolute', left: 140, top: 300, width: 900, display: 'flex', flexDirection: 'column', gap: 34 }}>
        <Eyebrow size={30}>Yapay zekâ ile sıfır atık oyunu</Eyebrow>
        <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.98 }}>
          Atmadan önce<br /><span style={{ color: C.moss }}>bir bak.</span>
        </div>
        <div style={{ fontSize: 38, lineHeight: 1.4, color: C.inkSoft, maxWidth: 820 }}>
          Atacağın eşyanın fotoğrafını çek. Karbon bedelini öğren, ona yeni bir hayat ver ve kendi 3D adanı büyüt.
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
          {['Gemini görü', 'DEFRA 2025 karbon', 'three.js 3D ada', 'Expo · React Native'].map((t) => (
            <span key={t} style={{ fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap', padding: '12px 22px', borderRadius: 999, border: `2px solid ${C.lineStrong}`, color: C.ink }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1530 - 210 - 300, top: 600 - 441 + 70, opacity: 0.95 }}>
        <Phone w={360} tilt={-7}><UpcycleScreen local={150} /></Phone>
      </div>
      <div style={{ position: 'absolute', left: 1530 - 210 + 290, top: 600 - 441 + 70 }}>
        <Phone w={360} tilt={7}><ImpactScreen local={150} /></Phone>
      </div>
      <div style={{ position: 'absolute', left: 1530 - 210, top: 600 - 441 }}>
        <Phone w={420}><AdaScreen local={90} /></Phone>
      </div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 10, width: '100%', background: `linear-gradient(90deg, ${C.moss} 0%, ${C.moss} 30%, ${C.lime} 30%, ${C.lime} 55%, ${C.sky} 55%, ${C.sky} 80%, ${C.sand} 80%)` }} />
    </AbsoluteFill>
  );
}

/* ---------- Özellik posterleri: 1080 × 1440 ---------- */
type Feature = { n: string; eyebrow: string; title: [string, string]; sub: string; bg: string; ink: string; accent: string; screen: ReactNode };
const FEATURES: Record<string, Feature> = {
  gor: { n: '01', eyebrow: 'Gör', title: ['Görünmeyen', 'bedeli gör.'], sub: 'Yapay zekâ eşyayı tanır; karbon, su ve doğada kalma süresi kaynaklı tablolarla hesaplanır.', bg: C.sky, ink: C.skyInk, accent: C.water, screen: <CardScreen local={150} /> },
  donustur: { n: '02', eyebrow: 'Dönüştür', title: ['Ona yeni bir', 'hayat ver.'], sub: 'Eşyana özel fikirler ve adım adım rehber. Çöp olacak şişe, masanda bir gece lambası.', bg: C.lime, ink: C.moss, accent: C.moss, screen: <UpcycleScreen local={150} /> },
  buyut: { n: '03', eyebrow: 'Büyüt', title: ['Etkini ölç,', 'adanı büyüt.'], sub: 'Kaçınılan her gram CO₂e adanı büyütür. Her 5 kg’da sponsor fonuyla gerçek bir fidan.', bg: C.ink, ink: C.lime, accent: C.lime, screen: <ImpactScreen local={150} /> },
};

function FeaturePoster({ f }: { f: Feature }) {
  const dark = f.bg === C.ink;
  const text = dark ? C.onInk : C.ink;
  return (
    <AbsoluteFill style={{ background: f.bg, fontFamily, color: text, overflow: 'hidden' }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <circle cx="540" cy="1080" r="470" fill="none" stroke={dark ? '#3A4540' : 'rgba(24,32,27,0.18)'} strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" />
        <circle cx="540" cy="1080" r="640" fill="none" stroke={dark ? '#2A332E' : 'rgba(24,32,27,0.1)'} strokeWidth="2" strokeDasharray="2 18" strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 90, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 30, fontWeight: 700, color: f.ink }}>{f.n} · {f.eyebrow}</span>
        <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, color: dark ? C.onInkMuted : C.inkSoft }}>Eco Island</span>
      </div>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 170 }}>
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {f.title[0]}<br /><span style={{ color: dark ? C.lime : C.moss }}>{f.title[1]}</span>
        </div>
        <div style={{ fontSize: 32, lineHeight: 1.4, marginTop: 30, color: dark ? C.onInkMuted : C.inkSoft, maxWidth: 860 }}>{f.sub}</div>
      </div>
      <div style={{ position: 'absolute', left: 540 - 220, top: 640 }}>
        <Phone w={440}>{f.screen}</Phone>
      </div>
    </AbsoluteFill>
  );
}
export const PosterGor = () => <FeaturePoster f={FEATURES.gor} />;
export const PosterDonustur = () => <FeaturePoster f={FEATURES.donustur} />;
export const PosterBuyut = () => <FeaturePoster f={FEATURES.buyut} />;

/* ---------- Seviye yolculuğu: 2400 × 900 ---------- */
export function LevelsPoster() {
  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily, color: C.ink, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 90, right: 120, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Eyebrow>Ada yolculuğu · 5 seviye</Eyebrow>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3.5, lineHeight: 1.02, marginTop: 20 }}>Çorak adadan <span style={{ color: C.moss }}>yeşil bir dünyaya.</span></div>
        </div>
        <Brand size={30} />
      </div>
      <div style={{ position: 'absolute', left: 300, right: 300, top: 500, borderTop: `3px dashed ${C.lineStrong}` }} />
      <div style={{ position: 'absolute', left: 120, right: 120, top: 360, display: 'flex', justifyContent: 'space-between' }}>
        {LEVELS.map((name, i) => (
          <div key={name} style={{ width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <Img src={staticFile(`ada-${i + 1}.webp`)} style={{ width: 380, height: 280, objectFit: 'cover', borderRadius: 32, boxShadow: '0 24px 40px rgba(24,32,27,0.18)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 44, height: 44, borderRadius: 22, background: i === 4 ? C.ink : C.lime, color: i === 4 ? C.lime : C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700 }}>{i + 1}</span>
              <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.8 }}>{name}</span>
            </div>
            <span style={{ fontSize: 24, color: C.muted }}>{i === 0 ? KG[0] : `${KG[i]} CO₂e kaçınıldı`}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}
