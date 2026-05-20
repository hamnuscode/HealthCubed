// HealthCubed — onboarding flow (Phase 1, 2, 3)
// Single component drives 17 screens. Returns {go(stepId), state}.

const OB_STEPS = [
  // Phase 1 (welcome is now a separate phase outside onboarding)
  'name', 'age', 'activity', 'goals', 'health',
  // Phase 2
  'p2intro', 'diet', 'meals', 'sleep', 'activities',
  // Phase 3
  'p3intro', 'energy', 'stress', 'connect', 'comm',
  'done',
];

function Onboarding({ onFinish }) {
  const [step, setStep] = React.useState('name');
  const [d, setD] = React.useState({
    name: '', age: 28, sex: '',
    activity: '',
    goals: [],
    health: null,           // 'connected' / 'skipped'
    diet: '', allergies: '',
    meals: 3,
    bedtime: '23:00', wake: '06:30', sleepRating: 4,
    activities: [],
    energy: '',
    stress: [],
    connect: 0.65,
    comm: '',
  });
  const upd = (k, v) => setD(p => ({ ...p, [k]: v }));

  const idx = OB_STEPS.indexOf(step);
  const progress = idx / (OB_STEPS.length - 1);
  const go = (s) => setStep(s);
  const next = () => setStep(OB_STEPS[Math.min(idx + 1, OB_STEPS.length - 1)]);
  const back = () => setStep(OB_STEPS[Math.max(idx - 1, 0)]);

  const common = {
    progress, onBack: idx > 0 && step !== 'done' ? back : null,
    onSkip: () => next(),
    bodyKey: step,
  };

  // ─── NAME ──────────────────────────────────────────────
  if (step === 'name') {
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={!d.name.trim()} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="What should we call you?" subtitle="Just your first name is fine." />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
          <input autoFocus value={d.name} onChange={e => upd('name', e.target.value)}
            placeholder="Your name"
            style={{
              flex: 1, height: 56, border: 'none', borderRadius: 12,
              background: T.input, padding: '0 18px',
              fontFamily: T.sans, fontSize: 18, color: T.ink, outline: 'none',
            }} />
          <MicButton size={48} />
        </div>
      </ObScaffold>
    );
  }

  // ─── AGE & SEX ─────────────────────────────────────────
  if (step === 'age') {
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={!d.sex} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="A little about you" subtitle="So your score reflects your body." />
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, fontWeight: 600 }}>Age</div>
          <AgeWheel value={d.age} onChange={v => upd('age', v)} />
        </div>
        <div style={{ marginTop: 36 }}>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, fontWeight: 600 }}>Biological sex</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[['M', 'Male'], ['F', 'Female'], ['—', 'Prefer not to say']].map(([icon, s]) => {
              const sel = d.sex === s;
              return (
                <button key={s} onClick={() => upd('sex', s)} style={{
                  padding: '14px 18px', border: 'none', cursor: 'pointer', textAlign: 'left',
                  background: sel ? T.sandSoft : T.card,
                  borderRadius: 14,
                  boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
                  display: 'flex', alignItems: 'center', gap: 14,
                  fontFamily: T.sans, transition: 'all 0.2s',
                }}>
                  <span style={{
                    width: 28, height: 28, borderRadius: 999,
                    background: sel ? T.sand : T.bg2, color: sel ? '#fff' : T.ink2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 600, transition: 'all 0.2s',
                  }}>{icon}</span>
                  <span style={{ fontSize: 15, fontWeight: 500, color: T.ink }}>{s}</span>
                </button>
              );
            })}
          </div>
        </div>
      </ObScaffold>
    );
  }

  // ─── ACTIVITY LEVEL ────────────────────────────────────
  if (step === 'activity') {
    const opts = [
      ['Mostly sedentary', 'Desk work, minimal movement'],
      ['Lightly active', 'Occasional walks, light exercise'],
      ['Moderately active', 'Regular workouts 3–4×/week'],
      ['Very active', 'Athlete, trains daily'],
    ];
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={!d.activity} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="How active are you usually?" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {opts.map(([t, s]) => (
            <OptionCard key={t} title={t} subtitle={s}
              selected={d.activity === t} onClick={() => upd('activity', t)} />
          ))}
        </div>
      </ObScaffold>
    );
  }

  // ─── GOALS ─────────────────────────────────────────────
  if (step === 'goals') {
    const opts = ['Sleep quality', 'Athletic performance', 'Weight management', 'Heart health', 'Mental clarity', 'General wellness'];
    const toggle = (o) => {
      const has = d.goals.includes(o);
      if (has) upd('goals', d.goals.filter(x => x !== o));
      else if (d.goals.length < 3) upd('goals', [...d.goals, o]);
    };
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={d.goals.length === 0} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="What are you focused on?" subtitle="Pick up to three. You can change this anytime." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {opts.map(o => {
            const sel = d.goals.includes(o);
            return (
              <button key={o} onClick={() => toggle(o)} style={{
                padding: '16px 14px', border: 'none', cursor: 'pointer',
                background: sel ? T.sandSoft : T.card,
                borderRadius: 14, textAlign: 'left',
                boxShadow: sel ? '0 4px 12px rgba(28,25,23,0.08)' : '0 1px 3px rgba(28,25,23,0.06)',
                fontFamily: T.sans, fontSize: 14, fontWeight: 500,
                color: sel ? T.sand : T.ink,
                lineHeight: '20px', transition: 'all 0.2s',
              }}>{o}</button>
            );
          })}
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 18, textAlign: 'center' }}>
          {d.goals.length} of 3 selected
        </div>
      </ObScaffold>
    );
  }

  // ─── APPLE HEALTH ──────────────────────────────────────
  if (step === 'health') {
    return (
      <ObScaffold {...common} hideSkip
        footer={
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <PrimaryButton onClick={() => { upd('health', 'connected'); next(); }}>
              Connect Apple Health
            </PrimaryButton>
            <button onClick={() => { upd('health', 'skipped'); next(); }} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 12,
              fontFamily: T.sans, fontSize: 14, color: T.ink2,
            }}>Not now — I'll connect later</button>
          </div>
        }>
        <PageHeader title="Connect to Apple Health"
          subtitle="We'll read your heart rate, sleep, and steps. You stay in control of what you share." />
        {/* SVG: thin connecting lines between Apple Health heart and HealthCubed ring */}
        <div style={{
          height: 180, background: T.bg2, borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '8px 0 20px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
            <div style={{ width: 64, height: 64, borderRadius: 14, background: T.card,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(28,25,23,0.08)' }}>
              <svg width="34" height="32" viewBox="0 0 34 32" fill="none">
                <path d="M17 28C17 28 3 19 3 10.5C3 6 6.5 3 10.5 3C13 3 15.5 4.5 17 6.5C18.5 4.5 21 3 23.5 3C27.5 3 31 6 31 10.5C31 19 17 28 17 28Z"
                  fill="#FB2D5A"/>
              </svg>
            </div>
            <svg width="60" height="20" viewBox="0 0 60 20">
              <path d="M0 10h60" stroke={T.ink3} strokeWidth="1" strokeDasharray="3 3"/>
              <circle cx="30" cy="10" r="3" fill={T.sand}/>
            </svg>
            <div style={{ width: 64, height: 64, borderRadius: 14, background: T.card,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(28,25,23,0.08)' }}>
              <OrnamentRing size={42} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['Heart Rate', 'Sleep', 'Steps', 'HRV'].map(t => (
            <span key={t} style={{
              padding: '7px 14px', borderRadius: 999, background: T.bg2,
              fontFamily: T.sans, fontSize: 12, color: T.ink2, fontWeight: 500,
            }}>{t}</span>
          ))}
        </div>
      </ObScaffold>
    );
  }

  // ─── PHASE 2 INTRO ─────────────────────────────────────
  if (step === 'p2intro') {
    return <PhaseIntro
      phase="2 of 3"
      heading="Now, how you live."
      body="A few quick questions about your day-to-day. The more honest, the better your score."
      cta="Let's do it" onCta={next} progress={progress} onBack={back} />;
  }

  // ─── DIET ──────────────────────────────────────────────
  if (step === 'diet') {
    const opts = [
      ['Omnivore', 'I eat everything'],
      ['Vegetarian', null],
      ['Vegan', null],
      ['Pescatarian', null],
      ['Carnivore / Keto', null],
      ['It varies', "I'm not sure"],
    ];
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={!d.diet} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="How do you eat?" mic />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {opts.map(([t, s]) => (
            <OptionCard key={t} title={t} subtitle={s}
              selected={d.diet === t} onClick={() => upd('diet', t)} />
          ))}
        </div>
        <div style={{ marginTop: 20 }}>
          <input value={d.allergies} onChange={e => upd('allergies', e.target.value)}
            placeholder="Anything specific? Allergies, intolerances… (optional)"
            style={{
              width: '100%', height: 48, border: 'none', borderRadius: 12,
              background: T.input, padding: '0 16px', boxSizing: 'border-box',
              fontFamily: T.sans, fontSize: 14, color: T.ink, outline: 'none',
            }} />
        </div>
      </ObScaffold>
    );
  }

  // ─── MEAL FREQUENCY ────────────────────────────────────
  if (step === 'meals') {
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="How many times a day do you typically eat?" />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, margin: '40px 0 12px' }}>
          <button onClick={() => upd('meals', Math.max(1, d.meals - 1))} style={stepperBtn}>−</button>
          <div style={{
            fontFamily: T.serif, fontSize: 88, fontWeight: 500, color: T.sand,
            minWidth: 88, textAlign: 'center', lineHeight: 1,
          }}>{d.meals}</div>
          <button onClick={() => upd('meals', Math.min(8, d.meals + 1))} style={stepperBtn}>+</button>
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3, textAlign: 'center' }}>
          including snacks
        </div>
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'center' }}>
          <MicButton size={44} />
          <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>Or just tell us — tap the mic</span>
        </div>
      </ObScaffold>
    );
  }

  // ─── SLEEP ─────────────────────────────────────────────
  if (step === 'sleep') {
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="When do you usually sleep?" subtitle="Approximate is fine." />
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <TimePicker label="Bedtime" value={d.bedtime} onChange={v => upd('bedtime', v)} />
          <TimePicker label="Wake time" value={d.wake} onChange={v => upd('wake', v)} />
        </div>
        <div style={{
          marginTop: 20, padding: 14, borderRadius: 12,
          background: 'rgba(143,166,142,0.12)',
          fontFamily: T.sans, fontSize: 13, color: T.sage, textAlign: 'center', fontWeight: 500,
        }}>
          Average: {computeSleepHours(d.bedtime, d.wake)}
        </div>
        <div style={{ marginTop: 28 }}>
          <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink2, marginBottom: 12 }}>
            How would you rate your sleep lately?
          </div>
          <StarRating value={d.sleepRating} onChange={v => upd('sleepRating', v)} />
        </div>
      </ObScaffold>
    );
  }

  // ─── ACTIVITIES ────────────────────────────────────────
  if (step === 'activities') {
    const opts = ['Weights', 'Running', 'Cycling', 'Swimming',
      'Yoga', 'Team sports', 'Martial arts', 'Walking',
      'Hiking', 'CrossFit', 'Dance', 'Other'];
    const toggle = o => upd('activities', d.activities.includes(o)
      ? d.activities.filter(x => x !== o) : [...d.activities, o]);
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="What do you do to stay active?" subtitle="Select all that apply." />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {opts.map(o =>
            <Chip key={o} label={o} selected={d.activities.includes(o)} onClick={() => toggle(o)} />
          )}
        </div>
        <div style={{
          marginTop: 28, padding: '18px 16px', borderRadius: 16, background: T.card,
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
        }}>
          <MicButton size={44} />
          <div>
            <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>
              Tell us more about your training
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>
              Tap to record
            </div>
          </div>
        </div>
      </ObScaffold>
    );
  }

  // ─── PHASE 3 INTRO ─────────────────────────────────────
  if (step === 'p3intro') {
    return <PhaseIntro
      phase="3 of 3 — almost there"
      heading="Let's go a little deeper."
      body="These questions might feel personal — that's intentional. The more we understand how you operate, the better we can guide you. You're always in control."
      cta="I'm in" onCta={next} progress={progress} onBack={back}
      secondaryLabel="Skip this part for now" onSecondary={() => go('done')} />;
  }

  // ─── SOCIAL ENERGY ─────────────────────────────────────
  if (step === 'energy') {
    const opts = [
      ['From people', 'I feel energized after social time'],
      ['From solitude', 'I recharge by being alone'],
      ['It depends', 'Some days I need both'],
    ];
    return (
      <ObScaffold {...common} hideSkip
        footer={<PrimaryButton disabled={!d.energy} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="Where do you get your energy?" subtitle="Be honest — there's no right answer." />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {opts.map(([t, s]) => (
            <button key={t} onClick={() => upd('energy', t)} style={{
              background: d.energy === t ? T.sandSoft : T.card,
              border: 'none',
              borderRadius: 16, padding: '20px 18px', cursor: 'pointer', textAlign: 'left',
              boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
              display: 'flex', alignItems: 'center', gap: 16, fontFamily: T.sans,
              transition: 'all 0.2s',
            }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 600, color: T.ink }}>{t}</div>
                <div style={{ fontSize: 13, color: T.ink2, marginTop: 2 }}>{s}</div>
              </div>
            </button>
          ))}
        </div>
      </ObScaffold>
    );
  }

  // ─── STRESS ────────────────────────────────────────────
  if (step === 'stress') {
    const opts = ['Work pressure', 'Relationships', 'Financial concerns', 'Health worries', 'Social obligations', 'Time management', 'Nothing much'];
    const toggle = o => upd('stress', d.stress.includes(o)
      ? d.stress.filter(x => x !== o) : [...d.stress, o]);
    return (
      <ObScaffold {...common}
        footer={<PrimaryButton onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="What tends to stress you out?" subtitle="Select what resonates, or use your voice." />
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          margin: '4px 0 24px',
        }}>
          <MicButton size={64} />
          <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>
            Tap to share in your own words
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {opts.map(o =>
            <Chip key={o} label={o} selected={d.stress.includes(o)} onClick={() => toggle(o)} />
          )}
        </div>
      </ObScaffold>
    );
  }

  // ─── CONNECTION FREQUENCY ──────────────────────────────
  if (step === 'connect') {
    const labelFor = v => v < 0.2 ? 'Rarely' : v < 0.4 ? 'A few times a month'
      : v < 0.6 ? 'Weekly' : v < 0.8 ? 'A few times a week' : 'Daily';
    return (
      <ObScaffold {...common}
        footer={<PrimaryButton onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="How often do you connect with people who matter?" />
        <div style={{ marginTop: 28 }}>
          <CustomSlider value={d.connect} onChange={v => upd('connect', v)}
            leftLabel="Rarely" rightLabel="Daily" />
          <div style={{ textAlign: 'center', marginTop: 24, fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink }}>
            {labelFor(d.connect)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 8, fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>
            Deep connections — not just small talk
          </div>
        </div>
      </ObScaffold>
    );
  }

  // ─── COMM STYLE ────────────────────────────────────────
  if (step === 'comm') {
    const opts = [
      ['Text / DMs', null],
      ['Calls & voice notes', null],
      ['In-person', 'always'],
      ['Depends', "on who it is"],
    ];
    return (
      <ObScaffold {...common}
        footer={<PrimaryButton disabled={!d.comm} onClick={next}>Continue</PrimaryButton>}>
        <PageHeader title="How do you usually communicate?" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {opts.map(([t, s]) => (
            <OptionCard key={t} title={t} subtitle={s}
              selected={d.comm === t} onClick={() => upd('comm', t)} />
          ))}
        </div>
        <div style={{
          marginTop: 22, padding: '14px 16px', borderRadius: 14, background: T.bg2,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <MicButton size={36} />
          <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>
            Want to tell us more? Just talk.
          </span>
        </div>
      </ObScaffold>
    );
  }

  // ─── DONE ──────────────────────────────────────────────
  if (step === 'done') {
    return (
      <div style={{
        height: '100%', background: T.bg, display: 'flex', flexDirection: 'column',
        alignItems: 'center', padding: '0 32px', textAlign: 'center',
      }}>
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', width: '100%', paddingTop: 40,
        }}>
          <div style={{ position: 'relative', width: 220, height: 220, marginBottom: 36 }}>
            <DoneRing />
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.serif, fontSize: 64, fontWeight: 400, color: T.ink2,
            }}>—</div>
          </div>
          <h1 style={{
            fontFamily: T.serif, fontSize: 32, fontWeight: 400, color: T.ink,
            margin: 0, lineHeight: '38px', letterSpacing: -0.5,
          }}>You're all set{d.name ? `, ${d.name.split(' ')[0]}` : ''}.</h1>
          <p style={{
            fontFamily: T.sans, fontSize: 15, color: T.ink2,
            margin: '16px 0 0', maxWidth: 280, lineHeight: '22px',
          }}>Your first score will be ready tomorrow morning. Come back after your first night.</p>
        </div>
        <div style={{ width: '100%', paddingBottom: 36 }}>
          <PrimaryButton onClick={() => onFinish(d)}>Go to Dashboard</PrimaryButton>
          <div style={{ marginTop: 14, fontFamily: T.sans, fontSize: 11, color: T.ink3, textAlign: 'center' }}>
            Your data never leaves your device without permission.
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// ─── PHASE INTRO ─────────────────────────────────────────
function PhaseIntro({ phase, heading, body, cta, onCta, progress, onBack, secondaryLabel, onSecondary, icon }) {
  return (
    <ObScaffold progress={progress} onBack={onBack} hideSkip
      footer={
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <PrimaryButton onClick={onCta}>{cta}</PrimaryButton>
          {secondaryLabel && (
            <button onClick={onSecondary} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 12,
              fontFamily: T.sans, fontSize: 14, color: T.ink3,
            }}>{secondaryLabel}</button>
          )}
        </div>
      }>
      <div style={{ paddingTop: 28 }}>
        <div style={{
          fontFamily: T.mono, fontSize: 11, color: T.sand,
          textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 18,
        }}>{phase}</div>
        <h1 style={{
          fontFamily: T.serif, fontSize: 40, fontWeight: 500, color: T.ink,
          lineHeight: '46px', margin: 0, letterSpacing: -0.5, textWrap: 'pretty',
        }}>{heading}</h1>
        <p style={{
          fontFamily: T.sans, fontSize: 16, color: T.ink2,
          lineHeight: '24px', margin: '20px 0 0', textWrap: 'pretty',
        }}>{body}</p>
      </div>
    </ObScaffold>
  );
}

// ─── DONE RING (3 arcs converging) ───────────────────────
function DoneRing() {
  const size = 220, cx = 110, cy = 110;
  const arcs = [
    { r: 100, c: T.sage, dly: 0 },
    { r: 86, c: T.sand, dly: 0.12 },
    { r: 72, c: T.mist, dly: 0.24 },
  ];
  return (
    <svg width={size} height={size}>
      {arcs.map((a, i) => {
        const C = 2 * Math.PI * a.r;
        return (
          <circle key={i} cx={cx} cy={cy} r={a.r} fill="none"
            stroke={a.c} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={`${C * 0.85} ${C}`}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{
              strokeDashoffset: 0,
              animation: `doneArcDraw 0.8s ${a.dly}s ease-out both`,
            }} />
        );
      })}
    </svg>
  );
}

// ─── AGE WHEEL ───────────────────────────────────────────
function AgeWheel({ value, onChange }) {
  const scrollRef = React.useRef(null);
  const snapTimerRef = React.useRef(null);
  const initializedRef = React.useRef(false);
  const ITEM = 56;
  const range = React.useMemo(() => Array.from({ length: 75 }, (_, i) => 16 + i), []);

  const initScroll = React.useCallback((el) => {
    if (!el || initializedRef.current) return;
    el.scrollLeft = (value - 16) * ITEM;
    initializedRef.current = true;
  }, []); // eslint-disable-line

  const setRef = (el) => {
    scrollRef.current = el;
    if (el) initScroll(el);
  };

  // Ensure initialization after layout — use rAF to wait for paint
  React.useEffect(() => {
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        initScroll(scrollRef.current);
      });
    });
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el || !initializedRef.current) return;
    const idx = Math.round(el.scrollLeft / ITEM);
    const v = Math.max(16, Math.min(90, 16 + idx));
    if (v !== value) onChange(v);
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    snapTimerRef.current = setTimeout(() => {
      el.scrollTo({ left: idx * ITEM, behavior: 'smooth' });
    }, 120);
  };

  return (
    <div style={{ position: 'relative', height: 96 }}>
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        width: ITEM, height: 72, transform: 'translate(-50%, -50%)',
        background: T.sandSoft, borderRadius: 14, pointerEvents: 'none',
      }} />
      <div ref={setRef} onScroll={onScroll} style={{
        position: 'relative', height: '100%', overflowX: 'auto', overflowY: 'hidden',
        scrollSnapType: 'x mandatory',
        paddingLeft: `calc(50% - ${ITEM/2}px)`,
        paddingRight: `calc(50% - ${ITEM/2}px)`,
        display: 'flex', alignItems: 'center',
      }}>
        {range.map(n => {
          const sel = n === value;
          const dist = Math.abs(n - value);
          return (
            <div key={n} style={{
              width: ITEM, flexShrink: 0, textAlign: 'center',
              scrollSnapAlign: 'center',
              fontFamily: T.serif,
              fontSize: sel ? 44 : 24,
              color: sel ? T.sand : (dist === 1 ? T.ink2 : T.ink3),
              transition: 'all 0.2s ease-out',
              lineHeight: 1,
            }}>{n}</div>
          );
        })}
      </div>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(to right, ${T.bg} 0%, transparent 18%, transparent 82%, ${T.bg} 100%)`,
      }} />
    </div>
  );
}

// ─── TIME PICKER (interactive scrollable wheel) ──────────
function TimePicker({ label, value, onChange }) {
  const [h, m] = value.split(':').map(Number);
  const [showSheet, setShowSheet] = React.useState(false);

  return (
    <>
      <button onClick={() => setShowSheet(true)} style={{
        flex: 1, background: T.card, borderRadius: 16, padding: 16,
        boxShadow: '0 1px 3px rgba(14,31,27,0.06)', border: 'none', cursor: 'pointer',
        textAlign: 'left', transition: 'transform 0.15s',
      }}>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>
          {label}
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
          marginTop: 6, lineHeight: 1, display: 'flex', alignItems: 'baseline', gap: 4,
        }}>
          {value}
          <svg width="10" height="10" viewBox="0 0 10 10" style={{ marginLeft: 4 }}>
            <path d="M2 4l3 3 3-3" stroke={T.ink3} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
      </button>
      {showSheet && (
        <TimeWheelSheet label={label} initial={value}
          onCancel={() => setShowSheet(false)}
          onConfirm={(v) => { onChange(v); setShowSheet(false); }} />
      )}
    </>
  );
}

function TimeWheelSheet({ label, initial, onCancel, onConfirm }) {
  const [h, m] = initial.split(':').map(Number);
  const [hour, setHour] = React.useState(h);
  const [min, setMin] = React.useState(m);
  const fmt = (n) => String(n).padStart(2, '0');

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 200, animation: 'fadeIn 0.18s ease-out',
    }}>
      <div onClick={onCancel} style={{
        position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.32)',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: T.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '14px 0 36px',
        animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 16px' }}>
          <button onClick={onCancel} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 6,
            fontFamily: T.sans, fontSize: 15, color: T.ink2,
          }}>Cancel</button>
          <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</div>
          <button onClick={() => onConfirm(`${fmt(hour)}:${fmt(min)}`)} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 6,
            fontFamily: T.sans, fontSize: 15, fontWeight: 600, color: T.sand,
          }}>Set</button>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0,
          padding: '8px 0 16px', position: 'relative',
        }}>
          {/* highlight band */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%',
            width: 180, height: 44, transform: 'translate(-50%, -50%)',
            background: T.sandSoft, borderRadius: 12, pointerEvents: 'none',
          }} />
          <NumberWheel value={hour} onChange={setHour} max={23} />
          <div style={{ fontFamily: T.serif, fontSize: 28, color: T.ink, padding: '0 12px', zIndex: 1 }}>:</div>
          <NumberWheel value={min} onChange={setMin} max={59} step={5} />
        </div>
      </div>
    </div>
  );
}

function NumberWheel({ value, onChange, max = 59, step = 1 }) {
  const ITEM_H = 44;
  const ref = React.useRef(null);
  const values = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i <= max; i += step) arr.push(i);
    return arr;
  }, [max, step]);
  const fmt = (n) => String(n).padStart(2, '0');

  React.useEffect(() => {
    if (!ref.current) return;
    const idx = values.indexOf(value);
    if (idx >= 0) ref.current.scrollTop = idx * ITEM_H;
  }, []);

  let scrollTimeout;
  const onScroll = () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (!ref.current) return;
      const idx = Math.round(ref.current.scrollTop / ITEM_H);
      const clamped = Math.max(0, Math.min(values.length - 1, idx));
      const newVal = values[clamped];
      if (newVal !== value) onChange(newVal);
      // snap
      ref.current.scrollTo({ top: clamped * ITEM_H, behavior: 'smooth' });
    }, 80);
  };

  return (
    <div ref={ref} onScroll={onScroll} style={{
      width: 70, height: ITEM_H * 3, overflow: 'auto', position: 'relative',
      scrollSnapType: 'y mandatory',
    }}>
      <div style={{ height: ITEM_H }} />
      {values.map((n, i) => {
        const sel = n === value;
        return (
          <div key={n} style={{
            height: ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: T.serif, fontSize: sel ? 30 : 22,
            color: sel ? T.ink : T.ink3, transition: 'all 0.15s',
            scrollSnapAlign: 'center',
          }}>{fmt(n)}</div>
        );
      })}
      <div style={{ height: ITEM_H }} />
    </div>
  );
}

function computeSleepHours(bed, wake) {
  const [bh, bm] = bed.split(':').map(Number);
  const [wh, wm] = wake.split(':').map(Number);
  let bMin = bh * 60 + bm, wMin = wh * 60 + wm;
  if (wMin < bMin) wMin += 24 * 60;
  const diff = wMin - bMin;
  return `~${Math.floor(diff / 60)}h ${diff % 60}m`;
}

// ─── STAR RATING ─────────────────────────────────────────
function StarRating({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <button key={i} onClick={() => onChange(i)} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 4,
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill={i <= value ? T.sand : T.div}>
            <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z"/>
          </svg>
        </button>
      ))}
    </div>
  );
}

// ─── CUSTOM SLIDER ───────────────────────────────────────
function CustomSlider({ value, onChange, leftLabel, rightLabel }) {
  const ref = React.useRef(null);
  const dragging = React.useRef(false);

  const update = (clientX) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const v = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onChange(v);
  };

  return (
    <div>
      <div ref={ref}
        onPointerDown={(e) => { dragging.current = true; update(e.clientX); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        style={{ position: 'relative', height: 40, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <div style={{ width: '100%', height: 6, background: T.div, borderRadius: 999 }}>
          <div style={{ width: `${value * 100}%`, height: '100%', background: T.sand, borderRadius: 999 }} />
        </div>
        <div style={{
          position: 'absolute', left: `${value * 100}%`, transform: 'translate(-50%, 0)',
          width: 24, height: 24, borderRadius: 999, background: T.sand,
          boxShadow: '0 2px 6px rgba(28,25,23,0.18)', border: '2px solid white',
        }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>{leftLabel}</span>
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>{rightLabel}</span>
      </div>
    </div>
  );
}

const stepperBtn = {
  width: 56, height: 56, borderRadius: 999, border: `1.5px solid ${T.div}`,
  background: T.card, cursor: 'pointer', fontSize: 28, color: T.ink2,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontFamily: T.sans, fontWeight: 300,
};

Object.assign(window, { Onboarding });
// HealthCubed — Sign-in flow with full error/edge/empty state handling

const DEMO_CREDS = { email: 'alex@healthcubed.app', password: 'hc1234' };
const DEMO_NEW  = { email: 'new@healthcubed.app',  password: 'hc1234' };

function SignInScreen({ onSignIn, onSignUp, onBack }) {
  const [view, setView] = React.useState('signin'); // 'signin' | 'forgot' | 'forgot-sent'
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPw, setShowPw] = React.useState(false);
  const [emailError, setEmailError] = React.useState('');
  const [formError, setFormError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  // Live email validation (only after first attempt or blur)
  const [emailTouched, setEmailTouched] = React.useState(false);
  React.useEffect(() => {
    if (!emailTouched) return;
    if (!email) setEmailError('');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setEmailError("That doesn't look like an email.");
    else setEmailError('');
  }, [email, emailTouched]);

  const canSubmit = email.length > 0 && password.length > 0 && !emailError;

  const handleSubmit = async () => {
    setEmailTouched(true);
    if (!canSubmit) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("That doesn't look like an email.");
      return;
    }
    setLoading(true);
    setFormError('');
    // Simulate network
    await new Promise(r => setTimeout(r, 1300));
    // Simulate network failure when email starts with "offline"
    if (email.toLowerCase().startsWith('offline')) {
      setLoading(false);
      setFormError("Can't reach our servers. Check your connection and try again.");
      return;
    }
    if (email.toLowerCase() === DEMO_CREDS.email && password === DEMO_CREDS.password) {
      setLoading(false);
      onSignIn({ name: 'Alex', email, isNew: false });
    } else if (email.toLowerCase() === DEMO_NEW.email && password === DEMO_NEW.password) {
      setLoading(false);
      onSignIn({ name: 'Jamie', email, isNew: true });
    } else {
      setLoading(false);
      if (email.toLowerCase() === DEMO_CREDS.email || email.toLowerCase() === DEMO_NEW.email) {
        setFormError("That password isn't right.");
      } else {
        setFormError("We couldn't find an account with that email.");
      }
    }
  };

  if (view === 'forgot') {
    return <ForgotPassword
      initialEmail={email}
      onBack={() => setView('signin')}
      onSent={(e) => { setEmail(e); setView('forgot-sent'); }} />;
  }
  if (view === 'forgot-sent') {
    return <ForgotSent email={email} onBack={() => setView('signin')} />;
  }

  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '8px 16px 0' }}>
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
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '32px 24px 0' }}>
        <h1 style={{
          fontFamily: T.serif, fontSize: 40, fontWeight: 400, color: T.ink,
          margin: 0, lineHeight: '46px', letterSpacing: -0.6,
        }}>Welcome back.</h1>
        <p style={{
          fontFamily: T.sans, fontSize: 14, color: T.ink2,
          margin: '12px 0 0', lineHeight: '22px',
        }}>Sign in to pick up where you left off.</p>

        {/* Demo hint */}
        <div style={{
          marginTop: 20, padding: '12px 14px', borderRadius: 12, background: T.sandSoft,
          fontFamily: T.sans, fontSize: 12, color: T.sand, lineHeight: '20px',
        }}>
          <div><strong>Returning user · </strong>{DEMO_CREDS.email} / {DEMO_CREDS.password}</div>
          <div style={{ marginTop: 6 }}><strong>New user (day 0) · </strong>{DEMO_NEW.email} / {DEMO_NEW.password}</div>
          <div style={{ marginTop: 6, color: T.ink2 }}>Tip: try "offline@…" to see error states.</div>
        </div>

        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Email">
            <input type="email" value={email}
              onChange={e => { setEmail(e.target.value); setFormError(''); }}
              onBlur={() => setEmailTouched(true)}
              placeholder="you@example.com"
              autoCapitalize="none" autoCorrect="off"
              style={inputStyle(emailError)} />
            {emailError && <InlineError>{emailError}</InlineError>}
          </Field>

          <Field label="Password">
            <div style={{ position: 'relative' }}>
              <input type={showPw ? 'text' : 'password'} value={password}
                onChange={e => { setPassword(e.target.value); setFormError(''); }}
                placeholder="••••••••"
                style={{ ...inputStyle(false), paddingRight: 50 }} />
              <button onClick={() => setShowPw(!showPw)} style={{
                position: 'absolute', right: 6, top: 6, width: 44, height: 44,
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <EyeIcon open={showPw} />
              </button>
            </div>
          </Field>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={() => setView('forgot')} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 6,
              fontFamily: T.sans, fontSize: 13, color: T.sand, fontWeight: 500,
            }}>Forgot password?</button>
          </div>

          {formError && (
            <div style={{
              padding: '12px 14px', borderRadius: 12,
              background: 'rgba(217,119,87,0.10)',
              display: 'flex', alignItems: 'center', gap: 10,
              animation: 'shake 0.4s',
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8" fill={T.clay}/>
                <path d="M9 4v6M9 13v.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <span style={{ fontFamily: T.sans, fontSize: 13, color: T.clay, fontWeight: 500 }}>
                {formError}
              </span>
            </div>
          )}
        </div>
      </div>

      <div style={{ padding: '16px 24px 24px' }}>
        <PrimaryButton onClick={handleSubmit} disabled={!canSubmit || loading}>
          {loading ? <Spinner /> : 'Sign in'}
        </PrimaryButton>
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3 }}>
            New to HealthCubed?{' '}
          </span>
          <button onClick={onSignUp} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: T.sans, fontSize: 13, color: T.sand, fontWeight: 600,
          }}>Create an account</button>
        </div>
      </div>
    </div>
  );
}

// ─── FORGOT PASSWORD ─────────────────────────────────────
function ForgotPassword({ initialEmail, onBack, onSent }) {
  const [email, setEmail] = React.useState(initialEmail || '');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSend = async () => {
    if (!validEmail) {
      setError("That doesn't look like an email.");
      return;
    }
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    onSent(email);
  };

  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '8px 16px 0' }}>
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
      </div>

      <div style={{ flex: 1, padding: '32px 24px 0' }}>
        <h1 style={{
          fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
          margin: 0, lineHeight: '42px', letterSpacing: -0.5,
        }}>Reset your password</h1>
        <p style={{
          fontFamily: T.sans, fontSize: 14, color: T.ink2,
          margin: '12px 0 0', lineHeight: '22px',
        }}>We'll send a reset link to your email.</p>

        <div style={{ marginTop: 28 }}>
          <Field label="Email">
            <input type="email" value={email}
              onChange={e => { setEmail(e.target.value); setError(''); }}
              placeholder="you@example.com"
              autoCapitalize="none" autoCorrect="off"
              style={inputStyle(!!error)} />
            {error && <InlineError>{error}</InlineError>}
          </Field>
        </div>
      </div>

      <div style={{ padding: '16px 24px 24px' }}>
        <PrimaryButton onClick={handleSend} disabled={!email || loading}>
          {loading ? <Spinner /> : 'Send reset link'}
        </PrimaryButton>
      </div>
    </div>
  );
}

function ForgotSent({ email, onBack }) {
  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 60 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '0 32px', textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 999, background: T.sandSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'haloPulse 1.6s ease-in-out infinite',
        }}>
          <svg width="38" height="32" viewBox="0 0 38 32" fill="none">
            <path d="M3 7l16 11 16-11M3 4h32a1 1 0 011 1v22a1 1 0 01-1 1H3a1 1 0 01-1-1V5a1 1 0 011-1z"
              stroke={T.sand} strokeWidth="2.2" fill="none" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 style={{
          fontFamily: T.serif, fontSize: 32, fontWeight: 400, color: T.ink,
          margin: '28px 0 0', lineHeight: '36px', letterSpacing: -0.5,
        }}>Check your inbox</h1>
        <p style={{
          fontFamily: T.sans, fontSize: 14, color: T.ink2,
          margin: '12px 0 0', lineHeight: '22px', maxWidth: 280,
        }}>
          We've sent a reset link to <strong style={{ color: T.ink }}>{email}</strong>.
          The link expires in 30 minutes.
        </p>
      </div>
      <div style={{ padding: '16px 24px 24px' }}>
        <PrimaryButton onClick={onBack}>Back to sign in</PrimaryButton>
      </div>
    </div>
  );
}

// ─── INPUT BUILDING BLOCKS ───────────────────────────────
function Field({ label, children }) {
  return (
    <div>
      <div style={{
        fontFamily: T.sans, fontSize: 11, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600,
        marginBottom: 8,
      }}>{label}</div>
      {children}
    </div>
  );
}

function inputStyle(hasError) {
  return {
    width: '100%', height: 56, border: 'none', borderRadius: 14,
    background: T.input, padding: '0 18px', boxSizing: 'border-box',
    fontFamily: T.sans, fontSize: 16, color: T.ink, outline: 'none',
    boxShadow: hasError ? `0 0 0 1.5px ${T.clay}` : 'none',
    transition: 'box-shadow 0.2s',
  };
}

function InlineError({ children }) {
  return (
    <div style={{
      marginTop: 8, fontFamily: T.sans, fontSize: 12, color: T.clay,
      display: 'flex', alignItems: 'center', gap: 4,
    }}>{children}</div>
  );
}

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
        <path d="M1 7c2-4 5-6 9-6s7 2 9 6c-2 4-5 6-9 6S3 11 1 7z" stroke={T.ink2} strokeWidth="1.4"/>
        <circle cx="10" cy="7" r="2.4" fill={T.ink2}/>
      </svg>
    );
  }
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
      <path d="M1 7c2-4 5-6 9-6s7 2 9 6c-2 4-5 6-9 6S3 11 1 7z" stroke={T.ink2} strokeWidth="1.4"/>
      <path d="M2 1l16 12" stroke={T.ink2} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function Spinner() {
  return (
    <span style={{
      display: 'inline-block', width: 18, height: 18, borderRadius: 999,
      border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff',
      animation: 'ringSpin 0.7s linear infinite',
    }} />
  );
}

Object.assign(window, { SignInScreen });
// HealthCubed — Home dashboard

// Multi-week dataset. weekOffset 0 = this week. Negative = past weeks.
const WEEK_THIS = [
  { d: 'M', label: 'Monday',    score: 72, bio: 74, nut: 65, soc: 70, insight: 'Long screen evening dipped HRV — wind-down helped recovery.' },
  { d: 'T', label: 'Tuesday',   score: 68, bio: 70, nut: 58, soc: 72, insight: 'Lighter lunch + a walk lifted afternoon energy.' },
  { d: 'W', label: 'Wednesday', score: 75, bio: 78, nut: 71, soc: 74, insight: 'Workout window aligned with peak HRV — great session.' },
  { d: 'T', label: 'Thursday',  score: 81, bio: 85, nut: 76, soc: 80, insight: 'Highest week so far. Sleep duration + social check-ins compounded.' },
  { d: 'F', label: 'Friday',    score: 70, bio: 72, nut: 64, soc: 73, insight: 'Slept late, kept the rhythm with hydration and steps.' },
  { d: 'S', label: 'Saturday',  score: 78, bio: 81, nut: 66, soc: 74, insight: 'Your HRV dipped after 11pm screen time. A 10-minute wind-down could add ~15 points by Friday.' },
  { d: 'S', label: 'Sunday',    score: null, bio: null, nut: null, soc: null, insight: null },
];
const WEEK_LAST = [
  { d: 'M', label: 'Monday',    score: 65, bio: 68, nut: 60, soc: 67, insight: 'Slow start to the week — sleep debt from the weekend was noticeable.' },
  { d: 'T', label: 'Tuesday',   score: 70, bio: 72, nut: 64, soc: 74, insight: 'Lighter day. Two meaningful check-ins boosted social.' },
  { d: 'W', label: 'Wednesday', score: 74, bio: 76, nut: 70, soc: 76, insight: 'Strong mid-week. Protein at lunch carried afternoon focus.' },
  { d: 'T', label: 'Thursday',  score: 69, bio: 70, nut: 68, soc: 69, insight: 'HR elevated from caffeine after 2pm — try cutting off earlier.' },
  { d: 'F', label: 'Friday',    score: 76, bio: 78, nut: 72, soc: 79, insight: 'Best Friday in a month. Walked over 12k steps.' },
  { d: 'S', label: 'Saturday',  score: 80, bio: 84, nut: 70, soc: 86, insight: 'Sleep was 8h12m — your recovery week pattern is paying off.' },
  { d: 'S', label: 'Sunday',    score: 73, bio: 74, nut: 67, soc: 78, insight: 'Steady close to the week. Hydration was on target all day.' },
];
const WEEK_2_AGO = [
  { d: 'M', label: 'Monday',    score: 62, bio: 64, nut: 58, soc: 65 },
  { d: 'T', label: 'Tuesday',   score: 66, bio: 70, nut: 60, soc: 68 },
  { d: 'W', label: 'Wednesday', score: 71, bio: 72, nut: 68, soc: 73 },
  { d: 'T', label: 'Thursday',  score: 75, bio: 78, nut: 70, soc: 77 },
  { d: 'F', label: 'Friday',    score: 68, bio: 70, nut: 64, soc: 71 },
  { d: 'S', label: 'Saturday',  score: 79, bio: 82, nut: 70, soc: 84 },
  { d: 'S', label: 'Sunday',    score: 72, bio: 74, nut: 66, soc: 76 },
].map(d => ({ ...d, insight: 'Sleep regularity was the strongest signal for this week.' }));

const WEEK_DATA = { 0: WEEK_THIS, '-1': WEEK_LAST, '-2': WEEK_2_AGO };
const WEEK_RANGES = { 0: 'This week', '-1': 'Last week', '-2': 'Jun 1 – Jun 7' };

// Flat day-by-day data for the horizontal date strip. TODAY_IDX = Sat Jun 14.
const DAY_DATA = [
  { wd:'Mon', d:26, mo:'May', score:73, bio:74, nut:67, soc:78, insight:'Steady pace — sleep and social both held up well.' },
  { wd:'Tue', d:27, mo:'May', score:68, bio:70, nut:62, soc:72, insight:'Lighter day, good hydration carried afternoon focus.' },
  { wd:'Wed', d:28, mo:'May', score:71, bio:74, nut:65, soc:74, insight:'Mid-week momentum building — steps hit 9k.' },
  { wd:'Thu', d:29, mo:'May', score:75, bio:78, nut:70, soc:77, insight:'Strong session, protein timing dialled in.' },
  { wd:'Fri', d:30, mo:'May', score:70, bio:72, nut:64, soc:74, insight:'Good close to May. Hydration on target.' },
  { wd:'Sat', d:31, mo:'May', score:76, bio:80, nut:68, soc:80, insight:'Long walk + family time boosted social score.' },
  { wd:'Sun', d: 1, mo:'Jun', score:72, bio:74, nut:66, soc:76, insight:'Rest day — steady across all pillars.' },
  { wd:'Mon', d: 2, mo:'Jun', score:62, bio:64, nut:58, soc:65, insight:'Slow start — sleep debt from the weekend was noticeable.' },
  { wd:'Tue', d: 3, mo:'Jun', score:66, bio:70, nut:60, soc:68, insight:'Lighter day. Two meaningful check-ins boosted social.' },
  { wd:'Wed', d: 4, mo:'Jun', score:71, bio:72, nut:68, soc:73, insight:'Strong mid-week. Protein at lunch carried afternoon focus.' },
  { wd:'Thu', d: 5, mo:'Jun', score:75, bio:78, nut:70, soc:77, insight:'HR elevated from caffeine after 2pm — try cutting off earlier.' },
  { wd:'Fri', d: 6, mo:'Jun', score:68, bio:70, nut:64, soc:71, insight:'Best Friday in a month. Walked over 12k steps.' },
  { wd:'Sat', d: 7, mo:'Jun', score:79, bio:82, nut:70, soc:84, insight:"Sleep was 8h 12m — your recovery week pattern is paying off." },
  { wd:'Sun', d: 8, mo:'Jun', score:73, bio:74, nut:67, soc:78, insight:'Steady close to the week. Hydration was on target all day.' },
  { wd:'Mon', d: 9, mo:'Jun', score:72, bio:74, nut:65, soc:70, insight:'Long screen evening dipped HRV — wind-down helped recovery.' },
  { wd:'Tue', d:10, mo:'Jun', score:68, bio:70, nut:58, soc:72, insight:'Lighter lunch + a walk lifted afternoon energy.' },
  { wd:'Wed', d:11, mo:'Jun', score:75, bio:78, nut:71, soc:74, insight:'Workout window aligned with peak HRV — great session.' },
  { wd:'Thu', d:12, mo:'Jun', score:81, bio:85, nut:76, soc:80, insight:'Highest week so far. Sleep duration + social check-ins compounded.' },
  { wd:'Fri', d:13, mo:'Jun', score:70, bio:72, nut:64, soc:73, insight:'Slept late, kept the rhythm with hydration and steps.' },
  { wd:'Sat', d:14, mo:'Jun', score:78, bio:81, nut:66, soc:74, insight:'Your HRV dipped after 11pm screen time. A 10-minute wind-down could add ~15 points by Friday.' },
  { wd:'Sun', d:15, mo:'Jun', score:null, bio:null, nut:null, soc:null, insight:null },
];
const TODAY_IDX = 19; // Sat Jun 14 — "today" in the demo

function HomeScreen({ user, openSheet, onAvatarTap }) {
  const [toast, setToast] = React.useState(null);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 1600); };
  const [insightOpen, setInsightOpen] = React.useState(false);
  const [scoreExplainOpen, setScoreExplainOpen] = React.useState(false);
  const [patternOpen, setPatternOpen] = React.useState(false);

  const [selectedDay, setSelectedDay] = React.useState(TODAY_IDX);
  const stripRef = React.useRef(null);
  const scrollTimer = React.useRef(null);

  // Scroll to today on mount (full-width per-item carousel).
  React.useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const el = stripRef.current;
      if (!el) return;
      el.scrollLeft = TODAY_IDX * el.clientWidth;
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Update selectedDay when scroll settles.
  const handleStripScroll = React.useCallback(() => {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const el = stripRef.current;
      if (!el) return;
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      setSelectedDay(Math.max(0, Math.min(TODAY_IDX, idx)));
    }, 80);
  }, []);

  const dayData = DAY_DATA[selectedDay] || DAY_DATA[TODAY_IDX];
  const isToday = selectedDay === TODAY_IDX;

  const score = dayData.score;
  const bio = dayData.bio, nut = dayData.nut, soc = dayData.soc;
  const hour = 9;
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const qualifier = score >= 85 ? 'Excellent' : score >= 70 ? 'Great' : score >= 55 ? 'Good' : score >= 40 ? 'Fair' : 'Needs attention';
  const qualifierColor = score >= 70 ? T.sage : score >= 55 ? T.sand : T.clay;

  return (
    <div style={{ height: '100%', position: 'relative' }}>
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 110, boxSizing: 'border-box' }}>
      {/* status bar zone */}
      <div style={{ height: 60 }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 24px 0' }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            {isToday ? greeting : `${dayData.wd}, ${dayData.mo} ${dayData.d}`}
          </div>
          <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 400, color: T.ink, marginTop: 6, lineHeight: '28px' }}>
            {isToday
              ? `${user?.name?.split(' ')[0] || 'friend'}.`
              : `${dayData.mo} ${dayData.d}'s recap.`}
          </div>
        </div>
      </div>

      {/* ── DATE STRIP — full-width carousel, one day per swipe ── */}
      {!user?.isNew && (
        <div style={{ overflow: 'hidden', marginTop: 6 }}>
          <div ref={stripRef} onScroll={handleStripScroll} style={{
            display: 'flex', overflowX: 'auto',
            scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
          }}>
            {DAY_DATA.filter(d => d.score != null).map((day, i) => {
              const isToday_ = i === TODAY_IDX;
              return (
                <div key={i} style={{
                  width: '100%', flexShrink: 0, scrollSnapAlign: 'start',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 10, padding: '12px 0 8px',
                }}>
                  <span style={{
                    fontFamily: T.sans, fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
                    textTransform: 'uppercase', color: isToday_ ? T.sand : T.ink3,
                  }}>
                    {isToday_ ? 'Today' : day.wd}
                  </span>
                  <span style={{
                    fontFamily: T.sans, fontSize: 26, fontWeight: 300, color: T.ink,
                    lineHeight: 1, letterSpacing: -0.5,
                  }}>
                    {day.d}
                  </span>
                  <span style={{
                    fontFamily: T.sans, fontSize: 13, color: T.ink3,
                  }}>
                    {day.mo}
                  </span>
                </div>
              );
            })}
          </div>
          {/* scroll hint dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 4, padding: '4px 0 2px' }}>
            {[-2,-1,0,1,2].map(offset => {
              const idx = selectedDay + offset;
              const active = offset === 0;
              if (idx < 0 || idx > TODAY_IDX) return <div key={offset} style={{ width: 4 }} />;
              return (
                <div key={offset} style={{
                  width: active ? 16 : 4, height: 4, borderRadius: 999,
                  background: active ? T.sand : T.div,
                  transition: 'all 0.2s',
                }} />
              );
            })}
          </div>
        </div>
      )}

      {user?.isNew ? (
        /* ── FIRST-RUN BODY ─────────────────────────── */
        <div style={{ padding: '24px 16px 0' }}>
          {/* pending score ring */}
          <Card style={{ padding: '28px 20px', display: 'flex', gap: 18, alignItems: 'center' }}>
            <div style={{ position: 'relative', width: 120, height: 120, flexShrink: 0 }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke={T.div} strokeWidth="7"
                  strokeDasharray="4 6" strokeLinecap="round" />
              </svg>
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontFamily: T.serif, fontSize: 13, color: T.ink3, textAlign: 'center', lineHeight: '16px', padding: '0 8px' }}>
                  Building your score
                </div>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: T.serif, fontSize: 20, fontWeight: 400, color: T.ink, lineHeight: '26px', letterSpacing: -0.3 }}>
                Your score appears after your first full day of logging.
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 8, lineHeight: '20px' }}>
                Log a workout, a meal, and an interaction to get started.
              </div>
            </div>
          </Card>

          {/* get-started cards */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600, marginBottom: 10 }}>
              Start here
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <GetStartedCard
                color={T.sage} num="1"
                title="Log a workout"
                body="Even a 10-minute walk counts. Track movement to build your Biometric score."
                cta="Log movement" onCta={() => {}} />
              <GetStartedCard
                color={T.sand} num="2"
                title="Log a meal"
                body="Describe what you ate — voice, photo, or search. Nutrition score starts here."
                cta="Log food" onCta={() => {}} />
              <GetStartedCard
                color={T.mist} num="3"
                title="Log an interaction"
                body="A call, a coffee, a message. Social health is tracked one moment at a time."
                cta="Log connection" onCta={() => {}} />
            </div>
          </div>

          {/* what to expect */}
          <div style={{
            marginTop: 20, padding: '16px 18px', borderRadius: 14, background: T.bg2,
          }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 8 }}>
              What to expect
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                'Your HealthCubed score is calculated each night.',
                'Insights appear after 3 days of data.',
                'Goals and trends unlock after your first week.',
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginTop: 2, flexShrink: 0 }}>
                    <circle cx="7" cy="7" r="6" fill={T.sandSoft} />
                    <path d="M4 7l2 2 4-4" stroke={T.sand} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, lineHeight: '20px' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: 24 }} />
        </div>
      ) : (
        /* ── RETURNING USER BODY ─────────────────────── */
        <>
          {/* hero score card */}
          <div style={{ padding: '20px 16px 0' }}>
            <Card style={{ padding: '22px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ position: 'relative', width: 148, height: 148, flexShrink: 0 }}>
                <ScoreRing size={148} stroke={7} bio={bio/100} nut={nut/100} soc={soc/100} />
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ fontFamily: T.serif, fontSize: 52, fontWeight: 400, color: T.ink, lineHeight: 1, letterSpacing: -1 }}>
                    {score}
                  </div>
                  <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 6, textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600 }}>
                    {isToday ? 'Today' : dayData.wd}
                  </div>
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>
                  Your score
                </div>
                <div style={{ fontFamily: T.serif, fontSize: 24, fontStyle: 'italic', fontWeight: 400, color: qualifierColor, marginTop: 2, marginBottom: 14, letterSpacing: -0.3 }}>
                  {qualifier}
                </div>
                <PillarRow name="Biometric" value={bio} color={T.sage} />
                <PillarRow name="Nutrition" value={nut} color={T.sand} />
                <PillarRow name="Social" value={soc} color={T.mist} />
                <button onClick={() => setScoreExplainOpen(true)} style={{
                  marginTop: 14, background: 'none', border: `1px solid ${T.div}`,
                  borderRadius: 20, padding: '5px 12px', cursor: 'pointer',
                  fontFamily: T.sans, fontSize: 11, color: T.ink2, fontWeight: 600,
                  letterSpacing: 0.3, display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="5" r="4.2" stroke={T.ink3} strokeWidth="1.2"/>
                    <path d="M5 4.5v3" stroke={T.ink3} strokeWidth="1.2" strokeLinecap="round"/>
                    <circle cx="5" cy="3" r="0.6" fill={T.ink3}/>
                  </svg>
                  How we got this
                </button>
              </div>
            </Card>
          </div>

          {/* pillar cards — horizontal scroll */}
          <div style={{ marginTop: 18 }}>
            <SectionHeader title="Today's pillars" />
            <div style={{
              display: 'flex', overflowX: 'auto', gap: 10, padding: '8px 16px 12px',
              scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none', msOverflowStyle: 'none',
              overscrollBehaviorX: 'contain', touchAction: 'pan-x',
            }}>
              <PillarCard tone={T.sage} name="Biometric" score={bio}
                stats={[['Sleep', '7h 24m'], ['Resting HR', '58 bpm'], ['HRV', '54 ms'], ['Steps', '6,842']]}
                spark={[60,62,65,71,68,75,81]} onClick={() => openSheet('biometric')} />
              <PillarCard tone={T.sand} name="Nutrition" score={nut}
                stats={[['Calories', '1,420 / 2,200'], ['Protein', '88 g'], ['Last meal', '1:20 pm'], ['Hydration', '6 / 8']]}
                spark={[55,72,60,68,55,71,66]} onClick={() => openSheet('nutrition')} />
              <PillarCard tone={T.mist} name="Social" score={soc}
                stats={[['Interactions', '3 today'], ['Quality', 'Strong'], ['Last logged', '11:40 am'], ['Streak', '6 days']]}
                spark={[40,48,55,62,68,72,74]} onClick={() => openSheet('social')} />
            </div>
          </div>

          {/* insight */}
          <div style={{ padding: '20px 16px 0' }}>
            <div style={{
              background: T.bg2, borderRadius: 16, padding: 18,
              display: 'flex', gap: 14, position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 999, background: T.sandSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                  <path d="M7 1.5C4.2 1.5 2 3.7 2 6.5c0 1.9 1 3.3 2 4.3.6.6.8 1.1.8 1.8v.4h4.4v-.4c0-.7.2-1.2.8-1.8 1-1 2-2.4 2-4.3 0-2.8-2.2-5-5-5z" stroke={T.sand} strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
                  <path d="M4.8 15h4.4M5.4 16.6h3.2" stroke={T.sand} strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.sans, fontSize: 11, color: T.sand, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
                  Today's insight
                </div>
                <div style={{ fontFamily: T.serif, fontSize: 17, color: T.ink, marginTop: 6, lineHeight: '24px', fontWeight: 400 }}>
                  {dayData.insight}
                </div>
                <button onClick={() => setInsightOpen(true)} style={{
                  marginTop: 10, background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  fontFamily: T.sans, fontSize: 13, color: T.sand, fontWeight: 600,
                }}>Learn more →</button>
              </div>
            </div>
          </div>

          {/* recommendations */}
          <div style={{ padding: '24px 16px 0' }}>
            <SectionHeader title="For today" subtitle="Three small moves that compound" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <RecCard tone={T.sage} label="Movement" title="A 20-min walk before lunch"
                body="Your steps are 32% below pace. A loop now lands the day on goal." cta="Log this" />
              <RecCard tone={T.mist} label="Sleep" title="Wind down by 10:45 tonight"
                body="Holding the bedtime adds ~8 points to tomorrow's score based on last week's pattern." cta="Set reminder" />
              <RecCard tone={T.sand} label="Social" title="Reach out to someone today"
                body="It's been 3 days since your last meaningful check-in. Even 5 minutes counts." cta="Log a moment" />
            </div>
          </div>

          <div style={{ height: 24 }} />
        </>
      )}
    </div>

      {/* insight modal — outside scroll so it overlays correctly */}
      {!user?.isNew && insightOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 120 }}>
          <div onClick={() => setInsightOpen(false)} style={{
            position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)',
          }} />
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: T.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24,
            padding: '12px 24px 36px',
            animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.sand, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700 }}>
              The data behind it
            </div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 400, color: T.ink, marginTop: 8, letterSpacing: -0.3, lineHeight: '30px' }}>
              Your HRV pattern is screen-sensitive.
            </div>
            <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink2, lineHeight: '22px', marginTop: 12 }}>
              Across the last 14 nights, on nights you logged screen activity past 11pm, your overnight HRV averaged <strong style={{ color: T.ink }}>42ms</strong> — about 22% lower than nights without late screens.
            </p>
            <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink2, lineHeight: '22px', marginTop: 10 }}>
              A 10-minute wind-down (no screens, light stretching, low light) has consistently raised next-morning readiness by 12–18 points in your data.
            </p>
            <div style={{ marginTop: 18 }}>
              <PrimaryButton onClick={() => { setInsightOpen(false); showToast('Reminder set for 10:50 pm'); }}>
                Set a 10:50pm wind-down
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* score explain modal */}
      {!user?.isNew && scoreExplainOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 120 }}>
          <div onClick={() => setScoreExplainOpen(false)} style={{
            position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)',
          }} />
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: T.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24,
            padding: '12px 24px 40px', maxHeight: '82%', display: 'flex', flexDirection: 'column',
            animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14, flexShrink: 0 }}>
              <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700, marginBottom: 8 }}>
                How we got this
              </div>
              <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink, letterSpacing: -0.4, lineHeight: '32px', marginBottom: 16 }}>
                Your score is a weighted average of three pillars.
              </div>

              {/* formula */}
              <div style={{ background: T.bg2, borderRadius: 14, padding: '14px 16px', marginBottom: 18 }}>
                <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>
                  Formula
                </div>
                <div style={{ fontFamily: T.mono, fontSize: 13, color: T.ink, lineHeight: '22px' }}>
                  <div>score = bio × <span style={{ color: T.sage, fontWeight: 700 }}>40%</span></div>
                  <div style={{ paddingLeft: 16 }}>+ nut × <span style={{ color: T.sand, fontWeight: 700 }}>35%</span></div>
                  <div style={{ paddingLeft: 16 }}>+ soc × <span style={{ color: T.mist, fontWeight: 700 }}>25%</span></div>
                </div>
              </div>

              {/* your inputs */}
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>
                Your inputs today
              </div>
              {[
                { label: 'Biometric', value: bio, weight: 0.4, color: T.sage,
                  drivers: ['Sleep 7h 24m (+8 vs avg)', 'Resting HR 58 bpm', 'HRV 54ms', 'Steps 6,842'] },
                { label: 'Nutrition', value: nut, weight: 0.35, color: T.sand,
                  drivers: ['Calories 1,420 / 2,200', 'Protein 88g / 120g goal', 'Hydration 6 of 8 glasses'] },
                { label: 'Social', value: soc, weight: 0.25, color: T.mist,
                  drivers: ['3 interactions logged', 'Meaningful quality rating', '6-day streak active'] },
              ].map(({ label, value, weight, color, drivers }) => {
                const contribution = Math.round(value * weight);
                return (
                  <div key={label} style={{
                    background: T.card, borderRadius: 14, padding: '14px 16px', marginBottom: 10,
                    boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 999, background: color }} />
                        <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: T.ink }}>{label}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                        <span style={{ fontFamily: T.mono, fontSize: 16, fontWeight: 700, color }}>{value}</span>
                        <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>× {Math.round(weight*100)}% = <strong style={{ color: T.ink }}>{contribution}</strong></span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      {drivers.map((d, i) => (
                        <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginTop: 2, flexShrink: 0 }}>
                            <circle cx="6" cy="6" r="5" fill={color} opacity="0.15"/>
                            <path d="M3.5 6l2 2 3-3" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, lineHeight: '18px' }}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* total */}
              <div style={{
                background: T.sandSoft, borderRadius: 14, padding: '14px 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4,
              }}>
                <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>
                  {Math.round(bio * 0.4)} + {Math.round(nut * 0.35)} + {Math.round(soc * 0.25)} =
                </div>
                <div style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 400, color: T.ink, letterSpacing: -0.8 }}>
                  {score}
                </div>
              </div>
              <div style={{ height: 8 }} />
            </div>
          </div>
        </div>
      )}

      {/* pattern explain modal */}
      {!user?.isNew && patternOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 120 }}>
          <div onClick={() => setPatternOpen(false)} style={{
            position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)',
          }} />
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: T.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24,
            padding: '12px 24px 40px',
            animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.sand, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700 }}>
              Why this pattern?
            </div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 400, color: T.ink, marginTop: 8, letterSpacing: -0.3, lineHeight: '30px' }}>
              Late screens suppress your recovery window.
            </div>
            <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink2, lineHeight: '22px', marginTop: 12 }}>
              We surfaced this because it's the single strongest predictor of next-day score drops in your personal data — stronger than sleep duration, alcohol, or exercise timing.
            </p>
            <div style={{ background: T.bg2, borderRadius: 12, padding: '12px 14px', marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['Nights with late screens', '42ms avg HRV', T.clay],
                ['Nights without late screens', '54ms avg HRV', T.sage],
                ['Difference', '22% lower recovery', T.sand],
              ].map(([label, val, color]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2 }}>{label}</span>
                  <span style={{ fontFamily: T.mono, fontSize: 12, fontWeight: 700, color }}>{val}</span>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3, lineHeight: '20px', marginTop: 12 }}>
              Based on 14 days of correlated sleep + HRV data. Pattern confidence: <strong style={{ color: T.ink }}>high</strong>.
            </p>
            <div style={{ marginTop: 16 }}>
              <PrimaryButton onClick={() => { setPatternOpen(false); showToast('Reminder set for 10:50 pm'); }}>
                Set a wind-down reminder
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}

function GetStartedCard({ color, num, title, body }) {
  return (
    <div style={{
      background: T.card, borderRadius: 16, padding: '16px 16px',
      boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{
          width: 22, height: 22, borderRadius: 999, background: color,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: '#fff' }}>{num}</span>
        </div>
        <div style={{ fontFamily: T.serif, fontSize: 15, fontWeight: 400, color: T.ink }}>
          {title}
        </div>
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, lineHeight: '19px', paddingLeft: 32 }}>
        {body}
      </div>
    </div>
  );
}

// ─── small sub-components ────────────────────────────────
function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ padding: '0 20px 6px' }}>
      <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

function PillarRow({ name, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
      <span style={{
        width: 8, height: 8, borderRadius: 999, background: color, flexShrink: 0,
      }} />
      <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, flex: 1 }}>{name}</span>
      <div style={{ width: 48, height: 4, background: T.div, borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, transition: 'width 0.6s ease-out' }} />
      </div>
      <span style={{ fontFamily: T.mono, fontSize: 11, color: T.ink, minWidth: 24, textAlign: 'right' }}>
        {value}
      </span>
    </div>
  );
}

function PillarCard({ tone, name, score, stats, spark, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 220, flexShrink: 0, scrollSnapAlign: 'start',
      background: T.card, borderRadius: 16, padding: '14px 16px',
      boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
      border: 'none', cursor: 'pointer', textAlign: 'left',
      display: 'flex', gap: 14, alignItems: 'center',
    }}>
      {/* left: score + name + cta */}
      <div style={{ flexShrink: 0, width: 80, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: tone, flexShrink: 0 }} />
          <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink2, fontWeight: 600, letterSpacing: 0.2 }}>{name}</span>
        </div>
        <span style={{ fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink, lineHeight: 1, letterSpacing: -0.5 }}>
          {score}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 4 }}>
          <span style={{ fontFamily: T.sans, fontSize: 10, color: tone, letterSpacing: 0.2, fontWeight: 600 }}>Details</span>
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M2 1.5l2.5 2.5-2.5 2.5" stroke={tone} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      {/* right: sparkline + stats */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Sparkline values={spark} color={tone} h={28} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 8px' }}>
          {stats.map(([k, v]) => (
            <div key={k} style={{ minWidth: 0, overflow: 'hidden' }}>
              <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{k}</div>
              <div style={{ fontFamily: T.mono, fontSize: 10, color: T.ink, marginTop: 1, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </button>
  );
}

function Sparkline({ values, color, h = 32, interactive = false, unit = '' }) {
  const [sel, setSel] = React.useState(null);
  if (!values || values.length === 0) return null;
  const viewW = 200;
  const min = Math.min(...values), max = Math.max(...values);
  const range = max - min || 1;
  const gradId = `sg-${color.replace(/[^A-Za-z0-9]/g, '')}`;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * viewW;
    const y = h - ((v - min) / range) * (h - 8) - 4;
    return [x, y, v];
  });
  const linePath = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const areaPath = `${linePath} L${viewW},${h} L0,${h} Z`;
  const last = pts[pts.length - 1];
  const selPt = sel !== null ? pts[sel] : null;

  const handleSvgClick = (e) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * viewW;
    let closest = 0, minDist = Infinity;
    pts.forEach((p, i) => {
      const d = Math.abs(p[0] - x);
      if (d < minDist) { minDist = d; closest = i; }
    });
    setSel(sel === closest ? null : closest);
  };

  return (
    <div style={{ position: 'relative' }}>
      {selPt && (
        <div style={{
          position: 'absolute', top: -28, left: `${(selPt[0] / viewW) * 100}%`,
          transform: 'translateX(-50%)', background: color, color: '#fff',
          borderRadius: 6, padding: '3px 7px', fontFamily: 'JetBrains Mono, monospace',
          fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 1,
        }}>
          {typeof selPt[2] === 'number' ? (Number.isInteger(selPt[2]) ? selPt[2] : selPt[2].toFixed(1)) : selPt[2]}{unit ? ` ${unit}` : ''}
        </div>
      )}
      <svg width="100%" height={h} viewBox={`0 0 ${viewW} ${h}`}
        preserveAspectRatio="none" style={{ display: 'block', width: '100%', cursor: interactive ? 'pointer' : 'default' }}
        onClick={handleSvgClick}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {interactive && pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={sel === i ? 4 : 2.5}
            fill={sel === i ? '#fff' : color} stroke={sel === i ? color : 'none'} strokeWidth="2" />
        ))}
        {!interactive && pts.length <= 10 && pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill={color} />
        ))}
        {!interactive && pts.length > 10 && <circle cx={last[0]} cy={last[1]} r="3.5" fill={color}/>}
      </svg>
    </div>
  );
}

function Avatar({ name, size = 38 }) {
  const initials = (name || 'You').split(' ').slice(0, 2).map(s => s[0]).join('').toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, background: T.sand,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: '#fff',
    }}>{initials}</div>
  );
}

function RecCard({ tone, label, title, body, cta }) {
  const [done, setDone] = React.useState(false);
  return (
    <div style={{
      background: T.card, borderRadius: 16, padding: 16,
      boxShadow: '0 1px 3px rgba(14,31,27,0.06)',
      display: 'flex', gap: 14, alignItems: 'flex-start',
      opacity: done ? 0.55 : 1, transition: 'opacity 0.25s',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 12, flexShrink: 0,
        background: `${tone}1F`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: 999, background: tone }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: T.sans, fontSize: 10, color: tone, textTransform: 'uppercase',
          letterSpacing: 1, fontWeight: 700,
        }}>{label}</div>
        <div style={{
          fontFamily: T.serif, fontSize: 17, color: T.ink, marginTop: 4, lineHeight: '24px',
          textDecoration: done ? 'line-through' : 'none', textDecorationColor: T.ink3,
        }}>{title}</div>
        <div style={{
          fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 6, lineHeight: '20px',
        }}>{body}</div>
        <button onClick={() => setDone(!done)} style={{
          marginTop: 10, padding: '7px 12px', borderRadius: 999, border: 'none',
          background: done ? T.bg2 : T.sandSoft, color: done ? T.ink3 : T.sand,
          fontFamily: T.sans, fontSize: 12, fontWeight: 600, cursor: 'pointer',
          transition: 'all 0.2s',
        }}>{done ? 'Done' : cta}</button>
      </div>
    </div>
  );
}

function WeekNavBtn({ dir, disabled, onClick }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: 32, height: 32, borderRadius: 999, border: 'none',
      background: disabled ? 'transparent' : T.card,
      cursor: disabled ? 'default' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: disabled ? 'none' : '0 1px 3px rgba(14,31,27,0.08)',
      opacity: disabled ? 0.3 : 1, transition: 'opacity 0.18s',
    }}>
      <svg width="8" height="12" viewBox="0 0 8 12" fill="none"
        style={{ transform: dir === 'next' ? 'scaleX(-1)' : 'none' }}>
        <path d="M6 1L1.2 6 6 11" stroke={T.ink2} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

Object.assign(window, { HomeScreen, SectionHeader, PillarRow, PillarCard, Sparkline, Avatar, WeekNavBtn });
// HealthCubed — Log screen (Movement / Nutrition / Social)

function LogScreen({ user, openSheet }) {
  const [tab, setTab] = React.useState('nutrition');
  const [toast, setToast] = React.useState(null);
  const isNew = user?.isNew;
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 1800);
  };

  const logStripRef = React.useRef(null);
  const logScrollTimer = React.useRef(null);
  const [logDay, setLogDay] = React.useState(TODAY_IDX);
  const [detailWorkout, setDetailWorkout] = React.useState(null);
  const [calOpen, setCalOpen] = React.useState(false);

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const el = logStripRef.current;
      if (!el) return;
      el.scrollLeft = TODAY_IDX * el.clientWidth;
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleLogScroll = React.useCallback(() => {
    clearTimeout(logScrollTimer.current);
    logScrollTimer.current = setTimeout(() => {
      const el = logStripRef.current;
      if (!el) return;
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      setLogDay(Math.max(0, Math.min(TODAY_IDX, idx)));
    }, 80);
  }, []);

  return (
    <div style={{ height: '100%', position: 'relative' }}>
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 110, boxSizing: 'border-box' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '8px 20px 0', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h1 style={{
          fontFamily: T.serif, fontSize: 30, fontWeight: 500, color: T.ink,
          margin: 0, lineHeight: '34px', letterSpacing: -0.5,
        }}>Log</h1>
        <button onClick={() => setCalOpen(true)} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: T.ink2,
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: T.sans, fontSize: 11, fontWeight: 600,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="2" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M4 1v2M10 1v2M1 6h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          Calendar
        </button>
      </div>

      {/* date strip */}
      <div style={{ overflow: 'hidden', marginTop: 6 }}>
        <div ref={logStripRef} onScroll={handleLogScroll} style={{
          display: 'flex', overflowX: 'auto',
          scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}>
          {DAY_DATA.filter(d => d.score != null).map((day, i) => {
            const isToday_ = i === TODAY_IDX;
            return (
              <div key={i} style={{
                width: '100%', flexShrink: 0, scrollSnapAlign: 'start',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: 10, padding: '10px 0 6px',
              }}>
                <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
                  textTransform: 'uppercase', color: isToday_ ? T.sand : T.ink3 }}>
                  {isToday_ ? 'Today' : day.wd}
                </span>
                <span style={{ fontFamily: T.sans, fontSize: 26, fontWeight: 300, color: T.ink,
                  lineHeight: 1, letterSpacing: -0.5 }}>
                  {day.d}
                </span>
                <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3 }}>
                  {day.mo}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, padding: '4px 0 8px' }}>
          {[-2,-1,0,1,2].map(offset => {
            const idx = logDay + offset;
            const active = offset === 0;
            if (idx < 0 || idx > TODAY_IDX) return <div key={offset} style={{ width: 4 }} />;
            return (
              <div key={offset} style={{
                width: active ? 16 : 4, height: 4, borderRadius: 999,
                background: active ? T.sand : T.div, transition: 'all 0.2s',
              }} />
            );
          })}
        </div>
      </div>

      <div style={{ padding: '4px 20px 0' }}>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3,
          display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M2 5.5L4.5 8 9 2.5" stroke={T.sage} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Everything you log here updates your Goals automatically.
        </div>
      </div>
      <div style={{ padding: '12px 16px 0' }}>
        <SegmentedControl value={tab} onChange={setTab} options={[
          { value: 'movement', label: 'Movement' },
          { value: 'nutrition', label: 'Nutrition' },
          { value: 'social', label: 'Social' },
        ]} />
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        {tab === 'movement' && <MovementTab openSheet={openSheet} showToast={showToast} isNew={isNew} onWorkoutTap={setDetailWorkout} />}
        {tab === 'nutrition' && <NutritionTab openSheet={openSheet} showToast={showToast} isNew={isNew} />}
        {tab === 'social' && <SocialTab openSheet={openSheet} showToast={showToast} isNew={isNew} />}
      </div>
    </div>
    {toast && <Toast message={toast.msg} type={toast.type} bottom={120} />}
    {detailWorkout && (
      <div style={{ position: 'absolute', inset: 0, zIndex: 25, background: 'rgba(14,31,27,0.35)', display: 'flex', alignItems: 'flex-end' }}
        onClick={() => setDetailWorkout(null)}>
        <div onClick={e => e.stopPropagation()} style={{
          background: T.bg, borderRadius: '24px 24px 0 0', width: '100%',
          maxHeight: '90%', overflowY: 'auto', boxSizing: 'border-box',
          animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          paddingBottom: 40,
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 2px' }}>
            <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
          </div>
          <WorkoutDetailView workout={detailWorkout} onBack={() => setDetailWorkout(null)} />
        </div>
      </div>
    )}
    {calOpen && (
      <div style={{ position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(14,31,27,0.3)', display: 'flex', alignItems: 'flex-end' }}
        onClick={() => setCalOpen(false)}>
        <div onClick={e => e.stopPropagation()} style={{
          background: T.bg, borderRadius: '24px 24px 0 0', padding: '12px 20px 100px',
          width: '100%', boxSizing: 'border-box', animation: 'slideUp 0.25s ease-out',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <div style={{ width: 28, height: 4, borderRadius: 999, background: T.div }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontFamily: T.serif, fontSize: 20, color: T.ink }}>June 2026</div>
            <button onClick={() => setCalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: T.ink2, fontFamily: T.sans, fontSize: 18 }}>×</button>
          </div>
          {/* weekday headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 6 }}>
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontFamily: T.sans, fontSize: 10, color: T.ink3, fontWeight: 600, padding: '4px 0' }}>{d}</div>
            ))}
          </div>
          {/* calendar grid — 4 weeks, Jun 2026 starts Sunday June 1 */}
          {(() => {
            const cells = [];
            for (let i = 0; i < 7; i++) cells.push(null); // padding: Jun 1 is Mon so 1 empty
            // Actually June 1, 2026 is a Monday (day 1 of week), Sunday=0
            // Let me just compute offset: Jun 1 = Monday = index 1
            cells.splice(0, cells.length); // reset
            const offset = 1; // Monday
            for (let i = 0; i < offset; i++) cells.push(null);
            for (let d = 1; d <= 30; d++) cells.push(d);
            const today = 14; // Jun 14 based on DAY_DATA
            const rows = [];
            for (let r = 0; r < Math.ceil(cells.length / 7); r++) {
              rows.push(cells.slice(r*7, r*7+7));
            }
            return rows.map((row, ri) => (
              <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 4 }}>
                {row.map((d, ci) => {
                  const dayData = d ? DAY_DATA.find(dd => dd.d === d && dd.mo === 'Jun') : null;
                  const isToday = d === today;
                  const hasDot = dayData && dayData.score != null;
                  return (
                    <button key={ci} onClick={() => {
                      if (!dayData) return;
                      const idx = DAY_DATA.indexOf(dayData);
                      if (idx >= 0) {
                        setLogDay(idx);
                        if (logStripRef.current) {
                          logStripRef.current.scrollLeft = idx * logStripRef.current.clientWidth;
                        }
                      }
                      setCalOpen(false);
                    }} style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                      padding: '6px 2px', borderRadius: 10, border: 'none', cursor: d ? 'pointer' : 'default',
                      background: isToday ? T.sand : 'transparent',
                    }}>
                      <span style={{
                        fontFamily: T.sans, fontSize: 13, fontWeight: isToday ? 600 : 400,
                        color: isToday ? '#fff' : d ? T.ink : 'transparent',
                      }}>{d || ''}</span>
                      {hasDot && (
                        <div style={{ width: 4, height: 4, borderRadius: 999, background: isToday ? 'rgba(255,255,255,0.7)' : T.sand }} />
                      )}
                    </button>
                  );
                })}
              </div>
            ));
          })()}
        </div>
      </div>
    )}
    </div>
  );
}

// ─── WORKOUT DETAIL ──────────────────────────────────────
function WorkoutDetailView({ workout: w, onBack }) {
  const typeColors = { Run: T.sage, Lift: T.sand, Cycle: T.mist, Swim: '#5BA4C8', Yoga: T.clay };
  const accent = typeColors[w.type] || T.sand;
  return (
    <div style={{ padding: '0 0 40px' }}>
      {/* nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '20px 20px 4px' }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 6px 4px 0', color: T.ink2, display: 'flex' }}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
            <path d="M8 1L2 8l6 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3, fontWeight: 500 }}>Movement</span>
      </div>

      {/* hero */}
      <div style={{ padding: '12px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 18, background: `${accent}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {w.hasPhoto ? (
              <svg width="22" height="18" viewBox="0 0 34 28" fill="none">
                <rect x="1" y="5" width="32" height="22" rx="3" stroke={accent} strokeWidth="1.8" fill="none"/>
                <circle cx="17" cy="15" r="6" stroke={accent} strokeWidth="1.8" fill="none"/>
              </svg>
            ) : (
              <div style={{ width: 16, height: 16, borderRadius: 999, background: accent }} />
            )}
          </div>
          <div>
            <div style={{ fontFamily: T.serif, fontSize: 28, color: T.ink, letterSpacing: -0.5, lineHeight: 1.1 }}>
              {w.name || w.type}
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 3 }}>{w.time}</div>
          </div>
        </div>

        {/* stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: w.intensity ? '1fr 1fr 1fr' : '1fr 1fr', gap: 10, marginBottom: 20 }}>
          <div style={{ background: T.card, borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
            <div style={{ fontFamily: T.mono, fontSize: 22, fontWeight: 600, color: accent, lineHeight: 1 }}>{w.duration}</div>
            <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.6 }}>min</div>
          </div>
          {w.intensity && (
            <div style={{ background: T.card, borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
              <div style={{ fontFamily: T.mono, fontSize: 22, fontWeight: 600, color: T.ink, lineHeight: 1 }}>{w.intensity}<span style={{ fontSize: 14, color: T.ink3 }}>/5</span></div>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.6 }}>intensity</div>
            </div>
          )}
          {w.exercises && (
            <div style={{ background: T.card, borderRadius: 14, padding: '12px 14px', boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
              <div style={{ fontFamily: T.mono, fontSize: 22, fontWeight: 600, color: T.ink, lineHeight: 1 }}>{w.exercises.length}</div>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.6 }}>exercises</div>
            </div>
          )}
        </div>

        {/* exercise list for Lift/Custom */}
        {w.exercises && w.exercises.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>Exercises</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {w.exercises.map((ex, i) => (
                <div key={i} style={{ background: T.card, borderRadius: 14, padding: '12px 16px', boxShadow: '0 1px 3px rgba(28,25,23,0.05)' }}>
                  <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink, marginBottom: 10 }}>{ex.name}</div>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {[['Sets', ex.sets], ['Reps', ex.reps], [`${ex.weight}kg`, 'Weight']].map(([val, lbl]) => (
                      <div key={lbl}>
                        <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 600, color: accent, lineHeight: 1 }}>{val}</div>
                        <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 3, textTransform: 'uppercase', letterSpacing: 0.5 }}>{lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* notes */}
        {w.notes ? (
          <div style={{ background: T.bg2, borderRadius: 14, padding: '12px 16px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Notes</div>
            <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink2, lineHeight: '21px' }}>{w.notes}</div>
          </div>
        ) : (
          <div style={{ background: T.bg2, borderRadius: 14, padding: '12px 16px' }}>
            <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3 }}>No notes logged.</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MOVEMENT ────────────────────────────────────────────
function MovementTab({ openSheet, showToast, isNew, onWorkoutTap }) {
  const [workouts, setWorkouts] = React.useState(isNew ? [] : [
    { id: 1, type: 'Run', duration: 32, intensity: 4, notes: '', time: '7:14 am', hasPhoto: false },
    { id: 2, type: 'Yoga', duration: 22, intensity: 2, notes: 'Morning flow', time: '12:30 pm', hasPhoto: false },
  ]);

  // wire up AddWorkoutSheet callback
  React.useEffect(() => {
    window.__addWorkout = (w) => {
      setWorkouts(ws => [...ws, { ...w, id: Date.now() }]);
      showToast && showToast('Workout saved');
    };
    return () => { window.__addWorkout = null; };
  }, [showToast]);

  const openAddWorkout = () => openSheet && openSheet('addWorkout');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* stats or empty state */}
      {workouts.length === 0 || isNew ? (
        <div style={{ padding: '20px 18px', borderRadius: 16, background: T.bg2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke={T.sage} strokeWidth="1.5" strokeDasharray="4 6" />
            <circle cx="24" cy="24" r="10" stroke={T.sage} strokeWidth="1.5" />
          </svg>
          <div>
            <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>No workouts logged yet</div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 4, lineHeight: '18px' }}>
              Tap + to add your first workout. Even a 10-minute walk counts.
            </div>
          </div>
          <button onClick={openAddWorkout} style={{
            padding: '10px 24px', borderRadius: 999, border: 'none', cursor: 'pointer',
            background: T.sand, color: '#fff', fontFamily: T.sans, fontSize: 14, fontWeight: 600,
          }}>+ Add workout</button>
        </div>
      ) : (
        <Card style={{ display: 'flex', gap: 8 }}>
          <Stat label="Steps" value="6,842" sub="of 10k" />
          <Divider />
          <Stat label="Active min" value="42" sub="goal 60" />
          <Divider />
          <Stat label="kCal burned" value="412" />
        </Card>
      )}

      {/* workout cards */}
      {workouts.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px', marginBottom: 8 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
              Today's workouts
            </div>
            <button onClick={openAddWorkout} style={{
              width: 32, height: 32, borderRadius: 999, border: 'none', cursor: 'pointer',
              background: T.sand, color: '#fff', fontSize: 20, fontWeight: 300,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(31,92,77,0.28)',
            }}>+</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {workouts.map(w => <WorkoutCard key={w.id} workout={w} onClick={() => onWorkoutTap && onWorkoutTap(w)} />)}
          </div>
        </div>
      )}

      {/* Apple Health section */}
      {!isNew && (
        <div>
          <SectionHeader title="From Apple Health" subtitle="Auto-detected today" />
          <Card style={{ padding: 0 }}>
            <SyncedRow name="Morning run" duration="32 min" time="7:14 am" />
            <SyncedRow name="Yoga session" duration="22 min" time="12:30 pm" isLast />
          </Card>
        </div>
      )}
    </div>
  );
}

function WorkoutCard({ workout: w, onClick }) {
  const typeColors = { Run: T.sage, Lift: T.sand, Cycle: T.mist, Swim: '#5BA4C8', Yoga: T.clay, Custom: T.mist };
  const accent = typeColors[w.type] || T.sand;
  return (
    <div onClick={onClick} style={{ background: T.card, borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(28,25,23,0.06)', cursor: onClick ? 'pointer' : 'default' }}>
      <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        {w.hasPhoto ? (
          <div style={{
            width: 48, height: 48, borderRadius: 10, flexShrink: 0,
            background: `linear-gradient(135deg, ${accent}99, ${T.sage}77)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="14" viewBox="0 0 34 28" fill="none">
              <rect x="1" y="5" width="32" height="22" rx="3" stroke="#fff" strokeWidth="1.8" fill="none"/>
              <circle cx="17" cy="15" r="6" stroke="#fff" strokeWidth="1.8" fill="none"/>
            </svg>
          </div>
        ) : (
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: `${accent}22`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: accent }} />
          </div>
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>
            {w.name || w.type}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2 }}>
            {w.duration} min · {w.time}
            {w.intensity && ` · intensity ${w.intensity}/5`}
          </div>
          {w.exercises && (
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2 }}>
              {w.exercises.map(e => `${e.name}: ${e.sets}×${e.reps} @ ${e.weight}kg`).join(' · ')}
            </div>
          )}
        </div>
        {!w.exercises && w.intensity && (
          <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ width: 5, height: 5, borderRadius: 999, background: i <= w.intensity ? accent : T.div }} />
            ))}
          </div>
        )}
        {onClick && (
          <svg width="6" height="10" viewBox="0 0 6 10" fill="none" style={{ flexShrink: 0, marginLeft: 2 }}>
            <path d="M1 1l4 4-4 4" stroke={T.ink3} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </div>
  );
}

// ─── NUTRITION ───────────────────────────────────────────
const SEED_MEALS = [
  { id: 1, name: 'Scrambled eggs', cal: 240, macro: '18p · 2c · 16f', time: '7:30 am', ts: 730 },
  { id: 2, name: 'Whole wheat toast', cal: 110, macro: '4p · 22c · 1f', time: '7:32 am', ts: 732 },
  { id: 3, name: 'Grain bowl', cal: 580, macro: '28p · 64c · 22f', time: '1:20 pm', ts: 1320 },
  { id: 4, name: 'Sparkling water', cal: 0, macro: '0p · 0c · 0f', time: '1:21 pm', ts: 1321 },
  { id: 5, name: 'Greek yogurt', cal: 120, macro: '12p · 9c · 4f', time: '3:10 pm', ts: 1510 },
];

function NutritionTab({ openSheet, showToast, isNew }) {
  const [meals, setMeals] = React.useState(isNew ? [] : SEED_MEALS);
  const [filter, setFilter] = React.useState('all'); // 'all' | 'high-protein' | 'low-cal'
  const [sortAsc, setSortAsc] = React.useState(true);

  const consumed = meals.reduce((s, m) => s + m.cal, 0);
  const goal = 2200;
  const ratio = consumed / goal;

  const filtered = meals
    .filter(m => {
      if (filter === 'high-protein') return (m.macro || '').includes('p') && parseInt(m.macro) >= 15;
      if (filter === 'low-cal') return m.cal < 200;
      return true;
    })
    .sort((a, b) => sortAsc ? a.ts - b.ts : b.ts - a.ts);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* summary card */}
      {meals.length === 0 ? (
        <div style={{ padding: '20px 18px', borderRadius: 16, background: T.bg2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke={T.sand} strokeWidth="1.5" strokeDasharray="4 5" />
            <path d="M20 12v8l5 2.5" stroke={T.sand} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div>
            <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>No meals logged yet</div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 4 }}>
              Tap + to log your first meal. Totals appear once you add something.
            </div>
          </div>
          <button onClick={() => openSheet && openSheet('addFood')} style={{
            padding: '10px 24px', borderRadius: 999, border: 'none', cursor: 'pointer',
            background: T.sand, color: '#fff', fontFamily: T.sans, fontSize: 14, fontWeight: 600,
          }}>+ Log a meal</button>
        </div>
      ) : (
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative', width: 88, height: 88 }}>
              <svg width="88" height="88" viewBox="0 0 88 88">
                <circle cx="44" cy="44" r="38" fill="none" stroke={T.div} strokeWidth="7"/>
                <circle cx="44" cy="44" r="38" fill="none" stroke={T.sand} strokeWidth="7"
                  strokeLinecap="round" transform="rotate(-90 44 44)"
                  strokeDasharray={`${2*Math.PI*38*Math.min(1,ratio)} ${2*Math.PI*38}`}/>
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: T.serif, fontSize: 20, fontWeight: 500, color: T.ink, lineHeight: 1 }}>{consumed}</div>
                <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, marginTop: 2 }}>of {goal}</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8 }}>Today's nutrition</div>
              <div style={{ fontFamily: T.serif, fontSize: 17, fontWeight: 500, color: T.ink, marginTop: 3, marginBottom: 10 }}>
                {Math.round(ratio*100)}% to goal
              </div>
              <MacroBar label="Protein" actual={88} goal={140} color={T.mist} />
              <MacroBar label="Carbs"   actual={158} goal={250} color={T.sand} />
              <MacroBar label="Fat"     actual={42} goal={70} color={T.sage} />
            </div>
          </div>
        </Card>
      )}

      {/* flat meal list */}
      {meals.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
              {meals.length} items · {consumed} kcal
            </div>
            <button onClick={() => setSortAsc(a => !a)} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontFamily: T.sans, fontSize: 11, color: T.sand, fontWeight: 600,
            }}>{sortAsc ? '↑ Oldest' : '↓ Latest'}</button>
          </div>
          {/* filter chips */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {[['all', 'All'], ['high-protein', 'High protein'], ['low-cal', 'Low cal']].map(([v, lbl]) => (
              <button key={v} onClick={() => setFilter(v)} style={{
                padding: '5px 12px', borderRadius: 999, border: 'none', cursor: 'pointer',
                background: filter === v ? T.sand : T.bg2,
                color: filter === v ? '#fff' : T.ink2,
                fontFamily: T.sans, fontSize: 11, fontWeight: 600,
              }}>{lbl}</button>
            ))}
          </div>
          <div style={{ background: T.card, borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
            {filtered.map((m, i) => (
              <div key={m.id} style={{
                display: 'flex', alignItems: 'center', padding: '11px 14px',
                borderBottom: i < filtered.length - 1 ? `1px solid ${T.div}` : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontFamily: T.mono, fontSize: 10, color: T.ink3, marginTop: 2 }}>{m.macro}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: T.mono, fontSize: 13, color: T.ink, fontWeight: 600 }}>{m.cal} kcal</div>
                  <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 1 }}>{m.time}</div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ padding: '20px 14px', fontFamily: T.sans, fontSize: 13, color: T.ink3, textAlign: 'center' }}>
                No items match this filter.
              </div>
            )}
          </div>
          <button onClick={() => openSheet && openSheet('addFood')} style={{
            width: '100%', marginTop: 10, padding: '11px 14px', borderRadius: 12,
            border: `1.5px dashed ${T.div}`, background: 'transparent', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 13, color: T.ink2, fontWeight: 600,
          }}>+ Add item</button>
        </div>
      )}
    </div>
  );
}

// ─── SOCIAL ──────────────────────────────────────────────
const SEED_INTERACTIONS = [
  { id: 1, name: 'Sam K.', duration: '20 min', note: 'Coffee catch-up — felt good.', color: T.sage, type: 'In-person', depth: 'Casual', time: '9:30 am', lift: 4 },
  { id: 2, name: 'Maya R.', duration: '1 hr+', note: 'Long walk, deep convo.', color: T.mist, type: 'In-person', depth: 'Deep', time: '2:00 pm', lift: 5 },
  { id: 3, name: 'Dad', duration: '5–15 min', note: 'Quick call, checked in.', color: T.clay, type: 'Call', depth: 'Meaningful', time: '7:10 pm', lift: 3 },
];

function SocialTab({ openSheet, showToast, isNew }) {
  const [interactions, setInteractions] = React.useState(isNew ? [] : SEED_INTERACTIONS);

  const avgLift = interactions.length
    ? (interactions.reduce((s,i) => s + i.lift, 0) / interactions.length).toFixed(1)
    : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* summary card */}
      {!isNew && interactions.length > 0 ? (
        <div style={{ background: T.card, borderRadius: 18, padding: '16px 16px 12px', boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>Today's connections</div>
              <div style={{ fontFamily: T.serif, fontSize: 28, color: T.ink, letterSpacing: -0.4, lineHeight: 1.1, marginTop: 4 }}>{interactions.length}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>Avg mood lift</div>
              <div style={{ fontFamily: T.serif, fontSize: 28, color: T.mist, letterSpacing: -0.4, lineHeight: 1.1, marginTop: 4 }}>{avgLift}<span style={{ fontSize: 14, color: T.ink3 }}>/5</span></div>
            </div>
          </div>
          {/* lift bar */}
          <div style={{ display: 'flex', gap: 4 }}>
            {interactions.map((iact, i) => (
              <div key={iact.id} style={{ flex: 1, height: 4, borderRadius: 999, background: `${T.mist}${Math.round(iact.lift/5*200).toString(16).padStart(2,'0')}` }} />
            ))}
          </div>
        </div>
      ) : (
        <div style={{ background: T.bg2, borderRadius: 18, padding: '24px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="20" stroke={T.mist} strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="16" cy="18" r="4.5" stroke={T.mist} strokeWidth="1.5" />
            <circle cx="28" cy="18" r="4.5" stroke={T.mist} strokeWidth="1.5" />
            <path d="M9 34c1-4 5-6 7-6h12c2 0 6 2 7 6" stroke={T.mist} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div>
            <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>No interactions logged yet</div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 4, lineHeight: '18px' }}>
              Log your first connection to start your Social score.
            </div>
          </div>
        </div>
      )}

      {/* log button */}
      <button onClick={() => openSheet && openSheet('addInteraction', () => showToast && showToast('Interaction logged'))} style={{
        width: '100%', padding: '13px', borderRadius: 14, border: 'none', cursor: 'pointer',
        background: T.mist, color: '#fff', fontFamily: T.sans, fontSize: 14, fontWeight: 600,
      }}>+ Log an interaction</button>

      {/* interaction list */}
      {interactions.length > 0 && (
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>
            Today · {interactions.length} connections
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {interactions.map(iact => (
              <div key={iact.id} style={{ background: T.card, borderRadius: 16, padding: '12px 14px', boxShadow: '0 1px 3px rgba(28,25,23,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {/* avatar */}
                  <div style={{
                    width: 42, height: 42, borderRadius: 999, background: iact.color, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: T.sans, fontSize: 13, fontWeight: 700, color: '#fff',
                  }}>
                    {iact.name.split(' ').map(s => s[0]).join('').toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>{iact.name}</span>
                      <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>{iact.time}</span>
                    </div>
                    <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {iact.note}
                    </div>
                  </div>
                </div>
                {/* meta row */}
                <div style={{ display: 'flex', gap: 8, marginTop: 10, marginLeft: 54 }}>
                  <span style={{ padding: '3px 8px', borderRadius: 999, background: `${T.mist}18`, fontFamily: T.sans, fontSize: 10, color: T.mist, fontWeight: 600 }}>
                    {iact.type}
                  </span>
                  <span style={{ padding: '3px 8px', borderRadius: 999, background: T.bg2, fontFamily: T.sans, fontSize: 10, color: T.ink2, fontWeight: 600 }}>
                    {iact.depth}
                  </span>
                  <span style={{ padding: '3px 8px', borderRadius: 999, background: T.bg2, fontFamily: T.sans, fontSize: 10, color: T.ink2, fontWeight: 600 }}>
                    {iact.duration}
                  </span>
                  {/* mood lift dots */}
                  <div style={{ display: 'flex', gap: 2, alignItems: 'center', marginLeft: 'auto' }}>
                    {[1,2,3,4,5].map(n => (
                      <div key={n} style={{ width: 5, height: 5, borderRadius: 999, background: n <= iact.lift ? T.mist : T.div }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── helpers ─────────────────────────────────────────────
function Stat({ label, value, sub }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
      <span style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</span>
      <span style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 500, color: T.ink, lineHeight: 1.1 }}>{value}</span>
      {sub && <span style={{ fontFamily: T.mono, fontSize: 10, color: T.ink3 }}>{sub}</span>}
    </div>
  );
}
function Divider() {
  return <div style={{ width: 1, alignSelf: 'stretch', background: T.div, margin: '0 6px' }} />;
}
function FieldRow({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 12 }}>
      <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>{label}</span>
      <div>{children}</div>
    </div>
  );
}
function DurationStepper() {
  const [m, setM] = React.useState(45);
  return (
    <div style={{ display: 'flex', alignItems: 'center', background: T.input, borderRadius: 10, padding: 4 }}>
      <button onClick={() => setM(Math.max(5, m - 5))} style={miniBtn}>−</button>
      <span style={{ fontFamily: T.mono, fontSize: 14, color: T.ink, width: 56, textAlign: 'center', fontWeight: 600 }}>
        {m} min
      </span>
      <button onClick={() => setM(Math.min(240, m + 5))} style={miniBtn}>+</button>
    </div>
  );
}
function IntensitySlider({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {[1,2,3,4,5].map(i => (
        <button key={i} onClick={() => onChange(i)} style={{
          width: 26, height: 26, borderRadius: 8, border: 'none', cursor: 'pointer',
          background: i <= value ? T.sand : T.div,
          fontFamily: T.mono, fontSize: 11, color: i <= value ? '#fff' : T.ink3, fontWeight: 600,
        }}>{i}</button>
      ))}
    </div>
  );
}
function SyncedRow({ name, duration, time, isLast }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
      borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, background: T.sandSoft,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <div style={{ width: 6, height: 6, borderRadius: 999, background: T.sand }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{name}</div>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2 }}>{duration} · {time}</div>
      </div>
      <span style={{
        padding: '4px 8px', borderRadius: 999, background: 'rgba(143,166,142,0.18)',
        fontFamily: T.sans, fontSize: 10, color: T.sage, fontWeight: 600,
      }}>HEALTH</span>
    </div>
  );
}
function MacroBar({ label, actual, goal, color }) {
  const r = Math.min(1, actual / goal);
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink2 }}>{label}</span>
        <span style={{ fontFamily: T.mono, fontSize: 10, color: T.ink3 }}>{actual}g / {goal}g</span>
      </div>
      <div style={{ height: 4, background: T.div, borderRadius: 999, marginTop: 4, overflow: 'hidden' }}>
        <div style={{ width: `${r * 100}%`, height: '100%', background: color, transition: 'width 0.6s ease-out' }} />
      </div>
    </div>
  );
}
function MealSection({ name, time, items, onAdd, placeholder }) {
  const total = items.reduce((s, [_, c]) => s + c, 0);
  return (
    <Card style={{ padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: items.length ? 10 : 0 }}>
        <span style={{ fontFamily: T.serif, fontSize: 17, fontWeight: 500, color: T.ink }}>{name}</span>
        <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>· {time}</span>
        <div style={{ flex: 1 }} />
        {total > 0 && (
          <span style={{ fontFamily: T.mono, fontSize: 11, color: T.ink2, marginRight: 8 }}>{total} kcal</span>
        )}
        <button onClick={onAdd} style={addBtn}>+</button>
      </div>
      {items.length === 0 ? (
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, fontStyle: 'italic' }}>{placeholder}</div>
      ) : items.map(([n, cal, m], i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', padding: '8px 0',
          borderTop: i === 0 ? 'none' : `1px solid ${T.div}`,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink, fontWeight: 500 }}>{n}</div>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: T.ink3, marginTop: 2 }}>{m}</div>
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 13, color: T.ink2, fontWeight: 600 }}>{cal}</div>
        </div>
      ))}
    </Card>
  );
}
function InteractionRow({ name, duration, note, color }) {
  const initials = name.split(' ').map(s => s[0]).join('').toUpperCase();
  return (
    <Card style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14 }}>
      <div style={{
        width: 40, height: 40, borderRadius: 999, background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: '#fff',
      }}>{initials}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>{name}</span>
          <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>· {duration}</span>
        </div>
        <div style={{
          fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 2,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{note}</div>
      </div>
    </Card>
  );
}

const miniBtn = {
  width: 28, height: 28, borderRadius: 6, border: 'none', background: 'transparent',
  cursor: 'pointer', fontFamily: T.sans, fontSize: 16, color: T.ink2, fontWeight: 500,
};
const addBtn = {
  width: 28, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer',
  background: T.bg2, color: T.ink2, fontFamily: T.sans, fontSize: 18, fontWeight: 400,
};

Object.assign(window, { LogScreen });
// HealthCubed — Goals data model + helpers
// Goals tab is READ-ONLY. All progress here is auto-derived from Log entries.

// ─── status helpers ──────────────────────────────────────
const GOAL_STATUS = {
  'On Track':  { color: '#5C9684', bg: 'rgba(92,150,132,0.14)' },
  'At Risk':   { color: '#D4A557', bg: 'rgba(212,165,87,0.16)' },
  'Behind':    { color: '#D97757', bg: 'rgba(217,119,87,0.14)' },
  'Due Soon':  { color: '#8E84B6', bg: 'rgba(142,132,182,0.16)' },
  'Completed': { color: '#1F5C4D', bg: 'rgba(31,92,77,0.14)' },
  'Missed':    { color: '#94A09C', bg: 'rgba(148,160,156,0.18)' },
};
const MILESTONE_STATUS = {
  'Upcoming':    { color: '#94A09C', dot: '#C6CFCB' },
  'Due Soon':    { color: '#8E84B6', dot: '#8E84B6' },
  'In Progress': { color: '#5C9684', dot: '#5C9684' },
  'Hit':         { color: '#1F5C4D', dot: '#1F5C4D' },
  'Missed':      { color: '#D97757', dot: '#D97757' },
};

const CAT_ACCENT = {
  Movement: T.sage, Sleep: T.mist, Nutrition: T.sand,
  Social: T.mist, Hydration: T.sage, Mindfulness: T.mist,
};

// ─── seed data ───────────────────────────────────────────
// Each goal has: title, category, measurement, deadline, status,
// figure (current display), recent (today/yest/day-before),
// history (last 30 daily values), milestones.

const SEED_GOALS = [
  {
    id: 1,
    category: 'Movement',
    title: 'Run 50 km this month',
    measurement: { type: 'cumulative', current: 22, target: 50, unit: 'km' },
    deadline: 'Jun 30',
    daysLeft: 12,
    status: 'On Track',
    figure: '22 of 50 km',
    recent: [
      { label: 'Today',     value: 4.2, unit: 'km' },
      { label: 'Yesterday', value: 0,   unit: 'km' },
      { label: 'Mon',       value: 5.1, unit: 'km' },
    ],
    history: [0,3.1,4.2,0,2.6,5.5,0, 3.8,4.1,0,2.2,5.2,3.6,0, 4.4,3.0,0,2.8,5.6,0,3.2, 4.0,0,2.4,5.5,3.1,0,5.1,0,4.2],
    milestones: [
      { id: 1, kind: 'subgoal', name: 'Complete 10 km',
        target: 10, current: 10, unit: 'km', date: 'Jun 8', status: 'Hit' },
      { id: 2, kind: 'checkpoint', name: 'Halfway reflection',
        date: 'Jun 15', status: 'Hit',
        note: 'Pace is steady. Knees fine. Easing into longer runs Sundays.' },
      { id: 3, kind: 'subgoal', name: 'Complete 30 km',
        target: 30, current: 22, unit: 'km', date: 'Jun 22', status: 'In Progress' },
      { id: 4, kind: 'subgoal', name: 'Complete 50 km',
        target: 50, current: 22, unit: 'km', date: 'Jun 30', status: 'Upcoming' },
    ],
  },
  {
    id: 2,
    category: 'Sleep',
    title: 'Sleep 8 h, 5 nights per week',
    measurement: { type: 'threshold', hits: 3, hitsTarget: 5, windowDays: 7, unit: 'nights' },
    deadline: 'Ongoing',
    daysLeft: 2,
    status: 'At Risk',
    figure: '3 of 5 nights this week',
    recent: [
      { label: 'Today',     value: 7.4, unit: 'h' },
      { label: 'Yesterday', value: 8.1, unit: 'h' },
      { label: 'Mon',       value: 6.2, unit: 'h' },
    ],
    history: [7.2,6.8,8.1,7.5,8.4,6.4,7.9, 8.0,6.6,7.7,8.2,6.2,7.4,8.1, 7.0,7.8,8.3,6.9,7.5,8.0,6.5, 7.9,8.2,7.1,6.8,8.4,7.3,6.2,8.1,7.4],
    milestones: [
      { id: 1, kind: 'checkpoint', name: 'Bedtime by 10:30',
        date: 'Jun 5', status: 'Hit',
        note: 'Stuck to it 6 of 7 nights. Helped most.' },
      { id: 2, kind: 'subgoal', name: 'Hit 5 nights/week',
        target: 5, current: 3, unit: 'nights', date: 'Jun 20', status: 'Due Soon' },
      { id: 3, kind: 'subgoal', name: 'Hold for 4 weeks',
        target: 4, current: 1, unit: 'weeks', date: 'Jul 14', status: 'Upcoming' },
    ],
  },
  {
    id: 3,
    category: 'Social',
    title: 'Two deep conversations weekly',
    measurement: { type: 'streak', currentStreak: 6, target: 8, unit: 'weeks' },
    deadline: 'Jul 14',
    daysLeft: 26,
    status: 'On Track',
    figure: 'Week 6 of 8',
    recent: [
      { label: 'This wk', value: 2, unit: 'convos' },
      { label: 'Last wk', value: 3, unit: 'convos' },
      { label: '2 wk ago', value: 2, unit: 'convos' },
    ],
    history: [2,1,3,2,2,3,2, 2,3,1,2,2,2,3, 2,2,3,2,1,2,3, 2,3,2,2,2,3,2,3,2],
    milestones: [
      { id: 1, kind: 'subgoal', name: 'First 2 weeks',
        target: 2, current: 2, unit: 'weeks', date: 'May 26', status: 'Hit' },
      { id: 2, kind: 'subgoal', name: 'Reach week 4',
        target: 4, current: 4, unit: 'weeks', date: 'Jun 9', status: 'Hit' },
      { id: 3, kind: 'subgoal', name: 'Reach week 8',
        target: 8, current: 6, unit: 'weeks', date: 'Jul 14', status: 'In Progress' },
    ],
  },
];

// Templates for "Create a Goal" step 1
const GOAL_TEMPLATES = [
  { id: 't1', category: 'Movement',    title: 'Hit daily step goal',
    suggestion: { type: 'streak', target: 14, unit: 'days' } },
  { id: 't2', category: 'Nutrition',   title: 'Log every meal',
    suggestion: { type: 'threshold', hitsTarget: 6, windowDays: 7, unit: 'days' } },
  { id: 't3', category: 'Sleep',       title: 'Sleep consistently',
    suggestion: { type: 'threshold', hitsTarget: 5, windowDays: 7, unit: 'nights' } },
  { id: 't4', category: 'Movement',    title: 'Run a 5K',
    suggestion: { type: 'cumulative', target: 5, unit: 'km' } },
  { id: 't5', category: 'Hydration',   title: 'Drink 2 L of water daily',
    suggestion: { type: 'streak', target: 21, unit: 'days' } },
  { id: 't6', category: 'Social',      title: 'Connect with someone weekly',
    suggestion: { type: 'streak', target: 8, unit: 'weeks' } },
  { id: 't7', category: 'Mindfulness', title: 'Daily meditation',
    suggestion: { type: 'streak', target: 30, unit: 'days' } },
];

Object.assign(window, {
  GOAL_STATUS, MILESTONE_STATUS, CAT_ACCENT, SEED_GOALS, GOAL_TEMPLATES,
});
// HealthCubed — Goals tab (READ-ONLY)
// This is a progress view only. All logging happens in the Log tab.
// Goals reflect auto-derived progress from logged entries.

function GoalsScreen({ user, openSheet }) {
  const [goals, setGoals] = React.useState(user?.isNew ? [] : SEED_GOALS);
  const [range, setRange] = React.useState('7D');
  const [customFrom, setCustomFrom] = React.useState('');
  const [customTo, setCustomTo] = React.useState('');
  const [detailGoalId, setDetailGoalId] = React.useState(null);
  const [detailMilestoneId, setDetailMilestoneId] = React.useState(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState(null);
  const [editingGoalId, setEditingGoalId] = React.useState(null);

  // Wire up sheet callback so NewGoalSheet can add goals
  React.useEffect(() => {
    window.__addGoalFromSheet = (newGoal) => {
      setGoals(gs => [...gs, { ...newGoal, id: Date.now() }]);
    };
    return () => { window.__addGoalFromSheet = null; };
  }, []);

  const detailGoal = goals.find(g => g.id === detailGoalId);
  const detailMilestone = detailGoal && detailMilestoneId
    ? detailGoal.milestones.find(m => m.id === detailMilestoneId)
    : null;
  const editingGoal = goals.find(g => g.id === editingGoalId);

  const deleteGoal = (id) => {
    setGoals(gs => gs.filter(g => g.id !== id));
    setDetailGoalId(null);
    setDeleteConfirm(null);
  };

  const saveEditedGoal = (id, patch) => {
    setGoals(gs => gs.map(g => g.id === id ? { ...g, ...patch } : g));
    setEditingGoalId(null);
  };

  return (
    <div style={{ height: '100%', position: 'relative' }}>
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 130,
      boxSizing: 'border-box', animation: 'tabFade 0.3s ease-out' }}>
      <div style={{ height: 60 }} />

      {/* Header */}
      <div style={{ padding: '8px 20px 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{
            fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
            margin: 0, lineHeight: '40px', letterSpacing: -0.6,
          }}>Goals</h1>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 4, letterSpacing: 0.1 }}>
            Progress reflects logged entries
          </div>
        </div>
        <button onClick={() => openSheet && openSheet('newGoal')} style={{
          width: 40, height: 40, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: T.sand, color: '#fff', fontSize: 24, fontWeight: 300,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(31,92,77,0.35)',
        }}>+</button>
      </div>

      {goals.length === 0 ? (
        <div>
          <EmptyState
            title="No active goals"
            body="Pick a thing you want to move toward. Progress updates as you log." />
          <div style={{ padding: '0 16px 16px' }}>
            <PrimaryButton onClick={() => openSheet && openSheet('newGoal')}>Set your first goal</PrimaryButton>
          </div>
        </div>
      ) : (
        <React.Fragment>
          {/* ─── Today's Snapshot ─── */}
          <SectionLabel text="Today's snapshot" caption="Tap for details" />
          <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {goals.map(g => <TodaySnapshotCard key={g.id} goal={g} onTap={() => setDetailGoalId(g.id)} />)}
          </div>

          {/* ─── Recent Days Comparison ─── */}
          <SectionLabel text="Recent days" caption="Today · yesterday · day before" />
          <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {goals.map(g => <RecentDaysCard key={g.id} goal={g} />)}
          </div>

          {/* ─── Visual History ─── */}
          <div style={{ padding: '24px 20px 12px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <div style={{
                fontFamily: T.sans, fontSize: 11, color: T.ink3,
                textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 600,
              }}>Visual history</div>
              <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>
                Pulled from logged data
              </div>
            </div>
            <RangePicker value={range} onChange={(r) => { setRange(r); if (r !== 'Custom') { setCustomFrom(''); setCustomTo(''); } }} />
          </div>
          {range === 'Custom' && (
            <div style={{ display: 'flex', gap: 8, padding: '0 16px 12px', alignItems: 'stretch' }}>
              <div style={{ flex: 1, background: T.input, borderRadius: 10, padding: '7px 10px', border: `1.5px solid ${customFrom ? T.sand : T.div}`, transition: 'border-color 0.15s' }}>
                <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 3 }}>From</div>
                <input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)}
                  max={customTo || '2026-05-20'}
                  style={{ background: 'transparent', border: 'none', padding: 0, fontFamily: T.sans, fontSize: 12, color: T.ink, outline: 'none', width: '100%', cursor: 'pointer' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: T.ink3, fontSize: 14, paddingTop: 14, flexShrink: 0 }}>→</div>
              <div style={{ flex: 1, background: T.input, borderRadius: 10, padding: '7px 10px', border: `1.5px solid ${customTo ? T.sand : T.div}`, transition: 'border-color 0.15s' }}>
                <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 3 }}>To</div>
                <input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)}
                  min={customFrom} max="2026-05-20"
                  style={{ background: 'transparent', border: 'none', padding: 0, fontFamily: T.sans, fontSize: 12, color: T.ink, outline: 'none', width: '100%', cursor: 'pointer' }} />
              </div>
            </div>
          )}
          <div style={{ padding: '4px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {goals.map(g => <HistoryCard key={g.id} goal={g} range={range} customFrom={customFrom} customTo={customTo} />)}
          </div>
        </React.Fragment>
      )}
    </div>

    {/* Goal detail — bottom sheet modal */}
    {detailGoal && !detailMilestone && !editingGoalId && (
      <div style={{ position: 'absolute', inset: 0, zIndex: 25, background: 'rgba(14,31,27,0.32)', display: 'flex', alignItems: 'flex-end' }}
        onClick={() => setDetailGoalId(null)}>
        <div onClick={e => e.stopPropagation()} style={{
          background: T.bg, borderRadius: '24px 24px 0 0', width: '100%',
          maxHeight: '92%', overflowY: 'auto',
          animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          paddingBottom: 40,
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 2px' }}>
            <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
          </div>
          <GoalDetailScreen
            goal={detailGoal}
            onBack={() => setDetailGoalId(null)}
            onOpenMilestone={(mid) => setDetailMilestoneId(mid)}
            onEdit={() => setEditingGoalId(detailGoal.id)}
            onDelete={() => setDeleteConfirm(detailGoal)} />
          <ConfirmDialog
            open={!!deleteConfirm}
            title="Delete this goal?"
            body="All progress and milestones will be permanently removed."
            confirmLabel="Delete"
            onCancel={() => setDeleteConfirm(null)}
            onConfirm={() => deleteGoal(deleteConfirm?.id)} />
        </div>
      </div>
    )}

    {/* Milestone detail — modal */}
    {detailGoal && detailMilestone && !editingGoalId && (
      <div style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(14,31,27,0.32)', display: 'flex', alignItems: 'flex-end' }}
        onClick={() => setDetailMilestoneId(null)}>
        <div onClick={e => e.stopPropagation()} style={{
          background: T.bg, borderRadius: '24px 24px 0 0', width: '100%',
          maxHeight: '88%', overflowY: 'auto',
          animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
          paddingBottom: 40,
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 2px' }}>
            <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
          </div>
          <MilestoneDetailScreen
            goal={detailGoal} milestone={detailMilestone}
            onBack={() => setDetailMilestoneId(null)}
            onRemove={() => {
              setGoals(gs => gs.map(g => g.id === detailGoal.id
                ? { ...g, milestones: g.milestones.filter(m => m.id !== detailMilestoneId) }
                : g));
              setDetailMilestoneId(null);
            }} />
        </div>
      </div>
    )}

    {/* Edit screen — full overlay (has its own absolute positioning + animation) */}
    {editingGoal && (
      <GoalEditScreen
        goal={editingGoal}
        onCancel={() => setEditingGoalId(null)}
        onSave={(patch) => saveEditedGoal(editingGoal.id, patch)} />
    )}
    </div>
  );
}

// ─── TODAY'S SNAPSHOT (real-time progress card, tap for detail) ────────
function TodaySnapshotCard({ goal, onTap }) {
  const accent = CAT_ACCENT[goal.category] || T.sand;
  const status = GOAL_STATUS[goal.status] || GOAL_STATUS['On Track'];
  const pct = progressPct(goal);

  return (
    <button onClick={onTap} style={{
      background: T.card, borderRadius: 16, padding: 14,
      boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
      border: 'none', cursor: onTap ? 'pointer' : 'default',
      textAlign: 'left', width: '100%',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: accent, flexShrink: 0 }} />
          <span style={{ fontFamily: T.serif, fontSize: 16, fontWeight: 400, color: T.ink,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {goal.title}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <span style={{
            padding: '3px 8px', borderRadius: 999,
            background: status.bg, color: status.color,
            fontFamily: T.sans, fontSize: 10, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: 0.4,
          }}>{goal.status}</span>
          {onTap && <Chevron />}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 6, background: T.div, borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: `${pct*100}%`, height: '100%', background: accent,
            transition: 'width 0.6s ease-out' }} />
        </div>
        <span style={{ fontFamily: T.mono, fontSize: 11, color: T.ink2, fontWeight: 600,
          minWidth: 40, textAlign: 'right' }}>
          {Math.round(pct*100)}%
        </span>
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 8 }}>
        {goal.figure}
      </div>
    </button>
  );
}

// ─── RECENT DAYS (today, yesterday, day before comparison) ────────
function RecentDaysCard({ goal }) {
  const accent = CAT_ACCENT[goal.category] || T.sand;

  return (
    <div style={{
      background: T.card, borderRadius: 16, padding: 14,
      boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: accent, flexShrink: 0 }} />
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink, fontWeight: 600 }}>
          {goal.title}
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {goal.recent.map((r, i) => (
          <div key={i} style={{
            background: T.bg, borderRadius: 10, padding: '10px 8px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginBottom: 4 }}>
              {r.label}
            </div>
            <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 600, color: T.ink }}>
              {fmtVal(r.value, '')}
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginTop: 2 }}>
              {r.unit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── HISTORY CARD (with interactive scrollable graph) ────────
const WEEK_LABELS = ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'];

function HistoryCard({ goal, range, customFrom, customTo }) {
  const accent = CAT_ACCENT[goal.category] || T.sand;
  const scrollRef = React.useRef(null);
  const unit = goal.measurement.unit || '';
  const allData = goal.history || [];
  const TODAY = new Date('2026-05-20');

  // Compute the data set based on range
  let baseData;
  if (range === 'Custom' && customFrom && customTo) {
    const from = new Date(customFrom), to = new Date(customTo);
    baseData = allData.filter((_, i) => {
      const d = new Date(TODAY.getTime() - (allData.length - 1 - i) * 86400000);
      return d >= from && d <= to;
    });
    if (!baseData.length) baseData = allData;
  } else {
    const windowSize = range === '7D' ? 7 : range === '30D' ? 14 : allData.length;
    baseData = allData.slice(-windowSize);
  }

  // Slice baseData into 7-day pages for scrolling
  const pageSize = 7;
  const pages = [];
  for (let i = 0; i < baseData.length; i += pageSize) pages.push(baseData.slice(i, i + pageSize));
  if (pages.length === 0) pages.push([]);

  const [visPage, setVisPage] = React.useState(pages.length - 1);
  React.useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
      setVisPage(pages.length - 1);
    }
  }, [range, customFrom, customTo, allData.length]);

  const onScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    if (clientWidth > 0) setVisPage(Math.round(scrollLeft / clientWidth));
  };

  const slice = pages[Math.min(visPage, pages.length - 1)] || [];
  const avg = slice.length ? (slice.reduce((a,b) => a+b, 0) / slice.length) : 0;
  const best = slice.length ? Math.max(...slice) : 0;

  const totalDays = baseData.length;
  const startDay = visPage * pageSize;
  const endDay = Math.min(startDay + pageSize - 1, totalDays - 1);
  const daysAgoStart = totalDays - 1 - startDay;
  const daysAgoEnd = totalDays - 1 - endDay;
  const fmtDaysAgo = (d) => d === 0 ? 'today' : d === 1 ? '1d ago' : `${d}d ago`;

  return (
    <div style={{
      background: T.card, borderRadius: 18, padding: '16px 16px 12px',
      boxShadow: '0 1px 4px rgba(14,31,27,0.07)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: accent, flexShrink: 0 }} />
          <span style={{ fontFamily: T.serif, fontSize: 15, fontWeight: 400, color: T.ink,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {goal.title}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 14, flexShrink: 0, marginLeft: 10 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 600, color: T.ink }}>{fmtVal(avg, unit)}</div>
            <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 1 }}>avg</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 600, color: accent }}>{fmtVal(best, unit)}</div>
            <div style={{ fontFamily: T.sans, fontSize: 9, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 1 }}>best</div>
          </div>
        </div>
      </div>

      {/* avg reference line */}
      {slice.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <div style={{ flex: 1, height: 1, background: `${accent}30`, borderRadius: 1 }} />
          <span style={{ fontFamily: T.mono, fontSize: 9, color: accent, fontWeight: 600 }}>avg {fmtVal(avg, unit)}</span>
          <div style={{ flex: 1, height: 1, background: `${accent}30`, borderRadius: 1 }} />
        </div>
      )}

      {/* horizontally swipeable graph pages */}
      <div ref={scrollRef} onScroll={onScroll} style={{
        display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none',
      }}>
        {pages.map((pg, i) => (
          <div key={i} style={{ flexShrink: 0, width: '100%', scrollSnapAlign: 'start', paddingTop: 28, position: 'relative' }}>
            <Sparkline values={pg} color={accent} h={96} interactive unit={unit} />
          </div>
        ))}
      </div>

      {/* date label + dot indicators */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
        <span style={{ fontFamily: T.mono, fontSize: 9, color: T.ink3 }}>
          {fmtDaysAgo(daysAgoStart)} → {fmtDaysAgo(daysAgoEnd)}
        </span>
        {pages.length > 1 && (
          <div style={{ display: 'flex', gap: 3 }}>
            {pages.map((_, i) => (
              <div key={i} style={{
                width: i === visPage ? 12 : 4, height: 3, borderRadius: 999,
                background: i === visPage ? accent : T.div, transition: 'all 0.2s',
              }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionLabel({ text, caption }) {
  return (
    <div style={{ padding: '24px 20px 10px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
      <div style={{
        fontFamily: T.sans, fontSize: 11, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 600,
      }}>{text}</div>
      {caption && <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>{caption}</div>}
    </div>
  );
}

function RangePicker({ value, onChange }) {
  const opts = ['7D', '30D', 'All', 'Custom'];
  return (
    <div style={{ display: 'flex', gap: 2, background: T.bg2, borderRadius: 999, padding: 3 }}>
      {opts.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{
          padding: '4px 10px', border: 'none', cursor: 'pointer',
          borderRadius: 999,
          background: o === value ? T.card : 'transparent',
          fontFamily: T.sans, fontSize: 11, fontWeight: 600,
          color: o === value ? T.ink : T.ink2,
          boxShadow: o === value ? '0 1px 2px rgba(28,25,23,0.08)' : 'none',
          transition: 'all 0.2s',
        }}>{o}</button>
      ))}
    </div>
  );
}

// ─── helpers ─────────────────────────────────────────────
function progressPct(goal) {
  const m = goal.measurement;
  if (!m) return 0;
  if (m.type === 'cumulative') return Math.min(1, m.current / m.target);
  if (m.type === 'streak')     return Math.min(1, (m.currentStreak || 0) / m.target);
  if (m.type === 'threshold')  return Math.min(1, (m.hits || 0) / m.hitsTarget);
  return 0;
}

function fmtVal(v, unit) {
  if (v == null) return '—';
  const n = (Math.round(v * 10) / 10);
  return `${n % 1 === 0 ? n.toFixed(0) : n.toFixed(1)}${unit ? ' ' + unit : ''}`;
}

function StatusTag({ status }) {
  const s = GOAL_STATUS[status] || GOAL_STATUS['On Track'];
  return (
    <span style={{
      padding: '3px 8px', borderRadius: 999,
      background: s.bg, color: s.color,
      fontFamily: T.sans, fontSize: 10, fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: 0.4,
    }}>{status}</span>
  );
}

Object.assign(window, { GoalsScreen });
// HealthCubed — Goal Detail + Milestone Detail screens
// Both screens are READ-ONLY. The only writes here are Edit/Archive/Delete (goal)
// and "Remove milestone" (milestone). Everything else reflects data from Log.

// ─── GOAL EDIT ──────────────────────────────────────────
function GoalEditScreen({ goal, onCancel, onSave }) {
  const accent = CAT_ACCENT[goal.category] || T.sand;
  const [title, setTitle] = React.useState(goal.title);
  const [deadline, setDeadline] = React.useState(goal.deadline);
  const [category, setCategory] = React.useState(goal.category);
  const CATS = ['Movement', 'Nutrition', 'Sleep', 'Mental', 'Social'];
  const canSave = title.trim().length >= 3;
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.bg, overflow: 'auto',
      paddingBottom: 100, boxSizing: 'border-box', zIndex: 60,
      animation: 'slideInRight 0.28s cubic-bezier(0.2,0.9,0.3,1)',
    }}>
      <div style={{ height: 56 }} />
      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: T.sans, fontSize: 14, color: T.ink2, padding: '8px 4px' }}>Cancel</button>
        <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600 }}>Edit goal</span>
        <button onClick={() => canSave && onSave({ title: title.trim(), deadline, category })} style={{
          background: 'none', border: 'none', cursor: canSave ? 'pointer' : 'default', padding: '8px 4px',
          fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: canSave ? accent : T.ink3,
        }}>Save</button>
      </div>
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 8 }}>Goal title</div>
        <textarea value={title} onChange={e => setTitle(e.target.value)} rows={3} style={{
          width: '100%', padding: '14px 16px', borderRadius: 14, border: 'none',
          background: T.input, fontFamily: T.serif, fontSize: 18, color: T.ink,
          lineHeight: '26px', outline: 'none', resize: 'none', boxSizing: 'border-box',
        }} />
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Category</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATS.map(c => {
            const sel = c === category;
            return (
              <button key={c} onClick={() => setCategory(c)} style={{
                padding: '8px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
                background: sel ? accent : T.card, color: sel ? '#fff' : T.ink2,
                fontFamily: T.sans, fontSize: 13, fontWeight: sel ? 600 : 400,
                boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
              }}>{c}</button>
            );
          })}
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginTop: 24, marginBottom: 8 }}>Deadline</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Jun 30', 'Jul 14', 'Jul 31', 'Aug 31', 'Ongoing'].map(d => {
            const sel = d === deadline;
            return (
              <button key={d} onClick={() => setDeadline(d)} style={{
                padding: '8px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
                background: sel ? accent : T.card, color: sel ? '#fff' : T.ink2,
                fontFamily: T.sans, fontSize: 13, fontWeight: sel ? 600 : 400,
                boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
              }}>{d}</button>
            );
          })}
        </div>
        <div style={{ marginTop: 32, padding: '14px 16px', borderRadius: 14, background: T.bg2 }}>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, lineHeight: '18px' }}>
            Progress, milestones, and measurement type are set when the goal is created. To change them, delete this goal and start fresh.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GOAL DETAIL ────────────────────────────────────────
function GoalDetailScreen({ goal, onBack, onOpenMilestone, onEdit, onDelete }) {
  const [range, setRange] = React.useState('7D');
  const accent = CAT_ACCENT[goal.category] || T.sand;
  const pct = progressPct(goal);
  const slice = range === '7D' ? goal.history.slice(-7)
              : range === '30D' ? goal.history.slice(-30)
              : goal.history;
  const max = Math.max(...slice, 0.01);
  const avg = slice.reduce((a,b) => a+b, 0) / slice.length;
  const best = Math.max(...slice);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.bg, overflow: 'auto',
      paddingBottom: 130, boxSizing: 'border-box', zIndex: 60,
      animation: 'slideInRight 0.28s cubic-bezier(0.2,0.9,0.3,1)',
    }}>
      {/* nav */}
      <div style={{ height: 56 }} />
      <div style={{ padding: '8px 12px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={navBtn} aria-label="Back">
          <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
            <path d="M7 1L1.5 7 7 13" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{
          fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600,
        }}>Goal detail</span>
        <div style={{ width: 36 }} />
      </div>

      {/* hero */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: 999, background: accent }} />
          <span style={{ fontFamily: T.sans, fontSize: 11, color: accent,
            textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700 }}>
            {goal.category}
          </span>
        </div>
        <h2 style={{
          fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink,
          margin: 0, lineHeight: '34px', letterSpacing: -0.4, textWrap: 'pretty',
        }}>{goal.title}</h2>
        <div style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <StatusTag status={goal.status} />
          <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>
            {goal.deadline === 'Ongoing' ? 'Ongoing' : `Due ${goal.deadline} · ${goal.daysLeft} days left`}
          </span>
        </div>

        {/* big progress bar */}
        <div style={{ marginTop: 18 }}>
          <div style={{
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <span style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, letterSpacing: -0.2 }}>
              {goal.figure}
            </span>
            <span style={{ fontFamily: T.mono, fontSize: 13, color: T.ink2, fontWeight: 600 }}>
              {Math.round(pct*100)}%
            </span>
          </div>
          <div style={{ height: 10, background: T.div, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${pct*100}%`, height: '100%', background: accent,
              transition: 'width 0.7s ease-out' }} />
          </div>
          <div style={{
            marginTop: 8, fontFamily: T.sans, fontSize: 11, color: T.ink3, letterSpacing: 0.2,
          }}>
            {measurementBlurb(goal.measurement)}
          </div>
        </div>
      </div>

      {/* milestone timeline */}
      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 600, marginBottom: 12 }}>
          Milestone timeline
        </div>
        <div style={{ background: T.card, borderRadius: 16, padding: '10px 16px 6px',
          boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
          {goal.milestones.map((m, i) => (
            <MilestoneRow key={m.id} m={m} accent={accent}
              isLast={i === goal.milestones.length - 1}
              onClick={() => onOpenMilestone(m.id)} />
          ))}
          {goal.milestones.length === 0 && (
            <div style={{ padding: '14px 4px', fontFamily: T.sans, fontSize: 13,
              color: T.ink3, fontStyle: 'italic' }}>
              No milestones on this goal.
            </div>
          )}
        </div>
      </div>

      {/* progress chart */}
      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
            textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 600 }}>
            Progress · from logs
          </div>
          <RangePicker value={range} onChange={setRange} />
        </div>
        <div style={{ background: T.card, borderRadius: 16, padding: '16px 16px 14px',
          boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
          <BigChart values={slice} color={accent} />
          <div style={{ display: 'flex', gap: 16, marginTop: 14, paddingTop: 12,
            borderTop: `1px solid ${T.div}` }}>
            <ChartStat label="Average" value={fmtVal(avg, goal.measurement.unit || goal.recent[0]?.unit || '')} />
            <ChartStat label="Best day" value={fmtVal(best, goal.measurement.unit || goal.recent[0]?.unit || '')} />
            <ChartStat label="Days logged" value={`${slice.filter(v => v > 0).length}`} />
          </div>
        </div>
      </div>

      {/* edit / archive / delete */}
      <div style={{ padding: '28px 24px 0' }}>
        <div style={{ background: T.card, borderRadius: 16, overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
          <DetailAction label="Edit goal" onClick={onEdit} />
          <DetailAction label="Delete goal" subtitle="Permanent · removes all data"
            destructive onClick={onDelete} isLast />
        </div>
      </div>

      {/* read-only hint */}
      <div style={{
        margin: '20px 24px 0', padding: '10px 14px',
        borderRadius: 12, background: T.bg2,
        fontFamily: T.sans, fontSize: 11, color: T.ink2,
        display: 'flex', alignItems: 'center', gap: 8, lineHeight: '16px',
      }}>
        <ReadOnlyGlyph />
        <span>Read-only. Progress comes from entries in the <strong style={{ color: T.ink }}>Log</strong> tab.</span>
      </div>
    </div>
  );
}

function measurementBlurb(m) {
  if (!m) return '';
  if (m.type === 'cumulative')
    return `Cumulative · ${fmtVal(m.current, m.unit)} of ${fmtVal(m.target, m.unit)}`;
  if (m.type === 'streak')
    return `Streak · ${m.currentStreak || 0} of ${m.target} ${m.unit || 'days'} in a row`;
  if (m.type === 'threshold')
    return `Threshold · ${m.hits || 0} of ${m.hitsTarget} ${m.unit || 'days'} (in ${m.windowDays} d)`;
  return '';
}

function MilestoneRow({ m, accent, isLast, onClick }) {
  const s = MILESTONE_STATUS[m.status] || MILESTONE_STATUS.Upcoming;
  const isKind = m.kind === 'subgoal' ? 'Sub-goal' : 'Checkpoint';
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 0',
      width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
      borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
    }}>
      {/* timeline rail */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
        <div style={{
          width: 14, height: 14, borderRadius: 999,
          background: m.status === 'Hit' ? s.color : 'transparent',
          border: `2px solid ${s.dot}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          {m.status === 'Hit' && (
            <svg width="6" height="5" viewBox="0 0 6 5" fill="none">
              <path d="M1 2.6L2.4 4 5 1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        {!isLast && <div style={{ width: 2, flex: 1, background: T.div, marginTop: 4, minHeight: 22 }} />}
      </div>

      {/* body */}
      <div style={{ flex: 1, minWidth: 0, paddingBottom: isLast ? 0 : 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
          <span style={{
            fontFamily: T.sans, fontSize: 10, color: T.ink3,
            textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600,
          }}>{isKind}</span>
          <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>· {m.date}</span>
        </div>
        <div style={{
          fontFamily: T.sans, fontSize: 14, fontWeight: 500, color: T.ink,
          lineHeight: '20px', marginBottom: m.kind === 'subgoal' ? 8 : 4,
        }}>{m.name}</div>

        {m.kind === 'subgoal' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, height: 4, background: T.div, borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min(1, m.current / m.target) * 100}%`, height: '100%',
                background: accent, transition: 'width 0.6s',
              }} />
            </div>
            <span style={{ fontFamily: T.mono, fontSize: 10, color: T.ink2, fontWeight: 600 }}>
              {fmtVal(m.current, m.unit)}/{fmtVal(m.target, m.unit)}
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, paddingTop: 4 }}>
        <span style={{
          padding: '2px 7px', borderRadius: 999,
          background: `${s.color}22`, color: s.color,
          fontFamily: T.sans, fontSize: 9, fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: 0.5,
        }}>{m.status}</span>
        <Chevron />
      </div>
    </button>
  );
}

function BigChart({ values, color }) {
  const w = 320, h = 96;
  const max = Math.max(...values, 0.01);
  const n = values.length;
  const pts = values.map((v, i) => {
    const x = n === 1 ? w/2 : (i / (n - 1)) * w;
    const y = h - (v / max) * (h - 14) - 6;
    return [x, y];
  });
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${d} L ${w} ${h} L 0 ${h} Z`;
  const gradId = `bigchart-${color.replace(/[^A-Za-z0-9]/g, '')}`;

  // y-axis grid lines
  const grids = [0, 0.5, 1].map(t => h - t * (h - 14) - 6);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ width: '100%', height: h, display: 'block' }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {grids.map((y, i) => (
        <line key={i} x1="0" x2={w} y1={y} y2={y} stroke={T.div} strokeWidth="1" strokeDasharray="2 4" />
      ))}
      <path d={area} fill={`url(#${gradId})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2"
        strokeLinejoin="round" strokeLinecap="round" />
      {n <= 30 && pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={n <= 7 ? 2.6 : 1.6} fill={color} />
      ))}
    </svg>
  );
}

function ChartStat({ label, value }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: T.serif, fontSize: 18, fontWeight: 500, color: T.ink,
        marginTop: 2, lineHeight: 1.1 }}>{value}</div>
    </div>
  );
}

function DetailAction({ label, subtitle, onClick, destructive, isLast }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', width: '100%', padding: '14px 16px',
      background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
      borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: T.sans, fontSize: 15, fontWeight: 600,
          color: destructive ? T.clay : T.ink,
        }}>{label}</div>
        {subtitle && (
          <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2 }}>
            {subtitle}
          </div>
        )}
      </div>
      <Chevron />
    </button>
  );
}

// ─── MILESTONE DETAIL ────────────────────────────────────
function MilestoneDetailScreen({ goal, milestone, onBack, onRemove }) {
  const accent = CAT_ACCENT[goal.category] || T.sand;
  const m = milestone;
  const s = MILESTONE_STATUS[m.status] || MILESTONE_STATUS.Upcoming;
  const isSubgoal = m.kind === 'subgoal';
  const pct = isSubgoal ? Math.min(1, m.current / m.target) : 0;

  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.bg, overflow: 'auto',
      paddingBottom: 80, boxSizing: 'border-box', zIndex: 70,
      animation: 'slideInRight 0.28s cubic-bezier(0.2,0.9,0.3,1)',
    }}>
      {/* nav */}
      <div style={{ height: 56 }} />
      <div style={{ padding: '8px 12px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={navBtn} aria-label="Back">
          <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
            <path d="M7 1L1.5 7 7 13" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{
          fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600,
        }}>{isSubgoal ? 'Sub-goal' : 'Checkpoint'}</span>
        <div style={{ width: 36 }} />
      </div>

      {/* hero */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
          On goal · {goal.title}
        </div>
        <h2 style={{
          fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink,
          margin: '8px 0 0', lineHeight: '34px', letterSpacing: -0.4, textWrap: 'pretty',
        }}>{m.name}</h2>
        <div style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{
            padding: '4px 10px', borderRadius: 999,
            background: `${s.color}22`, color: s.color,
            fontFamily: T.sans, fontSize: 10, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: 0.5,
          }}>{m.status}</span>
          <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>· {m.date}</span>
        </div>
      </div>

      {/* sub-goal: progress bar + target */}
      {isSubgoal && (
        <div style={{ padding: '24px 24px 0' }}>
          <div style={{ background: T.card, borderRadius: 16, padding: 18,
            boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
              textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600, marginBottom: 8 }}>
              Progress · auto from logs
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink }}>
                {fmtVal(m.current, m.unit)} <span style={{ fontSize: 14, color: T.ink3 }}>of {fmtVal(m.target, m.unit)}</span>
              </span>
              <span style={{ fontFamily: T.mono, fontSize: 13, color: T.ink2, fontWeight: 600 }}>
                {Math.round(pct*100)}%
              </span>
            </div>
            <div style={{ height: 8, background: T.div, borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${pct*100}%`, height: '100%', background: accent,
                transition: 'width 0.6s ease-out' }} />
            </div>
            <div style={{ marginTop: 12, fontFamily: T.sans, fontSize: 12, color: T.ink2 }}>
              Target · <strong style={{ color: T.ink }}>{fmtVal(m.target, m.unit)}</strong> by {m.date}
            </div>
          </div>
        </div>
      )}

      {/* checkpoint: date, name, status, note */}
      {!isSubgoal && (
        <div style={{ padding: '24px 24px 0' }}>
          <div style={{ background: T.card, borderRadius: 16, padding: 18,
            boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
              textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600, marginBottom: 12 }}>
              Reflection
            </div>
            <CheckpointRow label="Date" value={m.date} />
            <CheckpointRow label="Name" value={m.name} />
            <CheckpointRow label="Status" value={m.status} isLast={!m.note} />
            {m.note && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${T.div}` }}>
                <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
                  textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 6 }}>
                  Your note
                </div>
                <div style={{ fontFamily: T.serif, fontSize: 16, color: T.ink, lineHeight: '24px',
                  fontStyle: 'italic' }}>
                  "{m.note}"
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* remove link */}
      <div style={{ padding: '28px 24px 0', textAlign: 'center' }}>
        <button onClick={onRemove} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: T.sans, fontSize: 13, color: T.clay, fontWeight: 600,
          padding: 12, letterSpacing: 0.1,
        }}>Remove milestone</button>
      </div>

      {/* read-only hint */}
      <div style={{
        margin: '8px 24px 0', padding: '10px 14px',
        borderRadius: 12, background: T.bg2,
        fontFamily: T.sans, fontSize: 11, color: T.ink2,
        display: 'flex', alignItems: 'center', gap: 8, lineHeight: '16px',
      }}>
        <ReadOnlyGlyph />
        <span>Read-only. {isSubgoal ? 'Progress' : 'Status'} updates from <strong style={{ color: T.ink }}>Log</strong> entries.</span>
      </div>
    </div>
  );
}

function CheckpointRow({ label, value, isLast }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 0', borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
    }}>
      <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>{label}</span>
      <span style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

// ─── shared bits ─────────────────────────────────────────
const navBtn = {
  width: 36, height: 36, borderRadius: 999, border: 'none', cursor: 'pointer',
  background: T.card,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  boxShadow: '0 1px 2px rgba(14,31,27,0.06)',
};

function Chevron() {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
      <path d="M1 1l4 4-4 4" stroke="#94A09C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ReadOnlyGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
      <path d="M6 3.5v3M6 8.4v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

Object.assign(window, {
  GoalDetailScreen, MilestoneDetailScreen, MilestoneRow, BigChart,
  ChartStat, DetailAction, Chevron, navBtn,
});
// HealthCubed — Journal screen with interactive lock/edit/voice

const INITIAL_ENTRIES = [
  { id: 1, date: 'Thu, Jun 12', dateKey: '2025-06-12', score: 78, locked: false, mood: 'Good',
    body: 'Slept well after the wind-down routine. Felt clearer this morning — managed to write for an hour before the day got noisy. Coffee with Sam was unexpectedly good.' },
  { id: 2, date: 'Wed, Jun 11', dateKey: '2025-06-11', score: 72, locked: true, mood: 'Calm',
    body: "There's something I've been thinking about a lot lately — about how I show up for the people who actually matter. It's not always easy to be honest with myself." },
  { id: 3, date: 'Tue, Jun 10', dateKey: '2025-06-10', score: 65, locked: false, mood: 'Great',
    body: "Hard workout. Couldn't hit my pace, but I think the rest day yesterday actually helped. Need to remember that recovery isn't optional." },
  { id: 4, date: 'Mon, Jun 9', dateKey: '2025-06-09', score: 70, locked: false, mood: 'Calm',
    body: "Slow morning. Walked instead of ran. Sometimes that's enough." },
  { id: 5, date: 'Fri, Jun 6', dateKey: '2025-06-06', score: 74, locked: false, mood: 'Good',
    body: "Wrapped the week feeling lighter than I started it. Long walk after work cleared the head." },
  { id: 6, date: 'Tue, Jun 3', dateKey: '2025-06-03', score: 69, locked: false, mood: 'Calm',
    body: "Mid-week check-in. Trying to keep the morning routine intact." },
  { id: 7, date: 'Sun, May 25', dateKey: '2025-05-25', score: 80, locked: false, mood: 'Best',
    body: "Family dinner, no phones. The kind of evening that resets everything." },
];

function JournalScreen({ user }) {
  const [entries, setEntries] = React.useState(user?.isNew ? [] : INITIAL_ENTRIES);
  const [view, setView] = React.useState({ kind: 'list' });
  const [layout, setLayout] = React.useState('list'); // 'list' | 'calendar'
  const [toast, setToast] = React.useState(null);
  const [confirmDelete, setConfirmDelete] = React.useState(null);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 1800); };
  // { kind: 'list' } | { kind: 'detail', id } | { kind: 'compose', editId? }

  const updateEntry = (id, patch) => {
    setEntries(es => es.map(e => e.id === id ? { ...e, ...patch } : e));
  };
  const addEntry = (body, mood) => {
    const id = Date.now();
    const now = new Date();
    setEntries(es => [{
      id, date: now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      dateKey: now.toISOString().slice(0, 10),
      score: 78, locked: false, mood, body,
    }, ...es]);
  };
  const requestDelete = (entry) => setConfirmDelete(entry);
  const performDelete = () => {
    if (!confirmDelete) return;
    setEntries(es => es.filter(e => e.id !== confirmDelete.id));
    showToast('Entry deleted');
    setView({ kind: 'list' });
    setConfirmDelete(null);
  };

  if (view.kind === 'compose') {
    const editing = view.editId ? entries.find(e => e.id === view.editId) : null;
    return <JournalCompose
      editing={editing}
      onCancel={() => setView(editing ? { kind: 'detail', id: editing.id } : { kind: 'list' })}
      onSave={(body, mood) => {
        if (editing) {
          updateEntry(editing.id, { body, mood });
          setView({ kind: 'detail', id: editing.id });
        } else {
          addEntry(body, mood);
          setView({ kind: 'list' });
        }
      }} />;
  }

  if (view.kind === 'detail') {
    const entry = entries.find(e => e.id === view.id);
    return <>
      <JournalDetail entry={entry}
      onBack={() => setView({ kind: 'list' })}
      onEdit={() => setView({ kind: 'compose', editId: entry.id })}
      onDelete={() => requestDelete(entry)}
      onToggleLock={(locked) => {
        updateEntry(entry.id, { locked });
        showToast(locked ? 'Entry locked' : 'Entry unlocked');
      }}
      toast={toast}
    />
    <ConfirmDialog
      open={!!confirmDelete}
      title="Delete this entry?"
      body={confirmDelete ? `Your entry from ${confirmDelete.date} will be permanently removed.` : ''}
      confirmLabel="Delete"
      onCancel={() => setConfirmDelete(null)}
      onConfirm={performDelete} />
    </>;
  }

  return (
    <div style={{ height: '100%', position: 'relative' }}>
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 110,
      boxSizing: 'border-box', animation: 'tabFade 0.3s ease-out' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '8px 20px 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
            margin: 0, lineHeight: '40px', letterSpacing: -0.6,
          }}>Journal</h1>
          <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 4, whiteSpace: 'nowrap' }}>
            {entries.length} entries · 4-day streak
          </div>
        </div>
        <button onClick={() => setView({ kind: 'compose' })} style={{
          width: 40, height: 40, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: T.sand, color: '#fff', fontSize: 24, fontWeight: 300,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(31,92,77,0.35)',
          transition: 'transform 0.15s',
        }}>+</button>
      </div>

      {entries.length > 0 && (
        <div style={{ padding: '16px 20px 0' }}>
          <SegmentedControl
            value={layout}
            onChange={setLayout}
            options={[
              { value: 'list', label: 'List' },
              { value: 'calendar', label: 'Calendar' },
            ]} />
        </div>
      )}

      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {entries.length === 0 ? (
          <EmptyState
            title="No entries yet"
            body="Capture how today felt. A sentence is enough — or just tap the mic and talk."
            cta="Start your first entry"
            onCta={() => setView({ kind: 'compose' })} />
        ) : layout === 'calendar' ? (
          <JournalCalendar entries={entries} onOpen={(e) => setView({ kind: 'detail', id: e.id })} onCompose={() => setView({ kind: 'compose' })} />
        ) : (
          <>
            <div style={{
              fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase',
              letterSpacing: 0.8, fontWeight: 600, padding: '0 6px',
            }}>June 2025</div>
            {entries.map((e) => (
              <JournalCell key={e.id} entry={e} onClick={() => setView({ kind: 'detail', id: e.id })} />
            ))}
          </>
        )}
      </div>
    </div>
      {toast && <Toast message={toast} bottom={130} />}
      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete this entry?"
        body={confirmDelete ? `Your entry from ${confirmDelete.date} will be permanently removed.` : ''}
        confirmLabel="Delete"
        onCancel={() => setConfirmDelete(null)}
        onConfirm={performDelete} />
    </div>
  );
}

// ─── CALENDAR VIEW ────────────────────────────────────────
function JournalCalendar({ entries, onOpen, onCompose }) {
  // Anchor to June 2025 (where the seed data lives).
  const [month, setMonth] = React.useState({ y: 2025, m: 5 }); // m: 0-indexed (5 = June)
  const byKey = React.useMemo(() => {
    const m = {};
    entries.forEach(e => { if (e.dateKey) m[e.dateKey] = e; });
    return m;
  }, [entries]);

  const monthName = new Date(month.y, month.m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const first = new Date(month.y, month.m, 1);
  const daysInMonth = new Date(month.y, month.m + 1, 0).getDate();
  const startWeekday = first.getDay(); // 0 = Sun
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const todayKey = '2025-06-12'; // "today" in the demo
  const [selectedKey, setSelectedKey] = React.useState(null);
  const selectedEntry = selectedKey ? byKey[selectedKey] : null;

  const shiftMonth = (dir) => {
    setSelectedKey(null);
    setMonth(({ y, m }) => {
      let nm = m + dir, ny = y;
      if (nm < 0) { nm = 11; ny -= 1; }
      if (nm > 11) { nm = 0; ny += 1; }
      return { y: ny, m: nm };
    });
  };

  const monthEntries = entries.filter(e => e.dateKey && e.dateKey.startsWith(`${month.y}-${String(month.m + 1).padStart(2, '0')}`));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        background: T.card, borderRadius: 16, padding: '14px 14px 16px',
        boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
      }}>
        {/* month nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px 12px' }}>
          <CalendarNavBtn dir="prev" onClick={() => shiftMonth(-1)} />
          <div style={{ fontFamily: T.serif, fontSize: 20, color: T.ink, letterSpacing: -0.2 }}>
            {monthName}
          </div>
          <CalendarNavBtn dir="next" onClick={() => shiftMonth(1)} />
        </div>

        {/* weekday header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 6 }}>
          {['S','M','T','W','T','F','S'].map((d, i) => (
            <div key={i} style={{
              textAlign: 'center', fontFamily: T.sans, fontSize: 10, fontWeight: 600,
              color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, padding: '4px 0',
            }}>{d}</div>
          ))}
        </div>

        {/* day grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {cells.map((d, i) => {
            if (d == null) return <div key={i} style={{ aspectRatio: '1 / 1' }} />;
            const key = `${month.y}-${String(month.m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const entry = byKey[key];
            const isToday = key === todayKey;
            const isSelected = key === selectedKey;
            return (
              <button key={i} onClick={() => {
                if (entry) { setSelectedKey(isSelected ? null : key); }
              }} style={{
                aspectRatio: '1 / 1', border: 'none', cursor: entry ? 'pointer' : 'default',
                background: isSelected ? T.sand : entry ? T.sandSoft : 'transparent',
                borderRadius: 10, padding: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: 2, position: 'relative',
                outline: isToday && !isSelected ? `1.5px solid ${T.sand}` : 'none',
                outlineOffset: -2,
                transition: 'all 0.15s',
              }}>
                <span style={{
                  fontFamily: T.sans, fontSize: 13,
                  fontWeight: entry ? 600 : 400,
                  color: isSelected ? '#fff' : entry ? T.sand : T.ink3,
                }}>{d}</span>
                {entry && !isSelected && entry.locked && (
                  <svg width="7" height="8" viewBox="0 0 7 8" fill="none">
                    <rect x="1" y="3.5" width="5" height="4" rx="0.8" fill={T.sand}/>
                    <path d="M2 3.5V2.3c0-1 .6-1.6 1.5-1.6S5 1.3 5 2.3v.8" stroke={T.sand} strokeWidth="0.9" fill="none"/>
                  </svg>
                )}
                {entry && !isSelected && !entry.locked && (
                  <span style={{ width: 4, height: 4, borderRadius: 999, background: T.sand }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* selected day preview, or month summary */}
      {selectedEntry ? (
        <div style={{ animation: 'fadeInUp 0.25s ease-out' }}>
          <JournalCell entry={selectedEntry} onClick={() => onOpen(selectedEntry)} />
        </div>
      ) : (
        <div style={{
          background: T.card, borderRadius: 16, padding: 16,
          boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 999, background: T.sandSoft,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <span style={{ fontFamily: T.serif, fontSize: 18, color: T.sand }}>{monthEntries.length}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: T.ink }}>
              {monthEntries.length === 0 ? 'No entries this month' :
                monthEntries.length === 1 ? '1 entry this month' :
                `${monthEntries.length} entries this month`}
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 2 }}>
              {monthEntries.length === 0 ? 'Start by writing one now.' : 'Tap a highlighted day to read.'}
            </div>
          </div>
          {monthEntries.length === 0 && (
            <button onClick={onCompose} style={{
              padding: '8px 14px', borderRadius: 999, border: 'none', cursor: 'pointer',
              background: T.sand, color: '#fff', fontFamily: T.sans, fontSize: 12, fontWeight: 600,
            }}>Write</button>
          )}
        </div>
      )}
    </div>
  );
}

function CalendarNavBtn({ dir, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 32, height: 32, borderRadius: 999, border: 'none', cursor: 'pointer',
      background: T.bg2,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="8" height="12" viewBox="0 0 8 12" fill="none"
        style={{ transform: dir === 'next' ? 'scaleX(-1)' : 'none' }}>
        <path d="M6 1L1.2 6 6 11" stroke={T.ink2} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

function JournalCell({ entry, onClick }) {
  const preview = entry.body.length > 100 ? entry.body.slice(0, 100) + '…' : entry.body;
  return (
    <button onClick={onClick} style={{
      background: T.card, border: 'none', borderRadius: 16, padding: 16,
      cursor: 'pointer', textAlign: 'left',
      boxShadow: '0 1px 3px rgba(14,31,27,0.05)',
      display: 'flex', gap: 14, alignItems: 'flex-start',
      position: 'relative', overflow: 'hidden',
      transition: 'transform 0.15s',
    }}>
      {entry.locked && (
        <div style={{
          position: 'absolute', inset: 0,
          backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
          background: 'rgba(244,247,243,0.45)',
          pointerEvents: 'none',
        }} />
      )}
      <div style={{ flex: 1, zIndex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink, marginBottom: 4 }}>
          {entry.date}
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 15, color: T.ink2, lineHeight: '21px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {entry.locked ? '••••• ••••••••• ••• •••••••• ••••• ••••• ••••••••' : preview}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, zIndex: 1 }}>
        <div style={{
          padding: '4px 10px', borderRadius: 999, background: T.sandSoft,
          fontFamily: T.mono, fontSize: 12, color: T.sand, fontWeight: 600,
        }}>{entry.score}</div>
        {entry.locked && (
          <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
            <rect x="2" y="7" width="10" height="8" rx="1.5" fill={T.sand}/>
            <path d="M4 7V4.5C4 2.5 5.3 1 7 1s3 1.5 3 3.5V7" stroke={T.sand} strokeWidth="1.5" fill="none"/>
          </svg>
        )}
      </div>
    </button>
  );
}

// ─── DETAIL ──────────────────────────────────────────────
function JournalDetail({ entry, onBack, onEdit, onDelete, onToggleLock, toast }) {
  const [unlocked, setUnlocked] = React.useState(!entry.locked);
  const [showLockSheet, setShowLockSheet] = React.useState(false);

  React.useEffect(() => { setUnlocked(!entry.locked); }, [entry.id]);

  if (!unlocked) {
    return <PinPrompt date={entry.date}
      mode="unlock"
      onBack={onBack}
      onSuccess={() => setUnlocked(true)} />;
  }

  return (
    <>
      <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 90,
        animation: 'fadeIn 0.3s ease-out' }}>
        <div style={{ height: 60 }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 16px 16px' }}>
          <button onClick={onBack} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 6,
            fontFamily: T.sans, fontSize: 14, color: T.ink2, display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
              <path d="M7 1L1.5 7 7 13" stroke={T.ink2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Journal
          </button>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setShowLockSheet(true)} style={iconBtn} title={entry.locked ? 'Unlock entry' : 'Lock entry'}>
              {entry.locked ? (
                <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                  <rect x="3" y="8" width="10" height="9" rx="1.5" fill={T.sand}/>
                  <path d="M5 8V4.5C5 2.5 6.3 1 8 1s3 1.5 3 3.5V5" stroke={T.sand} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                  <rect x="3" y="8" width="10" height="9" rx="1.5" fill="none" stroke={T.ink2} strokeWidth="1.4"/>
                  <path d="M5 8V4.5C5 2.5 6.3 1 8 1s3 1.5 3 3.5V5" stroke={T.ink2} strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                </svg>
              )}
            </button>
            <button onClick={onEdit} style={iconBtn} title="Edit">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M1 13l2-5 8-8 4 4-8 8-5 1z" stroke={T.ink2} strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
              </svg>
            </button>
            {onDelete && (
              <button onClick={onDelete} style={iconBtn} title="Delete">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                  <path d="M2 4h10M5 4V2.5A1 1 0 016 1.5h2a1 1 0 011 1V4M3 4l.8 10a1.5 1.5 0 001.5 1.4h3.4A1.5 1.5 0 0010.2 14L11 4"
                    stroke={T.clay} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        <div style={{ padding: '0 24px' }}>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
            {entry.date}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
            <div style={{
              padding: '6px 12px', borderRadius: 999, background: T.sandSoft,
              fontFamily: T.mono, fontSize: 13, color: T.sand, fontWeight: 600,
            }}>Score {entry.score}</div>
            {entry.mood && (
              <div style={{
                padding: '6px 12px', borderRadius: 999, background: T.bg2,
                fontFamily: T.sans, fontSize: 12, color: T.ink2, fontWeight: 600,
                letterSpacing: 0.3,
              }}>{entry.mood}</div>
            )}
          </div>
          <div style={{
            marginTop: 28, fontFamily: T.serif, fontSize: 24, fontWeight: 400,
            color: T.ink, lineHeight: '36px', letterSpacing: -0.3,
          }}>
            {entry.body}
          </div>

          {entry.locked && (
            <div style={{
              marginTop: 32, padding: 16, borderRadius: 14, background: T.sandSoft,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                <rect x="3" y="9" width="12" height="10" rx="2" fill={T.sand}/>
                <path d="M5 9V5C5 2.8 6.8 1 9 1s4 1.8 4 4v4" stroke={T.sand} strokeWidth="1.6" fill="none" strokeLinecap="round"/>
              </svg>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: T.sand }}>
                  Locked
                </div>
                <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 2 }}>
                  Encrypted locally · PIN required to open
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showLockSheet && (
        <LockSheet locked={entry.locked}
          onCancel={() => setShowLockSheet(false)}
          onConfirm={() => { onToggleLock(!entry.locked); setShowLockSheet(false); }} />
      )}

      {toast && <Toast message={toast} bottom={40} />}
    </>
  );
}

// ─── LOCK / UNLOCK SHEET ─────────────────────────────────
function LockSheet({ locked, onCancel, onConfirm }) {
  // Locking an entry: no PIN needed (this is the demo PIN you've already set in Profile).
  // Removing the lock: ask for the unlock PIN to confirm.
  if (!locked) {
    // about to lock: confirm dialog
    return (
      <div style={{ position: 'absolute', inset: 0, zIndex: 150, animation: 'fadeIn 0.18s' }}>
        <div onClick={onCancel} style={{ position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)' }} />
        <div style={{
          position: 'absolute', top: '50%', left: 24, right: 24,
          transform: 'translateY(-50%)', background: T.bg,
          borderRadius: 20, padding: 24, animation: 'scaleIn 0.22s ease-out',
          boxShadow: '0 20px 60px rgba(14,31,27,0.4)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 999, background: T.sandSoft,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
                <rect x="3" y="11" width="16" height="13" rx="2.5" fill={T.sand}/>
                <path d="M6 11V7c0-2.8 2.2-5 5-5s5 2.2 5 5v4" stroke={T.sand} strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div style={{
            fontFamily: T.serif, fontSize: 22, fontWeight: 400, color: T.ink,
            textAlign: 'center', letterSpacing: -0.3,
          }}>Lock this entry?</div>
          <div style={{
            fontFamily: T.sans, fontSize: 14, color: T.ink2,
            textAlign: 'center', marginTop: 10, lineHeight: '20px',
          }}>
            It’ll be blurred in your list and require your PIN (or Face ID) to open.
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <button onClick={onCancel} style={{
              flex: 1, height: 48, borderRadius: 999, border: `1.5px solid ${T.div}`,
              background: 'transparent', cursor: 'pointer',
              fontFamily: T.sans, fontSize: 15, color: T.ink, fontWeight: 600,
            }}>Cancel</button>
            <button onClick={onConfirm} style={{
              flex: 1, height: 48, borderRadius: 999, border: 'none',
              background: T.sand, color: '#fff', cursor: 'pointer',
              fontFamily: T.sans, fontSize: 15, fontWeight: 600,
            }}>Lock</button>
          </div>
        </div>
      </div>
    );
  }
  // already locked: confirm by entering PIN to remove
  return (
    <PinPrompt
      date={null}
      mode="remove-lock"
      onBack={onCancel}
      onSuccess={onConfirm} />
  );
}

// ─── PIN PROMPT ──────────────────────────────────────────
function PinPrompt({ date, mode, onBack, onSuccess }) {
  // modes: 'unlock' (entering PIN), 'set-lock' (confirm to lock), 'remove-lock' (confirm to unlock)
  const [pin, setPin] = React.useState('');
  const [confirmPin, setConfirmPin] = React.useState('');
  const [phase, setPhase] = React.useState(mode === 'set-lock' ? 'set' : 'enter');
  const [shake, setShake] = React.useState(false);
  const [attempts, setAttempts] = React.useState(0);
  const [success, setSuccess] = React.useState(false);

  const CORRECT_PIN = '1234';
  const target = phase === 'set' ? pin : confirmPin;
  const onTarget = phase === 'set' ? setPin : setConfirmPin;

  const titles = {
    enter: mode === 'remove-lock' ? 'Confirm with PIN' : 'Enter your PIN',
    set: 'Set a 4-digit PIN',
    confirm: 'Confirm your PIN',
  };
  const subs = {
    enter: mode === 'remove-lock' ? 'To remove the lock from this entry' : (date || 'Locked entry'),
    set: 'Used to lock this entry',
    confirm: 'Type the same PIN again',
  };

  const handleDigit = (d) => {
    if (target.length >= 4) return;
    const next = target + d;
    onTarget(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (mode === 'set-lock') {
          if (phase === 'set') {
            // For demo: skip confirm step; just lock with this PIN
            setSuccess(true);
            setTimeout(() => onSuccess(), 350);
          }
        } else if (mode === 'unlock' || mode === 'remove-lock') {
          if (next === CORRECT_PIN) {
            setSuccess(true);
            setTimeout(() => onSuccess(), 350);
          } else {
            setShake(true);
            setAttempts(a => a + 1);
            setTimeout(() => { setShake(false); onTarget(''); }, 500);
          }
        }
      }, 220);
    }
  };
  const handleDel = () => onTarget(target.slice(0, -1));

  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column',
      animation: 'fadeIn 0.2s ease-out' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '0 16px 12px' }}>
        <button onClick={onBack} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
          fontFamily: T.sans, fontSize: 14, color: T.ink2, display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
            <path d="M7 1L1.5 7 7 13" stroke={T.ink2} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Cancel
        </button>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 24px' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 999, background: T.sandSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: success ? 'haloPulse 0.4s' : 'none',
        }}>
          {success ? (
            <svg width="32" height="32" viewBox="0 0 32 32">
              <path d="M8 16l5 5 11-11" stroke={T.sand} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="30" style={{ animation: 'checkmark 0.4s ease-out forwards' }}/>
            </svg>
          ) : (
            <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
              <rect x="5" y="15" width="22" height="18" rx="3" fill={T.sand}/>
              <path d="M9 15V9C9 4.6 12.1 1.5 16 1.5S23 4.6 23 9v6" stroke={T.sand} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <circle cx="16" cy="23" r="2" fill={T.bg}/>
            </svg>
          )}
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
          marginTop: 22, textAlign: 'center', letterSpacing: -0.4,
        }}>{titles[phase]}</div>
        <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 6, textAlign: 'center' }}>
          {subs[phase]}
        </div>
        {attempts > 0 && !success && (
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.clay, marginTop: 10 }}>
            Wrong PIN. Hint: 1234.
          </div>
        )}

        {/* dots */}
        <div style={{
          display: 'flex', gap: 18, marginTop: 26,
          animation: shake ? 'shake 0.5s' : 'none',
        }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              width: 14, height: 14, borderRadius: 999,
              background: i < target.length ? T.sand : 'transparent',
              border: `1.5px solid ${i < target.length ? T.sand : '#C5CCC8'}`,
              transition: 'all 0.15s', transform: i < target.length ? 'scale(1.1)' : 'scale(1)',
            }} />
          ))}
        </div>

        {/* keypad */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 72px)',
          gap: '12px 22px', marginTop: 30,
        }}>
          {['1','2','3','4','5','6','7','8','9'].map(d => (
            <PinKey key={d} digit={d} onClick={() => handleDigit(d)} />
          ))}
          <div />
          <PinKey digit="0" onClick={() => handleDigit('0')} />
          <button onClick={handleDel} style={{
            width: 72, height: 52, border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <path d="M7 1h13a2 2 0 012 2v10a2 2 0 01-2 2H7l-6-7L7 1z" fill="none" stroke={T.ink2} strokeWidth="1.5"/>
              <path d="M10 5l6 6M16 5l-6 6" stroke={T.ink2} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {mode === 'unlock' && (
          <button style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 8,
            marginTop: 24, fontFamily: T.sans, fontSize: 13, color: T.sand, fontWeight: 500,
          }}>Use Face ID</button>
        )}
      </div>
    </div>
  );
}

function PinKey({ digit, onClick }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        width: 72, height: 52, borderRadius: 26, border: 'none',
        background: pressed ? T.bg2 : 'transparent',
        fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink,
        cursor: 'pointer', transition: 'background 0.1s, transform 0.1s',
        transform: pressed ? 'scale(0.95)' : 'scale(1)',
      }}>{digit}</button>
  );
}

// ─── COMPOSE / EDIT ──────────────────────────────────────
function JournalCompose({ editing, onCancel, onSave }) {
  const [body, setBody] = React.useState(editing?.body || '');
  const [mood, setMood] = React.useState(editing?.mood || null);
  const [recording, setRecording] = React.useState(false);
  const textareaRef = React.useRef(null);
  const moods = ['Low', 'Calm', 'Good', 'Great', 'Best'];
  const today = editing ? editing.date :
    new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // Fake voice transcription
  const baseBodyRef = React.useRef('');
  React.useEffect(() => {
    if (!recording) return;
    baseBodyRef.current = body.length > 0 && !body.endsWith(' ') ? body + ' ' : body;
    const dictation = "Today felt quietly good. The kind of day that doesn't ask for much, but gives back something steady. I keep noticing how much better I sleep when I stop scrolling by ten.";
    let i = 0;
    let cancelled = false;
    const id = setInterval(() => {
      if (cancelled) return;
      i++;
      setBody(baseBodyRef.current + dictation.slice(0, i));
      if (i >= dictation.length) { clearInterval(id); setRecording(false); }
    }, 28);
    return () => { cancelled = true; clearInterval(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recording]);

  return (
    <div style={{ height: '100%', background: T.bg, display: 'flex', flexDirection: 'column',
      animation: 'fadeIn 0.2s ease-out' }}>
      <div style={{ height: 60 }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 20px 16px' }}>
        <button onClick={onCancel} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
          fontFamily: T.sans, fontSize: 15, color: T.ink2,
        }}>Cancel</button>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: 0.6 }}>{editing ? 'Editing' : 'New entry'}</div>
        <button onClick={() => onSave(body, mood)} disabled={!body.trim()} style={{
          background: 'none', border: 'none', cursor: body.trim() ? 'pointer' : 'default', padding: 6,
          fontFamily: T.sans, fontSize: 15, fontWeight: 600, color: body.trim() ? T.sand : T.ink3,
        }}>{editing ? 'Save' : 'Done'}</button>
      </div>
      <div style={{ padding: '0 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
          {today} {!editing && '· Score 78'}
        </div>
        <textarea ref={textareaRef} autoFocus value={body} onChange={e => setBody(e.target.value)}
          placeholder="What's on your mind?"
          style={{
            flex: 1, marginTop: 16, border: 'none', background: 'transparent',
            outline: 'none', resize: 'none',
            fontFamily: T.serif, fontSize: 22, color: T.ink, lineHeight: '32px', letterSpacing: -0.2,
          }} />

        {recording && <Waveform />}

        <div style={{
          padding: '14px 0 24px',
          borderTop: `1px solid ${T.div}`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <button onClick={() => setRecording(!recording)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer', padding: 0,
          }}>
            <MicButton size={48} recording={recording} />
          </button>
          <div style={{ flex: 1, display: 'flex', gap: 6, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            {moods.map(m => (
              <button key={m} onClick={() => setMood(m === mood ? null : m)} style={{
                padding: '8px 12px', border: 'none', borderRadius: 999, cursor: 'pointer',
                background: mood === m ? T.sandSoft : T.bg2,
                fontFamily: T.sans, fontSize: 12, fontWeight: 600,
                color: mood === m ? T.sand : T.ink2,
                letterSpacing: 0.2,
                transform: mood === m ? 'scale(1.04)' : 'scale(1)',
                transition: 'all 0.2s',
              }}>{m}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Waveform() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, height: 32,
      padding: '14px 16px', background: T.sandSoft, borderRadius: 12, marginBottom: 12,
    }}>
      {[...Array(32)].map((_, i) => (
        <div key={i} style={{
          width: 3, borderRadius: 2, background: T.sand,
          animation: `waveBar 0.7s ease-in-out infinite`,
          animationDelay: `${(i * 0.06) % 0.7}s`,
        }} />
      ))}
      <span style={{ marginLeft: 12, fontFamily: T.sans, fontSize: 11, color: T.sand, fontWeight: 600,
        textTransform: 'uppercase', letterSpacing: 0.8 }}>Listening</span>
    </div>
  );
}

const iconBtn = {
  width: 36, height: 36, borderRadius: 999, background: T.card, border: 'none',
  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
  boxShadow: '0 1px 3px rgba(14,31,27,0.06)',
};

Object.assign(window, { JournalScreen });

// ─── NOTIFICATIONS SCREEN ────────────────────────────────
function NotificationsScreen({ settings, update, onBack }) {
  const [localReminders, setLocalReminders] = React.useState([
    { id: 'wind-down', label: 'Wind-down reminder', time: '10:50 pm', on: true, source: 'insight', deletable: true },
    { id: 'hydration', label: 'Hydration check-in', time: '2:00 pm', on: false, source: 'system', deletable: false },
  ]);
  const toggleLocal = (id) => setLocalReminders(rs => rs.map(r => r.id === id ? { ...r, on: !r.on } : r));
  const deleteLocal = (id) => setLocalReminders(rs => rs.filter(r => r.id !== id));

  const ReminderRow = ({ label, time, isOn, onToggle, source, onDelete, isLast }) => (
    <div style={{
      padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12,
      borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{label}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
          <span style={{ fontFamily: T.mono, fontSize: 11, color: T.ink3 }}>{time}</span>
          {source === 'insight' && (
            <span style={{
              fontFamily: T.sans, fontSize: 9, fontWeight: 600, color: T.sand,
              background: T.sandSoft, borderRadius: 4, padding: '1px 5px',
              textTransform: 'uppercase', letterSpacing: 0.4,
            }}>From insight</span>
          )}
        </div>
      </div>
      {onDelete && (
        <button onClick={onDelete} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 2l10 10M12 2L2 12" stroke={T.clay} strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>
      )}
      <div onClick={onToggle} style={{
        width: 44, height: 26, borderRadius: 13, cursor: 'pointer',
        background: isOn ? T.sand : T.div,
        position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}>
        <div style={{
          position: 'absolute', top: 3, left: isOn ? 21 : 3,
          width: 20, height: 20, borderRadius: 999, background: '#fff',
          boxShadow: '0 1px 3px rgba(14,31,27,0.18)', transition: 'left 0.2s',
        }} />
      </div>
    </div>
  );

  return (
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 110,
      boxSizing: 'border-box', animation: 'tabFade 0.25s ease-out' }}>
      <div style={{ height: 60 }} />

      {/* back nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px 0' }}>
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
        <h1 style={{ fontFamily: T.serif, fontSize: 28, fontWeight: 400, color: T.ink, margin: 0, letterSpacing: -0.4 }}>
          Reminders
        </h1>
      </div>

      {/* scheduled from settings */}
      <SettingsGroup title="Scheduled">
        <ReminderRow label="Morning score" time={settings.morningTime}
          isOn={settings.morningScore} onToggle={() => update('morningScore', !settings.morningScore)} />
        <ReminderRow label="Nutrition reminder" time="1:00 pm"
          isOn={settings.nutritionReminder} onToggle={() => update('nutritionReminder', !settings.nutritionReminder)} />
        <ReminderRow label="Movement reminder" time="4:30 pm"
          isOn={settings.movementReminder} onToggle={() => update('movementReminder', !settings.movementReminder)} />
        <ReminderRow label="Weekly summary" time="Sun 8:00 am"
          isOn={settings.weeklySummary} onToggle={() => update('weeklySummary', !settings.weeklySummary)} isLast />
      </SettingsGroup>

      {/* insight-triggered reminders */}
      <SettingsGroup title="From insights">
        {localReminders.length === 0 ? (
          <div style={{ padding: '20px 18px', fontFamily: T.sans, fontSize: 13, color: T.ink3 }}>
            Reminders you set from insights will appear here.
          </div>
        ) : localReminders.map((r, i) => (
          <ReminderRow key={r.id} label={r.label} time={r.time}
            isOn={r.on} onToggle={() => toggleLocal(r.id)}
            source={r.source}
            onDelete={r.deletable ? () => deleteLocal(r.id) : undefined}
            isLast={i === localReminders.length - 1} />
        ))}
      </SettingsGroup>

      {/* tip */}
      <div style={{ margin: '20px 16px 0', padding: '14px 16px', borderRadius: 14, background: T.bg2 }}>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, lineHeight: '19px' }}>
          Reminders from your daily insights appear here automatically when you tap "Set reminder."
        </div>
      </div>
    </div>
  );
}

// HealthCubed — Profile / Settings (fully interactive)

function ProfileScreen({ user, onReset }) {
  // Persistent settings state for the demo
  const [settings, setSettings] = React.useState({
    calorieGoal: 2200,
    macros: { p: 25, c: 50, f: 25 },
    stepGoal: 10000,
    bedtime: '23:00',
    waketime: '06:30',
    socialReminders: true,
    morningScore: true,
    morningTime: '07:30',
    nutritionReminder: true,
    movementReminder: false,
    weeklySummary: true,
    pin: '1234',
    faceID: true,
    healthConnected: true,
    name: user?.name || 'Friend',
  });
  const update = (k, v) => setSettings(s => ({ ...s, [k]: v }));
  const [modal, setModal] = React.useState(null);
  const [profileView, setProfileView] = React.useState('main'); // 'main' | 'notifications'
  const [toast, setToast] = React.useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  if (profileView === 'notifications') {
    return <NotificationsScreen settings={settings} update={update} onBack={() => setProfileView('main')} />;
  }

  return (
    <div style={{ height: '100%', position: 'relative' }}>
    <div style={{ height: '100%', background: T.bg, overflow: 'auto', paddingBottom: 110,
      boxSizing: 'border-box',
      animation: 'tabFade 0.3s ease-out' }}>
      <div style={{ height: 60 }} />
      <div style={{ padding: '8px 20px 0' }}>
        <h1 style={{
          fontFamily: T.serif, fontSize: 36, fontWeight: 400, color: T.ink,
          margin: 0, lineHeight: '40px', letterSpacing: -0.6,
        }}>You</h1>
      </div>

      {/* Profile header */}
      <button onClick={() => setModal('editName')} style={{
        width: '100%', background: 'none', border: 'none', cursor: 'pointer',
        padding: '20px 20px 0', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
      }}>
        <Avatar name={settings.name} size={64} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink, lineHeight: '30px' }}>
            {settings.name?.split(' ')[0]}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 2 }}>
            Focused on Athletic Performance
          </div>
        </div>
        <div style={{
          padding: '8px 14px', borderRadius: 999, border: `1.5px solid ${T.div}`,
          background: 'transparent',
          fontFamily: T.sans, fontSize: 12, color: T.ink2, fontWeight: 500,
        }}>Edit</div>
      </button>

      {/* Stats summary */}
      <div style={{ padding: '20px 16px 0', display: 'flex', gap: 10 }}>
        <MiniStatCard label="Streak" value="14" sub="days" />
        <MiniStatCard label="Total" value="86" sub="days logged" />
        <MiniStatCard label="Weekly avg" value="74" sub="score" />
      </div>

      {/* Tracking */}
      <SettingsGroup title="Tracking">
        <SettingsRow label="Calorie goal" detail={`${settings.calorieGoal.toLocaleString()} kcal`}
          onClick={() => setModal('calorie')} />
        <SettingsRow label="Macro split"
          detail={`P ${settings.macros.p} · C ${settings.macros.c} · F ${settings.macros.f}`}
          onClick={() => setModal('macros')} />
        <SettingsRow label="Daily steps" detail={settings.stepGoal.toLocaleString()}
          onClick={() => setModal('steps')} />
        <SettingsRow label="Sleep target" detail={`${settings.bedtime} → ${settings.waketime}`}
          onClick={() => setModal('sleep')} />
        <SettingsRow label="Social reminders" toggle isOn={settings.socialReminders}
          onToggle={() => update('socialReminders', !settings.socialReminders)} isLast />
      </SettingsGroup>

      {/* Notifications */}
      <SettingsGroup title="Notifications" action={{ label: 'Manage', onPress: () => setProfileView('notifications') }}>
        <SettingsRow label="Morning score" detail={settings.morningTime} toggle
          isOn={settings.morningScore}
          onToggle={() => update('morningScore', !settings.morningScore)} />
        <SettingsRow label="Nutrition reminder" toggle
          isOn={settings.nutritionReminder}
          onToggle={() => update('nutritionReminder', !settings.nutritionReminder)} />
        <SettingsRow label="Movement reminder" toggle
          isOn={settings.movementReminder}
          onToggle={() => update('movementReminder', !settings.movementReminder)} />
        <SettingsRow label="Weekly summary" toggle isOn={settings.weeklySummary}
          onToggle={() => update('weeklySummary', !settings.weeklySummary)} isLast />
      </SettingsGroup>

      {/* Privacy & data */}
      <SettingsGroup title="Privacy & data">
        <SettingsRow label="Journal PIN" detail="••••"
          onClick={() => setModal('pin')} />
        <SettingsRow label="Face ID for journal" toggle isOn={settings.faceID}
          onToggle={() => update('faceID', !settings.faceID)} />
        <SettingsRow label="Export data" onClick={() => showToast('Preparing export…')} />
        <SettingsRow label="Apple Health"
          detail={settings.healthConnected ? 'Connected' : 'Off'}
          detailColor={settings.healthConnected ? T.sage : T.ink3}
          onClick={() => setModal('health')} />
        <SettingsRow label="Delete all data" danger
          onClick={() => setModal('delete')} isLast />
      </SettingsGroup>

      {/* About */}
      <SettingsGroup title="About">
        <SettingsRow label="App version" detail="1.0.0" chevron={false} />
        <SettingsRow label="Privacy policy" onClick={() => showToast('Opening policy…')} />
        <SettingsRow label="Terms of service" onClick={() => showToast('Opening terms…')} />
        <SettingsRow label="Rate the app" onClick={() => showToast('Thanks!')} isLast />
      </SettingsGroup>

      {/* Sign out */}
      <div style={{ padding: '28px 16px 8px' }}>
        <button onClick={() => setModal('signout')} style={{
          width: '100%', height: 52, borderRadius: 14,
          border: `1.5px solid ${T.clay}`, background: 'transparent', cursor: 'pointer',
          fontFamily: T.sans, fontSize: 15, fontWeight: 500, color: T.clay,
          letterSpacing: 0.1,
        }}>Sign out</button>
      </div>

      <div style={{ padding: '8px 32px 24px', display: 'flex', justifyContent: 'center' }}>
        <button onClick={onReset} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 8,
          fontFamily: T.sans, fontSize: 12, color: T.ink3,
        }}>Restart onboarding (demo)</button>
      </div>
    </div>

      {/* Modals (rendered outside the scroll container so they overlay correctly) */}
      {modal === 'calorie' && (
        <StepperModal title="Calorie goal" unit="kcal"
          value={settings.calorieGoal} step={50} min={1000} max={5000}
          onCancel={() => setModal(null)}
          onSave={(v) => { update('calorieGoal', v); setModal(null); showToast('Goal updated'); }} />
      )}
      {modal === 'steps' && (
        <StepperModal title="Daily step goal" unit="steps"
          value={settings.stepGoal} step={500} min={1000} max={30000}
          onCancel={() => setModal(null)}
          onSave={(v) => { update('stepGoal', v); setModal(null); showToast('Goal updated'); }} />
      )}
      {modal === 'macros' && (
        <MacroModal value={settings.macros}
          onCancel={() => setModal(null)}
          onSave={(v) => { update('macros', v); setModal(null); showToast('Macros updated'); }} />
      )}
      {modal === 'sleep' && (
        <SleepModal bedtime={settings.bedtime} waketime={settings.waketime}
          onCancel={() => setModal(null)}
          onSave={(b, w) => { update('bedtime', b); update('waketime', w); setModal(null); showToast('Sleep target saved'); }} />
      )}
      {modal === 'pin' && (
        <PinChangeModal current={settings.pin}
          onCancel={() => setModal(null)}
          onSave={(p) => { update('pin', p); setModal(null); showToast('PIN updated'); }} />
      )}
      {modal === 'health' && (
        <HealthModal connected={settings.healthConnected}
          onCancel={() => setModal(null)}
          onToggle={() => { update('healthConnected', !settings.healthConnected); setModal(null);
            showToast(settings.healthConnected ? 'Disconnected' : 'Connected'); }} />
      )}
      {modal === 'editName' && (
        <NameModal name={settings.name}
          onCancel={() => setModal(null)}
          onSave={(n) => { update('name', n); setModal(null); showToast('Name updated'); }} />
      )}
      {modal === 'delete' && (
        <DeleteModal
          onCancel={() => setModal(null)}
          onConfirm={() => { setModal(null); showToast('Demo only — no data deleted'); }} />
      )}
      <ConfirmDialog
        open={modal === 'signout'}
        title="Sign out?"
        body="You'll need to sign back in to access your data."
        confirmLabel="Sign out"
        cancelLabel="Stay"
        destructive={false}
        onCancel={() => setModal(null)}
        onConfirm={() => onReset()} />

      {toast && <Toast message={toast} />}
    </div>
  );
}

function MiniStatCard({ label, value, sub }) {
  return (
    <div style={{
      flex: 1, background: T.card, borderRadius: 14, padding: 14,
      boxShadow: '0 1px 3px rgba(14,31,27,0.06)',
    }}>
      <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ fontFamily: T.serif, fontSize: 30, fontWeight: 400, color: T.ink, marginTop: 6, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2 }}>
        {sub}
      </div>
    </div>
  );
}

function SettingsGroup({ title, action, children }) {
  return (
    <div style={{ marginTop: 28 }}>
      <div style={{ padding: '0 24px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: T.sans, fontSize: 11,
          color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>{title}</div>
        {action && (
          <button onClick={action.onPress} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            fontFamily: T.sans, fontSize: 12, color: T.sand, fontWeight: 600,
          }}>{action.label}</button>
        )}
      </div>
      <div style={{ margin: '0 16px', background: T.card, borderRadius: 16, overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(14,31,27,0.05)' }}>
        {children}
      </div>
    </div>
  );
}

function SettingsRow({ icon, label, detail, detailColor, toggle, isOn, onToggle, danger, chevron = true, isLast, onClick }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <div onClick={onClick && !toggle ? onClick : undefined}
      onPointerDown={() => onClick && !toggle && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px',
        borderBottom: isLast ? 'none' : `1px solid ${T.div}`,
        cursor: onClick || toggle ? 'pointer' : 'default',
        background: pressed ? T.bg : 'transparent',
        transition: 'background 0.1s',
      }}>
      {icon && (
        <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{icon}</span>
      )}
      <span style={{
        flex: 1, fontFamily: T.sans, fontSize: 14,
        color: danger ? T.clay : T.ink, fontWeight: 500,
      }}>{label}</span>
      {detail && (
        <span style={{ fontFamily: T.sans, fontSize: 13, color: detailColor || T.ink2 }}>{detail}</span>
      )}
      {toggle && (
        <button onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{
          width: 44, height: 26, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: isOn ? T.sage : '#D5D9D2',
          position: 'relative', padding: 2, transition: 'background 0.25s',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: 999, background: '#fff',
            transform: `translateX(${isOn ? 18 : 0}px)`,
            transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }} />
        </button>
      )}
      {!toggle && chevron && (
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
          <path d="M1 1l5 5-5 5" stroke={T.ink3} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

// ─── Toast ───────────────────────────────────────────────
function Toast({ message, type = 'success', bottom = 120 }) {
  const icons = {
    success: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="7.5" cy="7.5" r="7" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
        <path d="M4.5 7.5l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    info: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="7.5" cy="7.5" r="7" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
        <path d="M7.5 7v4M7.5 4.5v.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
    error: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="7.5" cy="7.5" r="7" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
        <path d="M5 5l5 5M10 5l-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  };
  return (
    <div style={{
      position: 'absolute', bottom, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '11px 18px', borderRadius: 999,
      background: type === 'error' ? '#8B3A3A' : T.ink,
      color: '#fff',
      fontFamily: T.sans, fontSize: 13, fontWeight: 500,
      animation: 'fadeInUp 0.22s cubic-bezier(0.2,0.9,0.3,1)',
      boxShadow: '0 8px 28px rgba(14,31,27,0.32)', zIndex: 95,
      whiteSpace: 'nowrap', letterSpacing: 0.1,
    }}>
      {icons[type] || icons.success}
      {message}
    </div>
  );
}

// ─── Modal scaffold ──────────────────────────────────────
function SettingsModal({ title, subtitle, onCancel, onSave, saveLabel = 'Save', saveDisabled, children }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 150, animation: 'fadeIn 0.18s',
    }}>
      <div onClick={onCancel} style={{
        position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, background: T.bg,
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        animation: 'slideUp 0.3s cubic-bezier(0.2,0.9,0.3,1)',
        paddingBottom: 36,
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 6px' }}>
          <div style={{ width: 32, height: 4, borderRadius: 999, background: '#D0CCC6' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 20px 4px' }}>
          <button onClick={onCancel} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 6,
            fontFamily: T.sans, fontSize: 15, color: T.ink2,
          }}>Cancel</button>
          <div style={{
            fontFamily: T.serif, fontSize: 18, fontWeight: 400, color: T.ink,
          }}>{title}</div>
          <button onClick={onSave} disabled={saveDisabled} style={{
            background: 'none', border: 'none',
            cursor: saveDisabled ? 'default' : 'pointer', padding: 6,
            fontFamily: T.sans, fontSize: 15, fontWeight: 600,
            color: saveDisabled ? T.ink3 : T.sand,
          }}>{saveLabel}</button>
        </div>
        {subtitle && (
          <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3, textAlign: 'center', padding: '0 24px 4px' }}>
            {subtitle}
          </div>
        )}
        <div style={{ padding: '20px 24px 8px' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── Stepper Modal ───────────────────────────────────────
function StepperModal({ title, unit, value, step, min, max, onCancel, onSave }) {
  const [v, setV] = React.useState(value);
  return (
    <SettingsModal title={title} onCancel={onCancel} onSave={() => onSave(v)}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, margin: '24px 0' }}>
        <button onClick={() => setV(Math.max(min, v - step))} style={modalStepBtn}>−</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: T.serif, fontSize: 56, fontWeight: 400, color: T.ink, lineHeight: 1 }}>
            {v.toLocaleString()}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {unit}
          </div>
        </div>
        <button onClick={() => setV(Math.min(max, v + step))} style={modalStepBtn}>+</button>
      </div>
    </SettingsModal>
  );
}

// ─── Macro Modal ─────────────────────────────────────────
function MacroModal({ value, onCancel, onSave }) {
  const [m, setM] = React.useState(value);
  const adjust = (key, delta) => {
    const others = Object.keys(m).filter(k => k !== key);
    const candidate = { ...m, [key]: Math.max(5, Math.min(80, m[key] + delta)) };
    const sum = candidate.p + candidate.c + candidate.f;
    const diff = sum - 100;
    if (diff !== 0) {
      // distribute reverse change across the other two
      candidate[others[0]] = Math.max(5, candidate[others[0]] - Math.ceil(diff / 2));
      candidate[others[1]] = Math.max(5, 100 - candidate[key] - candidate[others[0]]);
    }
    setM(candidate);
  };
  const colors = { p: T.mist, c: T.sand, f: T.sage };
  const labels = { p: 'Protein', c: 'Carbs', f: 'Fat' };
  const sum = m.p + m.c + m.f;
  return (
    <SettingsModal title="Macro split" subtitle={`Total: ${sum}%`}
      onCancel={onCancel} onSave={() => onSave(m)} saveDisabled={sum !== 100}>
      <div style={{
        display: 'flex', height: 18, borderRadius: 999, overflow: 'hidden', marginBottom: 20,
        background: T.div,
      }}>
        {['p', 'c', 'f'].map(k => (
          <div key={k} style={{
            width: `${m[k]}%`, background: colors[k], transition: 'width 0.3s',
          }} />
        ))}
      </div>
      {['p', 'c', 'f'].map(k => (
        <div key={k} style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0',
          borderBottom: k === 'f' ? 'none' : `1px solid ${T.div}`,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: colors[k] }} />
          <span style={{ flex: 1, fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{labels[k]}</span>
          <button onClick={() => adjust(k, -5)} style={miniStepBtn}>−</button>
          <span style={{ fontFamily: T.mono, fontSize: 15, fontWeight: 600, color: T.ink, width: 44, textAlign: 'center' }}>
            {m[k]}%
          </span>
          <button onClick={() => adjust(k, 5)} style={miniStepBtn}>+</button>
        </div>
      ))}
    </SettingsModal>
  );
}

// ─── Sleep Modal ─────────────────────────────────────────
function SleepModal({ bedtime, waketime, onCancel, onSave }) {
  const [bed, setBed] = React.useState(bedtime);
  const [wake, setWake] = React.useState(waketime);
  return (
    <SettingsModal title="Sleep target" onCancel={onCancel} onSave={() => onSave(bed, wake)}>
      <div style={{ display: 'flex', gap: 12 }}>
        <TimePicker label="Bedtime" value={bed} onChange={setBed} />
        <TimePicker label="Wake time" value={wake} onChange={setWake} />
      </div>
      <div style={{
        marginTop: 18, padding: 14, borderRadius: 12,
        background: 'rgba(92,150,132,0.14)',
        fontFamily: T.sans, fontSize: 13, color: T.sage, textAlign: 'center', fontWeight: 500,
      }}>
        Target: {computeHours(bed, wake)}
      </div>
    </SettingsModal>
  );
}
function computeHours(bed, wake) {
  const [bh, bm] = bed.split(':').map(Number);
  const [wh, wm] = wake.split(':').map(Number);
  let bMin = bh * 60 + bm, wMin = wh * 60 + wm;
  if (wMin < bMin) wMin += 24 * 60;
  const diff = wMin - bMin;
  return `${Math.floor(diff / 60)}h ${diff % 60}m`;
}

// ─── PIN Change Modal ────────────────────────────────────
function PinChangeModal({ current, onCancel, onSave }) {
  const [phase, setPhase] = React.useState('current'); // 'current' | 'new' | 'confirm'
  const [currentPin, setCurrentPin] = React.useState('');
  const [newPin, setNewPin] = React.useState('');
  const [confirmPin, setConfirmPin] = React.useState('');
  const [error, setError] = React.useState(null); // 'wrong' | 'mismatch' | null
  const [shake, setShake] = React.useState(false);

  const target = phase === 'current' ? currentPin : phase === 'new' ? newPin : confirmPin;
  const setTarget = phase === 'current' ? setCurrentPin : phase === 'new' ? setNewPin : setConfirmPin;

  const titles = {
    current: 'Enter your current PIN',
    new:     'Enter a new 4-digit PIN',
    confirm: 'Confirm your new PIN',
  };

  const handleDigit = (d) => {
    if (target.length >= 4) return;
    const next = target + d;
    setTarget(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (phase === 'current') {
          if (next === current) {
            setError(null);
            setPhase('new');
          } else {
            setError('wrong'); setShake(true);
            setTimeout(() => { setCurrentPin(''); setShake(false); }, 600);
          }
        } else if (phase === 'new') {
          setPhase('confirm');
        } else {
          if (next === newPin) {
            onSave(next);
          } else {
            setError('mismatch'); setShake(true);
            setTimeout(() => {
              setConfirmPin(''); setNewPin(''); setShake(false); setPhase('new'); setError(null);
            }, 700);
          }
        }
      }, 180);
    }
  };
  const handleDel = () => setTarget(target.slice(0, -1));

  return (
    <SettingsModal title="Change Journal PIN"
      subtitle={titles[phase]}
      onCancel={onCancel} onSave={() => {}} saveLabel="" saveDisabled>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '8px 0 4px' }}>
        <div style={{
          display: 'flex', gap: 18, marginBottom: 18,
          animation: shake ? 'shake 0.5s' : 'none',
        }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              width: 14, height: 14, borderRadius: 999,
              background: i < target.length ? T.sand : 'transparent',
              border: `1.5px solid ${error === 'wrong' || error === 'mismatch' ? T.clay : i < target.length ? T.sand : '#C5CCC8'}`,
              transition: 'all 0.15s', transform: i < target.length ? 'scale(1.1)' : 'scale(1)',
            }} />
          ))}
        </div>
        {error === 'wrong' && (
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.clay, marginBottom: 8 }}>
            Wrong PIN. Try again. (Hint: 1234)
          </div>
        )}
        {error === 'mismatch' && (
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.clay, marginBottom: 8 }}>
            PINs didn’t match. Try again.
          </div>
        )}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 70px)',
          gap: '8px 22px',
        }}>
          {['1','2','3','4','5','6','7','8','9'].map(d => (
            <PinDigit key={d} digit={d} onClick={() => handleDigit(d)} />
          ))}
          <div />
          <PinDigit digit="0" onClick={() => handleDigit('0')} />
          <button onClick={handleDel} style={{
            width: 70, height: 48, border: 'none', background: 'transparent', cursor: 'pointer',
          }}>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <path d="M7 1h13a2 2 0 012 2v10a2 2 0 01-2 2H7l-6-7L7 1z" fill="none" stroke={T.ink2} strokeWidth="1.5"/>
              <path d="M10 5l6 6M16 5l-6 6" stroke={T.ink2} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </SettingsModal>
  );
}
function PinDigit({ digit, onClick }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        width: 70, height: 48, borderRadius: 24, border: 'none',
        background: pressed ? T.bg2 : 'transparent',
        fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
        cursor: 'pointer',
      }}>{digit}</button>
  );
}

// ─── Apple Health Modal ──────────────────────────────────
function HealthModal({ connected, onCancel, onToggle }) {
  return (
    <SettingsModal title="Apple Health" onCancel={onCancel} onSave={onCancel} saveLabel="Done">
      <div style={{
        padding: 18, borderRadius: 14, background: T.sandSoft, marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
            <path d="M11 19C11 19 1 12 1 6.5C1 3.4 3.4 1 6.3 1C8 1 9.7 2 11 3.4C12.3 2 14 1 15.7 1C18.6 1 21 3.4 21 6.5C21 12 11 19 11 19Z"
              fill="#FB2D5A"/>
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>
            {connected ? 'Connected' : 'Not connected'}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 2 }}>
            {connected ? 'Last sync: 4 minutes ago' : 'Connect for biometric scoring'}
          </div>
        </div>
      </div>
      {connected && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 8 }}>
            Reading
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Heart Rate', 'HRV', 'Sleep', 'Steps', 'Active Energy', 'SpO₂', 'Workouts'].map(t => (
              <span key={t} style={{
                padding: '6px 12px', borderRadius: 999, background: T.bg2,
                fontFamily: T.sans, fontSize: 12, color: T.ink2, fontWeight: 500,
              }}>{t}</span>
            ))}
          </div>
        </div>
      )}
      <button onClick={onToggle} style={{
        width: '100%', padding: 14, border: 'none', borderRadius: 12, cursor: 'pointer',
        background: connected ? 'transparent' : T.sand,
        color: connected ? T.clay : '#fff',
        fontFamily: T.sans, fontSize: 14, fontWeight: 600,
        boxShadow: connected ? 'none' : '0 2px 8px rgba(31,92,77,0.3)',
      }}>{connected ? 'Disconnect' : 'Connect Apple Health'}</button>
    </SettingsModal>
  );
}

// ─── Name Modal ──────────────────────────────────────────
function NameModal({ name, onCancel, onSave }) {
  const [v, setV] = React.useState(name);
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (inputRef.current) inputRef.current.focus({ preventScroll: true });
  }, []);
  return (
    <SettingsModal title="Your name" onCancel={onCancel} onSave={() => onSave(v.trim())} saveDisabled={!v.trim()}>
      <input ref={inputRef} value={v} onChange={e => setV(e.target.value)}
        style={{
          width: '100%', height: 56, border: 'none', borderRadius: 14,
          background: T.input, padding: '0 18px', boxSizing: 'border-box', outline: 'none',
          fontFamily: T.serif, fontSize: 22, color: T.ink,
        }} />
    </SettingsModal>
  );
}

// ─── Delete Modal ────────────────────────────────────────
function DeleteModal({ onCancel, onConfirm }) {
  const [confirmed, setConfirmed] = React.useState(false);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 150, animation: 'fadeIn 0.18s' }}>
      <div onClick={onCancel} style={{ position: 'absolute', inset: 0, background: 'rgba(14,31,27,0.4)' }} />
      <div style={{
        position: 'absolute', top: '50%', left: 24, right: 24,
        transform: 'translateY(-50%)', background: T.bg,
        borderRadius: 20, padding: 24, animation: 'scaleIn 0.22s ease-out',
        boxShadow: '0 20px 60px rgba(14,31,27,0.4)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="44" height="40" viewBox="0 0 44 40" fill="none">
            <path d="M22 4 L42 36 L2 36 Z" stroke={T.clay} strokeWidth="2" strokeLinejoin="round" fill="none"/>
            <path d="M22 16 V25" stroke={T.clay} strokeWidth="2" strokeLinecap="round"/>
            <circle cx="22" cy="30" r="1.5" fill={T.clay}/>
          </svg>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 24, fontWeight: 400, color: T.ink,
          textAlign: 'center', marginTop: 12, letterSpacing: -0.3,
        }}>Delete all data?</div>
        <div style={{
          fontFamily: T.sans, fontSize: 14, color: T.ink2,
          textAlign: 'center', marginTop: 10, lineHeight: '20px',
        }}>
          Every entry, log, and goal will be permanently erased from your device. This cannot be undone.
        </div>
        <label style={{
          marginTop: 18, padding: '12px 14px', borderRadius: 12, background: T.bg2,
          display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
        }}>
          <div onClick={(e) => { e.preventDefault(); setConfirmed(!confirmed); }} style={{
            width: 20, height: 20, borderRadius: 4, border: `2px solid ${confirmed ? T.clay : T.ink3}`,
            background: confirmed ? T.clay : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            transition: 'all 0.15s',
          }}>
            {confirmed && (
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path d="M1 5l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink, flex: 1 }}>
            I understand this is permanent
          </span>
        </label>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <button onClick={onCancel} style={{
            flex: 1, height: 50, borderRadius: 999, border: `1.5px solid ${T.div}`,
            background: 'transparent', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 15, color: T.ink, fontWeight: 600,
          }}>Cancel</button>
          <button onClick={onConfirm} disabled={!confirmed} style={{
            flex: 1, height: 50, borderRadius: 999, border: 'none',
            background: confirmed ? T.clay : T.div, color: '#fff',
            cursor: confirmed ? 'pointer' : 'default',
            fontFamily: T.sans, fontSize: 15, fontWeight: 600,
            transition: 'background 0.15s',
          }}>Delete</button>
        </div>
      </div>
    </div>
  );
}

const modalStepBtn = {
  width: 56, height: 56, borderRadius: 999, border: `1.5px solid ${T.div}`,
  background: T.card, cursor: 'pointer', fontSize: 24, color: T.ink2,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontFamily: T.sans, fontWeight: 300,
};
const miniStepBtn = {
  width: 32, height: 32, borderRadius: 8, border: 'none', cursor: 'pointer',
  background: T.bg2, color: T.ink2, fontFamily: T.sans, fontSize: 16, fontWeight: 500,
};

Object.assign(window, { ProfileScreen });
