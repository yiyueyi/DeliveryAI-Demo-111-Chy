import { useId, type ReactNode } from 'react'
import type { DishKind } from './content'

function useUid(prefix: string) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return `${prefix}-${id}`
}

export function LogoMark({ className }: { className?: string }) {
  const uid = useUid('logo')
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7dfae" />
          <stop offset="0.5" stopColor="#e0ab5a" />
          <stop offset="1" stopColor="#a96f27" />
        </linearGradient>
        <linearGradient id={`${uid}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff7a3c" />
          <stop offset="0.6" stopColor="#f0b45c" />
          <stop offset="1" stopColor="#ffe9bd" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22.2" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="1.4" />
      <circle cx="24" cy="24" r="18.6" fill="rgba(240,180,92,.06)" stroke="rgba(240,180,92,.18)" strokeWidth="0.8" />
      <path
        d="M24.2 9.6c2.9 5.3 8 8.6 8 15 0 5.2-3.6 9-8 9s-8-3.8-8-9c0-3.6 1.8-6.4 4.1-9.3.3 2.2 1.2 3.9 2.7 5.2.1-4 .3-7.5 1.2-10.9z"
        fill={`url(#${uid}-flame)`}
      />
      <path
        d="M24.2 17.4c1.4 2.5 3.7 4.1 3.7 7.2 0 2.5-1.7 4.3-3.7 4.3s-3.7-1.8-3.7-4.3c0-1.8.9-3.1 2-4.5.1 1.1.5 1.9 1.2 2.5.1-1.9.2-3.6.5-5.2z"
        fill="#8f2f12"
        opacity="0.55"
      />
    </svg>
  )
}

export function HeroPot({ className }: { className?: string }) {
  const uid = useUid('hero')
  const ringId = `${uid}-ring`
  return (
    <svg className={className} viewBox="0 0 620 620" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff7a3c" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#d43a1e" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d43a1e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-spicy`} cx="42%" cy="34%" r="78%">
          <stop offset="0" stopColor="#ff9a55" />
          <stop offset="0.5" stopColor="#d63a1e" />
          <stop offset="1" stopColor="#720d08" />
        </radialGradient>
        <radialGradient id={`${uid}-tomato`} cx="56%" cy="36%" r="80%">
          <stop offset="0" stopColor="#ffd07d" />
          <stop offset="0.52" stopColor="#e0812a" />
          <stop offset="1" stopColor="#9a420c" />
        </radialGradient>
        <linearGradient id={`${uid}-pot`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#54402a" />
          <stop offset="0.45" stopColor="#2c1c10" />
          <stop offset="1" stopColor="#120a06" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e3b6" />
          <stop offset="0.45" stopColor="#d3a25a" />
          <stop offset="1" stopColor="#7c4d17" />
        </linearGradient>
        <linearGradient id={`${uid}-divider`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ddab" />
          <stop offset="0.5" stopColor="#c08b3f" />
          <stop offset="1" stopColor="#f0d49c" />
        </linearGradient>
        <linearGradient id={`${uid}-steam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe8c8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffe8c8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${uid}-vignette`} cx="50%" cy="50%" r="50%">
          <stop offset="0.62" stopColor="#1c0803" stopOpacity="0" />
          <stop offset="1" stopColor="#1c0803" stopOpacity="0.72" />
        </radialGradient>
        <clipPath id={`${uid}-brothClip`}>
          <circle cx="310" cy="330" r="166" />
        </clipPath>
      </defs>

      <circle cx="310" cy="330" r="286" fill={`url(#${uid}-aura)`} />
      <circle className="hero-pot-orbit" cx="310" cy="330" r="292" fill="none" stroke="rgba(238,196,128,.22)" strokeWidth="1" strokeDasharray="2 10" />
      <circle className="hero-pot-orbit hero-pot-orbit-reverse" cx="310" cy="330" r="266" fill="none" stroke="rgba(238,196,128,.14)" strokeWidth="1" strokeDasharray="40 14 4 14" />

      <ellipse cx="310" cy="492" rx="198" ry="34" fill="#080403" opacity="0.55" />

      <g>
        <rect x="82" y="292" width="50" height="76" rx="25" fill={`url(#${uid}-pot)`} stroke={`url(#${uid}-rim)`} strokeWidth="3" />
        <rect x="488" y="292" width="50" height="76" rx="25" fill={`url(#${uid}-pot)`} stroke={`url(#${uid}-rim)`} strokeWidth="3" />
      </g>

      <circle cx="310" cy="330" r="204" fill={`url(#${uid}-pot)`} stroke={`url(#${uid}-rim)`} strokeWidth="3.5" />
      <circle cx="310" cy="330" r="186" fill="none" stroke="rgba(248,227,182,.28)" strokeWidth="1.4" />

      <g clipPath={`url(#${uid}-brothClip)`}>
        <rect x="144" y="164" width="166" height="332" fill={`url(#${uid}-spicy)`} />
        <rect x="310" y="164" width="166" height="332" fill={`url(#${uid}-tomato)`} />

        <g className="hero-bubbles" fill="none" stroke="rgba(255,236,200,.5)" strokeWidth="1.6">
          <circle cx="236" cy="398" r="5" />
          <circle cx="272" cy="288" r="3.4" />
          <circle cx="212" cy="336" r="2.6" />
          <circle cx="366" cy="292" r="4" />
          <circle cx="398" cy="384" r="3" />
          <circle cx="340" cy="416" r="2.4" />
        </g>

        <circle cx="310" cy="330" r="166" fill={`url(#${uid}-vignette)`} />
      </g>

      <path
        d="M310 166 C 282 226, 338 270, 310 330 C 282 390, 338 434, 310 494"
        fill="none"
        stroke={`url(#${uid}-divider)`}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M310 166 C 282 226, 338 270, 310 330 C 282 390, 338 434, 310 494"
        fill="none"
        stroke="rgba(255,247,225,.55)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* 辣锅：辣椒、花椒、八角 */}
      <g>
        <path
          d="M206 258c-17 7-25 25-18 41 6 15 24 23 40 17 9-3 14-11 11-19-3-8-12-11-16-17-3-5-3-13-17-22z"
          fill="#e23f1c"
          stroke="#ff9d63"
          strokeWidth="2.4"
        />
        <path d="M204 256c-4-9 1-16 10-19" stroke="#7fa04a" strokeWidth="3.6" fill="none" strokeLinecap="round" />
        <path
          d="M252 386c-14 9-17 26-6 37 10 10 28 9 37-3 5-7 4-15-2-20-6-5-16-4-21-9-2-2-4-3-8-5z"
          fill="#c92c16"
          stroke="#ff8a55"
          strokeWidth="2.2"
        />
        <path d="M250 384c-2-8 3-14 11-16" stroke="#7fa04a" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <g fill="#2b0703">
          <circle cx="250" cy="222" r="3.4" />
          <circle cx="268" cy="236" r="2.6" />
          <circle cx="236" cy="310" r="3" />
          <circle cx="262" cy="330" r="2.4" />
          <circle cx="238" cy="360" r="3.2" />
          <circle cx="268" cy="372" r="2.2" />
          <circle cx="248" cy="430" r="2.8" />
          <circle cx="214" cy="396" r="2.4" />
        </g>
        <g stroke="#f3c67e" strokeWidth="2" fill="none" opacity="0.9">
          <path d="M288 250l8-14 8 14-8 14z" />
          <path d="M296 236l8-14 8 14-8 14z" transform="rotate(45 304 250)" />
        </g>
        <g fill="#f6dcae" opacity="0.75">
          <circle cx="226" cy="286" r="1.6" />
          <circle cx="244" cy="272" r="1.4" />
          <circle cx="258" cy="408" r="1.5" />
        </g>
      </g>

      {/* 番茄锅：番茄片、豆腐、菌菇 */}
      <g>
        <g>
          <circle cx="372" cy="248" r="25" fill="#e8672d" stroke="#ffb27a" strokeWidth="2" />
          <circle cx="372" cy="248" r="15" fill="#f79a55" />
          <g stroke="#c74a17" strokeWidth="1.4">
            <line x1="372" y1="233" x2="372" y2="263" />
            <line x1="357" y1="240.5" x2="387" y2="255.5" />
            <line x1="357" y1="255.5" x2="387" y2="240.5" />
          </g>
        </g>
        <g>
          <circle cx="356" cy="332" r="19" fill="#e8672d" stroke="#ffb27a" strokeWidth="1.8" />
          <circle cx="356" cy="332" r="11" fill="#f79a55" />
          <g stroke="#c74a17" strokeWidth="1.2">
            <line x1="356" y1="321" x2="356" y2="343" />
            <line x1="345" y1="326.5" x2="367" y2="337.5" />
            <line x1="345" y1="337.5" x2="367" y2="326.5" />
          </g>
        </g>
        <g>
          <ellipse cx="404" cy="404" rx="26" ry="14" fill="#8a5a34" stroke="#d3a06a" strokeWidth="2" />
          <rect x="397" y="412" width="14" height="20" rx="6" fill="#efd7b0" />
        </g>
        <g fill="#f4d9a5" stroke="#d8b477" strokeWidth="1.4">
          <rect x="388" y="290" width="24" height="24" rx="5" transform="rotate(12 400 302)" />
          <rect x="414" y="334" width="20" height="20" rx="4" transform="rotate(-9 424 344)" />
        </g>
        <g fill="#b8431a" opacity="0.85">
          <circle cx="330" cy="420" r="2.2" />
          <circle cx="380" cy="452" r="2" />
        </g>
      </g>

      {/* 蒸汽 */}
      <g className="hero-steam" fill="none" stroke={`url(#${uid}-steam)`} strokeWidth="7" strokeLinecap="round">
        <path className="steam-1" d="M246 172c-20-28 18-46 0-74-14-22 6-34 0-52" />
        <path className="steam-2" d="M310 158c-18-30 22-48 2-78-12-20 8-32 2-50" />
        <path className="steam-3" d="M374 172c-20-28 18-46 0-74-14-22 6-34 0-52" />
        <path className="steam-4" d="M282 176c-12-20 12-34 2-54" opacity="0.7" />
        <path className="steam-5" d="M338 178c-12-20 12-34 2-54" opacity="0.7" />
      </g>

      {/* 环上的星火 */}
      <g className="hero-sparks" fill="#f3c67e">
        <path d="M150 150l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" opacity="0.9" />
        <path d="M472 118l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity="0.75" />
        <path d="M508 420l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity="0.7" />
        <path d="M128 432l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z" opacity="0.6" />
      </g>

      <path id={ringId} d="M310 330m-238 0a238 238 0 1 1 476 0a238 238 0 1 1-476 0" fill="none" />
      <text fill="rgba(240,201,132,.58)" fontSize="12" letterSpacing="7">
        <textPath href={`#${ringId}`}>HAIDILAO HOT POT · SINCE 1994 · 海底捞 · 一锅沸腾 四海欢聚 ·</textPath>
      </text>
    </svg>
  )
}

function Frame({ uid, children }: { uid: string; children: ReactNode }) {
  return (
    <>
      <circle cx="120" cy="118" r="106" fill={`url(#${uid}-aura)`} />
      <circle cx="120" cy="126" r="89" fill="#120b07" stroke={`url(#${uid}-rim)`} strokeWidth="2.4" />
      <circle cx="120" cy="126" r="75" fill={`url(#${uid}-broth)`} />
      <circle cx="120" cy="126" r="75" fill="none" stroke="rgba(255,222,170,.2)" strokeWidth="1" />
      <text x="120" y="166" textAnchor="middle" className="art-watermark">
        {children}
      </text>
    </>
  )
}

export function DishArt({ kind, className }: { kind: DishKind; className?: string }) {
  const uid = useUid(`dish-${kind}`)
  return (
    <svg className={className ?? 'dish-art-svg'} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff7a3c" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ff7a3c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-broth`} cx="42%" cy="34%" r="80%">
          <stop offset="0" stopColor="#ff9a55" />
          <stop offset="0.52" stopColor="#d63a1e" />
          <stop offset="1" stopColor="#720d08" />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e3b6" />
          <stop offset="0.5" stopColor="#d3a25a" />
          <stop offset="1" stopColor="#7c4d17" />
        </linearGradient>
        <linearGradient id={`${uid}-steam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe8c8" stopOpacity="0.65" />
          <stop offset="1" stopColor="#ffe8c8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-meat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8513c" />
          <stop offset="0.6" stopColor="#a52a1d" />
          <stop offset="1" stopColor="#7c1a12" />
        </linearGradient>
        <radialGradient id={`${uid}-shrimp`} cx="36%" cy="30%" r="72%">
          <stop offset="0" stopColor="#ffe1d6" />
          <stop offset="0.55" stopColor="#f7b3a2" />
          <stop offset="1" stopColor="#e38673" />
        </radialGradient>
      </defs>

      {kind === 'spicy' && (
        <>
          <Frame uid={uid}>辣</Frame>
          <g>
            <path
              d="M88 86c-16 7-24 24-18 39 6 15 23 23 39 17 9-3 13-11 10-18-3-8-12-11-16-17-3-5-3-12-15-21z"
              fill="#e23f1c"
              stroke="#ff9d63"
              strokeWidth="2"
            />
            <path d="M86 84c-3-8 2-14 10-17" stroke="#7fa04a" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path
              d="M128 118c-13 8-16 24-6 34 9 10 25 9 33-2 5-7 4-14-2-18-6-5-15-4-19-9-2-2-3-3-6-5z"
              fill="#c92c16"
              stroke="#ff8a55"
              strokeWidth="2"
            />
            <g fill="#2b0703">
              <circle cx="148" cy="90" r="2.8" />
              <circle cx="162" cy="104" r="2.2" />
              <circle cx="94" cy="144" r="2.4" />
              <circle cx="142" cy="158" r="2" />
              <circle cx="112" cy="94" r="2" />
            </g>
            <g fill="#f6dcae" opacity="0.8">
              <circle cx="156" cy="132" r="1.5" />
              <circle cx="82" cy="118" r="1.4" />
              <circle cx="122" cy="166" r="1.5" />
            </g>
          </g>
        </>
      )}

      {kind === 'tomato' && (
        <>
          <Frame uid={uid}>鲜</Frame>
          <g>
            <g>
              <circle cx="96" cy="108" r="22" fill="#e8672d" stroke="#ffb27a" strokeWidth="1.8" />
              <circle cx="96" cy="108" r="13" fill="#f79a55" />
              <g stroke="#c74a17" strokeWidth="1.2">
                <line x1="96" y1="95" x2="96" y2="121" />
                <line x1="83" y1="101.5" x2="109" y2="114.5" />
                <line x1="83" y1="114.5" x2="109" y2="101.5" />
              </g>
            </g>
            <g>
              <circle cx="138" cy="126" r="17" fill="#e8672d" stroke="#ffb27a" strokeWidth="1.6" />
              <circle cx="138" cy="126" r="10" fill="#f79a55" />
              <g stroke="#c74a17" strokeWidth="1.1">
                <line x1="138" y1="116" x2="138" y2="136" />
                <line x1="128" y1="121" x2="148" y2="131" />
                <line x1="128" y1="131" x2="148" y2="121" />
              </g>
            </g>
            <g>
              <circle cx="112" cy="150" r="14" fill="#e8672d" stroke="#ffb27a" strokeWidth="1.4" />
              <circle cx="112" cy="150" r="8" fill="#f79a55" />
              <g stroke="#c74a17" strokeWidth="1">
                <line x1="112" y1="142" x2="112" y2="158" />
                <line x1="104" y1="146" x2="120" y2="154" />
                <line x1="104" y1="154" x2="120" y2="146" />
              </g>
            </g>
            <path d="M96 86c4-6 12-6 16-1 3 4 1 8-4 8-5 1-10-3-12-7z" fill="#7fa04a" />
            <g fill="#f6dcae" opacity="0.8">
              <circle cx="160" cy="152" r="1.5" />
              <circle cx="76" cy="138" r="1.4" />
            </g>
          </g>
        </>
      )}

      {kind === 'mushroom' && (
        <>
          <Frame uid={uid}>菌</Frame>
          <g>
            <ellipse cx="98" cy="112" rx="26" ry="13" fill="#8a5a34" stroke="#d3a06a" strokeWidth="1.8" />
            <rect x="91" y="118" width="14" height="20" rx="6" fill="#efd7b0" />
            <ellipse cx="144" cy="140" rx="18" ry="9" fill="#7a4c2b" stroke="#c9955e" strokeWidth="1.5" />
            <rect x="139" y="145" width="10" height="14" rx="4" fill="#e8cfa6" />
            <g>
              <circle cx="130" cy="96" r="16" fill="#e8cfa6" stroke="#b98a55" strokeWidth="1.5" />
              <circle cx="130" cy="96" r="10" fill="none" stroke="#b98a55" strokeWidth="1.2" />
              <circle cx="130" cy="96" r="4.5" fill="none" stroke="#b98a55" strokeWidth="1.1" />
            </g>
            <g fill="#7fa04a" opacity="0.9">
              <circle cx="86" cy="152" r="2.6" />
              <circle cx="164" cy="112" r="2.2" />
              <circle cx="152" cy="168" r="2" />
            </g>
          </g>
        </>
      )}

      {kind === 'tripe' && (
        <>
          <Frame uid={uid}>脆</Frame>
          <g fill="none" strokeLinecap="round">
            <path d="M70 100c20-12 40 12 60 0s40-12 60 0" stroke="#f2ddbb" strokeWidth="10" opacity="0.95" />
            <path d="M70 100c20-12 40 12 60 0s40-12 60 0" stroke="#fff3dc" strokeWidth="3" opacity="0.7" />
            <path d="M64 130c20-12 40 12 60 0s40-12 60 0" stroke="#ecd3ab" strokeWidth="10" />
            <path d="M64 130c20-12 40 12 60 0s40-12 60 0" stroke="#fff3dc" strokeWidth="3" opacity="0.6" />
            <path d="M74 160c18-10 36 10 54 0s36-10 54 0" stroke="#f2ddbb" strokeWidth="9" opacity="0.9" />
            <path d="M74 160c18-10 36 10 54 0s36-10 54 0" stroke="#fff3dc" strokeWidth="2.6" opacity="0.6" />
          </g>
          <g fill="#d8451f">
            <circle cx="82" cy="116" r="2.6" />
            <circle cx="158" cy="118" r="2.2" />
            <circle cx="96" cy="146" r="2.2" />
            <circle cx="146" cy="174" r="2.4" />
          </g>
        </>
      )}

      {kind === 'beef' && (
        <>
          <Frame uid={uid}>嫩</Frame>
          <g>
            <path
              d="M68 104c2-16 19-25 38-23l40 4c14 2 22 11 20 22-2 13-15 19-29 17l-48-4c-15-1-23-7-21-16z"
              fill={`url(#${uid}-meat)`}
              stroke="#e9a08e"
              strokeWidth="1.4"
              transform="rotate(-6 118 104)"
            />
            <path
              d="M64 138c2-15 18-23 36-21l44 4c14 1 22 10 20 21-2 12-14 18-28 16l-52-4c-14-1-22-7-20-16z"
              fill={`url(#${uid}-meat)`}
              stroke="#e9a08e"
              strokeWidth="1.4"
              transform="rotate(3 116 138)"
            />
            <path
              d="M74 170c2-13 16-20 32-18l38 4c12 1 19 9 17 18-2 11-12 16-25 14l-44-4c-12-1-19-6-18-14z"
              fill={`url(#${uid}-meat)`}
              stroke="#e9a08e"
              strokeWidth="1.3"
              transform="rotate(-3 118 170)"
            />
            <g stroke="#f6cdbd" strokeWidth="1.6" fill="none" opacity="0.65">
              <path d="M82 102c18-6 34-2 52 2" />
              <path d="M78 138c20-6 38-2 56 2" />
              <path d="M88 170c16-4 30-2 46 2" />
            </g>
            <path d="M158 104c8-8 18-9 24-4-4 8-14 12-24 4z" fill="#7fa04a" />
            <path d="M164 114c7-5 14-5 19-1-4 6-12 8-19 1z" fill="#6a8c3c" opacity="0.85" />
          </g>
        </>
      )}

      {kind === 'shrimp' && (
        <>
          <Frame uid={uid}>弹</Frame>
          <g>
            {[
              { x: 96, y: 104, r: 18 },
              { x: 138, y: 112, r: 15 },
              { x: 84, y: 144, r: 14 },
              { x: 122, y: 146, r: 17 },
              { x: 152, y: 152, r: 12 },
            ].map((ball) => (
              <g key={`${ball.x}-${ball.y}`}>
                <circle cx={ball.x} cy={ball.y} r={ball.r} fill={`url(#${uid}-shrimp)`} stroke="#ffc4b6" strokeWidth="1.2" />
                <ellipse cx={ball.x - ball.r * 0.3} cy={ball.y - ball.r * 0.35} rx={ball.r * 0.34} ry={ball.r * 0.2} fill="#fff4ee" opacity="0.7" />
              </g>
            ))}
            <path d="M158 128c10 4 16 12 15 22" fill="none" stroke="#f08a76" strokeWidth="4" strokeLinecap="round" />
            <path d="M70 120c-8 4-12 10-11 18" fill="none" stroke="#f08a76" strokeWidth="3.4" strokeLinecap="round" />
            <g fill="#7fa04a" opacity="0.85">
              <circle cx="108" cy="170" r="2" />
              <circle cx="140" cy="174" r="1.8" />
            </g>
          </g>
        </>
      )}

      {kind === 'cake' && (
        <>
          <Frame uid={uid}>庆</Frame>
          <g>
            <rect x="72" y="132" width="96" height="30" rx="10" fill="#f2d5b8" />
            <rect x="78" y="112" width="84" height="26" rx="9" fill="#e8b98d" />
            <rect x="86" y="94" width="68" height="22" rx="8" fill="#f8e8d2" />
            <g fill="#f8e8d2">
              <circle cx="94" cy="118" r="5" />
              <circle cx="112" cy="120" r="6" />
              <circle cx="132" cy="118" r="5" />
              <circle cx="148" cy="120" r="4.4" />
            </g>
            <rect x="116" y="70" width="7" height="26" rx="3.5" fill="#e85b3a" />
            <path d="M119.5 68c-5-5-3-11 0-15 3 4 5 10 0 15z" fill="#ffcf6e" />
            <circle cx="119.5" cy="60" r="10" fill="#ffb44a" opacity="0.18" />
            <g fill="#f3c67e">
              <rect x="66" y="88" width="6" height="6" rx="1.5" transform="rotate(18 69 91)" />
              <rect x="168" y="102" width="5" height="5" rx="1.2" transform="rotate(-14 170 104)" />
            </g>
            <g fill="#e8503a">
              <circle cx="160" cy="86" r="2.6" />
              <circle cx="80" cy="76" r="2.2" />
              <circle cx="174" cy="142" r="2.4" />
            </g>
            <g fill="#7fa04a">
              <circle cx="64" cy="152" r="2.2" />
              <circle cx="170" cy="166" r="2" />
            </g>
          </g>
        </>
      )}

      {kind === 'dual' && (
        <>
          <Frame uid={uid}>欢</Frame>
          <g>
            <defs>
              <clipPath id={`${uid}-dualClip`}>
                <circle cx="120" cy="126" r="62" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${uid}-dualClip)`}>
              <rect x="58" y="64" width="62" height="124" fill={`url(#${uid}-broth)`} />
              <rect x="120" y="64" width="62" height="124" fill="#e0a33a" />
            </g>
            <circle cx="120" cy="126" r="62" fill="none" stroke="rgba(255,222,170,.3)" strokeWidth="1.4" />
            <path
              d="M120 64c-11 22 11 40 0 62s11 40 0 62"
              fill="none"
              stroke="#f0d49c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M92 104c-9 4-13 14-9 22 4 8 13 12 21 8 4-2 6-6 5-10-2-4-7-6-9-9-1-3-1-7-8-11z" fill="#e23f1c" stroke="#ff9d63" strokeWidth="1.6" />
            <g>
              <circle cx="150" cy="110" r="14" fill="#e8672d" stroke="#ffb27a" strokeWidth="1.5" />
              <circle cx="150" cy="110" r="8" fill="#f79a55" />
              <g stroke="#c74a17" strokeWidth="1">
                <line x1="150" y1="102" x2="150" y2="118" />
                <line x1="142" y1="106" x2="158" y2="114" />
                <line x1="142" y1="114" x2="158" y2="106" />
              </g>
            </g>
            <g fill="#f6dcae" opacity="0.8">
              <circle cx="100" cy="150" r="1.6" />
              <circle cx="142" cy="148" r="1.5" />
            </g>
          </g>
        </>
      )}

      <g className="art-steam" fill="none" stroke={`url(#${uid}-steam)`} strokeWidth="5" strokeLinecap="round">
        <path d="M100 42c-8-12 8-20 0-32" />
        <path d="M126 38c-7-11 7-18 0-29" opacity="0.8" />
        <path d="M148 44c-8-12 8-20 0-32" opacity="0.65" />
      </g>
    </svg>
  )
}
