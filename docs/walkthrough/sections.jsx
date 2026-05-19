/* Landing-page sections — warm, friendly, instructor-led version */

const Wordmark = ({ showTag = true }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="w-10 h-10 rounded-xl grid place-items-center bg-bone-100">
      <img src="assets/gg-mark.jpeg" alt="GG" className="w-8 h-8 object-contain"/>
    </div>
    <div className="flex flex-col leading-none">
      <div className="font-display text-xl" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Gorilla Bow</div>
      {showTag && <div className="text-[10px] text-bone-100/55 mt-1">Membership · Connected</div>}
    </div>
  </div>
);

const TopNav = ({ onTour }) => (
  <div className="sticky top-0 z-50 bg-ink-900/85 backdrop-blur border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <Wordmark/>
      <nav className="hidden md:flex items-center gap-6 text-[12px] font-medium text-bone-100/70">
        <a href="#walkthrough" className="hover:text-bone-100">Walkthrough</a>
        <a href="#agent" className="hover:text-bone-100 inline-flex items-center gap-1"><IconSparkle size={11} className="text-accent"/>Agent</a>
        <a href="#connected-class" className="hover:text-bone-100">Live class</a>
        <a href="#watch" className="hover:text-bone-100">Watch</a>
      </nav>
      <button onClick={onTour} className="bg-accent text-ink-900 px-3.5 py-2 rounded-full text-[12px] font-bold hover:brightness-110 whitespace-nowrap">Take the tour</button>
    </div>
  </div>
);

const Hero = ({ onScrollToPhone }) => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0 hero-glow"/>
    <div className="absolute inset-0 grain"/>

    <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-16 grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7">
        <div className="inline-flex items-center gap-2 text-[11px] text-accent font-semibold bg-accent/10 border border-accent/30 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot"/>
          Investor walkthrough · May 2026
        </div>
        <h1 className="font-display-tight text-[56px] md:text-[88px] lg:text-[104px] leading-[0.92] mt-5">
          Train with<br/>people you<br/><span className="text-accent">trust.</span>
        </h1>
        <p className="text-lg text-bone-100/75 mt-6 max-w-xl leading-relaxed">
          A connected fitness membership built around real coaches and a small, supportive community. Start free — your <b>Bow</b> and <b>Bells</b> unlock new classes as you pair them.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button onClick={onScrollToPhone} className="bg-accent text-ink-900 font-display text-base px-6 py-3.5 rounded-full hover:brightness-110 inline-flex items-center gap-2" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>
            Try the walkthrough <IconArrowR size={18}/>
          </button>
          <a href="#journey" className="border border-white/15 text-bone-100 font-display text-sm px-5 py-3.5 rounded-full hover:bg-white/5" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>See every screen</a>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <div className="flex -space-x-2">
            {['Mara','Devon','Priya','Wes','Jordan'].map((n)=>(
              <div key={n} className={`portrait portrait-${n} w-9 h-9 rounded-full ring-2 ring-ink-800`}/>
            ))}
          </div>
          <div className="text-[12px] text-bone-100/70">
            <b>5 head coaches</b> · live classes weekly<br/>
            <span className="text-bone-100/50">Members say it feels like a small gym, not an algorithm.</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative">
        <div className="absolute -inset-6 bg-accent/12 blur-3xl rounded-full"/>
        <div className="relative mx-auto" style={{ width: 320, height: 690 }}>
          <div className="origin-top-left" style={{ width: 390, height: 844, transform: 'scale(0.82)', transformOrigin: 'top left' }}>
            <Phone
              screen="home"
              nav={()=>{}}
              state={{ tier:'member', onboarding:{ goal:'Get stronger', exp:'Some experience', gear:['Smart Bow'] }, hasShared:false, leaderboardOptOut:false }}
              setState={()=>{}}
            />
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 pb-8 grid grid-cols-2 md:grid-cols-4 gap-3">
      {[
        { l:'A friendlier fitness app', s:'Real coaches, real names, real community.' },
        { l:'Gear unlocks more', s:'Bow and Bells open new class tracks.' },
        { l:'Programs, not playlists', s:'Multi-week plans that progress with you.' },
        { l:'Connected, when you\'re ready', s:'Optional live tracking & leaderboards.' },
      ].map((p,i)=>(
        <div key={i} className="rounded-2xl soft-card p-4">
          <div className="text-[11px] text-accent font-semibold">0{i+1}</div>
          <div className="font-display text-base mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{p.l}</div>
          <div className="text-[12px] text-bone-100/60 mt-1">{p.s}</div>
        </div>
      ))}
    </div>
  </section>
);

/* ───── Walkthrough ───── */
const WalkthroughSection = ({ screen, nav, state, setState, tour }) => {
  const annotation = SCREEN_ANNOTATIONS[screen] || '';
  const typed = useTypewriter(annotation, 14);
  const stepIdx = TOUR.indexOf(screen);
  return (
    <section id="walkthrough" className="relative py-20 border-y border-white/5 bg-ink-900">
      <div className="absolute inset-0 hero-glow opacity-50"/>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-[12px] text-accent font-semibold">02 · Click through it</div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-none">Community app,<br/><span className="text-accent">gear-driven features.</span></h2>
          </div>
          <p className="max-w-md text-base text-bone-100/70 leading-relaxed">Tap any tab. Tap any class. Hit "Take the tour" for a curated path narrated by the panel beside the phone.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left rail */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="text-[11px] text-bone-100/55 font-medium uppercase tracking-wide mb-3">Jump to screen</div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
              {Object.entries(SCREENS).map(([id, s], i) => {
                const active = screen === id;
                return (
                  <button key={id} onClick={() => nav(id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left text-[12px] font-medium transition ${
                      active ? 'bg-accent text-ink-900' : 'soft-card hover:bg-white/5'
                    }`}>
                    <span className={`text-[10px] ${active?'opacity-80':'text-bone-100/40'}`}>{String(i+1).padStart(2,'0')}</span>
                    <span className="truncate">{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phone */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="relative" id="phone-anchor">
              <Phone screen={screen} nav={nav} state={state} setState={setState}/>
              <svg className="absolute -top-6 -right-12 hidden xl:block pointer-events-none" width="120" height="60">
                <path d="M0 30 Q60 0 120 30" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3" fill="none"/>
              </svg>
            </div>
          </div>

          {/* Annotation */}
          <div className="lg:col-span-3 order-3 space-y-3">
            <div className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-4">
              <div className="flex items-center justify-between">
                <div className="text-[11px] text-accent font-semibold">Now showing</div>
                {tour.running && <div className="text-[11px] text-bone-100/70">Step {stepIdx+1} of {TOUR.length}</div>}
              </div>
              <div className="font-display text-xl mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{SCREENS[screen]?.title}</div>
              <p className="text-[13px] text-bone-100/80 mt-3 leading-relaxed min-h-[5rem]">
                <span className={tour.running ? 'typewriter' : ''}>{tour.running ? typed : annotation}</span>
              </p>
            </div>

            <div className="rounded-2xl soft-card p-4">
              <div className="text-[11px] text-bone-100/55 font-medium mb-2">Take the tour</div>
              <div className="flex items-center gap-2">
                {!tour.running ? (
                  <button onClick={tour.start} className="flex-1 bg-accent text-ink-900 font-display text-sm py-2.5 rounded-full inline-flex items-center justify-center gap-2">
                    <IconPlay size={14}/> Play
                  </button>
                ) : (
                  <button onClick={tour.pause} className="flex-1 bg-white/10 font-display text-sm py-2.5 rounded-full inline-flex items-center justify-center gap-2">
                    <IconPause size={14}/> Pause
                  </button>
                )}
                {tour.running && (
                  <button onClick={tour.stop} className="bg-white/5 border border-white/10 px-3 py-2.5 rounded-full">
                    <IconX size={14}/>
                  </button>
                )}
              </div>
              <p className="text-[11px] text-bone-100/55 mt-2 leading-snug">12-step path. Tap into the phone anytime to take over.</p>
            </div>

            <div className="rounded-2xl soft-card p-4">
              <div className="text-[11px] text-bone-100/55 font-medium mb-2">Quick jumps</div>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
                <button onClick={()=>nav('splash')} className="bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-2 rounded-xl text-left">Restart flow</button>
                <button onClick={()=>nav('active')} className="bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-2 rounded-xl text-left">In a workout</button>
                <button onClick={()=>nav('community')} className="bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-2 rounded-xl text-left">Community</button>
                <button onClick={()=>nav('connected')} className="bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-2 rounded-xl text-left">Your gear</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───── Gorilla Agent — AI-native pillar section ───── */
const GorillaAgentSection = () => {
  const pillars = [
    {
      tag: 'Form Vision',
      icon: 'camera',
      title: 'Sees every rep.\nCoaches every rep.',
      blurb: 'Camera-native pose analysis scores posture, range, and tempo. Coaching cues land before your next rep — not in a post-class email.',
      bullets: ['Live form score · 0-100', 'Per-pattern drift detection', 'Auto-deload suggestions when ROM drops'],
    },
    {
      tag: 'Social Curator',
      icon: 'users',
      title: 'Finds your gang.\nSyncs the calendar.',
      blurb: 'The Agent watches who in your gang is online, which coach you both follow, and proposes a class you can take together — with the slot already held.',
      bullets: ['Gang availability matching', 'Coach + intensity alignment', 'One-tap "save my spot" invites'],
    },
    {
      tag: 'Wrist Coach',
      icon: 'watch',
      title: 'On your wrist.\nWhen it matters.',
      blurb: 'Form alerts, PR opportunities, and "your gang just started" pings — surfaced on Apple Watch and Wear OS at the moment they\'re useful, never as noise.',
      bullets: ['Haptic form callouts mid-set', 'PR opportunity alerts', 'Smart class reminders'],
    },
  ];
  const Icn = ({ kind }) => kind === 'camera' ? <IconCamera size={16}/> : kind === 'users' ? <IconUsers size={16}/> : <IconWatch size={16}/>;
  return (
    <section id="agent" className="relative py-20 border-y border-white/5 bg-ink-900/60 overflow-hidden">
      <div className="absolute inset-0 hero-glow opacity-50"/>
      <div className="absolute inset-0 grain opacity-40"/>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-accent font-bold tracking-wide bg-accent/10 border border-accent/30 px-2.5 py-1 rounded-full agent-glow">
              <IconSparkle size={11}/>
              AI NATIVE · GORILLA AGENT
            </div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-4 leading-[0.95]">
              Your coach,<br/><span className="text-accent">always watching.</span>
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            Gorilla Agent isn't a feature bolted on — it's the platform. Camera vision, social curation, wrist coaching, and personalized programming, native from day one. The more you connect, the more the Agent has to work with.
          </p>
        </div>

        {/* Form Vision spotlight — large viz */}
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6 mb-6">
          <div className="rounded-3xl border border-accent/30 bg-accent/[0.04] p-6 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/20 blur-3xl rounded-full pointer-events-none"/>
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-bold text-accent bg-accent/15 border border-accent/30 px-2 py-1 rounded-full">
                <IconCamera size={10}/> The headline capability
              </div>
              <h3 className="font-display-tight text-4xl mt-3 leading-[0.95]">
                Camera reads form.<br/>Agent coaches the rep<br/><span className="text-accent">you're about to do.</span>
              </h3>
              <p className="text-[14px] text-bone-100/75 mt-3 leading-relaxed">
                Pose detection runs locally on every frame: 17 keypoints, joint angles, tempo, range of motion. The Agent corrects drift in real time — not in a recap.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { k:'Form score', v:'94', sub:'live' },
                  { k:'ROM',        v:'92%', sub:'on cue' },
                  { k:'Tempo',      v:'1.9s', sub:'eccentric' },
                ].map((m,i)=>(
                  <div key={i} className="rounded-2xl border border-accent/25 bg-ink-900/40 p-3 text-center">
                    <div className="text-[9px] uppercase tracking-wide text-accent font-bold">{m.k}</div>
                    <div className="font-display-tight text-2xl mt-0.5">{m.v}</div>
                    <div className="text-[10px] text-bone-100/55">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <PoseVisionMini className="aspect-video lg:aspect-auto lg:h-full min-h-[280px]" formScore={94} repCount={10} tip="Drop hips 2 in. on descent · lock the bow at top." imgName="Mara"/>
        </div>

        {/* Three pillars */}
        <div className="grid md:grid-cols-3 gap-3">
          {pillars.map((p,i)=>(
            <div key={i} className="rounded-3xl border border-white/10 bg-white/[0.02] p-5 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-accent/10 blur-2xl rounded-full pointer-events-none"/>
              <div className="relative">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent grid place-items-center"><Icn kind={p.icon}/></div>
                  <div className="text-[10px] uppercase tracking-wide font-bold text-accent">{p.tag}</div>
                </div>
                <h3 className="font-display text-2xl mt-3 leading-tight whitespace-pre-line" style={{ fontVariationSettings: '"opsz" 28, "wght" 700' }}>{p.title}</h3>
                <p className="text-[13px] text-bone-100/70 mt-2 leading-relaxed">{p.blurb}</p>
                <ul className="mt-4 space-y-1.5 text-[12px]">
                  {p.bullets.map((b,j)=>(
                    <li key={j} className="flex items-start gap-2">
                      <IconSparkle size={11} className="text-accent mt-1 shrink-0"/>
                      <span className="text-bone-100/80">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* AI-native progression strip */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 relative overflow-hidden">
          <div className="absolute inset-0 agent-shimmer opacity-30 pointer-events-none"/>
          <div className="relative">
            <div className="flex items-center gap-2">
              <AgentBadge label="Progressive"/>
              <div className="text-[12px] text-bone-100/60">The Agent grows with what you connect.</div>
            </div>
            <div className="font-display-tight text-3xl mt-2">Bring more gear. Get more Agent.</div>
            <div className="mt-5 grid md:grid-cols-4 gap-3">
              {[
                { stage:'Just the app',     adds:['Goal-driven recommendations','Gang curation','Workout planning'] },
                { stage:'+ Camera',         adds:['Pose form scoring','Live rep counting','Drift detection'] },
                { stage:'+ Smart Bow / Bells', adds:['Tension & velocity fusion','Per-pattern analysis','Auto-deload suggestions'] },
                { stage:'+ Watch',          adds:['Haptic form cues','HR + form fusion','Off-class proactive pings'] },
              ].map((s,i)=>(
                <div key={i} className="rounded-2xl border border-accent/20 bg-accent/[0.04] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-accent text-ink-900 grid place-items-center text-[10px] font-bold">{i+1}</div>
                    <div className="font-display text-sm" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>{s.stage}</div>
                  </div>
                  <ul className="space-y-1 text-[12px] text-bone-100/75">
                    {s.adds.map((a)=><li key={a} className="flex items-start gap-1.5"><IconSparkle size={10} className="text-accent mt-0.5"/> {a}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───── Connected Class — wide-screen live experience ───── */
const LB_ROWS = [
  { r:1,  n:'gang_max',         loc:'Austin, TX',     e:1840, av:'Mara' },
  { r:2,  n:'BowBeast',         loc:'Brooklyn, NY',   e:1720, av:'Devon' },
  { r:3,  n:'benchpressbeth',   loc:'Portland, OR',   e:1690, av:'Priya' },
  { r:4,  n:'Marcus T.',        loc:'Chicago, IL',    e:1610, av:'Wes' },
  { r:5,  n:'priya_lifts',      loc:'San Diego, CA',  e:1580, av:'Priya' },
  { r:6,  n:'WesPulls',         loc:'Atlanta, GA',    e:1510, av:'Wes' },
  { r:7,  n:'Jason Hu (you)',   loc:'Seattle, WA',    e:1420, av:'Jordan', you:true },
  { r:8,  n:'CaliforniaCarrie', loc:'Oakland, CA',    e:1380, av:'Mara' },
  { r:9,  n:'sara.s',           loc:'Denver, CO',     e:1340, av:'Jordan' },
];

const FEED_PINGS = [
  { name:'CaliforniaCarrie', msg:'high-fived you',     pill:'🤚' },
  { name:'BowBeast',         msg:'hit a new PR',       pill:'🏆' },
  { name:'sara.s',           msg:'60-day streak',      pill:'🔥' },
  { name:'Marcus T.',        msg:'joined the class',   pill:'👋' },
];

const StatBlock = ({ label, value, unit, sub, tone = 'text-bone-100', agent = false }) => (
  <div className="border-l border-white/10 first:border-l-0 pl-3 first:pl-0 sm:pl-5">
    <div className={`text-[10px] font-medium uppercase tracking-wide flex items-center gap-1 ${agent ? 'text-accent' : 'text-bone-100/55'}`}>
      {agent && <IconSparkle size={9}/>}
      {label}
    </div>
    <div className={`font-display-tight text-2xl sm:text-3xl mt-0.5 leading-none ${tone}`}>
      {value}
      {unit && <span className="text-xs sm:text-sm text-bone-100/55 ml-1 font-medium">{unit}</span>}
    </div>
    <div className="text-[10px] text-bone-100/55 mt-1">{sub}</div>
  </div>
);

const ConnectedClassSection = () => (
  <section id="connected-class" className="relative py-20 border-b border-white/5 bg-ink-900/40">
    <div className="absolute inset-0 hero-glow opacity-40"/>
    <div className="relative max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-end mb-10">
        <div>
          <div className="text-[12px] text-accent font-semibold">03 · The connected class</div>
          <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">Train side by side<br/><span className="text-accent">with the gang.</span></h2>
        </div>
        <p className="text-base text-bone-100/70 leading-relaxed">Pair your Bow and Bells and the class display lights up: live tension, output, heart rate, and a real-time leaderboard. Watch on your phone or cast to the TV.</p>
      </div>

      {/* TV / Tablet mockup */}
      <div className="relative">
        <div className="absolute -inset-8 bg-accent/[0.10] blur-3xl rounded-full pointer-events-none"/>

        <div className="relative rounded-[28px] bg-ink-900 p-2.5 phone-shadow border border-white/5">
          {/* webcam dot */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent/40 z-10"/>
          <div className="relative rounded-[20px] overflow-hidden aspect-[16/9] bg-ink-900">
            {/* Coach video / studio bg — real YouTube class from Gorilla Fitness Equipment */}
            <iframe
              className="absolute inset-0 w-full h-full pointer-events-none"
              src={`https://www.youtube.com/embed/${window.FEATURED_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${window.FEATURED_VIDEO_ID}&controls=0&modestbranding=1&playsinline=1&rel=0&showinfo=0&iv_load_policy=3`}
              title="Live class"
              allow="autoplay; encrypted-media; picture-in-picture"
              frameBorder="0"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-ink-900/30 via-transparent to-ink-900/70"/>
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent"/>
            {/* subtle vignette */}
            <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 60% at 45% 50%, transparent 50%, rgba(0,0,0,0.55) 100%)' }}/>

            {/* TOP-LEFT: class info + LIVE + AGENT VISION */}
            <div className="absolute top-5 left-5 flex items-start gap-3 max-w-md">
              <div className="flex flex-col gap-1.5 mt-1">
                <div className="flex items-center gap-1.5 bg-accent text-ink-900 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink-900 pulse-dot"/> LIVE
                </div>
                <div className="flex items-center gap-1.5 bg-ink-900/70 backdrop-blur border border-accent/40 text-accent text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full agent-glow">
                  <IconScan size={10}/> Agent Vision
                </div>
              </div>
              <div>
                <div className="text-bone-100 font-display-tight text-3xl leading-none">Bow Burner</div>
                <div className="text-[13px] text-bone-100/80 mt-1.5">with Coach Devon · 28 min · 842 in class</div>
              </div>
            </div>

            {/* TOP-RIGHT: Timer */}
            <div className="absolute top-5 right-5 flex items-center gap-2">
              <div className="bg-ink-900/55 backdrop-blur rounded-2xl px-4 py-2 border border-white/10">
                <div className="text-[10px] text-bone-100/55 uppercase tracking-wide">Remaining</div>
                <div className="font-display-tight text-3xl text-bone-100 leading-none mt-0.5">12:27</div>
              </div>
              <button className="bg-ink-900/55 backdrop-blur rounded-2xl px-3 py-3 border border-white/10 text-bone-100/80 hover:bg-ink-900/80">
                <IconPause size={16}/>
              </button>
            </div>

            {/* Self cam — Agent Form Vision live overlay */}
            <div className="absolute top-[100px] left-5 w-48 h-32 rounded-2xl overflow-hidden border-2 border-accent/40 bg-ink-700 phone-shadow">
              <img src={window.thumbFor('Jordan')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70"/>
              <div className="absolute inset-0 bg-ink-900/45"/>
              <div className="agent-scan"/>
              {/* pose skeleton */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 132" preserveAspectRatio="xMidYMid meet" fill="none">
                <g stroke="var(--accent)" strokeWidth="1.6" strokeOpacity="0.9" strokeLinecap="round">
                  <line x1="100" y1="30" x2="100" y2="48"/>
                  <line x1="80" y1="48" x2="120" y2="48"/>
                  <line x1="80" y1="48" x2="68" y2="72"/>
                  <line x1="68" y1="72" x2="58" y2="92"/>
                  <line x1="120" y1="48" x2="132" y2="72"/>
                  <line x1="132" y1="72" x2="142" y2="92"/>
                  <line x1="100" y1="48" x2="100" y2="84"/>
                  <line x1="100" y1="84" x2="86" y2="118"/>
                  <line x1="100" y1="84" x2="114" y2="118"/>
                </g>
                <circle cx="100" cy="22" r="6" stroke="var(--accent)" strokeWidth="1.6"/>
                {[[100,48],[80,48],[120,48],[68,72],[132,72],[58,92],[142,92],[100,84],[86,118],[114,118]].map(([x,y],i)=>(
                  <circle key={i} cx={x} cy={y} r="2.8" fill="var(--accent)" className="joint-pulse" style={{ animationDelay: `${i*0.1}s` }}/>
                ))}
                <g stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.55" fill="none">
                  <path d="M 6 14 L 6 6 L 18 6"/>
                  <path d="M 194 14 L 194 6 L 182 6"/>
                  <path d="M 6 118 L 6 126 L 18 126"/>
                  <path d="M 194 118 L 194 126 L 182 126"/>
                </g>
              </svg>
              <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-ink-900/75 backdrop-blur border border-accent/30 rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-accent">
                <IconScan size={9}/> Vision
              </div>
              <div className="absolute top-1.5 right-1.5 flex items-center gap-1 bg-accent text-ink-900 px-1.5 py-0.5 rounded-full text-[9px] font-bold">
                <IconSparkle size={9}/>FORM 94
              </div>
              <div className="absolute bottom-1.5 left-2 text-[10px] text-bone-100 font-semibold">You</div>
              <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 bg-coral/90 px-1.5 py-0.5 rounded-full text-[9px] font-bold text-ink-900">
                <span className="w-1 h-1 rounded-full bg-ink-900"/> REC
              </div>
            </div>

            {/* Agent coaching whisper — directly below self-cam */}
            <div className="absolute top-[244px] left-5 w-48 hidden md:block">
              <div className="rounded-2xl border border-accent/40 bg-ink-900/80 backdrop-blur p-2.5 agent-glow">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-accent text-ink-900 grid place-items-center"><IconSparkle size={10}/></div>
                  <div className="text-[9px] uppercase tracking-wide font-bold text-accent">Agent</div>
                </div>
                <div className="text-[11px] mt-1 leading-snug text-bone-100/90">
                  Drop hips 2 in. on the next squat — last 3 reps were 8° short.
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[9px] text-bone-100/55">
                  <span><b className="text-accent">10</b> reps · <b className="text-accent">ROM 92%</b> · tempo 1.9s</span>
                </div>
              </div>
            </div>

            {/* Activity feed (left, below Agent whisper) */}
            <div className="absolute left-5 top-[345px] space-y-1.5 w-48 hidden md:block">
              {FEED_PINGS.slice(0,3).map((f,i)=>(
                <div key={i} className="flex items-center gap-2 bg-ink-900/55 backdrop-blur rounded-full pl-1.5 pr-3 py-1.5 border border-white/10"
                  style={{ animation: `feedIn 400ms ${i*80}ms both` }}>
                  <Avatar name={['Mara','Devon','Priya','Jordan'][i]} size={22}/>
                  <div className="text-[11px] flex-1 truncate">
                    <b className="text-bone-100">{f.name}</b> <span className="text-bone-100/70">{f.msg}</span>
                  </div>
                  <span className="text-[12px]">{f.pill}</span>
                </div>
              ))}
            </div>

            {/* High-five button center-bottom */}
            <div className="absolute bottom-[112px] left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2">
              <button className="bg-accent text-ink-900 font-display text-sm px-4 py-2 rounded-full inline-flex items-center gap-1.5 shadow-xl" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>
                🤚 High-five the class
              </button>
            </div>

            {/* Leaderboard right */}
            <div className="absolute top-[100px] right-5 w-80 max-h-[280px] bg-ink-900/55 backdrop-blur rounded-2xl border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                <div className="font-display text-sm text-bone-100" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>Leaderboard</div>
                <div className="flex bg-ink-900/60 rounded-full p-0.5">
                  <button className="bg-accent text-ink-900 text-[10px] font-bold px-2.5 py-1 rounded-full">Here now</button>
                  <button className="text-bone-100/55 text-[10px] font-semibold px-2.5 py-1">Friends</button>
                </div>
              </div>
              <div className="divide-y divide-white/5">
                {LB_ROWS.map((row)=>(
                  <div key={row.r} className={`flex items-center gap-2.5 px-3 py-2 ${row.you?'bg-accent/15':''}`}>
                    <div className={`w-6 text-center text-[11px] font-semibold ${row.you?'text-accent':'text-bone-100/55'}`}>{row.r}</div>
                    <Avatar name={row.av} size={26}/>
                    <div className="flex-1 min-w-0">
                      <div className={`text-[12px] truncate ${row.you?'font-bold text-bone-100':'font-semibold text-bone-100/90'}`}>{row.n}</div>
                      <div className="text-[10px] text-bone-100/55 truncate">{row.loc}</div>
                    </div>
                    <div className={`text-sm font-bold ${row.you?'text-accent':'text-bone-100/85'}`}>{row.e.toLocaleString()}</div>
                  </div>
                ))}
                {/* fade */}
                <div className="h-6" style={{ background: 'linear-gradient(to bottom, transparent, rgba(15,15,15,0.7))' }}/>
              </div>
            </div>

            {/* BOTTOM: stats overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-ink-900/85 backdrop-blur px-4 sm:px-6 py-4 border-t border-white/10">
              <div className="grid grid-cols-6 gap-2 sm:gap-4">
                <StatBlock label="Bow tension"  value="68"     unit="lb"     sub="avg 54"          tone="text-accent" />
                <StatBlock label="Reps · vision" value="124"   unit=""       sub="0 missed · AI count" tone="text-bone-100" agent />
                <StatBlock label="Form score"   value="94"     unit=""       sub="press +8 · pull -3"  tone="text-accent" agent />
                <StatBlock label="ROM"          value="92"     unit="%"      sub="on cue"          tone="text-accent" agent />
                <StatBlock label="Heart rate"   value="155"    unit="bpm"    sub="zone 4"          tone="text-coral" />
                <StatBlock label="Bow energy"   value="1.4k"   unit=""       sub="PR 1.6k"         tone="text-warm" />
              </div>
            </div>
          </div>
        </div>
        {/* TV stand */}
        <div className="mt-1.5 mx-auto w-32 h-2 rounded-b-xl bg-ink-700/80"/>
        <div className="mx-auto mt-1 w-56 h-3 rounded-xl bg-ink-700/50"/>

        <style>{`
          @keyframes feedIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-3">
        {[
          { l:'Form Vision, live',     s:'Pose detection, form score, AI rep count, drift detection — every frame, locally on your device.', agent:true },
          { l:'Agent coaching whisper',s:'Cues land mid-set, not in a recap email. Personalized from your last 5 sessions and the class plan.', agent:true },
          { l:'Real-time gang',        s:'Leaderboard + high-fives + Agent suggestions when 2+ of your gang are in the same class right now.', agent:false },
        ].map((f,i)=>(
          <div key={i} className={`rounded-2xl p-4 ${f.agent ? 'border border-accent/30 bg-accent/[0.04]' : 'soft-card'}`}>
            <div className="flex items-center gap-1.5">
              <div className="text-[11px] text-accent font-semibold">0{i+1}</div>
              {f.agent && <AgentBadge label="AI"/>}
            </div>
            <div className="font-display text-base mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{f.l}</div>
            <div className="text-[13px] text-bone-100/70 mt-1 leading-relaxed">{f.s}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ───── Watch — wrist experience ───── */

// Apple-Watch-style rounded rectangle frame
const AppleWatchFrame = ({ children }) => (
  <div className="relative" style={{ width: 220, height: 260 }}>
    {/* Crown */}
    <div className="absolute top-[60px] -right-1 w-2 h-7 rounded-r-md bg-ink-400 z-10"/>
    <div className="absolute top-[60px] -right-2.5 w-2 h-7 rounded-full bg-ink-300/40 z-0"/>
    {/* Side button */}
    <div className="absolute top-[112px] -right-1 w-1.5 h-10 rounded-r bg-ink-400 z-10"/>
    {/* Band (top) */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[150px] h-3 rounded-t-md bg-gradient-to-b from-coral/60 to-coral/30"/>
    {/* Band (bottom) */}
    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[150px] h-3 rounded-b-md bg-gradient-to-t from-coral/60 to-coral/30"/>
    {/* Body */}
    <div className="absolute inset-0 rounded-[42px] bg-gradient-to-b from-ink-500 to-ink-700 p-1.5 phone-shadow">
      {/* Screen */}
      <div className="relative w-full h-full rounded-[34px] overflow-hidden bg-black">
        {children}
      </div>
    </div>
  </div>
);

// Samsung Galaxy Watch — circular frame
const GalaxyWatchFrame = ({ children }) => (
  <div className="relative" style={{ width: 240, height: 240 }}>
    {/* Side buttons */}
    <div className="absolute top-12 -right-1 w-2 h-6 rounded-r bg-ink-400 z-10"/>
    <div className="absolute top-[120px] -right-1 w-2 h-8 rounded-r bg-ink-400 z-10"/>
    {/* Band top */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[140px] h-3 rounded-t-md bg-gradient-to-b from-ink-500 to-ink-700"/>
    {/* Band bottom */}
    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[140px] h-3 rounded-b-md bg-gradient-to-t from-ink-500 to-ink-700"/>
    {/* Body */}
    <div className="absolute inset-0 rounded-full bg-gradient-to-b from-ink-500 to-ink-700 p-1.5 phone-shadow">
      {/* Bezel ring */}
      <div className="w-full h-full rounded-full bg-ink-900 p-1.5">
        {/* Screen */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-black">
          {children}
        </div>
      </div>
    </div>
  </div>
);

// Apple Watch in-workout face — Agent integrated
const AppleWatchActive = () => (
  <div className="h-full flex flex-col text-bone-100 p-3 relative">
    {/* time + Agent badge */}
    <div className="flex items-center justify-between">
      <div className="text-[10px] text-bone-100/70 font-semibold">9:41</div>
      <div className="flex items-center gap-1 bg-accent text-ink-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
        <IconSparkle size={8}/> AGENT
      </div>
    </div>

    {/* Workout name */}
    <div className="text-[10px] text-bone-100/65 mt-1.5">Bow Burner · Devon</div>
    <div className="text-[9px] text-accent font-semibold">12:27 left · Set 3/5</div>

    {/* BPM */}
    <div className="mt-1.5 flex items-baseline gap-1">
      <div className="font-display-tight text-[36px] text-coral leading-none">155</div>
      <div className="text-[10px] text-bone-100/60 mb-1">BPM</div>
      <div className="ml-auto flex items-center gap-0.5 bg-accent text-ink-900 px-1 py-0.5 rounded-full text-[8px] font-bold">
        <IconSparkle size={7}/>94
      </div>
    </div>
    <div className="text-[8px] text-bone-100/55">Zone 4 · Form 94</div>

    {/* AI rep count + tension */}
    <div className="mt-1.5 grid grid-cols-2 gap-1 text-center">
      <div className="bg-accent/15 border border-accent/30 rounded-lg py-1">
        <div className="flex items-center justify-center gap-0.5">
          <IconSparkle size={7} className="text-accent"/>
          <div className="font-display-tight text-base text-accent leading-none">12</div>
        </div>
        <div className="text-[8px] text-bone-100/55 mt-0.5">AI reps</div>
      </div>
      <div className="bg-bone-100/[0.06] rounded-lg py-1">
        <div className="font-display-tight text-base text-warm leading-none">80</div>
        <div className="text-[8px] text-bone-100/55 mt-0.5">lb</div>
      </div>
    </div>

    {/* Agent live tip */}
    <div className="mt-2 rounded-md border border-accent/30 bg-accent/10 px-1.5 py-1 text-[8px] text-bone-100/90 leading-tight">
      <span className="text-accent font-bold">Cue:</span> Lock elbow at top.
    </div>

    {/* Set indicator */}
    <div className="mt-auto pt-1 flex items-center justify-center gap-1">
      {[1,2,3,4,5].map(i => (
        <div key={i} className={`h-1 flex-1 rounded-full ${i<=3?'bg-accent':'bg-bone-100/15'}`}/>
      ))}
    </div>
  </div>
);

// Galaxy Watch — Agent proactive alert face (gang invite)
const GalaxyActive = () => {
  const r = 100; const c = 2 * Math.PI * r;
  const pct = 0.88; // urgency ring — class is about to start
  return (
    <div className="h-full relative grid place-items-center text-bone-100">
      {/* progress ring */}
      <svg className="absolute inset-0" viewBox="0 0 232 232">
        <circle cx="116" cy="116" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none"/>
        <circle cx="116" cy="116" r={r} stroke="var(--accent)" strokeWidth="6" fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round"
          transform="rotate(-90 116 116)"/>
      </svg>
      {/* tick marks around bezel */}
      <svg className="absolute inset-0 opacity-40" viewBox="0 0 232 232">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI/2;
          const x1 = 116 + Math.cos(a) * 110;
          const y1 = 116 + Math.sin(a) * 110;
          const x2 = 116 + Math.cos(a) * 116;
          const y2 = 116 + Math.sin(a) * 116;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="1"/>;
        })}
      </svg>

      <div className="relative text-center px-4">
        <div className="inline-flex items-center gap-1 bg-accent text-ink-900 text-[8px] font-bold px-1.5 py-0.5 rounded-full">
          <IconSparkle size={7}/> AGENT
        </div>
        <div className="font-display text-[14px] leading-tight mt-2" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>
          Devon's HIIT<br/>starts in 12 min
        </div>
        <div className="text-[8px] text-bone-100/65 mt-1.5">2 of your gang are in</div>
        <div className="flex justify-center gap-0.5 mt-1">
          <Avatar name="Devon" size={14} className="ring-2 ring-ink-900"/>
          <Avatar name="Mara" size={14} className="ring-2 ring-ink-900 -ml-1.5"/>
          <Avatar name="Priya" size={14} className="ring-2 ring-ink-900 -ml-1.5"/>
        </div>
        <div className="mt-2 flex items-center justify-center gap-1">
          <button className="bg-accent text-ink-900 text-[9px] font-bold px-2.5 py-1 rounded-full">Save</button>
          <button className="bg-white/10 text-bone-100/90 text-[9px] font-bold px-2.5 py-1 rounded-full">Skip</button>
        </div>
      </div>

      {/* Top label */}
      <div className="absolute top-7 left-0 right-0 text-center">
        <div className="text-[8px] text-accent font-semibold tracking-wide">GORILLA AGENT</div>
      </div>
      {/* Bottom hint */}
      <div className="absolute bottom-7 left-0 right-0 text-center">
        <div className="text-[8px] text-bone-100/55">Matches your week</div>
      </div>
    </div>
  );
};

const WatchSection = () => (
  <section id="watch" className="relative py-20 border-b border-white/5">
    <div className="absolute inset-0 grain opacity-50"/>
    <div className="relative max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-end mb-12">
        <div>
          <div className="text-[12px] text-accent font-semibold flex items-center gap-2">04 · On your wrist <AgentBadge label="Always on"/></div>
          <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">Eyes on the coach,<br/><span className="text-accent">Agent on your wrist.</span></h2>
        </div>
        <p className="text-base text-bone-100/70 leading-relaxed">Form cues mid-set, gang invites between sets, smart class suggestions when the slot fits your week. Apple Watch + Wear&nbsp;OS — the Agent picks the moment.</p>
      </div>

      {/* Watches side by side */}
      <div className="relative">
        <div className="absolute -inset-8 bg-coral/10 blur-3xl rounded-full pointer-events-none"/>
        <div className="relative grid md:grid-cols-2 gap-10 md:gap-6 items-center justify-items-center py-10">
          {/* Apple Watch */}
          <div className="text-center">
            <AppleWatchFrame>
              <AppleWatchActive/>
            </AppleWatchFrame>
            <div className="mt-8 text-[11px] text-bone-100/55 font-semibold uppercase tracking-wide">Apple Watch</div>
            <div className="font-display text-base mt-1 flex items-center justify-center gap-1.5" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>
              <IconSparkle size={14} className="text-accent"/> In-workout · Agent live
            </div>
            <div className="text-[11px] text-bone-100/55 mt-1 max-w-[12rem] mx-auto">Form score, AI rep count, and a cue when the next rep is about to drift.</div>
          </div>

          {/* Galaxy Watch */}
          <div className="text-center">
            <GalaxyWatchFrame>
              <GalaxyActive/>
            </GalaxyWatchFrame>
            <div className="mt-8 text-[11px] text-bone-100/55 font-semibold uppercase tracking-wide">Galaxy Watch · Wear OS</div>
            <div className="font-display text-base mt-1 flex items-center justify-center gap-1.5" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>
              <IconSparkle size={14} className="text-accent"/> Proactive · Agent alert
            </div>
            <div className="text-[11px] text-bone-100/55 mt-1 max-w-[12rem] mx-auto">"Devon's HIIT, 2 of your gang in" — the Agent surfaces the moment, not noise.</div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-4 gap-3">
        {[
          { l:'Form cues on your wrist', s:'Agent watches via your phone camera, then haptic-taps the wrist when your next rep needs a correction.', agent:true },
          { l:'PR opportunity alerts',   s:'"Last week you hit 80 lb for 8. You\'ve got the gas — go for 9." The Agent recognizes the moment.', agent:true },
          { l:'Gang & class invites',    s:'When two of your gang are about to take the same class, the Agent holds a slot for you.', agent:true },
          { l:'Apple Watch + Wear OS',   s:'One companion app on the watch, two stores. Pairs in under a minute.' },
        ].map((f,i)=>(
          <div key={i} className={`rounded-2xl p-4 ${f.agent ? 'border border-accent/30 bg-accent/[0.04]' : 'soft-card'}`}>
            <div className="flex items-center gap-1.5">
              <div className="text-[11px] text-coral font-semibold">0{i+1}</div>
              {f.agent && <AgentBadge label="AI"/>}
            </div>
            <div className="font-display text-base mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{f.l}</div>
            <div className="text-[13px] text-bone-100/70 mt-1 leading-relaxed">{f.s}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ───── Coaches feature strip ───── */
const CoachesSection = () => {
  const coaches = [
    { name:'Mara',   tag:'Bow Strength',  bio:'Builds patient, technique-first lifters.' },
    { name:'Devon',  tag:'HIIT & Cardio', bio:'Loud, joyful classes you finish smiling.' },
    { name:'Priya',  tag:'Mobility & Yoga', bio:'Calmer, longer, more available.' },
    { name:'Wes',    tag:'Bells & Strength', bio:'Old-school hypertrophy. Heavier weeks.' },
    { name:'Jordan', tag:'Cardio & Conditioning', bio:'Steady runs, recovery, beginner-friendly.' },
  ];
  return (
    <section id="coaches" className="py-20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-[12px] text-accent font-semibold">05 · Your coaches</div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-none">Faces<br/><span className="text-accent">you'll know.</span></h2>
          </div>
          <p className="max-w-md text-base text-bone-100/70 leading-relaxed">Every class is led by a coach who shows up weekly, posts in the feed, and answers comments. A small roster, deep relationships.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {coaches.map((c)=>(
            <div key={c.name} className="rounded-2xl soft-card overflow-hidden">
              <div className={`portrait portrait-${c.name} aspect-[4/5]`}>
                <div className="absolute bottom-3 left-3 right-3 text-bone-100">
                  <div className="font-display-tight text-2xl leading-none">{c.name}</div>
                  <div className="text-[11px] text-bone-100/85 mt-1">{c.tag}</div>
                </div>
              </div>
              <div className="p-3">
                <div className="text-[12px] text-bone-100/70 leading-relaxed">{c.bio}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Journey grid ───── */
const JourneyGrid = ({ nav }) => {
  const order = ['splash','onboarding','tier','home','classes','player','programs','program','active','complete','community','routine','leaderboard','connected','profile'];
  const dummy = { tier:'member', onboarding:{ goal:'Get stronger', exp:'Some experience', gear:['Smart Bow'] }, hasShared: true, leaderboardOptOut:false };
  return (
    <section id="journey" className="py-20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-[12px] text-accent font-semibold">06 · The journey</div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-none">Every screen,<br/><span className="text-accent">side by side.</span></h2>
          </div>
          <p className="max-w-md text-base text-bone-100/70 leading-relaxed">The full membership journey at a glance. Tap any frame to open it live above.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
          {order.map((id, idx) => {
            const s = SCREENS[id];
            const goTo = () => {
              nav(id);
              const el = document.getElementById('walkthrough');
              if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 20;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            };
            return (
              <div key={id} onClick={goTo} role="button" tabIndex={0} className="group text-left cursor-pointer">
                <div className="mx-auto group-hover:-translate-y-1 transition" style={{ width: 156, height: 338 }}>
                  <div className="origin-top-left pointer-events-none" style={{ width: 390, height: 844, transform: 'scale(0.4)', transformOrigin: 'top left' }}>
                    <Phone screen={id} nav={()=>{}} state={dummy} setState={()=>{}}/>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[11px] text-accent font-semibold">{String(idx+1).padStart(2,'0')}</span>
                  <span className="font-display text-sm truncate" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>{s.title}</span>
                </div>
                <div className="text-[11px] text-bone-100/55 leading-snug mt-0.5 pr-2 line-clamp-2">{SCREEN_ANNOTATIONS[id]?.split('—')[1]?.trim() || ''}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ───── Plans (3 tiers + gear unlock visual) ───── */
const PlansSection = () => {
  const plans = [
    { ...TIERS[0], features:['Body-weight, mobility & yoga','Recipes & nutrition library','Community read-only'] },
    { ...TIERS[1], features:['Full live + on-demand library','Multi-week programs','Recipes & meal planner','10% off Gorilla gear'], rec:true },
    { ...TIERS[2], features:['Membership +','Live Bow / Bells tracking','Weekly leaderboard','Apple Watch / Wear OS sync'] },
  ];
  return (
    <section id="plans" className="py-20 border-b border-white/5 bg-ink-900/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-[12px] text-accent font-semibold">07 · Plans</div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-none">Three plans.<br/><span className="text-accent">Your gear unlocks the rest.</span></h2>
          </div>
          <p className="max-w-md text-base text-bone-100/70 leading-relaxed">You don't pay more for more content — you bring more gear. Pair a Bow and Bow workouts appear. Pair Bells and so do those.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {plans.map((t,i)=>(
            <div key={t.id} className={`relative rounded-3xl border p-6 ${t.rec ? 'border-accent bg-accent/[0.07]' : 'border-white/10 bg-white/[0.02]'}`}>
              {t.rec && <div className="absolute -top-3 left-6 bg-accent text-ink-900 text-[10px] font-bold px-2 py-1 rounded-full">Most popular</div>}
              {t.soon && <div className="absolute -top-3 right-6 border border-warm bg-ink-800 text-warm text-[10px] font-bold px-2 py-1 rounded-full">Coming soon</div>}
              <div className="text-[11px] text-bone-100/55 font-medium uppercase tracking-wide">Tier 0{i+1}</div>
              <div className="font-display text-xl mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{t.name}</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display-tight text-6xl">{t.price === 0 ? 'Free' : `$${t.price}`}</span>
                {t.price !== 0 && <span className="text-[11px] text-bone-100/55">per month</span>}
              </div>
              {t.price !== 0 && (
                <div className="mt-1 text-[12px] text-bone-100/55">
                  Annual <span className="line-through">${(t.price * 12).toFixed(2)}</span> <span className="text-accent">${(t.price * 12 * 0.8).toFixed(2)}</span>
                </div>
              )}
              <ul className="mt-5 space-y-2">
                {t.features.map((f,j)=>(
                  <li key={j} className="flex items-start gap-2 text-[13px]">
                    <span className="text-accent mt-0.5"><IconCheck size={14}/></span>
                    <span className="text-bone-100/85">{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`mt-6 w-full py-3 rounded-full font-display text-sm ${t.rec ? 'bg-accent text-ink-900' : 'border border-white/15 hover:bg-white/5'}`} style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>
                {t.price === 0 ? 'Get started' : 'Try 7 days free'}
              </button>
            </div>
          ))}
        </div>

        {/* Unlock ladder */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <div className="text-[12px] text-accent font-semibold">How features unlock</div>
          <div className="font-display-tight text-3xl mt-1">Bring your gear. Watch the app grow.</div>
          <div className="mt-6 grid md:grid-cols-4 gap-3">
            {[
              { gear:'Just your body', adds:['Body-weight','Mobility','Yoga','Cardio'], color:'#7CC242' },
              { gear:'+ Smart Bow',    adds:['Bow strength','Bow programs','Push/Pull/Legs','Bow flow'], color:'#B7E25A' },
              { gear:'+ Smart Bells',  adds:['Heavy strength','Bells programs','Carries & loaded carries'], color:'#F5C44A' },
              { gear:'+ Connected plan', adds:['Live tracking','Leaderboards','PR badges','Cohort competitions'], color:'#E8845E' },
            ].map((step,i)=>(
              <div key={i} className="relative rounded-2xl soft-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full grid place-items-center text-[11px] font-bold text-ink-900" style={{ background: step.color }}>{i+1}</div>
                  <div className="font-display text-sm" style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>{step.gear}</div>
                </div>
                <ul className="space-y-1 text-[12px] text-bone-100/75">
                  {step.adds.map((a)=>(<li key={a} className="flex items-center gap-1.5"><IconPlus size={10} style={{ color: step.color }}/> {a}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───── Differentiators ───── */
const DiffSection = () => {
  const items = [
    { mark:'01', title:'Real coaches, not playlists', blurb:'A roster of 5 head coaches members can name. Coaches post in the feed, answer comments, and lead live classes weekly. A gym you carry around.' },
    { mark:'02', title:'Your gear unlocks more',     blurb:'Bow opens Bow workouts. Bells opens Bells workouts. Both opens the leaderboard. The app rewards the equipment you already own.' },
    { mark:'03', title:'Programs, not just videos',  blurb:'Multi-week plans with progress tracking, photo check-ins, downloadable sheets, and a real cohort to share the journey with.' },
    { mark:'04', title:'A community that rallies',   blurb:'Routine sharing lets a veteran send their favorite class to a friend in one tap. Leaderboards and challenges are opt-in, never the default.' },
  ];
  return (
    <section id="diff" className="py-20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="text-[12px] text-accent font-semibold">08 · Why us</div>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-none">A fitness friend,<br/><span className="text-accent">not a feature list.</span></h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {items.map((it,i)=>(
            <div key={i} className="rounded-3xl soft-card p-6 relative overflow-hidden">
              <div className="absolute -top-2 -right-4 font-display-tight text-[140px] leading-none text-white/[0.04]">{it.mark}</div>
              <div className="relative">
                <div className="text-[12px] text-accent font-semibold">0{i+1}</div>
                <div className="font-display text-2xl mt-2" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>{it.title}</div>
                <p className="text-[14px] text-bone-100/70 mt-3 leading-relaxed">{it.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12">
    <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-6">
      <Wordmark/>
      <nav className="flex items-center gap-6 text-[11px] font-semibold text-bone-100/55">
        <a href="#walkthrough" className="hover:text-bone-100">Walkthrough</a>
        <a href="#connected-class" className="hover:text-bone-100">Live class</a>
        <a href="#watch" className="hover:text-bone-100">Watch</a>
      </nav>
      <div className="text-[11px] text-bone-100/40">© 2026 · Membership Pitch · Concept design</div>
    </div>
  </footer>
);

Object.assign(window, { TopNav, Hero, WalkthroughSection, GorillaAgentSection, ConnectedClassSection, WatchSection, CoachesSection, JourneyGrid, PlansSection, DiffSection, Footer, Wordmark });
