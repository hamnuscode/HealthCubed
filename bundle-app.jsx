// HealthCubed — bottom sheets / overlays

// ─── ADD FOOD SHEET ──────────────────────────────────────
function AddFoodSheet({ onClose }) {
  const [tab, setTab] = React.useState('voice');
  const [recording, setRecording] = React.useState(false);
  const [transcript, setTranscript] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [captured, setCaptured] = React.useState(false);

  // Fake voice transcription
  React.useEffect(() => {
    if (!recording) return;
    const phrase = "I just had two scrambled eggs with whole wheat toast and black coffee.";
    let i = 0;
    setTranscript('');
    const id = setInterval(() => {
      i++;
      setTranscript(phrase.slice(0, i));
      if (i >= phrase.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [recording]);

  return (
    <div style={{ padding: '16px 20px 24px', overflowY: 'auto', flex: 1 }}>
      <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, marginBottom: 14 }}>
        Add food
      </div>
      <SegmentedControl value={tab} onChange={setTab} options={[
        { value: 'voice', label: 'Voice' },
        { value: 'photo', label: 'Photo' },
        { value: 'search', label: 'Search' },
      ]} />

      <div style={{ marginTop: 24, minHeight: 280 }}>
        {tab === 'voice' && (
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '8px 0' }}>
              <button onClick={() => setRecording(!recording)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <MicButton size={84} recording={recording} />
              </button>
              <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginTop: 14, textAlign: 'center' }}>
                {recording ? 'Listening…' : 'Tap and describe what you ate'}
              </div>
            </div>
            {transcript && (
              <div style={{
                marginTop: 24, padding: 16, background: T.card, borderRadius: 14,
                boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
              }}>
                <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8, fontWeight: 600 }}>
                  Heard
                </div>
                <div style={{ fontFamily: T.serif, fontSize: 17, color: T.ink, lineHeight: '26px' }}>
                  "{transcript}"
                </div>
                {transcript.length > 50 && (
                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${T.div}` }}>
                    <div style={{ fontFamily: T.sans, fontSize: 11, color: T.sand, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8, fontWeight: 600 }}>
                      We'll log
                    </div>
                    <ParsedItem name="Scrambled eggs (2)" cal={240} />
                    <ParsedItem name="Whole wheat toast" cal={110} />
                    <ParsedItem name="Black coffee" cal={5} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'photo' && (
          <div>
            {!captured ? (
              <button onClick={() => setCaptured(true)} style={{
                width: '100%', aspectRatio: '4 / 3', borderRadius: 16, border: `1.5px dashed ${T.ink3}`,
                background: T.bg2, cursor: 'pointer', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 10,
                fontFamily: T.sans, fontSize: 14, color: T.ink2,
              }}>
                <svg width="34" height="28" viewBox="0 0 34 28" fill="none">
                  <rect x="1" y="5" width="32" height="22" rx="3" stroke={T.ink3} strokeWidth="1.5" fill="none"/>
                  <path d="M10 5l2-3h10l2 3" stroke={T.ink3} strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                  <circle cx="17" cy="15" r="6" stroke={T.ink3} strokeWidth="1.5" fill="none"/>
                </svg>
                Tap to capture your meal
              </button>
            ) : (
              <div>
                <div style={{
                  width: '100%', aspectRatio: '4 / 3', borderRadius: 16,
                  background: `linear-gradient(135deg, ${T.sand}88, ${T.sage}66)`,
                  display: 'flex', alignItems: 'flex-end', padding: 16, color: '#fff',
                  fontFamily: T.sans, fontSize: 13, fontWeight: 600,
                }}>Meal photo</div>
                <div style={{ marginTop: 16, padding: 16, background: T.card, borderRadius: 14,
                  boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
                  <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2 }}>
                    We think this is a <strong style={{ color: T.ink }}>grain bowl with chicken</strong>. Look right?
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <ParsedItem name="Grain bowl" cal={580} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'search' && (
          <div>
            <input value={search} onChange={e => setSearch(e.target.value)}
              ref={el => el && !el._focused && (el._focused = true, el.focus({ preventScroll: true }))}
              placeholder="Search foods…" style={{
                width: '100%', height: 48, border: 'none', borderRadius: 12,
                background: T.input, padding: '0 16px', boxSizing: 'border-box',
                fontFamily: T.sans, fontSize: 15, color: T.ink, outline: 'none',
              }} />
            <div style={{ marginTop: 14, fontFamily: T.sans, fontSize: 11, color: T.ink3,
              textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 10 }}>
              Recent
            </div>
            {[
              ['Greek yogurt', '120 kcal · 6oz'],
              ['Salmon fillet', '290 kcal · 5oz'],
              ['Sweet potato', '180 kcal · 1 medium'],
              ['Almond butter', '95 kcal · 1 tbsp'],
            ].map(([n, m]) => (
              <button key={n} style={{
                display: 'flex', width: '100%', padding: '12px 14px', border: 'none',
                background: T.card, borderRadius: 12, marginBottom: 8, cursor: 'pointer',
                textAlign: 'left', alignItems: 'center', gap: 10,
                boxShadow: '0 1px 2px rgba(28,25,23,0.04)',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>{n}</div>
                  <div style={{ fontFamily: T.mono, fontSize: 11, color: T.ink3, marginTop: 2 }}>{m}</div>
                </div>
                <div style={{
                  width: 24, height: 24, borderRadius: 999, background: T.bg2,
                  fontFamily: T.sans, fontSize: 14, color: T.ink2,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>+</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 16 }}>
        <PrimaryButton onClick={onClose}>Save to log</PrimaryButton>
      </div>
    </div>
  );
}
function ParsedItem({ name, cal }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', padding: '8px 0',
      borderBottom: `1px dashed ${T.div}`,
    }}>
      <span style={{ flex: 1, fontFamily: T.sans, fontSize: 13, color: T.ink }}>{name}</span>
      <span style={{ fontFamily: T.mono, fontSize: 12, color: T.ink2 }}>{cal} kcal</span>
    </div>
  );
}

// ─── ADD INTERACTION SHEET ───────────────────────────────
function AddInteractionSheet({ onClose, onSave }) {
  const [step, setStep] = React.useState(1);
  const [who, setWho] = React.useState('');
  const [mood, setMood] = React.useState(2);
  const [duration, setDuration] = React.useState('');
  const [note, setNote] = React.useState('');
  const [customMode, setCustomMode] = React.useState(false);
  const [customName, setCustomName] = React.useState('');

  const contacts = [
    ['Sam K.', T.sage], ['Maya R.', T.mist], ['Dad', T.clay],
    ['Mom', T.sand], ['Jules', T.warning], ['Alex', T.ink2],
  ];
  const moods = [
    { value: 0, label: 'Tough' },
    { value: 1, label: 'Calm' },
    { value: 2, label: 'Good' },
    { value: 3, label: 'Great' },
    { value: 4, label: 'Energizing' },
  ];

  return (
    <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div>
          <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 500, color: T.ink }}>
            Log an interaction
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>
            Step {step} of 4
          </div>
        </div>
        <button onClick={onClose} style={iconBtn2} aria-label="Close">
          <CloseIcon />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 4, margin: '12px 0 20px' }}>
        {[1,2,3,4].map(s => (
          <div key={s} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: s <= step ? T.sand : T.div,
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {step === 1 && (
          <div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, marginBottom: 16 }}>
              Who did you talk to?
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
              {contacts.map(([n, c]) => {
                const sel = who === n && !customMode;
                return (
                  <button key={n} onClick={() => { setWho(n); setCustomMode(false); setCustomName(''); }} style={{
                    padding: '14px 8px', border: 'none', borderRadius: 14, cursor: 'pointer',
                    background: sel ? '#FDF9F5' : T.card,
                    boxShadow: sel ? '0 4px 12px rgba(200,168,130,0.25)' : '0 1px 3px rgba(28,25,23,0.06)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                    fontFamily: T.sans,
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 999, background: c,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: '#fff',
                    }}>{n.split(' ').map(s => s[0]).join('')}</div>
                    <span style={{ fontSize: 12, color: T.ink }}>{n}</span>
                  </button>
                );
              })}
            </div>
            <button onClick={() => setCustomMode(true)} style={{
              width: '100%', padding: 14, border: `1.5px dashed ${customMode ? T.sand : T.div}`, borderRadius: 12,
              background: customMode ? T.sandSoft : 'transparent', cursor: 'pointer',
              fontFamily: T.sans, fontSize: 14, color: customMode ? T.sand : T.ink2, fontWeight: customMode ? 600 : 500,
              transition: 'all 0.18s',
            }}>+ Someone else</button>
            {customMode && (
              <div style={{ marginTop: 10, animation: 'fadeInDown 0.22s ease-out' }}>
                <input value={customName}
                  ref={el => el && !el._focused && (el._focused = true, el.focus({ preventScroll: true }))}
                  onChange={e => { setCustomName(e.target.value); setWho(e.target.value); }}
                  placeholder="Name…" style={{
                    width: '100%', height: 48, border: 'none', borderRadius: 12,
                    background: T.input, padding: '0 16px', boxSizing: 'border-box', outline: 'none',
                    fontFamily: T.sans, fontSize: 15, color: T.ink,
                  }} />
              </div>
            )}
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
              <MicButton size={36} />
              <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>
                Or say who you talked to
              </span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, marginBottom: 28 }}>
              How was it?
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '20px 0', gap: 6 }}>
              {moods.map((m) => (
                <button key={m.value} onClick={() => setMood(m.value)} style={{
                  flex: 1, padding: '14px 6px', border: 'none', borderRadius: 14, cursor: 'pointer',
                  background: mood === m.value ? T.sandSoft : T.card,
                  boxShadow: mood === m.value
                    ? '0 4px 12px rgba(200,168,130,0.25)'
                    : '0 1px 3px rgba(28,25,23,0.06)',
                  fontFamily: T.sans, fontSize: 12, fontWeight: 600,
                  color: mood === m.value ? T.sand : T.ink2,
                  letterSpacing: 0.2,
                  transform: mood === m.value ? 'scale(1.04)' : 'scale(1)',
                  transition: 'all 0.2s',
                }}>{m.label}</button>
              ))}
            </div>
            <div style={{
              marginTop: '20px', padding: 14, borderRadius: 12, background: 'rgba(143,166,142,0.12)',
              fontFamily: T.sans, fontSize: 13, color: T.sage, textAlign: 'center', fontWeight: 500,
            }}>
              {['Tough one', 'Neutral', 'Pretty good', 'Great', 'Energizing'][mood]}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, marginBottom: 8 }}>
              A quick note?
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginBottom: 16 }}>
              Optional — and private by default.
            </div>
            <textarea value={note} onChange={e => setNote(e.target.value)}
              placeholder="What was it about?"
              style={{
                width: '100%', height: 120, border: 'none', borderRadius: 14,
                background: T.input, padding: 14, boxSizing: 'border-box', outline: 'none',
                fontFamily: T.sans, fontSize: 14, color: T.ink, resize: 'none',
              }} />
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <MicButton size={40} />
              <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>
                Or record a voice note
              </span>
            </div>
            <div style={{
              marginTop: 16, padding: '10px 14px', borderRadius: 10, background: T.bg2,
              display: 'flex', alignItems: 'center', gap: 8,
              fontFamily: T.sans, fontSize: 11, color: T.ink2,
            }}>
              <LockGlyph />
              <span>This is private. You can lock entries.</span>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div style={{ fontFamily: T.serif, fontSize: 24, fontWeight: 500, color: T.ink, marginBottom: 24 }}>
              How long?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['< 5 min', '5–15 min', '15–60 min', '1 hr+'].map(d => (
                <button key={d} onClick={() => setDuration(d)} style={{
                  padding: '16px 18px', border: 'none', cursor: 'pointer', textAlign: 'left',
                  background: duration === d ? T.sandSoft : T.card,
                  borderRadius: 14,
                  boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
                  fontFamily: T.sans, fontSize: 15, fontWeight: 500,
                  color: duration === d ? T.sand : T.ink,
                  transition: 'all 0.2s',
                }}>{d}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, paddingTop: 16 }}>
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} style={{
            flex: 1, height: 52, borderRadius: 999, border: `1.5px solid ${T.div}`,
            background: 'transparent', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 15, color: T.ink2, fontWeight: 500,
          }}>Back</button>
        )}
        <div style={{ flex: 2 }}>
          {step < 4 ? (
            <PrimaryButton
              disabled={(step === 1 && !who) || (step === 4 && !duration)}
              onClick={() => setStep(step + 1)}>
              Continue
            </PrimaryButton>
          ) : (
            <PrimaryButton disabled={!duration} onClick={onSave || onClose}>Save</PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── NEW GOAL SHEET — 4 STEPS ────────────────────────────
//  1) What's the goal?  (template or write-your-own)
//  2) How to measure it? (streak / threshold / cumulative)
//  3) Deadline + milestones (sub-goal or checkpoint)
//  4) Review & save
function NewGoalSheet({ onClose }) {
  const [step, setStep] = React.useState(1);

  // step 1
  const [picked, setPicked] = React.useState(null); // template object or 'custom'
  const [customTitle, setCustomTitle] = React.useState('');
  const [customCategory, setCustomCategory] = React.useState('Movement');
  const [listening, setListening] = React.useState(false);

  // step 2
  const [meas, setMeas] = React.useState(null); // { type, target, unit, hitsTarget, windowDays }

  // step 3
  const [deadline, setDeadline] = React.useState('Jun 30');
  const [milestones, setMilestones] = React.useState([]);
  // each: { id, kind: 'subgoal'|'checkpoint', name, date, target?, unit? }
  const [editingMs, setEditingMs] = React.useState(null);

  // derived
  const goalTitle = picked === 'custom' ? customTitle.trim()
                  : picked ? picked.title : '';
  const goalCategory = picked === 'custom' ? customCategory
                     : picked ? picked.category : '';

  // auto-suggest measurement when a template is picked
  React.useEffect(() => {
    if (picked && picked !== 'custom' && !meas) {
      const s = picked.suggestion;
      setMeas({
        type: s.type,
        target: s.target || (s.type === 'threshold' ? null : 30),
        unit: s.unit || 'days',
        hitsTarget: s.hitsTarget || 5,
        windowDays: s.windowDays || 7,
      });
    }
  }, [picked]); // eslint-disable-line

  // fake voice input
  React.useEffect(() => {
    if (!listening) return;
    const phrase = 'Walk ten thousand steps every day for three weeks';
    let i = 0;
    setCustomTitle('');
    setPicked('custom');
    setCustomCategory('Movement');
    const id = setInterval(() => {
      i++;
      setCustomTitle(phrase.slice(0, i));
      if (i >= phrase.length) { clearInterval(id); setTimeout(() => setListening(false), 400); }
    }, 35);
    return () => clearInterval(id);
  }, [listening]);

  // step-completion gates
  const canContinue =
    (step === 1 && (picked === 'custom' ? customTitle.trim().length >= 3 : !!picked)) ||
    (step === 2 && !!meas && validMeas(meas)) ||
    (step === 3 && !!deadline) ||
    (step === 4);

  const handleFinish = () => {
    const built = buildGoal({ title: goalTitle, category: goalCategory, meas, deadline, milestones });
    if (typeof window.__addGoalFromSheet === 'function') window.__addGoalFromSheet(built);
    onClose(null);
  };

  return (
    <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column',
      height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div>
          <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 400, color: T.ink }}>
            New goal
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>
            Step {step} of 4 · {STEP_NAMES[step-1]}
          </div>
        </div>
        <button onClick={() => onClose(null)} style={iconBtn2} aria-label="Close">
          <CloseIcon />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 4, margin: '12px 0 20px' }}>
        {[1,2,3,4].map(s => (
          <div key={s} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: s <= step ? T.sand : T.div, transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', margin: '0 -4px', padding: '0 4px' }}>
        {step === 1 && (
          <StepWhatsTheGoal
            picked={picked} setPicked={setPicked}
            customTitle={customTitle} setCustomTitle={setCustomTitle}
            customCategory={customCategory} setCustomCategory={setCustomCategory}
            listening={listening} onMic={() => setListening(true)} />
        )}
        {step === 2 && (
          <StepHowToMeasure
            category={goalCategory}
            meas={meas} setMeas={setMeas} />
        )}
        {step === 3 && (
          <StepDeadlineMilestones
            deadline={deadline} setDeadline={setDeadline}
            milestones={milestones} setMilestones={setMilestones}
            editing={editingMs} setEditing={setEditingMs} />
        )}
        {step === 4 && (
          <StepReview
            title={goalTitle}
            category={goalCategory}
            meas={meas}
            deadline={deadline}
            milestones={milestones}
            onJump={(s) => setStep(s)} />
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, paddingTop: 16 }}>
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} style={{
            flex: 1, height: 52, borderRadius: 999, border: `1.5px solid ${T.div}`,
            background: 'transparent', cursor: 'pointer',
            fontFamily: T.sans, fontSize: 15, color: T.ink2, fontWeight: 500,
          }}>Back</button>
        )}
        <div style={{ flex: 2 }}>
          {step < 4 ? (
            <PrimaryButton disabled={!canContinue} onClick={() => setStep(step + 1)}>
              Continue
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={handleFinish}>Save goal</PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}

const STEP_NAMES = ['What', 'How to measure', 'Deadline & milestones', 'Review'];

// ─── step 1 ──────────────────────────────────────────────
function StepWhatsTheGoal({ picked, setPicked, customTitle, setCustomTitle,
                            customCategory, setCustomCategory, listening, onMic }) {
  return (
    <div>
      <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
        marginBottom: 4, lineHeight: '32px' }}>
        What's the goal?
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginBottom: 18 }}>
        Pick a template or write your own.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {GOAL_TEMPLATES.map(t => {
          const sel = picked && picked !== 'custom' && picked.id === t.id;
          const accent = CAT_ACCENT[t.category] || T.sand;
          return (
            <button key={t.id} onClick={() => setPicked(t)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
              background: sel ? T.sandSoft : T.card, border: 'none', borderRadius: 14, cursor: 'pointer',
              boxShadow: sel ? '0 4px 12px rgba(31,92,77,0.15)' : '0 1px 3px rgba(28,25,23,0.06)',
              textAlign: 'left', fontFamily: T.sans, transition: 'all 0.2s',
            }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: accent, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 600 }}>
                  {t.title}
                </div>
                <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 2,
                  textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  {t.category} · {measTypeName(t.suggestion.type)}
                </div>
              </div>
              {sel && <CheckCircle />}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0 12px' }}>
        <div style={{ flex: 1, height: 1, background: T.div }} />
        <span style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600 }}>or</span>
        <div style={{ flex: 1, height: 1, background: T.div }} />
      </div>

      <button onClick={() => setPicked('custom')} style={{
        width: '100%', padding: '14px 16px', borderRadius: 14, border: `1.5px dashed ${picked === 'custom' ? T.sand : T.div}`,
        background: picked === 'custom' ? T.sandSoft : 'transparent', cursor: 'pointer',
        fontFamily: T.sans, fontSize: 14, fontWeight: 600,
        color: picked === 'custom' ? T.sand : T.ink2,
        textAlign: 'left', transition: 'all 0.2s',
      }}>+ Write your own</button>

      {picked === 'custom' && (
        <div style={{ marginTop: 12, animation: 'fadeInDown 0.22s ease-out' }}>
          <textarea value={customTitle} onChange={e => setCustomTitle(e.target.value)}
            placeholder="What does success look like?"
            style={{
              width: '100%', height: 88, border: 'none', borderRadius: 14,
              background: T.input, padding: 14, boxSizing: 'border-box', outline: 'none',
              fontFamily: T.serif, fontSize: 16, color: T.ink, resize: 'none', lineHeight: '24px',
            }} />
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <MicButton size={40} recording={listening} onClick={onMic} />
            <span style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3 }}>
              {listening ? 'Listening…' : 'Or tap to say it'}
            </span>
          </div>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
              textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 6 }}>
              Category
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Movement', 'Sleep', 'Nutrition', 'Social', 'Hydration', 'Mindfulness'].map(c => (
                <Chip key={c} label={c} selected={customCategory === c}
                  onClick={() => setCustomCategory(c)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── step 2 ──────────────────────────────────────────────
function StepHowToMeasure({ category, meas, setMeas }) {
  const types = [
    { type: 'streak', label: 'Streak',
      blurb: 'Hit it every day in a row.', example: 'e.g. 21 days of meditation' },
    { type: 'threshold', label: 'Threshold',
      blurb: 'Hit it X out of Y days.', example: 'e.g. 5 of 7 nights of 8h sleep' },
    { type: 'cumulative', label: 'Cumulative',
      blurb: 'Build toward a total.', example: 'e.g. 50 km run this month' },
  ];
  const accent = CAT_ACCENT[category] || T.sand;

  const set = (patch) => setMeas(m => ({ ...(m || {}), ...patch }));

  return (
    <div>
      <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
        marginBottom: 4, lineHeight: '32px' }}>
        How to measure it?
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginBottom: 18 }}>
        Pick one. You can change it later — progress resets.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {types.map(t => {
          const sel = meas?.type === t.type;
          return (
            <button key={t.type} onClick={() => setMeas({
              type: t.type,
              target: t.type === 'streak' ? 21 : t.type === 'cumulative' ? 50 : null,
              unit: t.type === 'streak' ? 'days' : t.type === 'cumulative' ? 'km' : 'days',
              hitsTarget: t.type === 'threshold' ? 5 : undefined,
              windowDays: t.type === 'threshold' ? 7 : undefined,
            })} style={{
              padding: '14px 16px', border: 'none', borderRadius: 14, cursor: 'pointer',
              background: sel ? T.sandSoft : T.card,
              boxShadow: sel ? '0 4px 12px rgba(31,92,77,0.15)' : '0 1px 3px rgba(28,25,23,0.06)',
              textAlign: 'left', fontFamily: T.sans, transition: 'all 0.2s',
              display: 'flex', alignItems: 'flex-start', gap: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: T.ink }}>{t.label}</div>
                <div style={{ fontSize: 12, color: T.ink2, marginTop: 3, lineHeight: '18px' }}>{t.blurb}</div>
                <div style={{ fontFamily: T.mono, fontSize: 11, color: T.ink3, marginTop: 4 }}>{t.example}</div>
              </div>
              {sel && <CheckCircle />}
            </button>
          );
        })}
      </div>

      {meas && (
        <div style={{ marginTop: 16, padding: 16, borderRadius: 14, background: T.card,
          boxShadow: '0 1px 3px rgba(28,25,23,0.06)', animation: 'fadeInUp 0.22s ease-out' }}>
          <div style={{ fontFamily: T.sans, fontSize: 11, color: accent,
            textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 700, marginBottom: 10 }}>
            Set the target
          </div>

          {meas.type === 'streak' && (
            <NumberRow
              left="Streak length"
              value={meas.target} onChange={(v) => set({ target: v })}
              min={3} max={365} step={1} unit={meas.unit || 'days'} />
          )}

          {meas.type === 'cumulative' && (
            <>
              <NumberRow
                left="Total to reach"
                value={meas.target} onChange={(v) => set({ target: v })}
                min={1} max={9999} step={meas.target >= 100 ? 10 : 1} unit={meas.unit} />
              <UnitPicker value={meas.unit} onChange={(u) => set({ unit: u })}
                options={['km', 'mi', 'workouts', 'meals', 'minutes', 'sessions']} />
            </>
          )}

          {meas.type === 'threshold' && (
            <>
              <NumberRow
                left="Hit"
                value={meas.hitsTarget} onChange={(v) => set({ hitsTarget: Math.min(v, meas.windowDays) })}
                min={1} max={meas.windowDays} step={1} unit="days" />
              <NumberRow
                left="out of"
                value={meas.windowDays}
                onChange={(v) => set({ windowDays: v, hitsTarget: Math.min(meas.hitsTarget, v) })}
                min={2} max={30} step={1} unit="days" />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function NumberRow({ left, value, onChange, min, max, step, unit }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 0', gap: 12 }}>
      <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>{left}</span>
      <div style={{ display: 'flex', alignItems: 'center', background: T.input, borderRadius: 10, padding: 4 }}>
        <button onClick={() => onChange(Math.max(min, (value || 0) - step))} style={stepBtn}>−</button>
        <span style={{ fontFamily: T.mono, fontSize: 14, color: T.ink, fontWeight: 600,
          minWidth: 70, textAlign: 'center' }}>
          {value} <span style={{ color: T.ink3, fontSize: 11 }}>{unit}</span>
        </span>
        <button onClick={() => onChange(Math.min(max, (value || 0) + step))} style={stepBtn}>+</button>
      </div>
    </div>
  );
}

function UnitPicker({ value, onChange, options }) {
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 6 }}>
        Unit
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {options.map(o => (
          <Chip key={o} label={o} selected={o === value} onClick={() => onChange(o)} />
        ))}
      </div>
    </div>
  );
}

// ─── step 3 ──────────────────────────────────────────────
function StepDeadlineMilestones({ deadline, setDeadline, milestones, setMilestones, editing, setEditing }) {
  const deadlines = ['Jun 30', 'Jul 14', 'Aug 1', 'Sep 1', 'Ongoing'];

  const addMilestone = (kind) => {
    const id = Date.now();
    const blank = kind === 'subgoal'
      ? { id, kind, name: '', target: 10, unit: 'km', date: 'Jun 22' }
      : { id, kind, name: '', date: 'Jun 22' };
    setMilestones(ms => [...ms, blank]);
    setEditing(id);
  };

  const removeMilestone = (id) => {
    setMilestones(ms => ms.filter(m => m.id !== id));
    if (editing === id) setEditing(null);
  };

  const reorderUp = (idx) => {
    if (idx === 0) return;
    setMilestones(ms => {
      const next = [...ms];
      [next[idx-1], next[idx]] = [next[idx], next[idx-1]];
      return next;
    });
  };

  const updateMilestone = (id, patch) => {
    setMilestones(ms => ms.map(m => m.id === id ? { ...m, ...patch } : m));
  };

  return (
    <div>
      <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
        marginBottom: 4, lineHeight: '32px' }}>
        Deadline + milestones
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginBottom: 16 }}>
        Pick an end date. Milestones are optional.
      </div>

      {/* deadline */}
      <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600, marginBottom: 8 }}>
        End date
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 22 }}>
        {deadlines.map(d => (
          <Chip key={d} label={d} selected={deadline === d} onClick={() => setDeadline(d)} />
        ))}
      </div>

      {/* milestones */}
      <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
        textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600, marginBottom: 8 }}>
        Milestones ({milestones.length})
      </div>

      {milestones.length === 0 ? (
        <div style={{ padding: '14px 16px', borderRadius: 12, background: T.bg2,
          fontFamily: T.sans, fontSize: 12, color: T.ink3, fontStyle: 'italic', textAlign: 'center' }}>
          None yet — add your first below.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {milestones.map((m, i) => (
            <MilestoneEditor
              key={m.id} idx={i} m={m}
              isOpen={editing === m.id}
              onToggle={() => setEditing(editing === m.id ? null : m.id)}
              onChange={(patch) => updateMilestone(m.id, patch)}
              onRemove={() => removeMilestone(m.id)}
              onMoveUp={() => reorderUp(i)} />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={() => addMilestone('subgoal')} style={addMsBtn}>
          + Sub-goal
        </button>
        <button onClick={() => addMilestone('checkpoint')} style={addMsBtn}>
          + Checkpoint
        </button>
      </div>

      <div style={{
        marginTop: 16, padding: '10px 14px', borderRadius: 10, background: T.bg2,
        fontFamily: T.sans, fontSize: 11, color: T.ink2, lineHeight: '16px',
      }}>
        <strong style={{ color: T.ink }}>Sub-goal</strong> · tracked automatically from logs, has its own target.<br/>
        <strong style={{ color: T.ink }}>Checkpoint</strong> · a reflection date · you add a note when it arrives.
      </div>
    </div>
  );
}

function MilestoneEditor({ idx, m, isOpen, onToggle, onChange, onRemove, onMoveUp }) {
  return (
    <div style={{
      background: T.card, borderRadius: 14, padding: 12,
      boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={onMoveUp} disabled={idx === 0} style={{
          ...handleBtn, opacity: idx === 0 ? 0.3 : 1, cursor: idx === 0 ? 'default' : 'grab',
        }} title="Move up">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 4l3-3 3 3M2 9l3-3 3 3" stroke={T.ink2} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button onClick={onToggle} style={{
          flex: 1, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              padding: '2px 8px', borderRadius: 999,
              background: m.kind === 'subgoal' ? 'rgba(92,150,132,0.16)' : 'rgba(142,132,182,0.16)',
              color: m.kind === 'subgoal' ? T.sage : T.mist,
              fontFamily: T.sans, fontSize: 9, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: 0.4,
            }}>{m.kind === 'subgoal' ? 'Sub-goal' : 'Checkpoint'}</span>
            <span style={{ fontFamily: T.sans, fontSize: 13, color: m.name ? T.ink : T.ink3,
              fontWeight: 500, fontStyle: m.name ? 'normal' : 'italic' }}>
              {m.name || 'Untitled milestone'}
            </span>
          </div>
        </button>
        <button onClick={onRemove} style={{
          width: 28, height: 28, borderRadius: 999, border: 'none', cursor: 'pointer',
          background: 'rgba(217,119,87,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} title="Remove">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 1l8 8M9 1L1 9" stroke={T.clay} strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {isOpen && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.div}`,
          animation: 'fadeInDown 0.22s ease-out' }}>
          <input
            placeholder={m.kind === 'subgoal' ? 'Sub-goal name…' : 'Checkpoint name…'}
            value={m.name}
            onChange={(e) => onChange({ name: e.target.value })}
            style={msInput} />

          {m.kind === 'subgoal' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <input type="number" placeholder="Target"
                value={m.target ?? ''} onChange={(e) => onChange({ target: Number(e.target.value) })}
                style={{ ...msInput, width: 90 }} />
              <input placeholder="unit"
                value={m.unit ?? ''} onChange={(e) => onChange({ unit: e.target.value })}
                style={{ ...msInput, flex: 1 }} />
            </div>
          )}

          <div style={{ marginTop: 8 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>
              Date
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Jun 15', 'Jun 22', 'Jun 30', 'Jul 14'].map(d => (
                <Chip key={d} label={d} selected={m.date === d}
                  onClick={() => onChange({ date: d })} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── step 4 ──────────────────────────────────────────────
function StepReview({ title, category, meas, deadline, milestones, onJump }) {
  return (
    <div>
      <div style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 400, color: T.ink,
        marginBottom: 4, lineHeight: '32px' }}>
        Looks good?
      </div>
      <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, marginBottom: 18 }}>
        Tap a section to go back and edit.
      </div>

      <ReviewSection num="1" label="Goal" onTap={() => onJump(1)}>
        <div style={{ fontFamily: T.serif, fontSize: 18, color: T.ink, lineHeight: '24px',
          fontWeight: 400 }}>{title || '—'}</div>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 4,
          textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>
          {category || '—'}
        </div>
      </ReviewSection>

      <ReviewSection num="2" label="Measurement" onTap={() => onJump(2)}>
        <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>
          {measSummary(meas)}
        </div>
      </ReviewSection>

      <ReviewSection num="3" label="Deadline + milestones" onTap={() => onJump(3)}>
        <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, fontWeight: 500 }}>
          Due {deadline}
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 4 }}>
          {milestones.length === 0 ? 'No milestones'
            : `${milestones.length} milestone${milestones.length === 1 ? '' : 's'} · `
              + milestones.map(m => m.kind === 'subgoal' ? 'sub-goal' : 'checkpoint').join(' · ')}
        </div>
      </ReviewSection>
    </div>
  );
}

function ReviewSection({ num, label, children, onTap }) {
  return (
    <button onClick={onTap} style={{
      display: 'flex', gap: 14, padding: 16, marginBottom: 10,
      width: '100%', background: T.card, border: 'none', borderRadius: 14, cursor: 'pointer',
      boxShadow: '0 1px 3px rgba(28,25,23,0.06)', textAlign: 'left', alignItems: 'flex-start',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999, background: T.sandSoft, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: T.mono, fontSize: 12, color: T.sand, fontWeight: 700,
      }}>{num}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3,
          textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 4 }}>
          {label}
        </div>
        {children}
      </div>
      <svg width="6" height="10" viewBox="0 0 6 10" fill="none" style={{ marginTop: 8 }}>
        <path d="M1 1l4 4-4 4" stroke={T.ink3} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

// ─── small bits ──────────────────────────────────────────
function CheckCircle() {
  return (
    <div style={{
      width: 22, height: 22, borderRadius: 999, background: T.sand,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
        <path d="M1 5l3 3 6-7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

const stepBtn = {
  width: 28, height: 28, borderRadius: 6, border: 'none', background: 'transparent',
  cursor: 'pointer', fontFamily: T.sans, fontSize: 16, color: T.ink2, fontWeight: 500,
};
const addMsBtn = {
  flex: 1, padding: '11px 14px', borderRadius: 12, border: `1.5px dashed ${T.div}`,
  background: 'transparent', cursor: 'pointer',
  fontFamily: T.sans, fontSize: 13, color: T.ink2, fontWeight: 600,
};
const handleBtn = {
  width: 24, height: 24, borderRadius: 6, border: 'none', background: T.bg2,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
const msInput = {
  width: '100%', height: 40, border: 'none', borderRadius: 10,
  background: T.input, padding: '0 12px', boxSizing: 'border-box', outline: 'none',
  fontFamily: T.sans, fontSize: 13, color: T.ink,
};

// ─── helpers ─────────────────────────────────────────────
function validMeas(m) {
  if (!m) return false;
  if (m.type === 'streak')     return m.target > 0;
  if (m.type === 'cumulative') return m.target > 0 && !!m.unit;
  if (m.type === 'threshold')  return m.hitsTarget > 0 && m.windowDays >= m.hitsTarget;
  return false;
}

function measTypeName(t) {
  return t === 'streak' ? 'Streak' : t === 'threshold' ? 'Threshold' : 'Cumulative';
}

function measSummary(m) {
  if (!m) return '—';
  if (m.type === 'streak')     return `Streak · ${m.target} ${m.unit || 'days'} in a row`;
  if (m.type === 'cumulative') return `Cumulative · reach ${m.target} ${m.unit}`;
  if (m.type === 'threshold')  return `Threshold · ${m.hitsTarget} of ${m.windowDays} ${m.unit || 'days'}`;
  return '—';
}

function buildGoal({ title, category, meas, deadline, milestones }) {
  // produce the shape consumed by GoalsScreen/SnapshotCard/HistoryCard
  const figure =
    meas?.type === 'cumulative' ? `0 of ${meas.target} ${meas.unit}`
    : meas?.type === 'streak'   ? `0 of ${meas.target} ${meas.unit || 'days'}`
    :                              `0 of ${meas.hitsTarget} ${meas.unit || 'days'}`;
  return {
    category,
    title,
    measurement: meas?.type === 'cumulative'
      ? { type: 'cumulative', current: 0, target: meas.target, unit: meas.unit }
      : meas?.type === 'streak'
      ? { type: 'streak', currentStreak: 0, target: meas.target, unit: meas.unit || 'days' }
      : { type: 'threshold', hits: 0, hitsTarget: meas.hitsTarget,
          windowDays: meas.windowDays, unit: meas.unit || 'days' },
    deadline: deadline || 'Ongoing',
    daysLeft: deadline === 'Ongoing' ? null : 30,
    status: 'On Track',
    figure,
    recent: [
      { label: 'Today',     value: 0, unit: meas?.unit || '' },
      { label: 'Yesterday', value: 0, unit: meas?.unit || '' },
      { label: '2d ago',    value: 0, unit: meas?.unit || '' },
    ],
    history: new Array(30).fill(0),
    milestones: milestones.map((m, i) => ({
      id: i + 1,
      kind: m.kind,
      name: m.name || (m.kind === 'subgoal' ? 'Sub-goal' : 'Checkpoint'),
      date: m.date,
      status: 'Upcoming',
      target: m.target,
      current: 0,
      unit: m.unit,
    })),
  };
}

// ─── PILLAR DETAIL SHEET ─────────────────────────────────
const PILLAR_DATA = {
  biometric: {
    title: 'Biometric', color: T.sage, score: 81,
    lead: 'From Apple Health — sleep, heart, and movement.',
    metrics: [
      { key: 'Sleep', value: '7h 24m', score: 88, sub: '+8 vs avg',
        history7: [6.2,7.1,7.4,6.8,8.1,7.4,7.4], unit: 'h', good: '>7' },
      { key: 'Resting HR', value: '58 bpm', score: 78, sub: '−2 better',
        history7: [62,60,61,59,58,58,58], unit: 'bpm', good: '<60' },
      { key: 'HRV (SDNN)', value: '54 ms', score: 82, sub: '+6 better',
        history7: [48,50,47,52,49,54,54], unit: 'ms', good: '>50' },
      { key: 'Steps', value: '6,842', score: 68, sub: 'goal 10k',
        history7: [5200,8100,6400,9800,7200,6842,6842], unit: 'k', good: '>10k' },
      { key: 'SpO₂', value: '97%', score: 94, sub: 'normal',
        history7: [97,98,97,96,98,97,97], unit: '%', good: '>95' },
      { key: 'Body temp', value: '36.6°C', score: 90, sub: 'normal',
        history7: [36.5,36.7,36.6,36.4,36.6,36.7,36.6], unit: '°C', good: '36–37.4' },
    ],
  },
  nutrition: {
    title: 'Nutrition', color: T.sand, score: 66,
    lead: 'Based on calorie adherence, macro balance, and meal timing.',
    metrics: [
      { key: 'Calories', value: '1,420 / 2,200', score: 64, sub: 'on track', history7: [1800,2100,1600,2050,1900,1420,1420], unit: 'kcal' },
      { key: 'Protein', value: '88g / 140g', score: 63, sub: '−52g', history7: [95,110,88,102,98,88,88], unit: 'g' },
      { key: 'Carbs', value: '158g / 250g', score: 63, sub: '−92g', history7: [220,240,180,210,195,158,158], unit: 'g' },
      { key: 'Fat', value: '42g / 70g', score: 60, sub: '−28g', history7: [55,62,48,58,52,42,42], unit: 'g' },
      { key: 'Meal spacing', value: '4.2 hrs', score: 78, sub: 'good rhythm', history7: [3.8,4.1,3.5,4.4,4.0,4.2,4.2], unit: 'hrs' },
    ],
  },
  social: {
    title: 'Social', color: T.mist, score: 74,
    lead: 'Quality of meaningful connection — not just contact count.',
    metrics: [
      { key: 'Interactions', value: '3 today', score: 78, sub: '+1 vs avg', history7: [2,3,1,4,2,3,3], unit: '' },
      { key: 'Deep convos', value: '1', score: 70, sub: 'last: 11:40', history7: [0,1,0,2,1,1,1], unit: '' },
      { key: 'Mood lift', value: '+18%', score: 82, sub: 'after Maya', history7: [10,18,5,22,14,18,18], unit: '%' },
      { key: 'Consistency', value: '6 days', score: 75, sub: 'streak', history7: [3,4,4,5,5,6,6], unit: 'd' },
    ],
  },
};

function InteractiveGraph({ history, color, unit }) {
  const [selected, setSelected] = React.useState(null);
  const viewW = 280, h = 90;
  const min = Math.min(...history), max = Math.max(...history);
  const rng = max - min || 1;
  const pts = history.map((v, i) => ({
    x: (i / Math.max(1, history.length - 1)) * viewW,
    y: h - ((v - min) / rng) * (h - 16) - 8,
    v,
  }));
  const linePath = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ');
  const areaPath = `${linePath} L${viewW},${h} L0,${h} Z`;
  const gradId = `ig-${color.replace(/[^A-Za-z0-9]/g, '')}`;
  const labels = history.length <= 7
    ? history.map((_, i) => { const d = new Date(2025, 5, 8 + i); return d.toLocaleDateString('en-US', { weekday: 'short' }); })
    : history.map((_, i) => `d-${history.length - 1 - i}`).reverse();
  const sel = selected !== null ? pts[selected] : null;
  return (
    <div style={{ position: 'relative' }}>
      {sel && (
        <div style={{
          position: 'absolute', top: 0, left: Math.min(Math.max(sel.x / viewW * 100, 10), 80) + '%',
          transform: 'translateX(-50%)', background: color, borderRadius: 8,
          padding: '4px 8px', zIndex: 2, pointerEvents: 'none',
        }}>
          <div style={{ fontFamily: T.mono, fontSize: 12, color: '#fff', fontWeight: 700 }}>
            {typeof sel.v === 'number' && sel.v % 1 !== 0 ? sel.v.toFixed(1) : sel.v} {unit}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 9, color: 'rgba(255,255,255,0.8)', textAlign: 'center' }}>
            {labels[selected]}
          </div>
        </div>
      )}
      <svg width="100%" height={h} viewBox={`0 0 ${viewW} ${h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y}
            r={selected === i ? 5 : 3.5}
            fill={selected === i ? color : '#fff'}
            stroke={color} strokeWidth={selected === i ? 0 : 1.5}
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected(selected === i ? null : i)} />
        ))}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontFamily: T.mono, fontSize: 9, color: T.ink3 }}>{labels[0]}</span>
        <span style={{ fontFamily: T.mono, fontSize: 9, color: T.ink3 }}>today</span>
      </div>
    </div>
  );
}

function TypewriterText({ text, speed = 12 }) {
  const [shown, setShown] = React.useState(0);
  React.useEffect(() => {
    setShown(0);
    if (!text) return;
    let i = 0;
    const t = setInterval(() => { i++; setShown(i); if (i >= text.length) clearInterval(t); }, speed);
    return () => clearInterval(t);
  }, [text]);
  return React.createElement(React.Fragment, null, text.slice(0, shown));
}

function WhyOverlay({ whyPattern, p, onClose }) {
  const [generating, setGenerating] = React.useState(true);
  const raw = WHY_PATTERNS[whyPattern] || 'This metric shows the strongest week-over-week variation in your personal data.';
  const parts = raw.split('. ').map(s => s.trim()).filter(Boolean);
  const s0 = parts[0] ? parts[0] + (parts[0].endsWith('.') ? '' : '.') : '';
  const s1 = parts.slice(1).join('. ').trim();
  const statMatch = raw.match(/([\d.]+\s*(?:%|bpm|min|h\b|×|pts?\b|g\b|ml\b))/i);
  const stat = statMatch ? statMatch[0] : null;
  React.useEffect(() => {
    const t = setTimeout(() => setGenerating(false), 600);
    return () => clearTimeout(t);
  }, [whyPattern]);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30, background: T.bg, display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.22s ease-out' }}>
      <div style={{ background: `linear-gradient(160deg, ${p.color}20 0%, ${T.bg} 100%)`, padding: '20px 20px 26px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: p.color, borderRadius: 20, padding: '4px 11px' }}>
            <svg width="9" height="9" viewBox="0 0 12 12" fill="white"><path d="M6 0.5L7.2 4H11L8 6.2 9 9.8 6 7.6 3 9.8 4 6.2 1 4h3.8L6 0.5z"/></svg>
            <span style={{ fontFamily: T.sans, fontSize: 10, color: '#fff', fontWeight: 700, letterSpacing: 0.7 }}>AI ANALYSIS</span>
          </div>
          <button onClick={onClose} style={{ background: `${p.color}18`, border: 'none', cursor: 'pointer', padding: 7, borderRadius: 999, display: 'flex' }}><CloseIcon /></button>
        </div>
        <div style={{ fontFamily: T.serif, fontSize: 26, color: T.ink, lineHeight: 1.18, letterSpacing: -0.4 }}>{whyPattern}</div>
        <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 5 }}>Pattern · {p.title} pillar</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '2px 20px 36px' }}>
        {generating ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '20px 0' }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: 999, background: p.color, opacity: 0.7, animation: `waveBar 1s ease-in-out ${i * 0.15}s infinite` }} />
              ))}
            </div>
            <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink3 }}>Generating analysis…</span>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700, marginBottom: 8 }}>What we see</div>
              <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: '23px' }}><TypewriterText text={s0} /></div>
            </div>
            {stat && (
              <div style={{ background: `${p.color}10`, borderRadius: 16, padding: '14px 16px', marginBottom: 18, borderLeft: `3px solid ${p.color}`, display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontFamily: T.serif, fontSize: 30, color: p.color, letterSpacing: -0.6, lineHeight: 1, flexShrink: 0 }}>{stat}</div>
                <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, lineHeight: '19px' }}>Measured across your personal history</div>
              </div>
            )}
            {s1 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontFamily: T.sans, fontSize: 10, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700, marginBottom: 8 }}>The link</div>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: '23px' }}><TypewriterText text={s1 + (s1.endsWith('.') ? '' : '.')} speed={10} /></div>
              </div>
            )}
            <div style={{ background: T.bg2, borderRadius: 16, padding: '14px 16px' }}>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 8 }}>What you can do</div>
              <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, lineHeight: '21px' }}>Focus on this pattern over the next 7 days. Even small consistent changes can shift this metric meaningfully.</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PaginatedGraph({ history, color, unit, range }) {
  const pageSize = 7;
  const pages = [];
  for (let i = 0; i < history.length; i += pageSize) pages.push(history.slice(i, i + pageSize));
  if (!pages.length) pages.push([]);
  const scrollRef = React.useRef(null);
  const [visPage, setVisPage] = React.useState(pages.length - 1);
  const totalDays = history.length;
  React.useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
      setVisPage(pages.length - 1);
    }
  }, [range, history.length]);
  const onScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    if (clientWidth > 0) setVisPage(Math.round(scrollLeft / clientWidth));
  };
  const startDay = visPage * pageSize;
  const endDay = Math.min(startDay + pageSize - 1, totalDays - 1);
  const daysAgoStart = totalDays - 1 - startDay;
  const daysAgoEnd = totalDays - 1 - endDay;
  const fmt = (d) => d === 0 ? 'today' : `${d}d ago`;
  return (
    <div>
      <div ref={scrollRef} onScroll={onScroll} style={{
        display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none',
      }}>
        {pages.map((slice, i) => (
          <div key={i} style={{ flexShrink: 0, width: '100%', scrollSnapAlign: 'start' }}>
            <InteractiveGraph history={slice} color={color} unit={unit} />
          </div>
        ))}
      </div>
      {pages.length > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
          <span style={{ fontFamily: T.mono, fontSize: 9, color: T.ink3 }}>
            {fmt(daysAgoStart)} → {fmt(daysAgoEnd)}
          </span>
          <div style={{ display: 'flex', gap: 3 }}>
            {pages.map((_, i) => (
              <div key={i} style={{
                width: i === visPage ? 12 : 4, height: 3, borderRadius: 999,
                background: i === visPage ? color : T.div, transition: 'all 0.2s',
              }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const WHY_PATTERNS = {
  'Sleep':       'On nights you logged late screens, sleep duration dropped by avg 42 min. Your sleep efficiency score correlates 0.78 with next-day HRV.',
  'Resting HR':  'Resting HR is lowest after back-to-back days with >7h sleep. Caffeine after 2pm adds an average 4 bpm overnight.',
  'HRV (SDNN)':  'HRV peaks mid-week and dips Friday–Saturday, matching your higher social activity. Alcohol within 3h of sleep drops HRV by 18% in your data.',
  'Steps':       'Step count is 34% higher on days you log a morning workout. Rainy days reduce steps by 2,100 on average in your history.',
  'SpO₂':        'Blood oxygen stays above 96% consistently. Slight dips correlate with nights where sleep was under 6h.',
  'Body temp':   'Temperature follows a reliable circadian rhythm in your data. Slight elevations appear 1–2 days before you report low energy.',
  'Calories':    'You hit your calorie target on 60% of days. Skipping breakfast is the single strongest predictor of going over by dinner.',
  'Protein':     'Protein intake is highest on workout days (+22g avg). Gap to goal widens on weekends — lunch choices are the main driver.',
  'Carbs':       'Carb intake tracks closely with step count. Higher-step days show higher carb consumption, which aligns with energy needs.',
  'Fat':         'Fat intake is consistent. Highest on social meal days — restaurant visits add avg 18g of fat vs home meals.',
  'Meal spacing':'Spacing below 3h correlates with higher evening calorie intake. Your best sleep-quality nights follow 4h+ last-meal spacing.',
  'Interactions':'Social interactions peak Tuesday and Thursday. Weeks with ≥5 interactions score 11 points higher on average social pillar.',
  'Deep convos': 'Deep conversations have the highest per-interaction impact on your mood lift score — more than surface check-ins.',
  'Mood lift':   'Mood lift after interactions with close contacts (Maya, Sam) is 2.3× higher than with acquaintances in your logged data.',
  'Consistency': 'Logging streaks longer than 5 days correlate with a 9-point score improvement by the end of the week.',
};

function PillarDetailSheet({ pillar, onClose }) {
  const p = PILLAR_DATA[pillar];
  if (!p) return null;

  const [search, setSearch] = React.useState('');
  const [pinned, setPinned] = React.useState(() => new Set([p.metrics[0]?.key, p.metrics[1]?.key]));
  const [detailMetric, setDetailMetric] = React.useState(null);
  const [range, setRange] = React.useState('7D');
  const [customFrom, setCustomFrom] = React.useState('');
  const [customTo, setCustomTo] = React.useState('');
  const [scoreExplain, setScoreExplain] = React.useState(false);
  const [whyPattern, setWhyPattern] = React.useState(null); // metric key

  const toggle = (key) => setPinned(s => {
    const next = new Set(s);
    if (next.has(key)) { next.delete(key); } else if (next.size < 4) { next.add(key); }
    return next;
  });

  const filtered = p.metrics
    .filter(m => !search || m.key.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (pinned.has(b.key) ? 1 : 0) - (pinned.has(a.key) ? 1 : 0));

  // ── Detail view ──
  if (detailMetric) {
    const m = p.metrics.find(x => x.key === detailMetric);
    if (!m) { setDetailMetric(null); return null; }
    const history30 = [...m.history7, ...m.history7, ...m.history7, ...m.history7].slice(0, 30);
    let history;
    if (range === 'Custom' && customFrom && customTo) {
      const from = new Date(customFrom), to = new Date(customTo);
      const TODAY = new Date('2026-05-20');
      history = history30.filter((_, i) => {
        const d = new Date(TODAY.getTime() - (history30.length - 1 - i) * 86400000);
        return d >= from && d <= to;
      });
      if (!history.length) history = history30;
    } else {
      history = range === '7D' ? m.history7 : history30;
    }
    const avg = history.reduce((a,b) => a+b, 0) / history.length;
    const best = Math.max(...history);
    const patternText = WHY_PATTERNS[m.key] || 'We surfaced this metric because it shows the strongest week-over-week variation in your data.';
    return (
      <div style={{ position: 'relative', height: '100%' }}>
      <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexShrink: 0 }}>
          <button onClick={() => setDetailMetric(null)} style={{ ...iconBtn2, background: T.bg2 }}>
            <svg width="9" height="14" viewBox="0 0 9 14" fill="none">
              <path d="M7 1L1.5 7 7 13" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>{p.title}</div>
            <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 400, color: T.ink }}>{m.key}</div>
          </div>
          <button onClick={onClose} style={iconBtn2}><CloseIcon /></button>
        </div>

        {/* big value + stats */}
        <div style={{ background: T.card, borderRadius: 18, padding: '16px 20px', marginBottom: 16, boxShadow: '0 1px 3px rgba(28,25,23,0.06)', flexShrink: 0 }}>
          <div style={{ fontFamily: T.serif, fontSize: 48, fontWeight: 400, color: T.ink, lineHeight: 1 }}>{m.value}</div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: p.color, marginTop: 6, fontWeight: 600 }}>
            {m.sub}{m.good ? ` · target ${m.good}` : ''}
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
            <div>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6 }}>Avg {range}</div>
              <div style={{ fontFamily: T.serif, fontSize: 18, color: T.ink }}>{avg % 1 === 0 ? avg.toFixed(0) : avg.toFixed(1)} {m.unit}</div>
            </div>
            <div>
              <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.6 }}>Best {range}</div>
              <div style={{ fontFamily: T.serif, fontSize: 18, color: p.color }}>{best} {m.unit}</div>
            </div>
          </div>
        </div>

        {/* range picker */}
        <div style={{ marginBottom: 10, flexShrink: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ display: 'flex', gap: 2, background: T.bg2, borderRadius: 999, padding: 3 }}>
              {['7D','30D','Custom'].map(o => (
                <button key={o} onClick={() => setRange(o)} style={{
                  padding: '4px 12px', border: 'none', cursor: 'pointer', borderRadius: 999,
                  background: o === range ? T.card : 'transparent',
                  fontFamily: T.sans, fontSize: 11, fontWeight: 600,
                  color: o === range ? T.ink : T.ink2,
                  boxShadow: o === range ? '0 1px 2px rgba(28,25,23,0.08)' : 'none',
                }}>{o}</button>
              ))}
            </div>
          </div>
          {range === 'Custom' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'stretch' }}>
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
        </div>

        {/* interactive graph — tap dots for value + date */}
        <div style={{ background: T.card, borderRadius: 16, padding: '14px 16px 10px', boxShadow: '0 1px 3px rgba(28,25,23,0.06)', flexShrink: 0, marginBottom: 14 }}>
          <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginBottom: 8 }}>Tap point · swipe for earlier weeks</div>
          <PaginatedGraph history={history30} color={p.color} unit={m.unit} range={range} />
        </div>

        {/* why this pattern — AI chip, tap to open full analysis */}
        <button onClick={() => setWhyPattern(m.key)} style={{
          background: `${p.color}0d`, borderRadius: 14, padding: '14px 16px', flexShrink: 0,
          border: `1px solid ${p.color}22`, cursor: 'pointer', width: '100%', textAlign: 'left',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
              <svg width="9" height="9" viewBox="0 0 12 12" fill={p.color}><path d="M6 0.5L7.2 4H11L8 6.2 9 9.8 6 7.6 3 9.8 4 6.2 1 4h3.8L6 0.5z"/></svg>
              <span style={{ fontFamily: T.sans, fontSize: 11, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700 }}>Why this pattern?</span>
            </div>
            <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, lineHeight: '20px' }}>
              {patternText.length > 90 ? patternText.slice(0, 90) + '…' : patternText}
            </div>
          </div>
          <svg width="6" height="10" viewBox="0 0 6 10" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
            <path d="M1 1l4 4-4 4" stroke={p.color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      {whyPattern && <WhyOverlay whyPattern={whyPattern} p={p} onClose={() => setWhyPattern(null)} />}
      </div>
    );
  }

  // ── List view ──
  return (
    <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 11, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>
            {p.title}
          </div>
          <div style={{ fontFamily: T.serif, fontSize: 56, fontWeight: 400, color: T.ink, lineHeight: 1, marginTop: 4 }}>
            {p.score}
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, marginTop: 6, maxWidth: 220, lineHeight: '18px' }}>
            {p.lead}
          </div>
        </div>
        <button onClick={onClose} style={iconBtn2} aria-label="Close"><CloseIcon /></button>
      </div>

      {/* how we got this */}
      <button onClick={() => setScoreExplain(true)} style={{
        alignSelf: 'flex-start', marginBottom: 14, background: 'none',
        border: `1px solid ${T.div}`, borderRadius: 20, padding: '5px 12px', cursor: 'pointer',
        fontFamily: T.sans, fontSize: 11, color: T.ink2, fontWeight: 600, letterSpacing: 0.3,
        display: 'flex', alignItems: 'center', gap: 5,
      }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4.2" stroke={T.ink3} strokeWidth="1.2"/>
          <path d="M5 4.5v3" stroke={T.ink3} strokeWidth="1.2" strokeLinecap="round"/>
          <circle cx="5" cy="3" r="0.6" fill={T.ink3}/>
        </svg>
        How we got this
      </button>

      {/* search */}
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          <circle cx="6" cy="6" r="4.5" stroke={T.ink3} strokeWidth="1.4" fill="none"/>
          <path d="M9.5 9.5l3 3" stroke={T.ink3} strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder={`Search ${p.title.toLowerCase()} metrics…`}
          style={{
            width: '100%', height: 40, border: 'none', borderRadius: 12,
            background: T.input, padding: '0 14px 0 34px', boxSizing: 'border-box',
            fontFamily: T.sans, fontSize: 13, color: T.ink, outline: 'none',
          }} />
      </div>

      <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, marginBottom: 10 }}>
        Tap row for details · bookmark to pin to top
      </div>

      {/* metrics list */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ padding: 20, fontFamily: T.sans, fontSize: 13, color: T.ink3, textAlign: 'center' }}>
            No metrics match "{search}"
          </div>
        )}
        {filtered.map((m) => {
          const isPinned = pinned.has(m.key);
          return (
          <div key={m.key} style={{
            background: T.card, borderRadius: 14, cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(28,25,23,0.06)',
            overflow: 'hidden',
          }} onClick={() => setDetailMetric(m.key)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px' }}>
              {/* bookmark pin */}
              <button onClick={e => { e.stopPropagation(); toggle(m.key); }} style={{
                background: 'none', border: 'none', cursor: 'pointer', padding: 4, flexShrink: 0,
                color: isPinned ? p.color : T.ink3, display: 'flex', alignItems: 'center',
              }}>
                {isPinned ? (
                  <svg width="11" height="13" viewBox="0 0 11 13" fill="currentColor">
                    <path d="M1.5 0.5h8a.8.8 0 01.8.8v10.6L5.5 9.4l-4.8 2.5V1.3a.8.8 0 01.8-.8z"/>
                  </svg>
                ) : (
                  <svg width="11" height="13" viewBox="0 0 11 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1.5 0.5h8a.8.8 0 01.8.8v10.6L5.5 9.4l-4.8 2.5V1.3a.8.8 0 01.8-.8z"/>
                  </svg>
                )}
              </button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, fontWeight: 500 }}>{m.key}</span>
                  <span style={{ fontFamily: T.serif, fontSize: 18, fontWeight: 500, color: T.ink, flexShrink: 0 }}>{m.value}</span>
                </div>
                <div style={{ height: 3, background: T.div, borderRadius: 999, marginTop: 6, overflow: 'hidden' }}>
                  <div style={{ width: `${m.score}%`, height: '100%', background: p.color, transition: 'width 0.6s' }} />
                </div>
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.ink3, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.4 }}>
                  {m.sub}
                </div>
              </div>
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" style={{ flexShrink: 0 }}>
                <path d="M1 1l4 4-4 4" stroke={T.ink3} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* AI insight strip */}
            <button onClick={e => { e.stopPropagation(); setWhyPattern(m.key); }} style={{
              display: 'flex', alignItems: 'center', gap: 7, width: '100%',
              padding: '8px 14px', background: `${p.color}0d`,
              borderTop: `1px solid ${p.color}18`, border: 'none', cursor: 'pointer', textAlign: 'left',
            }}>
              <svg width="10" height="10" viewBox="0 0 12 12" fill={p.color}>
                <path d="M6 0.5L7.2 4H11L8 6.2 9 9.8 6 7.6 3 9.8 4 6.2 1 4h3.8L6 0.5z"/>
              </svg>
              <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 600, color: p.color, letterSpacing: 0.2, flex: 1 }}>
                Why this pattern?
              </span>
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                <path d="M1 1.5l4 3.5-4 3.5" stroke={p.color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
              </svg>
            </button>
          </div>
          );
        })}
      </div>

      {/* score explain overlay */}
      {scoreExplain && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 30, background: T.bg, borderRadius: 24, padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontFamily: T.serif, fontSize: 22, color: T.ink }}>How we got {p.score}</div>
            <button onClick={() => setScoreExplain(false)} style={iconBtn2}><CloseIcon /></button>
          </div>
          <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, lineHeight: '20px', marginBottom: 16 }}>
            Your <strong style={{ color: p.color }}>{p.title}</strong> score is the weighted average of {p.metrics.length} tracked metrics.
          </div>
          {p.metrics.map(m => (
            <div key={m.key} style={{ background: T.card, borderRadius: 14, padding: '12px 14px', marginBottom: 8, boxShadow: '0 1px 3px rgba(28,25,23,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: T.ink }}>{m.key}</span>
                <span style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700, color: p.color }}>{m.score}</span>
              </div>
              <div style={{ height: 3, background: T.div, borderRadius: 999, overflow: 'hidden', marginBottom: 4 }}>
                <div style={{ width: `${m.score}%`, height: '100%', background: p.color }} />
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3 }}>{m.value} · {m.sub}</div>
            </div>
          ))}
          <div style={{ background: T.sandSoft, borderRadius: 14, padding: '12px 16px', marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink, fontWeight: 600 }}>
              Average of {p.metrics.length} scores
            </span>
            <span style={{ fontFamily: T.serif, fontSize: 32, color: T.ink, letterSpacing: -0.6 }}>{p.score}</span>
          </div>
        </div>
      )}

      {/* AI pattern overlay */}
      {whyPattern && (() => {
        const raw = WHY_PATTERNS[whyPattern] || 'This metric shows the strongest week-over-week variation in your personal data.';
        const parts = raw.split('. ').map(s => s.trim()).filter(Boolean);
        const s0 = parts[0] ? parts[0] + (parts[0].endsWith('.') ? '' : '.') : '';
        const s1 = parts.slice(1).join('. ').trim();
        const statMatch = raw.match(/([\d.]+\s*(?:%|bpm|min|h\b|×|pts?\b|g\b|ml\b))/i);
        const stat = statMatch ? statMatch[0] : null;
        return (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 30, background: T.bg, borderRadius: 24,
            display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.22s ease-out',
          }}>
            {/* gradient header */}
            <div style={{
              background: `linear-gradient(160deg, ${p.color}20 0%, ${T.bg} 100%)`,
              padding: '20px 20px 26px', flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  background: p.color, borderRadius: 20, padding: '4px 11px',
                }}>
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="white">
                    <path d="M6 0.5L7.2 4H11L8 6.2 9 9.8 6 7.6 3 9.8 4 6.2 1 4h3.8L6 0.5z"/>
                  </svg>
                  <span style={{ fontFamily: T.sans, fontSize: 10, color: '#fff', fontWeight: 700, letterSpacing: 0.7 }}>AI ANALYSIS</span>
                </div>
                <button onClick={() => setWhyPattern(null)} style={{
                  background: `${p.color}18`, border: 'none', cursor: 'pointer',
                  padding: 7, borderRadius: 999, color: T.ink2, display: 'flex',
                }}><CloseIcon /></button>
              </div>
              <div style={{ fontFamily: T.serif, fontSize: 26, color: T.ink, lineHeight: 1.18, letterSpacing: -0.4 }}>
                {whyPattern}
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 5 }}>
                Pattern · {p.title} pillar
              </div>
            </div>

            {/* scrollable content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2px 20px 36px' }}>
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontFamily: T.sans, fontSize: 10, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700, marginBottom: 8 }}>
                  What we see
                </div>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: '23px' }}>
                  {s0}
                </div>
              </div>

              {stat && (
                <div style={{
                  background: `${p.color}10`, borderRadius: 16, padding: '14px 16px', marginBottom: 18,
                  borderLeft: `3px solid ${p.color}`, display: 'flex', alignItems: 'center', gap: 14,
                }}>
                  <div style={{ fontFamily: T.serif, fontSize: 30, color: p.color, letterSpacing: -0.6, lineHeight: 1, flexShrink: 0 }}>
                    {stat}
                  </div>
                  <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink2, lineHeight: '19px' }}>
                    Measured across your personal history
                  </div>
                </div>
              )}

              {s1 && (
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontFamily: T.sans, fontSize: 10, color: p.color, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700, marginBottom: 8 }}>
                    The link
                  </div>
                  <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: '23px' }}>
                    {s1}{s1.endsWith('.') ? '' : '.'}
                  </div>
                </div>
              )}

              <div style={{ background: T.bg2, borderRadius: 16, padding: '14px 16px' }}>
                <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 8 }}>
                  What you can do
                </div>
                <div style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2, lineHeight: '21px' }}>
                  Focus on this pattern over the next 7 days. Even small consistent changes can shift this metric meaningfully.
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

const iconBtn2 = {
  width: 32, height: 32, borderRadius: 999, border: 'none', cursor: 'pointer',
  background: T.bg2, color: T.ink2,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

function LockGlyph() {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
      <rect x="1.5" y="5" width="7" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.2" fill="none"/>
      <path d="M3 5V3.4C3 2.1 3.9 1.2 5 1.2s2 0.9 2 2.2V5" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ─── ADD WORKOUT SHEET ───────────────────────────────────
const LIFT_EXERCISES = ['Bench Press', 'Squat', 'Deadlift', 'Pull-up', 'OHP', 'Row'];

function AddWorkoutSheet({ onClose, onSave }) {
  const [type, setType] = React.useState('Run');
  const [durationMins, setDurationMins] = React.useState(30);
  const [intensity, setIntensity] = React.useState(3);
  const [notes, setNotes] = React.useState('');
  const [photoMode, setPhotoMode] = React.useState(false);
  const [photoName, setPhotoName] = React.useState('');
  const [photoCaptured, setPhotoCaptured] = React.useState(false);
  // Lift exercises
  const [exercises, setExercises] = React.useState([
    { name: 'Bench Press', sets: 3, reps: 10, weight: 60 },
  ]);

  const customPresets = (window.__customWorkoutPresets || []).map(p => p.name);
  const types = ['Run', 'Lift', 'Cycle', 'Swim', 'Yoga', ...customPresets, 'Custom'];
  const isLift = type === 'Lift';
  const isCustom = type === 'Custom';

  const addExercise = () => setExercises(ex => [...ex, { name: 'Squat', sets: 3, reps: 8, weight: 80 }]);
  const updateEx = (i, field, val) => setExercises(ex => ex.map((e, idx) => idx === i ? { ...e, [field]: val } : e));
  const removeEx = (i) => setExercises(ex => ex.filter((_, idx) => idx !== i));

  const [customExercises, setCustomExercises] = React.useState([]);
  const addCustomEx = () => setCustomExercises(ex => [...ex, { name: 'Exercise', sets: 3, reps: 10, weight: 0 }]);
  const updateCustomEx = (i, field, val) => setCustomExercises(ex => ex.map((e, idx) => idx === i ? { ...e, [field]: val } : e));
  const removeCustomEx = (i) => setCustomExercises(ex => ex.filter((_, idx) => idx !== i));

  const canSave = isCustom ? (photoCaptured && photoName.trim()) : durationMins > 0;

  const handleSave = () => {
    const workout = isCustom
      ? { type: 'Custom', name: photoName, duration: durationMins, intensity, notes, hasPhoto: true,
          exercises: customExercises.length > 0 ? customExercises : undefined,
          time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }
      : isLift
      ? { type: 'Lift', duration: durationMins, exercises, notes, time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }
      : { type, duration: durationMins, intensity, notes, time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) };

    if (isCustom && photoName.trim()) {
      window.__customWorkoutPresets = window.__customWorkoutPresets || [];
      const name = photoName.trim();
      if (!window.__customWorkoutPresets.find(p => p.name === name)) {
        window.__customWorkoutPresets.push({ name });
      }
    }
    if (window.__addWorkout) window.__addWorkout(workout);
    if (onSave) onSave(); else if (onClose) onClose();
  };

  return (
    <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 400, color: T.ink }}>Add workout</div>
        <button onClick={onClose} style={iconBtn2} aria-label="Close"><CloseIcon /></button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* type picker */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6, marginBottom: 20 }}>
          {types.map(tp => (
            <Chip key={tp} label={tp}
              selected={type === tp} onClick={() => setType(tp)} />
          ))}
        </div>

        {/* photo + name mode */}
        {isCustom && (
          <div style={{ marginBottom: 16 }}>
            {!photoCaptured ? (
              <button onClick={() => setPhotoCaptured(true)} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 14,
                border: `1.5px dashed ${T.ink3}`, background: T.bg2,
                cursor: 'pointer', width: '100%', textAlign: 'left',
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 10, background: T.div,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="22" height="18" viewBox="0 0 34 28" fill="none">
                    <rect x="1" y="5" width="32" height="22" rx="3" stroke={T.ink3} strokeWidth="1.5" fill="none"/>
                    <path d="M10 5l2-3h10l2 3" stroke={T.ink3} strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                    <circle cx="17" cy="15" r="6" stroke={T.ink3} strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>Photograph the machine</div>
                  <div style={{ fontFamily: T.sans, fontSize: 12, color: T.ink3, marginTop: 2 }}>Saves as a shortcut in your picker</div>
                </div>
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 10, flexShrink: 0,
                  background: `linear-gradient(135deg, ${T.sand}99, ${T.sage}77)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="20" height="16" viewBox="0 0 34 28" fill="none">
                    <path d="M4 14l8 8L30 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <input value={photoName} onChange={e => setPhotoName(e.target.value)}
                    placeholder="Name this workout (e.g. Leg Press)"
                    style={{
                      width: '100%', height: 44, border: 'none', borderRadius: 12,
                      background: T.input, padding: '0 14px', boxSizing: 'border-box',
                      fontFamily: T.sans, fontSize: 14, color: T.ink, outline: 'none',
                    }} />
                  <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, marginTop: 4 }}>
                    Saved to your preset picker
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Custom: optional exercise tracking */}
        {isCustom && photoCaptured && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>
              Exercises <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span>
            </div>
            {customExercises.map((ex, i) => (
              <div key={i} style={{ background: T.card, borderRadius: 14, padding: 12, marginBottom: 8, boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <input value={ex.name} onChange={e => updateCustomEx(i, 'name', e.target.value)}
                    style={{ flex: 1, height: 32, border: 'none', borderRadius: 8, background: T.input,
                      fontFamily: T.sans, fontSize: 13, color: T.ink, padding: '0 10px', outline: 'none' }} />
                  <button onClick={() => removeCustomEx(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px 8px', color: T.clay, fontFamily: T.sans, fontSize: 16 }}>×</button>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[['Sets','sets',1,20],['Reps','reps',1,50],['kg','weight',0,500]].map(([label, field, min, max]) => (
                    <div key={field} style={{ flex: 1 }}>
                      <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
                      <div style={{ display: 'flex', alignItems: 'center', background: T.input, borderRadius: 8, padding: 2 }}>
                        <button onClick={() => updateCustomEx(i, field, Math.max(min, ex[field] - 1))} style={{ width: 24, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 14, color: T.ink2 }}>−</button>
                        <span style={{ flex: 1, textAlign: 'center', fontFamily: T.mono, fontSize: 13, color: T.ink, fontWeight: 600 }}>{ex[field]}</span>
                        <button onClick={() => updateCustomEx(i, field, Math.min(max, ex[field] + 1))} style={{ width: 24, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 14, color: T.ink2 }}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={addCustomEx} style={{
              width: '100%', padding: '11px 14px', borderRadius: 12,
              border: `1.5px dashed ${T.div}`, background: 'transparent', cursor: 'pointer',
              fontFamily: T.sans, fontSize: 13, color: T.ink2, fontWeight: 600,
            }}>+ Add exercise</button>
          </div>
        )}

        {/* Lift: exercises with sets/reps/weight */}
        {isLift && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 10 }}>Exercises</div>
            {exercises.map((ex, i) => (
              <div key={i} style={{ background: T.card, borderRadius: 14, padding: 12, marginBottom: 8, boxShadow: '0 1px 3px rgba(28,25,23,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontFamily: T.sans, fontSize: 11, color: T.ink3, fontWeight: 600 }}>{ex.name}</div>
                  {exercises.length > 1 && (
                    <button onClick={() => removeEx(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px 6px', color: T.clay, fontFamily: T.sans, fontSize: 16, lineHeight: 1 }}>×</button>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 10 }}>
                  {LIFT_EXERCISES.map(n => (
                    <button key={n} onClick={() => updateEx(i, 'name', n)} style={{
                      padding: '5px 11px', borderRadius: 999, border: 'none', cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap',
                      background: ex.name === n ? T.sand : T.bg,
                      color: ex.name === n ? '#fff' : T.ink2,
                      fontFamily: T.sans, fontSize: 11, fontWeight: 600,
                    }}>{n}</button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[['Sets', 'sets', 1, 20], ['Reps', 'reps', 1, 50], ['kg', 'weight', 0, 500]].map(([label, field, min, max]) => (
                    <div key={field} style={{ flex: 1 }}>
                      <div style={{ fontFamily: T.sans, fontSize: 10, color: T.ink3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
                      <div style={{ display: 'flex', alignItems: 'center', background: T.input, borderRadius: 8, padding: 2 }}>
                        <button onClick={() => updateEx(i, field, Math.max(min, ex[field] - 1))} style={{ width: 24, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 14, color: T.ink2 }}>−</button>
                        <span style={{ flex: 1, textAlign: 'center', fontFamily: T.mono, fontSize: 13, color: T.ink, fontWeight: 600 }}>{ex[field]}</span>
                        <button onClick={() => updateEx(i, field, Math.min(max, ex[field] + 1))} style={{ width: 24, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 14, color: T.ink2 }}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={addExercise} style={{
              width: '100%', padding: '11px 14px', borderRadius: 12,
              border: `1.5px dashed ${T.div}`, background: 'transparent', cursor: 'pointer',
              fontFamily: T.sans, fontSize: 13, color: T.ink2, fontWeight: 600,
            }}>+ Add exercise</button>
          </div>
        )}

        {/* duration */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>Duration</span>
          <div style={{ display: 'flex', alignItems: 'center', background: T.input, borderRadius: 10, padding: 4 }}>
            <button onClick={() => setDurationMins(Math.max(5, durationMins - 5))} style={{ width: 28, height: 28, borderRadius: 6, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 16, color: T.ink2 }}>−</button>
            <span style={{ fontFamily: T.mono, fontSize: 14, color: T.ink, width: 64, textAlign: 'center', fontWeight: 600 }}>{durationMins} min</span>
            <button onClick={() => setDurationMins(Math.min(300, durationMins + 5))} style={{ width: 28, height: 28, borderRadius: 6, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sans, fontSize: 16, color: T.ink2 }}>+</button>
          </div>
        </div>

        {/* intensity (not for Lift) */}
        {!isLift && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontFamily: T.sans, fontSize: 13, color: T.ink2 }}>Intensity</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1,2,3,4,5].map(i => (
                <button key={i} onClick={() => setIntensity(i)} style={{
                  width: 26, height: 26, borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: i <= intensity ? T.sand : T.div,
                  fontFamily: T.mono, fontSize: 11, color: i <= intensity ? '#fff' : T.ink3, fontWeight: 600,
                }}>{i}</button>
              ))}
            </div>
          </div>
        )}

        {/* notes */}
        <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes (optional)"
          style={{
            width: '100%', height: 44, border: 'none', borderRadius: 12, background: T.input,
            padding: '0 14px', boxSizing: 'border-box', fontFamily: T.sans, fontSize: 13,
            color: T.ink, outline: 'none',
          }} />
      </div>

      <div style={{ paddingTop: 16 }}>
        <PrimaryButton disabled={!canSave} onClick={handleSave}>Save workout</PrimaryButton>
      </div>
    </div>
  );
}

Object.assign(window, { AddFoodSheet, AddInteractionSheet, AddWorkoutSheet, NewGoalSheet, PillarDetailSheet });
// HealthCubed — main app shell with tab bar + onboarding gate

function App() {
  const initialHash = window.location.hash;
  const [phase, setPhase] = React.useState(
    /^#(main|goals|log|journal|profile)/.test(initialHash) ? 'main' : 'welcome');
  const [user, setUser] = React.useState(null);
  const [tab, setTab] = React.useState(() => {
    const m = initialHash.match(/^#(goals|log|journal|profile|home)/);
    return m ? m[1] : 'home';
  });
  const [sheet, setSheet] = React.useState(null);
  const [sheetCallback, setSheetCallback] = React.useState(null);
  const [tabKey, setTabKey] = React.useState(0);

  const switchTab = (t) => {
    if (t === tab) return;
    setTab(t);
    setTabKey(k => k + 1);
  };

  const openSheet = (name, onSaved) => {
    setSheet(name);
    setSheetCallback(onSaved ? () => onSaved : null);
  };
  const closeSheet = () => {
    setSheet(null);
    setSheetCallback(null);
  };
  const closeSheetSaved = () => {
    setSheet(null);
    if (sheetCallback) { sheetCallback(); }
    setSheetCallback(null);
  };

  // ─── welcome gate ────────────────────────────────
  if (phase === 'welcome') {
    return (
      <WelcomeScreen
        onStart={() => setPhase('onboarding')}
        onSignIn={() => setPhase('signin')} />
    );
  }

  // ─── sign-in ─────────────────────────────────────
  if (phase === 'signin') {
    return (
      <SignInScreen
        onSignIn={(u) => { setUser(u); setPhase('main'); setTab('home'); }}
        onSignUp={() => setPhase('onboarding')}
        onBack={() => setPhase('welcome')} />
    );
  }

  // ─── onboarding ─────────────────────────────────
  if (phase === 'onboarding') {
    return (
      <Onboarding onFinish={(d) => {
        setUser({ ...d, isNew: true });
        setPhase('main');
        setTab('home');
      }} />
    );
  }

  // ─── main app ───────────────────────────────────
  let screen;
  if (tab === 'home') screen = <HomeScreen user={user} openSheet={openSheet} onAvatarTap={() => switchTab('profile')} />;
  else if (tab === 'log') screen = <LogScreen user={user} openSheet={openSheet} />;
  else if (tab === 'goals') screen = <GoalsScreen user={user} openSheet={openSheet} />;
  else if (tab === 'journal') screen = <JournalScreen user={user} openSheet={openSheet} />;
  else if (tab === 'profile') screen = <ProfileScreen user={user} onReset={() => { setPhase('welcome'); setUser(null); setTab('home'); }} />;

  const sheetHeights = { addFood: '82%', addInteraction: '86%', addWorkout: '88%', newGoal: '86%', biometric: '78%', nutrition: '78%', social: '78%' };

  return (
    <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
      <div key={tabKey} style={{ height: '100%', animation: 'tabFade 0.25s ease-out' }}>
        {screen}
      </div>
      <TabBar tab={tab} onTab={switchTab} />

      {/* Sheets */}
      <BottomSheet open={sheet === 'addFood'} onClose={closeSheet} height={sheetHeights.addFood}>
        <AddFoodSheet onClose={closeSheet} />
      </BottomSheet>
      <BottomSheet open={sheet === 'addWorkout'} onClose={closeSheet} height={sheetHeights.addWorkout}>
        <AddWorkoutSheet onClose={closeSheet} onSave={closeSheetSaved} />
      </BottomSheet>
      <BottomSheet open={sheet === 'addInteraction'} onClose={closeSheet} height={sheetHeights.addInteraction}>
        <AddInteractionSheet onClose={closeSheet} onSave={closeSheetSaved} />
      </BottomSheet>
      <BottomSheet open={sheet === 'newGoal'} onClose={closeSheet} height={sheetHeights.newGoal}>
        <NewGoalSheet onClose={closeSheet} />
      </BottomSheet>
      <BottomSheet open={['biometric','nutrition','social'].includes(sheet)} onClose={closeSheet} height={sheetHeights.biometric}>
        <PillarDetailSheet pillar={sheet} onClose={closeSheet} />
      </BottomSheet>
    </div>
  );
}

// ─── TAB BAR ─────────────────────────────────────────────
function TabBar({ tab, onTab }) {
  const items = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'log', label: 'Log', icon: LogIcon },
    { id: 'goals', label: 'Goals', icon: GoalsIcon },
    { id: 'journal', label: 'Journal', icon: JournalIcon },
    { id: 'profile', label: 'You', icon: ProfileIcon },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      paddingBottom: 30, paddingTop: 8, zIndex: 80,
      background: 'rgba(250,248,245,0.92)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderTop: `1px solid ${T.div}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
        {items.map(({ id, label, icon: Icon }) => (
          <TabButton key={id} active={tab === id} label={label} Icon={Icon} onClick={() => onTab(id)} />
        ))}
      </div>
    </div>
  );
}

function TabButton({ active, label, Icon, onClick }) {
  const [pressed, setPressed] = React.useState(false);
  return (
    <button onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
        padding: '4px 12px',
        transform: pressed ? 'scale(0.92)' : 'scale(1)',
        transition: 'transform 0.15s',
      }}>
      <Icon active={active} />
      <span style={{
        fontFamily: T.sans, fontSize: 9, fontWeight: 600,
        color: active ? T.sand : T.ink3,
        textTransform: 'uppercase', letterSpacing: 0.4,
      }}>{label}</span>
    </button>
  );
}

// ─── ICONS ───────────────────────────────────────────────
const iconCommon = (active) => ({
  stroke: active ? T.sand : T.ink3,
  strokeWidth: active ? 2 : 1.6,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});
function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" {...iconCommon(active)} />
      <circle cx="12" cy="12" r="5" {...iconCommon(active)} />
      {active && <circle cx="12" cy="12" r="1.5" fill={T.sand} />}
    </svg>
  );
}
function LogIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" {...iconCommon(active)} />
      <path d="M12 8v8M8 12h8" {...iconCommon(active)} />
    </svg>
  );
}
function GoalsIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <path d="M12 2v8l5 2-5 2v8" {...iconCommon(active)} />
      <path d="M12 4l8 4v4M12 4L4 8v4" {...iconCommon(active)} />
    </svg>
  );
}
function JournalIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <path d="M5 4h12a2 2 0 0 1 2 2v14a1 1 0 0 1-1.5.87L12 18.5l-5.5 2.37A1 1 0 0 1 5 20V4z" {...iconCommon(active)} />
      <path d="M9 8h6M9 12h4" {...iconCommon(active)} />
    </svg>
  );
}
function ProfileIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" {...iconCommon(active)} />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" {...iconCommon(active)} />
    </svg>
  );
}

Object.assign(window, { App });
