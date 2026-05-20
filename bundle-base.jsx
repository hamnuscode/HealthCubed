
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports: IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({ dark = false, time = '9:41' }) {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{
      display: 'flex', gap: 154, alignItems: 'center', justifyContent: 'center',
      padding: '21px 24px 19px', boxSizing: 'border-box',
      position: 'relative', zIndex: 20, width: '100%',
    }}>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 1.5 }}>
        <span style={{
          fontFamily: '-apple-system, "SF Pro", system-ui', fontWeight: 590,
          fontSize: 17, lineHeight: '22px', color: c,
        }}>{time}</span>
      </div>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, paddingTop: 1, paddingRight: 1 }}>
        <svg width="19" height="12" viewBox="0 0 19 12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill={c}/>
          <rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill={c}/>
          <rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill={c}/>
          <rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill={c}/>
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12">
          <path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill={c}/>
          <path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill={c}/>
          <circle cx="8.5" cy="10.5" r="1.5" fill={c}/>
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={c} strokeOpacity="0.35" fill="none"/>
          <rect x="2" y="2" width="20" height="9" rx="2" fill={c}/>
          <path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill={c} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({ children, dark = false, style = {} }) {
  return (
    <div style={{
      height: 44, minWidth: 44, borderRadius: 9999,
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: dark
        ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)'
        : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style,
    }}>
      {/* blur + tint */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 9999,
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)',
      }} />
      {/* shine */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 9999,
        boxShadow: dark
          ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)'
          : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
        border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', padding: '0 4px' }}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({ title = 'Title', dark = false, trailingIcon = true }) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = (content) => (
    <IOSGlassPill dark={dark}>
      <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {content}
      </div>
    </IOSGlassPill>
  );
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 10,
      paddingTop: 62, paddingBottom: 10, position: 'relative', zIndex: 5,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px',
      }}>
        {/* back chevron */}
        {pillIcon(
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" style={{ marginLeft: -1 }}>
            <path d="M10 2L2 10l8 8" stroke={muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {/* trailing ellipsis */}
        {trailingIcon && pillIcon(
          <svg width="22" height="6" viewBox="0 0 22 6">
            <circle cx="3" cy="3" r="2.5" fill={muted}/>
            <circle cx="11" cy="3" r="2.5" fill={muted}/>
            <circle cx="19" cy="3" r="2.5" fill={muted}/>
          </svg>
        )}
      </div>
      {/* large title */}
      <div style={{
        padding: '0 16px',
        fontFamily: '-apple-system, system-ui',
        fontSize: 34, fontWeight: 700, lineHeight: '41px',
        color: text, letterSpacing: 0.4,
      }}>{title}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({ title, detail, icon, chevron = true, isLast = false, dark = false }) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', minHeight: 52,
      padding: '0 16px', position: 'relative',
      fontFamily: '-apple-system, system-ui', fontSize: 17,
      letterSpacing: -0.43,
    }}>
      {icon && (
        <div style={{
          width: 30, height: 30, borderRadius: 7, background: icon,
          marginRight: 12, flexShrink: 0,
        }} />
      )}
      <div style={{ flex: 1, color: text }}>{title}</div>
      {detail && <span style={{ color: sec, marginRight: 6 }}>{detail}</span>}
      {chevron && (
        <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}>
          <path d="M1 1l6 6-6 6" stroke={ter} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      {!isLast && (
        <div style={{
          position: 'absolute', bottom: 0, right: 0,
          left: icon ? 58 : 16, height: 0.5, background: sep,
        }} />
      )}
    </div>
  );
}

function IOSList({ header, children, dark = false }) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return (
    <div>
      {header && (
        <div style={{
          fontFamily: '-apple-system, system-ui', fontSize: 13,
          color: hc, textTransform: 'uppercase',
          padding: '8px 36px 6px', letterSpacing: -0.08,
        }}>{header}</div>
      )}
      <div style={{
        background: bg, borderRadius: 26,
        margin: '0 16px', overflow: 'hidden',
      }}>{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children, width = 402, height = 874, dark = false,
  title, keyboard = false,
}) {
  return (
    <div style={{
      width, height, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 50,
      }} />
      {/* status bar (absolute) */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        background: dark ? 'rgba(0,0,0,0.6)' : 'rgba(244,247,243,0.78)',
        backdropFilter: 'blur(18px) saturate(180%)',
        WebkitBackdropFilter: 'blur(18px) saturate(180%)',
      }}>
        <IOSStatusBar dark={dark} />
      </div>
      {/* nav + content */}
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {title !== undefined && <IOSNavBar title={title} dark={dark} />}
        <div style={{ flex: 1, overflow: 'auto' }}>{children}</div>
        {keyboard && <IOSKeyboard dark={dark} />}
      </div>
      {/* home indicator — always on top */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
        height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        paddingBottom: 8, pointerEvents: 'none',
      }}>
        <div style={{
          width: 139, height: 5, borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)',
        }} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({ dark = false }) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: <svg width="19" height="17" viewBox="0 0 19 17"><path d="M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z" fill={glyph}/></svg>,
    del: <svg width="23" height="17" viewBox="0 0 23 17"><path d="M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z" fill="none" stroke={glyph} strokeWidth="1.6" strokeLinejoin="round"/><path d="M10 5l7 7M17 5l-7 7" stroke={glyph} strokeWidth="1.6" strokeLinecap="round"/></svg>,
    ret: <svg width="20" height="14" viewBox="0 0 20 14"><path d="M18 1v6H4m0 0l4-4M4 7l4 4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  };

  const key = (content, { w, flex, ret, fs = 25, k } = {}) => (
    <div key={k} style={{
      height: 42, borderRadius: 8.5,
      flex: flex ? 1 : undefined, width: w, minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs, fontWeight: 458, color: ret ? '#fff' : glyph,
    }}>{content}</div>
  );

  const row = (keys, pad = 0) => (
    <div style={{ display: 'flex', gap: 6.5, justifyContent: 'center', padding: `0 ${pad}px` }}>
      {keys.map(l => key(l, { flex: true, k: l }))}
    </div>
  );

  return (
    <div style={{
      position: 'relative', zIndex: 15, borderRadius: 27, overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      boxShadow: dark
        ? '0 -2px 20px rgba(0,0,0,0.09)'
        : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)',
    }}>
      {/* liquid glass bg — same recipe as nav pills */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 27,
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 27,
        boxShadow: dark
          ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)'
          : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
        border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
        pointerEvents: 'none',
      }} />

      {/* autocorrect bar */}
      <div style={{
        display: 'flex', gap: 20, alignItems: 'center',
        padding: '8px 22px 13px', width: '100%', boxSizing: 'border-box',
        position: 'relative',
      }}>
        {['"The"', 'the', 'to'].map((w, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ width: 1, height: 25, background: '#ccc', opacity: 0.3 }} />}
            <div style={{
              flex: 1, textAlign: 'center',
              fontFamily: '-apple-system, system-ui', fontSize: 17,
              color: sugg, letterSpacing: -0.43, lineHeight: '22px',
            }}>{w}</div>
          </React.Fragment>
        ))}
      </div>

      {/* key layout */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 13,
        padding: '0 6.5px', width: '100%', boxSizing: 'border-box',
        position: 'relative',
      }}>
        {row(['q','w','e','r','t','y','u','i','o','p'])}
        {row(['a','s','d','f','g','h','j','k','l'], 20)}
        <div style={{ display: 'flex', gap: 14.25, alignItems: 'center' }}>
          {key(icons.shift, { w: 45, k: 'shift' })}
          <div style={{ display: 'flex', gap: 6.5, flex: 1 }}>
            {['z','x','c','v','b','n','m'].map(l => key(l, { flex: true, k: l }))}
          </div>
          {key(icons.del, { w: 45, k: 'del' })}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {key('ABC', { w: 92.25, fs: 18, k: 'abc' })}
          {key('', { flex: true, k: 'space' })}
          {key(icons.ret, { w: 92.25, ret: true, k: 'ret' })}
        </div>
      </div>

      {/* bottom spacer (emoji+mic area, icons omitted) */}
      <div style={{ height: 56, width: '100%', position: 'relative' }} />
    </div>
  );
}

Object.assign(window, {
  IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard,
});
// HealthCubed design tokens + shared primitives

// Palette: deep emerald + sage + soft coral + lavender on cool off-white
// (variable names kept stable; values reassigned to a cool, modern wellness palette)
const T = {
  // backgrounds — cool, faintly mint-tinted
  bg:     '#F4F7F3',
  bg2:    '#E9EEE6',
  card:   '#FFFFFF',
  input:  '#EBF0E9',
  // brand — sand = primary brand (deep emerald)
  sand:   '#1F5C4D',
  sandHi: '#16463A',
  sandSoft: '#E8F0EC',
  // sage = secondary teal
  sage:   '#5C9684',
  // clay = warm coral (alerts / active warmth)
  clay:   '#D97757',
  // mist = soft lavender (tertiary)
  mist:   '#8E84B6',
  // text
  ink:    '#0E1F1B',
  ink2:   '#4F5E58',
  ink3:   '#94A09C',
  inv:    '#F4F7F3',
  // functional
  success:'#5C9684',
  warning:'#D4A557',
  error:  '#D97757',
  div:    '#DCE3DC',
  shadow: 'rgba(14, 31, 27, 0.06)',
  // typography
  serif:  '"Instrument Serif", "Cormorant Garamond", "Times New Roman", serif',
  sans:   '"DM Sans", -apple-system, system-ui, sans-serif',
  mono:   '"JetBrains Mono", "DM Mono", ui-monospace, monospace',
};

// ─────────────────────────────────────────────────────────
// Primary CTA — pill, sand fill
// ─────────────────────────────────────────────────────────
function PrimaryButton({ children, onClick, disabled, style }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        height: 56, width: '100%', border: 'none',
        borderRadius: 999, fontFamily: T.sans, fontSize: 17, fontWeight: 600,
        background: disabled ? T.div : (pressed ? T.sandHi : T.sand),
        color: disabled ? T.ink3 : T.inv,
        boxShadow: disabled ? 'none' : '0 1px 3px rgba(28,25,23,0.06), 0 1px 2px rgba(28,25,23,0.04)',
        transform: pressed ? 'scale(0.98)' : 'scale(1)',
        transition: 'transform 0.12s ease-out, background 0.15s',
        cursor: disabled ? 'default' : 'pointer',
        letterSpacing: 0.2,
        ...style,
      }}
    >{children}</button>
  );
}

function GhostButton({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      height: 56, width: '100%', border: `1.5px solid ${T.sand}`,
      borderRadius: 999, fontFamily: T.sans, fontSize: 17, fontWeight: 600,
      background: 'transparent', color: T.sand, cursor: 'pointer',
      letterSpacing: 0.2, ...style,
    }}>{children}</button>
  );
}

function TextLink({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      background: 'none', border: 'none', cursor: 'pointer',
      fontFamily: T.sans, fontSize: 13, color: T.ink3,
      padding: 8, ...style,
    }}>{children}</button>
  );
}

// ─────────────────────────────────────────────────────────
// Chip — selectable pill (animated)
// ─────────────────────────────────────────────────────────
function Chip({ label, selected, onClick, icon, style }) {
  return (
    <button onClick={onClick} style={{
      height: 36, padding: '0 14px', border: 'none',
      borderRadius: 999, fontFamily: T.sans, fontSize: 14,
      fontWeight: selected ? 500 : 400,
      background: selected ? T.sand : T.bg2,
      color: selected ? '#fff' : T.ink2,
      display: 'inline-flex', alignItems: 'center', gap: 6,
      cursor: 'pointer', transition: 'all 0.2s ease',
      transform: selected ? 'scale(1.0)' : 'scale(1.0)',
      ...style,
    }}>
      {icon && <span>{icon}</span>}
      {label}
    </button>
  );
}

// ─────────────────────────────────────────────────────────
// Big option card (4 stacked options in onboarding)
// ─────────────────────────────────────────────────────────
function OptionCard({ icon, title, subtitle, selected, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', textAlign: 'left', cursor: 'pointer',
      background: selected ? T.sandSoft : T.card,
      border: 'none',
      borderRadius: 16, padding: '16px 18px',
      display: 'flex', alignItems: 'center', gap: 14,
      boxShadow: selected
        ? '0 4px 12px rgba(28,25,23,0.08), 0 2px 4px rgba(28,25,23,0.04)'
        : '0 1px 3px rgba(28,25,23,0.06), 0 1px 2px rgba(28,25,23,0.04)',
      transition: 'all 0.2s',
      fontFamily: T.sans,
    }}>
      {icon && (
        <div style={{ fontSize: 28, lineHeight: 1, width: 32, textAlign: 'center' }}>{icon}</div>
      )}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: T.ink, lineHeight: '22px' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: T.ink2, marginTop: 2, lineHeight: '18px' }}>{subtitle}</div>}
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: 999, flexShrink: 0,
        background: selected ? T.sand : 'transparent',
        border: selected ? 'none' : `1.5px solid ${T.div}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.2s',
      }}>
        {selected && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path d="M1 5l3 3 6-7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────
// Voice mic button — circular w/ pulse when recording
// ─────────────────────────────────────────────────────────
function MicButton({ size = 32, recording = false, onClick }) {
  const [localActive, setLocalActive] = React.useState(false);
  const timerRef = React.useRef(null);
  const active = recording || localActive;

  const handleClick = (e) => {
    // Visual feedback on every tap, even when no onClick is wired
    setLocalActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setLocalActive(false), 1400);
    if (onClick) onClick(e);
  };

  React.useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <button onClick={handleClick} style={{
      width: size, height: size, borderRadius: 999, border: 'none',
      background: active ? T.sandSoft : T.card, position: 'relative', cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(28,25,23,0.08), 0 2px 4px rgba(28,25,23,0.04)',
      flexShrink: 0, transform: active ? 'scale(1.06)' : 'scale(1)',
      transition: 'background 0.18s, transform 0.18s',
    }}>
      {active && (
        <>
          <span style={{
            position: 'absolute', inset: 0, borderRadius: 999,
            border: `2px solid ${T.sand}`,
            animation: 'micPulse 1.2s ease-out infinite',
          }} />
          <span style={{
            position: 'absolute', inset: 0, borderRadius: 999,
            border: `2px solid ${T.sand}`,
            animation: 'micPulse 1.2s ease-out 0.4s infinite',
            opacity: 0.55,
          }} />
        </>
      )}
      <svg width={size*0.45} height={size*0.55} viewBox="0 0 16 20" fill="none">
        <rect x="5" y="1" width="6" height="11" rx="3" fill={T.sand}/>
        <path d="M2 9c0 3.3 2.7 6 6 6s6-2.7 6-6M8 15v4M5 19h6" stroke={T.sand} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </button>
  );
}

// ─────────────────────────────────────────────────────────
// Progress bar (top of onboarding)
// ─────────────────────────────────────────────────────────
function ProgressBar({ value }) {
  return (
    <div style={{
      height: 2, background: T.div, borderRadius: 2, overflow: 'hidden',
      margin: '0 24px',
    }}>
      <div style={{
        width: `${value * 100}%`, height: '100%', background: T.sand,
        transition: 'width 0.4s ease-out',
      }} />
    </div>
  );
}

// ─── ONBOARDING SCAFFOLD ─────────────────────────────────
function ObScaffold({ progress, onBack, onSkip, hideSkip, children, footer, bodyKey }) {
  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      {/* top: back + progress + skip — pushed down for breathing room */}
      <div style={{ paddingTop: 70, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', minHeight: 32 }}>
          {onBack ? (
            <button onClick={onBack} style={{
              background: T.card, border: 'none', cursor: 'pointer',
              width: 36, height: 36, borderRadius: 999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 1px 2px rgba(14,31,27,0.06)',
            }}>
              <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
                <path d="M7 1L1.5 7 7 13" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          ) : <div style={{ width: 36 }} />}
          {!hideSkip ? (
            <button onClick={onSkip} style={{ background:'none', border:'none', cursor:'pointer',
              fontFamily: T.sans, fontSize: 13, color: T.ink3, padding: 6, letterSpacing: 0.3 }}>Skip</button>
          ) : <div style={{ width: 36 }} />}
        </div>
        <div style={{ padding: '20px 24px 0' }}>
          <ProgressBar value={progress} />
        </div>
      </div>
      {/* body — keyed on bodyKey so animation only fires on step change */}
      <div key={bodyKey !== undefined ? bodyKey : progress} style={{ flex: 1, overflow: 'auto', padding: '20px 24px 0', animation: 'fadeInUp 0.28s cubic-bezier(0.2,0.9,0.3,1)' }}>
        {children}
      </div>
      {/* footer */}
      {footer && (
        <div style={{ padding: '16px 24px 36px', background: T.bg, flexShrink: 0 }}>
          {footer}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Page header for onboarding question screens
// ─────────────────────────────────────────────────────────
function PageHeader({ title, subtitle, mic, onMic }) {
  return (
    <div style={{ marginBottom: 28, marginTop: 4 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <h1 style={{
          fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
          lineHeight: '42px', margin: 0, letterSpacing: -0.6, flex: 1,
          textWrap: 'pretty',
        }}>{title}</h1>
        {mic && <MicButton size={40} onClick={onMic} />}
      </div>
      {subtitle && (
        <p style={{
          fontFamily: T.sans, fontSize: 14, color: T.ink2,
          lineHeight: '22px', margin: '14px 0 0', textWrap: 'pretty', letterSpacing: -0.05,
        }}>{subtitle}</p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Big ornamental ring (logo + onboarding complete)
// ─────────────────────────────────────────────────────────
function OrnamentRing({ size = 96, pulse = false }) {
  const r = (size - 6) / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={T.sand}/>
          <stop offset="100%" stopColor={T.sage}/>
        </linearGradient>
      </defs>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.div} strokeWidth="2"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="url(#lg)" strokeWidth="2.5"
        strokeDasharray={`${2*Math.PI*r*0.7} ${2*Math.PI*r}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ animation: pulse ? 'ringSpin 18s linear infinite' : 'none', transformOrigin: 'center' }} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// Atmospheric welcome screen — layered animated rings
// ─────────────────────────────────────────────────────────
function WelcomeScreen({ onStart, onSignIn }) {
  return (
    <div style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      background: `radial-gradient(ellipse at 50% 30%, ${T.sandSoft} 0%, ${T.bg} 55%, ${T.bg2} 100%)`,
    }}>
      {/* layered animated rings backdrop */}
      <div style={{
        position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
        width: 320, height: 320,
      }}>
        <svg width="320" height="320" viewBox="0 0 320 320" style={{ position: 'absolute', inset: 0,
          animation: 'ringSpin 60s linear infinite', transformOrigin: 'center' }}>
          <circle cx="160" cy="160" r="150" fill="none" stroke={T.sand} strokeWidth="0.8" strokeOpacity="0.16"
            strokeDasharray="2 6"/>
        </svg>
        <svg width="280" height="280" viewBox="0 0 280 280" style={{ position: 'absolute', top: 20, left: 20,
          animation: 'ringSpinReverse 45s linear infinite', transformOrigin: 'center' }}>
          <circle cx="140" cy="140" r="130" fill="none" stroke={T.sage} strokeWidth="1" strokeOpacity="0.2"/>
          <circle cx="140" cy="10" r="3" fill={T.sage}/>
        </svg>
        <svg width="220" height="220" viewBox="0 0 220 220" style={{ position: 'absolute', top: 50, left: 50,
          animation: 'ringSpin 30s linear infinite', transformOrigin: 'center' }}>
          <circle cx="110" cy="110" r="100" fill="none" stroke={T.mist} strokeWidth="1.2" strokeOpacity="0.35"
            strokeDasharray="80 360" strokeLinecap="round"/>
        </svg>
        {/* central living ring with gradient */}
        <div style={{ position: 'absolute', top: 80, left: 80, animation: 'float 6s ease-in-out infinite' }}>
          <svg width="160" height="160" viewBox="0 0 160 160">
            <defs>
              <linearGradient id="welcomeG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={T.sand}/>
                <stop offset="50%" stopColor={T.sage}/>
                <stop offset="100%" stopColor={T.mist}/>
              </linearGradient>
              <radialGradient id="welcomeGlow">
                <stop offset="0%" stopColor={T.sand} stopOpacity="0.3"/>
                <stop offset="100%" stopColor={T.sand} stopOpacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="80" cy="80" r="70" fill="url(#welcomeGlow)"/>
            <circle cx="80" cy="80" r="58" fill="none" stroke="url(#welcomeG)" strokeWidth="2.5"
              strokeLinecap="round" strokeDasharray="280 380"
              style={{ animation: 'ringSpin 22s linear infinite', transformOrigin: 'center' }}/>
            <circle cx="80" cy="80" r="46" fill="none" stroke={T.sand} strokeWidth="1.2"
              strokeOpacity="0.5" strokeDasharray="180 220" strokeLinecap="round"
              style={{ animation: 'ringSpinReverse 28s linear infinite', transformOrigin: 'center' }}/>
            <circle cx="80" cy="80" r="3" fill={T.sand}/>
          </svg>
        </div>
      </div>

      {/* content */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-end', padding: '0 32px 48px',
      }}>
        <div style={{
          fontFamily: T.sans, fontSize: 11, fontWeight: 600,
          color: T.sand, letterSpacing: 4, textTransform: 'uppercase',
          marginBottom: 12,
        }}>An everyday practice</div>

        <h1 style={{
          fontFamily: T.serif, fontSize: 56, fontWeight: 400, color: T.ink,
          letterSpacing: -1.4, lineHeight: '1', margin: 0,
          display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2,
        }}>
          HealthCubed
        </h1>

        <p style={{
          fontFamily: T.serif, fontSize: 22, fontStyle: 'italic',
          color: T.ink2, margin: '20px 0 0', textAlign: 'center',
          lineHeight: '30px', letterSpacing: -0.3, maxWidth: 280,
        }}>Your body, <span style={{ color: T.sand }}>finally</span> understood.</p>

        <div style={{ width: '100%', marginTop: 40 }}>
          <PrimaryButton onClick={onStart}>Begin</PrimaryButton>
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <TextLink onClick={onSignIn} style={{ fontSize: 13, color: T.ink3 }}>I already have an account</TextLink>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 3-arc score ring (the dashboard hero)
// ─────────────────────────────────────────────────────────
function ScoreRing({ size = 140, stroke = 9, bio = 0.81, nut = 0.66, soc = 0.74, animated = true }) {
  const [progress, setProgress] = React.useState(animated ? 0 : 1);
  React.useEffect(() => {
    if (!animated) return;
    let raf, start;
    const dur = 900;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animated]);

  const cx = size/2, cy = size/2;
  const gap = stroke + 4;
  const arcs = [
    { v: bio, color: T.sage, r: size/2 - stroke/2 - 2 },
    { v: nut, color: T.sand, r: size/2 - stroke/2 - 2 - gap },
    { v: soc, color: T.mist, r: size/2 - stroke/2 - 2 - 2*gap },
  ];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {arcs.map((a, i) => {
        const C = 2 * Math.PI * a.r;
        const filled = C * a.v * progress;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={a.r} fill="none" stroke={T.div} strokeWidth={stroke} opacity={0.5}/>
            <circle cx={cx} cy={cy} r={a.r} fill="none" stroke={a.color} strokeWidth={stroke}
              strokeLinecap="round" strokeDasharray={`${filled} ${C}`}
              transform={`rotate(-90 ${cx} ${cy})`} />
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// Generic card
// ─────────────────────────────────────────────────────────
function Card({ children, style, onClick, elevated = true }) {
  return (
    <div onClick={onClick} style={{
      background: T.card, borderRadius: 16, padding: 20,
      boxShadow: elevated
        ? '0 1px 3px rgba(28,25,23,0.06), 0 1px 2px rgba(28,25,23,0.04)'
        : 'none',
      ...style,
    }}>{children}</div>
  );
}

// ─────────────────────────────────────────────────────────
// Bottom sheet
// ─────────────────────────────────────────────────────────
function BottomSheet({ open, onClose, children, height = '78%' }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 100,
      animation: 'fadeIn 0.18s ease-out',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(28,25,23,0.32)',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height,
        background: T.bg, borderTopLeftRadius: 20, borderTopRightRadius: 20,
        display: 'flex', flexDirection: 'column',
        animation: 'slideUp 0.32s cubic-bezier(0.2, 0.9, 0.3, 1)',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 0' }}>
          <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
        </div>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Segmented control
// ─────────────────────────────────────────────────────────
function SegmentedControl({ value, onChange, options }) {
  return (
    <div style={{
      display: 'flex', background: T.bg2, borderRadius: 12, padding: 3,
      position: 'relative', fontFamily: T.sans,
    }}>
      {options.map(o => {
        const active = o.value === value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            flex: 1, padding: '9px 12px', border: 'none', cursor: 'pointer',
            background: active ? T.card : 'transparent',
            borderRadius: 9, color: active ? T.ink : T.ink2,
            fontSize: 13, fontWeight: active ? 600 : 500,
            boxShadow: active ? '0 1px 3px rgba(28,25,23,0.08)' : 'none',
            transition: 'all 0.2s',
            fontFamily: T.sans,
          }}>{o.label}</button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Empty state — shared visual for "nothing here yet" moments
// ─────────────────────────────────────────────────────────
function EmptyState({ icon, title, body, cta, onCta, secondary, onSecondary }) {
  return (
    <div style={{
      padding: '32px 24px 20px', display: 'flex', flexDirection: 'column',
      alignItems: 'center', textAlign: 'center',
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: 999, background: T.sandSoft,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        animation: 'float 4s ease-in-out infinite',
      }}>
        <div style={{
          width: 22, height: 22, borderRadius: 999,
          border: `2px solid ${T.sand}`, opacity: 0.55,
        }} />
      </div>
      <div style={{
        fontFamily: T.serif, fontSize: 24, fontWeight: 400, color: T.ink,
        marginTop: 20, letterSpacing: -0.3, lineHeight: '30px',
      }}>{title}</div>
      <p style={{
        fontFamily: T.sans, fontSize: 14, color: T.ink2,
        margin: '10px 0 0', lineHeight: '22px', maxWidth: 280,
      }}>{body}</p>
      {cta && (
        <div style={{ marginTop: 20, width: '100%', maxWidth: 280 }}>
          <PrimaryButton onClick={onCta}>{cta}</PrimaryButton>
          {secondary && (
            <button onClick={onSecondary} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 12, marginTop: 4,
              fontFamily: T.sans, fontSize: 13, color: T.ink3,
            }}>{secondary}</button>
          )}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Confirm dialog — reusable destructive-action confirmation
// ─────────────────────────────────────────────────────────
function ConfirmDialog({ open, title, body, confirmLabel = 'Delete', cancelLabel = 'Cancel', destructive = true, onCancel, onConfirm, icon }) {
  if (!open) return null;
  const tone = destructive ? T.clay : T.sand;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 160, animation: 'fadeIn 0.18s' }}>
      <div onClick={onCancel} style={{ position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.42)' }} />
      <div style={{
        position: 'absolute', top: '50%', left: 24, right: 24,
        transform: 'translateY(-50%)', background: T.bg,
        borderRadius: 22, padding: '26px 22px 20px',
        animation: 'scaleIn 0.22s ease-out',
        boxShadow: '0 20px 60px rgba(14,31,27,0.4)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 999,
            background: destructive ? 'rgba(217,119,87,0.14)' : T.sandSoft,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {icon || (
              <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                <path d="M3 6h16M8 6V3.5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0114 3.5V6M5 6l1 15a2 2 0 002 2h6a2 2 0 002-2l1-15"
                  stroke={tone} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M9 11v7M13 11v7" stroke={tone} strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
          </div>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 22, fontWeight: 400, color: T.ink,
          textAlign: 'center', letterSpacing: -0.3, lineHeight: '28px',
        }}>{title}</div>
        {body && (
          <div style={{
            fontFamily: T.sans, fontSize: 14, color: T.ink2,
            textAlign: 'center', marginTop: 10, lineHeight: '20px',
            textWrap: 'pretty',
          }}>{body}</div>
        )}
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button onClick={onCancel} style={{
            flex: 1, height: 48, borderRadius: 999, border: `1.5px solid ${T.div}`,
            background: 'transparent', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 15, color: T.ink, fontWeight: 600,
          }}>{cancelLabel}</button>
          <button onClick={onConfirm} style={{
            flex: 1, height: 48, borderRadius: 999, border: 'none',
            background: tone, color: '#fff', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 15, fontWeight: 600,
            boxShadow: `0 4px 12px ${destructive ? 'rgba(217,119,87,0.35)' : 'rgba(31,92,77,0.35)'}`,
          }}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(e) { return { err: e }; }
  render() {
    if (this.state.err) return React.createElement('div', {
      style: { padding: 24, fontFamily: 'monospace', color: '#c00', background: '#fff', borderRadius: 12 }
    }, 'Error: ' + this.state.err.message);
    return this.props.children;
  }
}

// expose
Object.assign(window, {
  T, PrimaryButton, GhostButton, TextLink, Chip, OptionCard, MicButton,
  ProgressBar, ObScaffold, PageHeader, OrnamentRing, ScoreRing, WelcomeScreen,
  Card, BottomSheet, SegmentedControl, EmptyState, ConfirmDialog, ErrorBoundary,
});
