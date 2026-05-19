/* Screens (warm v2): instructor-led, friendly copy, equipment-unlock pattern.
   Exports: SCREENS, SCREEN_ANNOTATIONS, TIERS, TOUR */

/* ───── Coach → real YouTube video mapping (Gorilla Fitness Equipment channel) ───── */
const COACH_VIDEO = {
  Mara:   { id: 'pae6FY932pU', q: 'maxresdefault' }, // Gorilla Body 10-Minute w Brandon
  Devon:  { id: 'Qc60xSxB7m8', q: 'maxresdefault' }, // Gorilla Bow Tabata
  Priya:  { id: 'BqVJ_jF5VnM', q: 'hqdefault'     }, // Gorilla Bow Travel
  Wes:    { id: 'vfibSk8Fujk', q: 'maxresdefault' }, // 150 LB Flat Band Demo
  Jordan: { id: '5QyjzuV-uEI', q: 'maxresdefault' }, // Take your workouts anywhere
};
const FEATURED_VIDEO_ID = 'pae6FY932pU'; // Brandon class — used for the live TV mockup
const thumbFor = (name) => {
  const v = COACH_VIDEO[(name || '').split(' ')[0]] || COACH_VIDEO.Mara;
  return `https://img.youtube.com/vi/${v.id}/${v.q}.jpg`;
};

/* ───── Shared bits ───── */
const Placeholder = ({ label, className = '' }) => (
  <div className={`relative overflow-hidden bg-ink-700 ${className}`}>
    <img src={thumbFor('Mara')} alt="" className="absolute inset-0 w-full h-full object-cover"/>
    <div className="absolute inset-0 bg-ink-900/40"/>
    <div className="absolute inset-0 flex items-end p-2">
      <span className="font-sans text-[9px] uppercase tracking-wider text-bone-100/45">{label}</span>
    </div>
  </div>
);

const Avatar = ({ name = 'Mara', size = 36, className = '' }) => (
  <div className={`rounded-full overflow-hidden bg-ink-700 ${className}`}
    style={{ width: size, height: size }}>
    <img src={thumbFor(name)} alt={name} className="w-full h-full object-cover"/>
  </div>
);

const TrainerPortrait = ({ name = 'Mara', tag, className = '' }) => (
  <div className={`relative overflow-hidden bg-ink-700 ${className}`}>
    <img src={thumbFor(name)} alt={name} className="absolute inset-0 w-full h-full object-cover"/>
    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent"/>
    {tag && <div className="absolute top-2 left-2 bg-bone-100/95 text-ink-900 text-[10px] font-bold px-2 py-0.5 rounded-full z-10">{tag}</div>}
    <div className="absolute bottom-2 left-2 right-2 text-bone-100 z-10">
      <div className="font-display text-lg leading-none">{name}</div>
    </div>
  </div>
);

/* ───── Gorilla Agent shared bits ───── */
const AgentBadge = ({ label = 'Gorilla Agent', size = 10, className = '' }) => (
  <span className={`inline-flex items-center gap-1 bg-accent/15 text-accent border border-accent/40 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wide ${className}`}
    style={{ fontSize: size }}>
    <IconSparkle size={size + 1}/>
    {label}
  </span>
);

const AgentTip = ({ title, body, cta, onCta, className = '', compact = false }) => (
  <div className={`relative rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.10] via-accent/[0.04] to-transparent overflow-hidden ${compact ? 'p-2.5' : 'p-3'} ${className}`}>
    <div className="absolute inset-0 agent-shimmer pointer-events-none opacity-60"/>
    <div className="relative">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-accent/20 text-accent grid place-items-center agent-glow">
          <IconSparkle size={12}/>
        </div>
        <div className="text-[10px] uppercase tracking-wide font-bold text-accent">Gorilla Agent</div>
      </div>
      <div className="font-display text-[14px] mt-1.5 leading-snug" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>{title}</div>
      {body && <div className="text-[11px] text-bone-100/70 leading-relaxed mt-1">{body}</div>}
      {cta && <button onClick={onCta} className="mt-2 text-[10px] font-bold text-accent">{cta} →</button>}
    </div>
  </div>
);

/* Live form-vision viz — pose skeleton + form score + coaching tip
   Used in Active workout, Connected dashboard, Connected Class TV overlay, and the Gorilla Agent section showcase. */
const PoseVisionMini = ({ formScore = 94, tip = 'Drop hips 2 in. on descent', imgName = 'Mara', className = '', scoreLabel = 'FORM', scanning = true, repCount = null }) => {
  // pose-skeleton coordinates (viewBox 200x112)
  const joints = [[100,40],[80,40],[120,40],[70,60],[130,60],[62,80],[138,80],[100,72],[88,100],[112,100]];
  return (
    <div className={`relative rounded-2xl bg-ink-900 border border-accent/25 overflow-hidden ${className}`}>
      <img src={thumbFor(imgName)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-55"/>
      <div className="absolute inset-0 bg-ink-900/40"/>
      {scanning && <div className="agent-scan"/>}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 112" preserveAspectRatio="xMidYMid meet" fill="none">
        <g stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.85" strokeLinecap="round">
          <line x1="100" y1="22" x2="100" y2="40"/>
          <line x1="80" y1="40" x2="120" y2="40"/>
          <line x1="80" y1="40" x2="70" y2="60"/>
          <line x1="70" y1="60" x2="62" y2="80"/>
          <line x1="120" y1="40" x2="130" y2="60"/>
          <line x1="130" y1="60" x2="138" y2="80"/>
          <line x1="100" y1="40" x2="100" y2="72"/>
          <line x1="100" y1="72" x2="88" y2="100"/>
          <line x1="100" y1="72" x2="112" y2="100"/>
        </g>
        <circle cx="100" cy="18" r="5" stroke="var(--accent)" strokeWidth="1.5"/>
        {joints.map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="2.5" fill="var(--accent)" className="joint-pulse" style={{ animationDelay: `${i*0.12}s` }}/>
        ))}
        <g stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.6" fill="none">
          <path d="M 6 14 L 6 6 L 18 6"/>
          <path d="M 194 14 L 194 6 L 182 6"/>
          <path d="M 6 98 L 6 106 L 18 106"/>
          <path d="M 194 98 L 194 106 L 182 106"/>
        </g>
      </svg>
      <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-ink-900/70 backdrop-blur border border-accent/30 rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-accent">
        <IconScan size={8}/> Vision
      </div>
      {formScore != null && (
        <div className="absolute top-1.5 right-1.5 bg-accent text-ink-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
          <IconSparkle size={8}/>{scoreLabel} {formScore}
        </div>
      )}
      {repCount != null && (
        <div className="absolute bottom-2 right-2 bg-ink-900/75 backdrop-blur rounded-lg px-1.5 py-0.5 text-[9px] flex items-center gap-1">
          <span className="text-bone-100/55 uppercase tracking-wide">Rep</span>
          <span className="font-display-tight text-[12px] text-accent">{repCount}</span>
        </div>
      )}
      {tip && (
        <div className="absolute bottom-1.5 left-1.5 right-1.5 max-w-[calc(100%-4rem)]">
          <div className="bg-ink-900/80 backdrop-blur rounded-lg px-2 py-1 text-[10px] flex items-center gap-1.5 border border-accent/25">
            <IconSparkle size={10} className="text-accent shrink-0"/>
            <span className="text-bone-100/95 truncate">{tip}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const ScreenHeader = ({ title, onBack, right }) => (
  <div className="sticky top-0 z-10 bg-ink-800/95 backdrop-blur px-4 pt-2 pb-3 flex items-center gap-2 border-b border-white/5">
    {onBack ? (
      <button onClick={onBack} className="w-9 h-9 -ml-1 grid place-items-center rounded-full hover:bg-white/5">
        <IconChevronL size={20} />
      </button>
    ) : <div className="w-8" />}
    <h2 className="font-display text-lg flex-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 600' }}>{title}</h2>
    {right}
  </div>
);

const SoftLabel = ({ children }) => <div className="text-[11px] font-medium text-bone-100/55 uppercase tracking-wide">{children}</div>;

const LockOverlay = ({ message = 'Add your Bow to unlock' }) => (
  <div className="absolute inset-0 bg-ink-900/70 backdrop-blur-[2px] grid place-items-center text-center p-3">
    <div>
      <div className="w-9 h-9 mx-auto rounded-full bg-bone-100/10 grid place-items-center"><IconLock size={14}/></div>
      <div className="text-[10px] text-bone-100/80 mt-2 leading-tight max-w-[120px]">{message}</div>
    </div>
  </div>
);

/* ───── 1. Splash ───── */
const SplashScreen = ({ nav }) => (
  <div className="relative h-full overflow-hidden bg-ink-900">
    <div className="absolute inset-0 hero-glow opacity-90" />
    <div className="absolute inset-0 grain opacity-60" />
    <Placeholder label="trainer hero · welcome" className="absolute inset-0 opacity-30" />
    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-900 via-ink-900/85 to-transparent"/>
    <div className="relative h-full flex flex-col p-6 pt-16">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded grid place-items-center bg-bone-100">
          <img src="assets/gg-mark.jpeg" alt="" className="w-6 h-6 object-contain"/>
        </div>
        <span className="font-display text-base" style={{ fontVariationSettings: '"opsz" 16, "wght" 700' }}>Gorilla Bow</span>
      </div>
      <div className="flex-1 flex flex-col justify-end pb-4">
        <div className="text-xs text-accent font-semibold mb-2">A friendlier way to train.</div>
        <h1 className="font-display-tight text-[44px] leading-[0.95]" style={{ fontVariationSettings: '"opsz" 96, "wght" 800' }}>
          Train with<br/>people you<br/><span className="text-accent">trust.</span>
        </h1>
        <p className="text-sm text-bone-100/75 mt-4 max-w-[18rem] leading-relaxed">
          Live and on-demand classes from coaches you'll know by name. Your gear unlocks more as you grow.
        </p>
      </div>
      <div className="space-y-2 pb-8">
        <button onClick={() => nav('onboarding')} className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl hover:brightness-110 active:scale-[0.99] transition" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>
          Get started — free
        </button>
        <button onClick={() => nav('onboarding')} className="w-full text-bone-100 font-display text-sm py-3 rounded-2xl hover:bg-white/5">
          I already have an account
        </button>
      </div>
    </div>
  </div>
);

/* ───── 2. Onboarding ───── */
const OnboardingScreen = ({ nav, state, setState }) => {
  const opts = {
    goal: ['Get stronger', 'Lose fat', 'Move better', 'Feel good'],
    exp: ['New to this', 'Some experience', 'Seasoned'],
    gear: ['Smart Bow', 'Smart Bells', 'Just my body'],
  };
  const Segment = ({ label, items, k, multi }) => (
    <div>
      <SoftLabel>{label}</SoftLabel>
      <div className="flex flex-wrap gap-2 mt-2">
        {items.map((it) => {
          const cur = state.onboarding[k];
          const active = multi ? (cur || []).includes(it) : cur === it;
          const toggle = () => setState(s => ({ ...s, onboarding: { ...s.onboarding,
            [k]: multi ? (active ? (cur||[]).filter(x=>x!==it) : [...(cur||[]), it]) : it
          } }));
          return (
            <button key={it} onClick={toggle}
              className={`px-3.5 py-2 rounded-full text-[12px] font-medium transition ${
                active ? 'bg-accent text-ink-900' : 'bg-white/5 text-bone-100 border border-white/10 hover:bg-white/10'
              }`}>
              {it}
            </button>
          );
        })}
      </div>
    </div>
  );
  return (
    <div className="h-full flex flex-col bg-ink-800">
      <ScreenHeader title="Let's get to know you" />
      <div className="flex-1 p-5 space-y-6 phone-scroll overflow-y-auto">
        <div className="flex items-center gap-2 text-[10px]">
          <div className="h-1 flex-1 bg-accent rounded-full"/>
          <div className="h-1 flex-1 bg-accent rounded-full"/>
          <div className="h-1 flex-1 bg-accent rounded-full"/>
          <span className="text-bone-100/60 ml-1 font-medium">3 of 3</span>
        </div>
        <div>
          <h3 className="font-display text-2xl" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>What brought you here?</h3>
          <p className="text-xs text-bone-100/65 mt-1">We'll tune your weekly plan around it.</p>
        </div>
        <Segment label="Your goal" items={opts.goal} k="goal" />
        <Segment label="How would you describe yourself?" items={opts.exp} k="exp" />
        <Segment label="What gear do you have? (pick any)" items={opts.gear} k="gear" multi />
        <p className="text-[11px] text-bone-100/50 leading-relaxed">
          Don't have a Bow or Bells yet? You can still join with body-weight classes — we'll unlock more as your gear arrives.
        </p>
      </div>
      <div className="p-4 border-t border-white/5">
        <button onClick={() => nav('tier')} className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl hover:brightness-110">Continue</button>
      </div>
    </div>
  );
};

/* ───── 3. Tiers (3 plans, equipment-unlock pattern) ───── */
const TIERS = [
  { id: 'free',     name: 'Starter',          price: 0,     blurb: 'Body-weight classes, recipes, community read-only.' },
  { id: 'member',   name: 'Membership',       price: 14.99, blurb: 'Full library. Live classes. Programs. Recipes.' },
  { id: 'conn',     name: 'Connected',        price: 19.99, blurb: 'Membership + live gear tracking + leaderboards.', soon: true },
];

const TierScreen = ({ nav, state, setState }) => (
  <div className="h-full flex flex-col bg-ink-800">
    <ScreenHeader title="Pick a plan" />
    <div className="flex-1 p-4 space-y-3 phone-scroll overflow-y-auto">
      <p className="text-[11px] text-bone-100/65 px-1">Cancel anytime. The first 7 days are on us.</p>
      {TIERS.map((t) => {
        const active = state.tier === t.id;
        const rec = t.id === 'member';
        return (
          <button key={t.id} onClick={() => setState(s => ({ ...s, tier: t.id }))}
            className={`w-full text-left rounded-2xl p-4 border transition relative ${
              active ? 'border-accent bg-accent/[0.06]' : 'border-white/10 bg-white/[0.02] hover:bg-white/5'
            }`}>
            {rec && <div className="absolute -top-2 left-4 bg-accent text-ink-900 text-[9px] font-bold px-2 py-0.5 rounded-full">Most popular</div>}
            {t.soon && <div className="absolute -top-2 right-4 border border-warm text-warm text-[9px] font-bold px-2 py-0.5 rounded-full bg-ink-800">Coming soon</div>}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-lg" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{t.name}</div>
                <div className="text-[11px] text-bone-100/65 mt-0.5 leading-relaxed">{t.blurb}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl">{t.price === 0 ? 'Free' : `$${t.price}`}</div>
                {t.price !== 0 && <div className="text-[10px] text-bone-100/55">per month</div>}
              </div>
            </div>
            {active && <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-accent"><IconCheck size={13}/> Selected</div>}
          </button>
        );
      })}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 mt-2">
        <SoftLabel>How features unlock</SoftLabel>
        <div className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-bone-100/80">
          <div className="flex gap-2"><span className="text-accent">+</span> Body-weight, mobility, yoga — included from day one.</div>
          <div className="flex gap-2"><span className="text-accent">+</span> Pair your <b>Smart Bow</b> → unlocks resistance classes and Bow programs.</div>
          <div className="flex gap-2"><span className="text-accent">+</span> Pair your <b>Smart Bells</b> → unlocks heavy strength and Bells programs.</div>
          <div className="flex gap-2"><span className="text-accent">+</span> Pair both → leaderboards and weekly challenges open up.</div>
        </div>
      </div>
    </div>
    <div className="p-4 border-t border-white/5">
      <button onClick={() => nav('home')} className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl hover:brightness-110">Start free 7-day trial</button>
    </div>
  </div>
);

/* ───── 4. Home ───── */
const HomeScreen = ({ nav, state }) => {
  const gear = state.onboarding?.gear || ['Smart Bow'];
  const hasBow = gear.includes('Smart Bow');
  const hasBells = gear.includes('Smart Bells');
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <div className="px-5 pt-4 pb-1 flex items-center justify-between">
        <div>
          <div className="text-[11px] text-bone-100/55 font-medium">Tuesday, May 19</div>
          <h1 className="font-display-tight text-[28px] leading-tight mt-0.5">Hey Jason 👋</h1>
        </div>
        <button onClick={() => nav('profile')} className="relative">
          <Avatar name="Jordan" size={36}/>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-ink-800"/>
        </button>
      </div>

      {/* Gorilla Agent — daily plan suggestion */}
      <div className="px-5 mt-3">
        <AgentTip
          title="Recover today — your tempo dipped 11% on last night's pulls."
          body="I lined up Priya's 20-min Mobility Reset. Devon's HIIT is back Thursday with two of your gang."
          cta="See today's plan"
          onCta={() => nav('classes')}
        />
      </div>

      {/* Coach-led hero card */}
      <div className="px-5 mt-3">
        <button onClick={() => nav('player', { workout: 'Bow Strength · Push Day' })}
          className="w-full text-left rounded-3xl overflow-hidden relative h-56 bg-ink-700 hover:brightness-105 transition">
          <img src={thumbFor('Mara')} alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent"/>
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-accent text-ink-900 text-[10px] font-bold px-2 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-ink-900 pulse-dot"/> Today's class
          </div>
          <div className="absolute top-3 right-3"><AgentBadge label="Picked for you"/></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <div className="text-[11px] text-bone-100/80 font-medium">With Coach Mara</div>
              <div className="font-display-tight text-3xl mt-0.5 leading-tight">Bow Strength<br/>Push Day</div>
              <div className="text-[11px] text-bone-100/75 mt-1.5">32 min · Strength · Bow</div>
            </div>
            <div className="w-12 h-12 rounded-full bg-bone-100 text-ink-900 grid place-items-center"><IconPlay size={20}/></div>
          </div>
        </button>
      </div>

      {/* Your gear */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <SoftLabel>Your gear</SoftLabel>
          <button onClick={()=>nav('connected')} className="text-[11px] text-accent font-semibold">See dashboard →</button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name:'Smart Bow', sub: hasBow ? 'Connected · 92%' : 'Not paired', on: hasBow },
            { name:'Smart Bells', sub: hasBells ? 'Connected · 78%' : 'Add to unlock', on: hasBells },
          ].map((g,i)=>(
            <button key={i} onClick={()=>nav('connected')} className={`rounded-2xl p-3 text-left border ${g.on?'border-accent/30 bg-accent/[0.05]':'border-white/10 bg-white/[0.02]'}`}>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                <span className={`w-1.5 h-1.5 rounded-full ${g.on?'bg-accent pulse-dot':'bg-bone-100/30'}`}/>
                {g.on?'Live':'Off'}
              </div>
              <div className="font-display text-base mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 600' }}>{g.name}</div>
              <div className="text-[11px] text-bone-100/60 mt-0.5">{g.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* This week */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <SoftLabel>Your week</SoftLabel>
          <div className="text-[11px] text-bone-100/65"><IconFlame size={11} className="inline -mt-0.5"/> 4-day streak</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3">
          <div className="flex gap-1.5">
            {['M','T','W','T','F','S','S'].map((d,i)=>(
              <div key={i} className="flex-1 text-center">
                <div className={`h-12 rounded-lg ${i<4?'bg-accent/80':'bg-white/[0.06]'} grid place-items-center`}>
                  {i<4 && <IconCheck size={14} className="text-ink-900"/>}
                  {i===4 && <span className="text-[10px] text-bone-100/60">Today</span>}
                </div>
                <div className="text-[10px] mt-1 text-bone-100/55">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coaches you follow */}
      <div className="mt-6">
        <div className="px-5 flex items-center justify-between mb-2">
          <div className="font-display text-base" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Coaches you follow</div>
          <button className="text-[11px] text-accent font-semibold">Explore all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-5 phone-scroll pb-1">
          {['Mara','Devon','Priya','Wes','Jordan'].map((n,i)=>(
            <button key={n} className="shrink-0 text-center">
              <Avatar name={n} size={56}/>
              <div className="text-[11px] mt-1.5 font-semibold">{n}</div>
              <div className="text-[9px] text-bone-100/55">{['Bow','HIIT','Mobility','Strength','Cardio'][i]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Picked for you — Agent-curated */}
      <div className="mt-6">
        <div className="px-5 flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="font-display text-base" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Picked for you</div>
            <AgentBadge label="Curated"/>
          </div>
          <span className="text-[11px] text-bone-100/55">From your goals · gang · gear</span>
        </div>
        <div className="flex gap-3 overflow-x-auto px-5 phone-scroll pb-1">
          {[
            { t:'Push Day Foundations', c:'Mara', d:'32 min', tag:'Bow' },
            { t:'20-min Mobility Reset', c:'Priya', d:'20 min', tag:'Body' },
            { t:'Bells Hypertrophy',     c:'Wes',   d:'40 min', tag:'Bells', locked: !hasBells },
            { t:'Sweat & Smile',         c:'Devon', d:'28 min', tag:'HIIT' },
          ].map((c,i) => (
            <button key={i} onClick={() => !c.locked && nav('player', { workout: c.t })}
              className="shrink-0 w-44 rounded-2xl overflow-hidden text-left hover:scale-[1.02] transition relative">
              <TrainerPortrait name={c.c} tag={c.tag} className="h-44 rounded-2xl"/>
              {c.locked && <LockOverlay message="Add Smart Bells to unlock"/>}
              <div className="pt-2">
                <div className="font-display text-sm leading-tight" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>{c.t}</div>
                <div className="text-[11px] text-bone-100/60 mt-0.5">{c.c} · {c.d}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {!hasBells && (
        <div className="px-5 mt-6">
          <div className="rounded-2xl border border-warm/40 bg-warm/[0.08] p-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-warm/20 grid place-items-center"><IconPlus size={16} className="text-warm"/></div>
              <div>
                <div className="font-display text-base" style={{ fontVariationSettings: '"opsz" 24, "wght" 600' }}>Add Smart Bells</div>
                <div className="text-[11px] text-bone-100/65">Unlock 80+ loaded strength classes & Bells programs</div>
              </div>
            </div>
            <button className="mt-3 w-full bg-warm text-ink-900 font-display text-sm py-2.5 rounded-xl">Pair my Bells · 10% member discount</button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ───── 5. Classes (was On Demand) ───── */
const CLASS_SECTIONS = [
  { title: 'Bow Strength', equip: 'Smart Bow', items: [
    { t:'Push Day Foundations', c:'Mara', d:30 },
    { t:'Pull Day Heavy',       c:'Wes',  d:40 },
    { t:'Total-body Bow Flow',  c:'Devon',d:35 },
  ]},
  { title: 'Mobility & Yoga', equip: null, items: [
    { t:'Mobility Reset',  c:'Priya', d:14 },
    { t:'Shoulder Unlock', c:'Priya', d:10 },
    { t:'Slow Flow Yoga',  c:'Jordan',d:25 },
  ]},
  { title: 'HIIT & Cardio', equip: null, items: [
    { t:'Sweat & Smile',     c:'Devon', d:20 },
    { t:'20-min Tabata',     c:'Wes',   d:20 },
    { t:'Cardio Recovery',   c:'Jordan',d:18 },
  ]},
];

const ClassesScreen = ({ nav, state }) => {
  const [activeChip, setActiveChip] = React.useState('All');
  const gear = state.onboarding?.gear || ['Smart Bow'];
  const chips = ['All','Bow','Bells','Body-weight','Mobility','HIIT','Live'];
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <div className="sticky top-0 z-10 bg-ink-800/95 backdrop-blur px-5 pt-3 pb-3 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="font-display text-2xl" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>Classes</div>
          <button className="w-9 h-9 rounded-full bg-white/5 grid place-items-center"><IconBookmark size={16}/></button>
        </div>
        <div className="mt-2 flex items-center gap-2 bg-white/5 rounded-full px-3 py-2 border border-white/10">
          <IconSearch size={14} className="text-bone-100/60"/>
          <input placeholder="Try 'shoulder' or 'Mara'" className="bg-transparent text-xs flex-1 outline-none placeholder:text-bone-100/40" />
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto scroll-hide -mx-1 px-1">
          {chips.map((c)=>(
            <button key={c} onClick={()=>setActiveChip(c)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition ${
                activeChip===c?'bg-accent text-ink-900 border-accent':'border-white/15 text-bone-100/80 hover:bg-white/5'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {CLASS_SECTIONS.map((section) => {
        const locked = section.equip && !gear.includes(section.equip);
        return (
          <div key={section.title} className="mt-5">
            <div className="px-5 flex items-center justify-between mb-2">
              <div className="font-display text-base" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{section.title}</div>
              {locked
                ? <span className="text-[10px] font-semibold text-warm">Add {section.equip}</span>
                : <span className="text-[10px] text-bone-100/55">{section.items.length} classes</span>}
            </div>
            <div className="grid grid-cols-2 gap-3 px-5">
              {section.items.map((c,i) => (
                <button key={i} onClick={() => !locked && nav('player', { workout: c.t })}
                  className="relative rounded-2xl overflow-hidden text-left hover:scale-[1.01] transition">
                  <TrainerPortrait name={c.c} className="h-32 rounded-2xl"/>
                  {locked && <LockOverlay message={`Add ${section.equip} to unlock`}/>}
                  <div className="pt-2">
                    <div className="font-display text-sm leading-tight" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>{c.t}</div>
                    <div className="text-[11px] text-bone-100/60 mt-0.5">{c.c} · {c.d} min</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ───── 6. Player ───── */
const PlayerScreen = ({ nav, state }) => {
  const w = state.currentWorkout || 'Bow Strength · Push Day';
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <div className="relative">
        <TrainerPortrait name="Mara" className="h-72"/>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-ink-900/40"/>
        <button onClick={() => nav('classes')} className="absolute top-3 left-3 w-9 h-9 rounded-full bg-ink-900/60 backdrop-blur grid place-items-center">
          <IconChevronL size={20}/>
        </button>
        <button onClick={() => nav('active')} className="absolute inset-0 grid place-items-center">
          <div className="w-16 h-16 rounded-full bg-bone-100 grid place-items-center text-ink-900 hover:scale-105 transition shadow-2xl">
            <IconPlay size={26}/>
          </div>
        </button>
      </div>
      <div className="px-5 -mt-6 relative">
        <div className="flex items-center gap-2">
          <Avatar name="Mara" size={28}/>
          <div className="text-[11px]"><b>Coach Mara</b> <span className="text-bone-100/55">· 38k followers</span></div>
          <button className="ml-auto text-[10px] font-bold bg-accent text-ink-900 px-2.5 py-1 rounded-full">Follow</button>
        </div>
        <h1 className="font-display-tight text-2xl mt-2 leading-tight">{w}</h1>
        <div className="flex items-center gap-3 mt-1 text-[11px] text-bone-100/65">
          <span>32 min</span><span>·</span><span>Strength</span><span>·</span><span>Bow</span>
          <span className="text-warm">★ 4.9</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {['Chest','Shoulders','Triceps'].map((m)=><span key={m} className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">{m}</span>)}
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-accent/30 bg-accent/[0.06] px-3 py-2">
          <div className="w-7 h-7 rounded-full bg-accent/20 text-accent grid place-items-center agent-glow"><IconCamera size={13}/></div>
          <div className="flex-1 text-[11px] leading-tight">
            <div className="font-bold text-accent">Form Vision ready</div>
            <div className="text-bone-100/65">Agent will count reps, score form, and coach in real time.</div>
          </div>
          <button className="text-[10px] font-bold text-accent">Calibrate</button>
        </div>

        <div className="mt-4">
          <SoftLabel>What's in this class</SoftLabel>
          <p className="text-sm text-bone-100/80 leading-relaxed mt-1">A horizontal press emphasis built for stronger pushing days. Mara walks you through tension cues so every rep counts.</p>
        </div>

        <button className="mt-4 w-full flex items-center gap-3 soft-card rounded-2xl p-3 text-left hover:bg-white/5">
          <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent grid place-items-center"><IconDownload size={16}/></div>
          <div className="flex-1">
            <div className="text-sm font-semibold">Workout sheet</div>
            <div className="text-[11px] text-bone-100/55">push-day.pdf · 2 pages</div>
          </div>
        </button>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { i: <IconPlay size={16}/>, l:'Start', onClick: () => nav('active') },
            { i: <IconHeart size={16}/>, l:'Save' },
            { i: <IconShare size={16}/>, l:'Share' },
            { i: <IconCheck size={16}/>, l:'Done' },
          ].map((b,i)=>(
            <button key={i} onClick={b.onClick} className="flex flex-col items-center gap-1 soft-card rounded-2xl py-3 hover:bg-white/5">
              {b.i}
              <span className="text-[10px] font-semibold">{b.l}</span>
            </button>
          ))}
        </div>

        <SoftLabel><div className="mt-5 mb-2">Up next from Coach Mara</div></SoftLabel>
        <div className="space-y-2">
          {[
            { t:'Pull Day Foundations', d:'30 min' },
            { t:'Bow Total Body',       d:'45 min' },
          ].map((u,i)=>(
            <button key={i} className="w-full flex items-center gap-3 soft-card rounded-2xl p-3 text-left hover:bg-white/5">
              <TrainerPortrait name="Mara" className="w-12 h-12 rounded-xl"/>
              <div className="flex-1">
                <div className="text-sm font-semibold">{u.t}</div>
                <div className="text-[11px] text-bone-100/55">{u.d} · Bow</div>
              </div>
              <IconChevronR size={14} className="text-bone-100/40"/>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ───── 7. Programs ───── */
const PROGRAMS = [
  { t:'Bow Foundations',     coach:'Mara',  weeks:4, sess:12, done: 4 },
  { t:'Bells Hypertrophy',   coach:'Wes',   weeks:6, sess:16, done: 9 },
  { t:'Mobility for Lifters',coach:'Priya', weeks:4, sess:12, done: 8 },
  { t:'Get Started: 14 Days',coach:'Devon', weeks:2, sess:14, done: 0 },
];

const ProgramsScreen = ({ nav }) => (
  <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
    <div className="px-5 pt-4 pb-2">
      <h1 className="font-display-tight text-3xl leading-tight">Programs</h1>
      <p className="text-[12px] text-bone-100/65 mt-1">Multi-week plans designed by your favorite coaches.</p>
    </div>
    <div className="px-5 mt-3 space-y-3">
      {PROGRAMS.map((p,i) => {
        const pct = p.done / p.sess;
        return (
          <button key={i} onClick={() => nav('program', { program: p })} className="w-full text-left rounded-2xl overflow-hidden soft-card hover:bg-white/5">
            <div className="flex">
              <TrainerPortrait name={p.coach} className="w-28 shrink-0"/>
              <div className="flex-1 p-3">
                <div className="font-display text-base" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>{p.t}</div>
                <div className="text-[11px] text-bone-100/60 mt-0.5">Coach {p.coach} · {p.weeks} weeks</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: `${pct*100}%` }}/>
                  </div>
                  <div className="text-[11px] font-semibold">{p.done}/{p.sess}</div>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  </div>
);

/* ───── 8. Program Detail ───── */
const ProgramDetailScreen = ({ nav, state }) => {
  const p = state.currentProgram || PROGRAMS[0];
  const sessions = Array.from({ length: p.sess }, (_, i) => ({
    n: i+1,
    name: ['Press Day','Pull Day','Squat Day','Hinge Day','Carry Day','Recovery'][i%6],
    min: 25 + (i%4)*5,
    done: i < p.done,
  }));
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <div className="relative">
        <TrainerPortrait name={p.coach} className="h-48"/>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/40 to-transparent"/>
        <button onClick={() => nav('programs')} className="absolute top-3 left-3 w-9 h-9 rounded-full bg-ink-900/60 backdrop-blur grid place-items-center"><IconChevronL size={20}/></button>
      </div>
      <div className="px-5 -mt-10 relative">
        <h1 className="font-display-tight text-2xl leading-tight">{p.t}</h1>
        <div className="flex items-center gap-2 mt-1">
          <Avatar name={p.coach} size={24}/>
          <div className="text-[11px]"><b>Coach {p.coach}</b> <span className="text-bone-100/55">· {p.weeks} weeks · {p.sess} sessions</span></div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-accent" style={{ width: `${(p.done/p.sess)*100}%` }}/>
          </div>
          <div className="text-[11px] font-semibold">{p.done}/{p.sess}</div>
        </div>
        <button onClick={() => nav('active')} className="mt-3 w-full bg-accent text-ink-900 font-display text-base py-3 rounded-2xl">Start next session</button>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="rounded-2xl soft-card p-3 text-left">
            <SoftLabel><span className="flex items-center gap-1"><IconCamera size={11}/> Progress photos</span></SoftLabel>
            <div className="font-display text-sm mt-1" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>Add a check-in</div>
          </button>
          <button onClick={() => nav('community')} className="rounded-2xl soft-card p-3 text-left">
            <SoftLabel>Cohort</SoftLabel>
            <div className="font-display text-sm mt-1" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>847 doing this with you</div>
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <SoftLabel>Sessions</SoftLabel>
          <button className="text-[11px] text-bone-100/55">Reset</button>
        </div>
        <div className="mt-2 space-y-1.5">
          {sessions.slice(0,8).map((s) => (
            <div key={s.n} className="flex items-center gap-3 rounded-xl soft-card p-2.5">
              <div className={`w-7 h-7 rounded-full grid place-items-center text-[11px] font-bold ${s.done?'bg-accent text-ink-900':'bg-white/10'}`}>
                {s.done ? <IconCheck size={13}/> : s.n}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{s.name}</div>
                <div className="text-[11px] text-bone-100/55">{s.min} min</div>
              </div>
              <IconChevronR size={14} className="text-bone-100/40"/>
            </div>
          ))}
          <div className="text-center text-[11px] text-bone-100/45 pt-1">+ {p.sess-8} more sessions</div>
        </div>
      </div>
    </div>
  );
};

/* ───── 9. Active Workout ───── */
const ActiveScreen = ({ nav }) => {
  const [sets, setSets] = React.useState([
    { reps: 12, tension: 60, done: true },
    { reps: 10, tension: 70, done: true },
  ]);
  const [reps, setReps] = React.useState(10);
  const [tension, setTension] = React.useState(80);
  const totalReps = sets.reduce((a,s)=>a+s.reps,0);
  const energy = sets.reduce((a,s)=>a+s.reps*s.tension,0);
  const energyPct = Math.min(energy/2000, 1);

  return (
    <div className="h-full bg-ink-900 flex flex-col">
      <div className="px-4 pt-2 pb-3 border-b border-white/5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5"><Avatar name="Mara" size={20}/> <b>Coach Mara</b></span>
          <span className="flex items-center gap-1 text-accent font-semibold"><IconBolt size={12}/> {energy} energy</span>
        </div>
        <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${energyPct*100}%` }}/>
        </div>
        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold">
            <IconWatch size={10}/> Watch
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot"/> Bow live
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-[10px] font-semibold">
            <IconScan size={10}/> Vision
          </div>
        </div>
      </div>

      <div className="flex-1 phone-scroll overflow-y-auto">
        {/* Live Form Vision panel — Agent watching every rep */}
        <div className="px-4 pt-3">
          <PoseVisionMini
            formScore={94}
            repCount={10}
            tip="Lock the bow at top — extend through the elbow."
            imgName="Mara"
            className="h-44"
          />
          <div className="mt-2 flex items-center gap-2 text-[10px]">
            <AgentBadge label="Coaching live"/>
            <span className="text-bone-100/55">ROM 92% · Tempo on cue · Set tempo +0.3s vs last</span>
          </div>
        </div>

        <div className="p-5 pt-4">
          <SoftLabel>Exercise 3 of 7</SoftLabel>
          <h1 className="font-display-tight text-3xl mt-1 leading-none">Overhead Press</h1>
          <div className="text-[12px] text-bone-100/65 mt-1">Bow · 4 sets · 8–12 reps</div>

          <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl soft-card p-3">
            <SoftLabel>Timer</SoftLabel>
            <div className="font-display-tight text-3xl mt-1">04:18</div>
          </div>
          <div className="rounded-2xl soft-card p-3">
            <div className="flex items-center justify-between">
              <SoftLabel>Total reps</SoftLabel>
              <AgentBadge label="AI counted"/>
            </div>
            <div className="font-display-tight text-3xl mt-1">{totalReps}</div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl soft-card p-3">
          <SoftLabel>Sets</SoftLabel>
          <div className="space-y-1.5 mt-2">
            {sets.map((s,i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div className="w-7 h-7 rounded-full bg-accent text-ink-900 grid place-items-center font-bold text-xs">{i+1}</div>
                <div className="flex-1"><b>{s.reps}</b> reps · <b>{s.tension}</b> lb</div>
                <IconCheck size={14} className="text-accent"/>
              </div>
            ))}
            <div className="flex items-center gap-3 text-sm">
              <div className="w-7 h-7 rounded-full bg-white/10 grid place-items-center font-bold text-xs">{sets.length+1}</div>
              <div className="flex-1 flex items-center gap-3">
                <button onClick={()=>setReps(Math.max(0,reps-1))} className="w-7 h-7 rounded bg-white/10">−</button>
                <span><b>{reps}</b> reps</span>
                <button onClick={()=>setReps(reps+1)} className="w-7 h-7 rounded bg-white/10">+</button>
                <span className="text-bone-100/40">×</span>
                <span><b>{tension}</b> lb</span>
              </div>
            </div>
          </div>
          <button onClick={() => setSets([...sets, { reps, tension, done: true }])}
            className="mt-3 w-full bg-white/10 hover:bg-white/15 text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
            <IconPlus size={14}/> Log set
          </button>
        </div>

        {/* Agent post-set coaching */}
        <AgentTip
          className="mt-4"
          title="Set 3 looked sharp — your ROM was your best of the session."
          body="If next set tempo dips below 1.8s eccentric, I'll suggest a 10 lb deload."
        />
        </div>
      </div>

      <div className="p-4 border-t border-white/5">
        <button onClick={() => nav('complete', { totalReps, energy, sets: sets.length })}
          className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl">
          Finish workout
        </button>
      </div>
    </div>
  );
};

/* ───── 10. Complete ───── */
const CompleteScreen = ({ nav, state, setState }) => {
  const stats = state.lastSession || { totalReps: 88, energy: 1420, sets: 6 };
  const dots = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div className="h-full bg-ink-900 relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 hero-glow opacity-70"/>
      <div className="absolute inset-0 pointer-events-none">
        {dots.map(i => {
          const dx = (Math.random()*2-1)*220;
          const dy = (Math.random()*1.6+0.4)*420;
          const left = Math.random()*100;
          const delay = Math.random()*0.6;
          const color = i % 3 === 0 ? 'var(--accent)' : i%3===1 ? 'var(--warm)' : '#F5EEDF';
          return <div key={i} className="absolute w-1.5 h-1.5 rounded-sm confetti-dot"
            style={{ left: `${left}%`, top: '-10px', background: color, ['--dx']: `${dx}px`, ['--dy']: `${dy}px`, animationDelay: `${delay}s` }}/>;
        })}
      </div>
      <div className="relative flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Avatar name="Mara" size={56}/>
        <div className="text-xs text-accent font-semibold mt-3">Coach Mara is proud of you 💪</div>
        <h1 className="font-display-tight text-4xl mt-2 leading-tight">Nice work,<br/>Jason.</h1>
        <p className="text-sm text-bone-100/70 mt-2 max-w-[16rem]">You showed up. That's the hardest part.</p>

        <div className="mt-6 grid grid-cols-3 gap-2 w-full">
          {[
            { l:'Total reps', v: stats.totalReps },
            { l:'Sets', v: stats.sets },
            { l:'Energy', v: stats.energy },
          ].map((s,i)=>(
            <div key={i} className="rounded-2xl soft-card p-3">
              <SoftLabel>{s.l}</SoftLabel>
              <div className="font-display-tight text-2xl mt-1">{s.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-warm/15 border border-warm/30">
          <IconTrophy size={12} className="text-warm"/>
          <span className="text-[11px] font-semibold text-warm">New PR · Overhead Press</span>
        </div>

        {/* Agent session analysis */}
        <div className="mt-4 w-full text-left">
          <AgentTip
            title="Form +8 vs last week. Press is unlocking — pulls are not."
            body="I drafted a 3-week deload-the-pulls plan with Wes. Tap to review the gaps I'm watching."
            cta="See the read-out"
            onCta={() => {}}
          />
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[
              { l:'Form score', v:'94', sub:'+8 wk' },
              { l:'Avg ROM',    v:'92%', sub:'on cue' },
              { l:'Tempo',      v:'1.9s', sub:'eccentric' },
            ].map((m,i)=>(
              <div key={i} className="rounded-xl border border-accent/25 bg-accent/[0.04] p-2 text-center">
                <div className="text-[8px] uppercase tracking-wide text-accent font-bold">{m.l}</div>
                <div className="font-display-tight text-base mt-0.5">{m.v}</div>
                <div className="text-[9px] text-bone-100/55">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative p-4 border-t border-white/5 space-y-2">
        <button onClick={() => { setState(s => ({...s, hasShared: true})); nav('community'); }}
          className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl">
          Share with the gang
        </button>
        <button onClick={() => nav('home')} className="w-full text-bone-100/80 font-display text-sm py-3 rounded-2xl hover:bg-white/5">
          Back home
        </button>
      </div>
    </div>
  );
};

/* ───── 11. Community Feed ───── */
const FeedPost = ({ author, time, body, likes, comments, isMe, badge, children }) => (
  <div className="rounded-2xl soft-card overflow-hidden">
    <div className="flex items-center gap-2.5 px-3 pt-3">
      <Avatar name={author} size={36}/>
      <div className="flex-1">
        <div className="text-sm font-semibold">{author} {isMe && <span className="text-[10px] font-semibold text-accent ml-1">You</span>}</div>
        <div className="text-[11px] text-bone-100/55">{time}</div>
      </div>
      {badge}
    </div>
    {body && <div className="px-3 pt-2 text-sm text-bone-100/85 leading-relaxed">{body}</div>}
    {children}
    <div className="flex items-center gap-4 px-3 py-2 border-t border-white/5">
      <button className="flex items-center gap-1 text-[12px] hover:text-accent"><IconHeart size={14}/> {likes}</button>
      <button className="flex items-center gap-1 text-[12px] hover:text-accent"><IconMessage size={14}/> {comments}</button>
      <button className="flex items-center gap-1 text-[12px] hover:text-accent ml-auto"><IconShare size={14}/></button>
    </div>
  </div>
);

const WorkoutSummary = ({ rows, energy, coach }) => (
  <div className="px-3 py-2.5 mt-2 mx-3 mb-2 bg-ink-900/50 rounded-xl border border-white/5">
    {coach && <div className="text-[11px] text-bone-100/70 mb-1.5">with <b>Coach {coach}</b></div>}
    <div className="space-y-1">
      {rows.map((r,i)=>(
        <div key={i} className="flex justify-between text-[12px]">
          <span className="text-bone-100/85">{r.ex}</span>
          <span className="text-bone-100/60">{r.sets}×{r.reps} · {r.tension}lb</span>
        </div>
      ))}
    </div>
    <div className="mt-2 flex items-center justify-between border-t border-white/5 pt-2">
      <span className="text-[11px] text-bone-100/55">Energy earned</span>
      <span className="text-accent text-xs font-bold flex items-center gap-1"><IconBolt size={12}/> {energy}</span>
    </div>
  </div>
);

const CommunityScreen = ({ nav, state }) => (
  <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24 relative">
    <div className="sticky top-0 z-10 bg-ink-800/95 backdrop-blur px-5 pt-3 pb-3 border-b border-white/5 flex items-center justify-between">
      <div>
        <div className="font-display text-2xl" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>The Gang</div>
        <div className="text-[11px] text-bone-100/55">Coaches & members you follow</div>
      </div>
      <button onClick={() => nav('leaderboard')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/5 border border-white/10">
        <IconTrophy size={12} className="text-warm"/>
        <span className="text-[11px] font-semibold">Rank #42</span>
      </button>
    </div>

    <div className="p-4 space-y-3">
      {/* Agent-suggested gang workout */}
      <div className="relative rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.10] via-accent/[0.04] to-transparent overflow-hidden">
        <div className="absolute inset-0 agent-shimmer pointer-events-none opacity-60"/>
        <div className="relative p-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-accent/20 text-accent grid place-items-center agent-glow"><IconSparkle size={12}/></div>
            <div className="text-[10px] uppercase tracking-wide font-bold text-accent">Gorilla Agent · Gang sync</div>
          </div>
          <div className="font-display text-[14px] mt-2 leading-snug" style={{ fontVariationSettings: '"opsz" 20, "wght" 600' }}>
            Train Devon's HIIT with @bowbeast + @sara.s — Thursday 6:30pm.
          </div>
          <div className="text-[11px] text-bone-100/70 mt-1">3 of your gang are already in. I held a slot for you.</div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex -space-x-1.5">
              {['Devon','Mara','Priya'].map(n => <Avatar key={n} name={n} size={20} className="ring-2 ring-ink-800"/>)}
            </div>
            <button onClick={() => nav('player', { workout: "Devon's HIIT" })} className="ml-auto bg-accent text-ink-900 text-[11px] font-bold px-3 py-1.5 rounded-full">Save my spot</button>
          </div>
        </div>
      </div>

      {state.hasShared && (
        <FeedPost author="Jason Hu" time="just now" isMe likes={3} comments={1}
          body="Hit a PR on overhead press today. Mara's cues are wild.">
          <WorkoutSummary coach="Mara" energy={1420} rows={[
            { ex:'Overhead Press', sets:4, reps:10, tension:80 },
            { ex:'Bow Row',        sets:4, reps:10, tension:80 },
            { ex:'Bow Squat',      sets:3, reps:12, tension:90 },
          ]}/>
        </FeedPost>
      )}

      {/* Coach post */}
      <FeedPost author="Mara" time="2h" likes={284} comments={31}
        badge={<span className="text-[10px] font-bold bg-accent text-ink-900 px-2 py-0.5 rounded-full">Coach</span>}
        body="Drop-in tomorrow at 7am PT — 30-minute Bow flow. Show up if you can. Coffee after for whoever's around 🤙"
      />

      {/* Routine share */}
      <div className="rounded-2xl border border-accent/30 bg-accent/[0.05] overflow-hidden">
        <div className="flex items-center gap-2.5 px-3 pt-3">
          <Avatar name="Devon" size={36}/>
          <div className="flex-1">
            <div className="text-sm font-semibold">@benchpressbeth</div>
            <div className="text-[11px] text-bone-100/55">5h · Shared a routine</div>
          </div>
          <span className="text-[10px] font-bold bg-accent text-ink-900 px-2 py-0.5 rounded-full">Routine</span>
        </div>
        <div className="px-3 pt-2 text-sm text-bone-100/85">Try Mara's Push Day — it cooked me 💀</div>
        <div className="mx-3 mt-2 mb-3 rounded-xl bg-ink-900/40 border border-accent/30 p-3 flex items-center gap-3">
          <TrainerPortrait name="Mara" className="w-14 h-14 rounded-xl shrink-0"/>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-bone-100/65">Routine · Coach Mara</div>
            <div className="font-display text-base truncate" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Push Day Foundations</div>
            <div className="text-[11px] text-bone-100/55">7 exercises · ~32 min</div>
          </div>
        </div>
        <div className="px-3 pb-3">
          <button onClick={() => nav('routine')} className="w-full bg-accent text-ink-900 font-display text-sm py-2.5 rounded-xl">
            Try this routine
          </button>
        </div>
        <div className="flex items-center gap-4 px-3 py-2 border-t border-accent/15">
          <button className="flex items-center gap-1 text-[12px]"><IconHeart size={14}/> 47</button>
          <button className="flex items-center gap-1 text-[12px]"><IconMessage size={14}/> 12</button>
          <button className="flex items-center gap-1 text-[12px] ml-auto"><IconShare size={14}/></button>
        </div>
      </div>

      <FeedPost author="Priya" time="yesterday" likes={62} comments={9}
        badge={<span className="text-[10px] font-bold bg-accent text-ink-900 px-2 py-0.5 rounded-full">Coach</span>}
        body="28-day streak club, line up. You're doing the work. ✨"/>
    </div>

    <button className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-accent text-ink-900 grid place-items-center shadow-lg hover:scale-105 transition">
      <IconPlus size={20}/>
    </button>
  </div>
);

/* ───── Routine ───── */
const RoutineScreen = ({ nav }) => (
  <div className="h-full bg-ink-800 flex flex-col">
    <ScreenHeader title="Routine" onBack={() => nav('community')} />
    <div className="flex-1 phone-scroll overflow-y-auto">
      <TrainerPortrait name="Mara" className="h-44"/>
      <div className="px-5 mt-4">
        <div className="flex items-center gap-2">
          <Avatar name="Devon" size={24}/>
          <div className="text-[11px]">Shared by <b>@benchpressbeth</b></div>
        </div>
        <h1 className="font-display-tight text-2xl mt-2 leading-tight">Push Day Foundations</h1>
        <p className="text-sm text-bone-100/70 mt-2 leading-relaxed">A 32-minute Bow class from Coach Mara. Solid weekly anchor for upper-body strength.</p>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[{l:'Exercises',v:7},{l:'Minutes',v:32},{l:'Avg energy',v:'1.4k'}].map((s,i)=>(
            <div key={i} className="rounded-2xl soft-card p-3">
              <SoftLabel>{s.l}</SoftLabel>
              <div className="font-display-tight text-xl mt-0.5">{s.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-1.5">
          {[
            'Bow Overhead Press · 4×10',
            'Bow Bench Press · 4×10',
            'Bow Front Raise · 3×12',
            'Bow Lateral Raise · 3×12',
            'Bow Tricep Press · 3×12',
            'Bells Push Press · 3×8',
            'Push-up Finisher · AMRAP',
          ].map((s,i)=>(
            <div key={i} className="flex items-center gap-3 rounded-xl soft-card p-2.5">
              <div className="w-7 h-7 rounded-full bg-white/10 grid place-items-center text-[11px] font-bold">{i+1}</div>
              <div className="text-sm flex-1">{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="p-4 border-t border-white/5">
      <button onClick={() => nav('active')} className="w-full bg-accent text-ink-900 font-display text-base py-3.5 rounded-2xl">
        Start the class
      </button>
    </div>
  </div>
);

/* ───── 12. Leaderboard ───── */
const LeaderboardScreen = ({ nav }) => {
  const [tab, setTab] = React.useState('Friends');
  const top = [
    { r:2, n:'@bowbeast', e:18420, av:'Devon' },
    { r:1, n:'@gorilla_max', e:21800, av:'Mara' },
    { r:3, n:'@benchpressbeth', e:17900, av:'Priya' },
  ];
  const list = [
    { r:4, n:'Coach Devon', e:16400, av:'Devon' },
    { r:5, n:'@priyalifts', e:15820, av:'Priya' },
    { r:6, n:'@wes_pulls',  e:14900, av:'Wes' },
    { r:7, n:'@mara.j',     e:14400, av:'Mara' },
    { r:42, n:'Jason Hu (you)', e:1420, av:'Jordan', you:true },
    { r:43, n:'@sara.s',    e:1390, av:'Mara' },
  ];
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <ScreenHeader title="Leaderboard" onBack={() => nav('community')}
        right={<button className="text-[11px] text-bone-100/55">Opt out</button>}/>
      <div className="px-5 pt-3">
        <div className="flex gap-1.5 p-1 bg-white/5 rounded-full">
          {['Global','Friends','Cohort'].map(t => (
            <button key={t} onClick={()=>setTab(t)} className={`flex-1 py-2 text-[11px] font-semibold rounded-full ${tab===t?'bg-accent text-ink-900':'text-bone-100/70'}`}>{t}</button>
          ))}
        </div>
        <div className="text-[10px] text-bone-100/45 text-center mt-2">Refreshes Sundays at 9pm PT</div>

        {/* Podium */}
        <div className="mt-4 flex items-end gap-2 justify-center">
          {top.map((p,i) => {
            const h = p.r===1?96:p.r===2?72:60;
            return (
              <div key={i} className="flex flex-col items-center flex-1">
                <Avatar name={p.av} size={p.r===1?52:42}/>
                <div className="text-[11px] font-semibold mt-1.5 truncate w-full text-center">{p.n}</div>
                <div className="text-[11px] text-accent font-bold">{p.e.toLocaleString()}</div>
                <div className={`mt-1 w-full rounded-t-xl grid place-items-center font-display ${p.r===1?'bg-accent text-ink-900':'bg-white/10'}`} style={{ height: h }}>
                  <span className="text-xl" style={{ fontVariationSettings: '"opsz" 28, "wght" 700' }}>{p.r}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-1.5">
          {list.map((u,i) => (
            <div key={i} className={`flex items-center gap-3 rounded-xl p-2.5 ${u.you?'bg-accent/15 border border-accent/40':'soft-card'}`}>
              <div className={`w-6 text-center font-display text-sm ${u.you?'text-accent':''}`} style={{ fontVariationSettings: '"opsz" 20, "wght" 700' }}>{u.r}</div>
              <Avatar name={u.av} size={28}/>
              <div className={`flex-1 text-sm ${u.you?'font-bold':''}`}>{u.n}</div>
              <div className="text-[12px] font-bold text-accent">{u.e.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ───── 13. Connected ───── */
const ConnectedScreen = ({ nav, state }) => {
  const pts = [12, 18, 24, 22, 30, 38, 34, 42, 50, 46, 58, 64, 60, 70, 78, 72, 80, 76, 84, 72, 60, 50, 42, 35];
  const max = Math.max(...pts);
  const path = pts.map((v,i) => `${i===0?'M':'L'} ${i*(280/(pts.length-1))} ${80-(v/max)*70}`).join(' ');
  const areaPath = path + ` L 280 80 L 0 80 Z`;
  const gear = state.onboarding?.gear || ['Smart Bow'];
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <ScreenHeader title="Your gear" onBack={() => nav('home')}/>
      <div className="px-5 pt-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { name:'Smart Bow',   sub: gear.includes('Smart Bow') ? 'Connected · 92%' : 'Not paired', ok: gear.includes('Smart Bow') },
            { name:'Smart Bells', sub: gear.includes('Smart Bells') ? 'Connected · 78%' : 'Tap to pair', ok: gear.includes('Smart Bells') },
          ].map((d,i)=>(
            <div key={i} className={`rounded-2xl p-3 border ${d.ok?'border-accent/30 bg-accent/[0.05]':'border-warm/30 bg-warm/[0.05]'}`}>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold"><IconBluetooth size={11} className={d.ok?'text-accent':'text-warm'}/> {d.ok?'Live':'Off'}</div>
              <div className="font-display text-base mt-1" style={{ fontVariationSettings: '"opsz" 24, "wght" 600' }}>{d.name}</div>
              <div className="text-[11px] text-bone-100/65 mt-0.5">{d.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl soft-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <SoftLabel>Today · Bow tension</SoftLabel>
              <div className="font-display-tight text-2xl mt-0.5">84<span className="text-base text-bone-100/55"> lb peak</span></div>
            </div>
            <div className="text-right">
              <SoftLabel>Sets</SoftLabel>
              <div className="font-display-tight text-2xl mt-0.5 text-accent">14</div>
            </div>
          </div>
          <svg viewBox="0 0 280 80" className="w-full mt-2" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45"/>
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#ag)"/>
            <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="mt-4 rounded-2xl soft-card p-4">
          <div className="flex items-center justify-between">
            <SoftLabel>This week · Energy</SoftLabel>
            <div className="text-[11px] text-accent font-bold">+18% ↑</div>
          </div>
          <div className="mt-2 flex items-end gap-1.5 h-16">
            {[40,55,30,80,65,90,70].map((v,i)=>(
              <div key={i} className="flex-1 bg-accent/75 rounded-t-md" style={{ height: `${v}%` }}/>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-bone-100/45">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
          </div>
        </div>

        {/* Agent Form Vision — camera analytics summary */}
        <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/[0.04] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SoftLabel>Form Vision · this week</SoftLabel>
              <AgentBadge label="AI"/>
            </div>
            <div className="text-[11px] text-accent font-bold">+8 pts ↑</div>
          </div>
          <div className="mt-3 grid grid-cols-[140px_1fr] gap-3 items-center">
            <PoseVisionMini className="aspect-[200/112]" formScore={94} tip="Drive knees out on squat depth." imgName="Wes"/>
            <div className="space-y-1.5">
              {[
                { l:'Press', v:96, c:'text-accent' },
                { l:'Pull',  v:82, c:'text-warm' },
                { l:'Squat', v:88, c:'text-accent' },
                { l:'Hinge', v:79, c:'text-warm' },
              ].map((m,i)=>(
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[10px] w-10 text-bone-100/65">{m.l}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full" style={{ width:`${m.v}%`, background:'var(--accent)' }}/>
                  </div>
                  <span className={`text-[10px] font-bold ${m.c}`}>{m.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 text-[11px] text-bone-100/70 leading-relaxed">
            <b className="text-accent">Agent watching:</b> your pull pattern lost 6° of ROM after set 3. I'll suggest a deload set the next time.
          </div>
        </div>

        <div className="mt-4">
          <SoftLabel>Recent sessions</SoftLabel>
          <div className="space-y-1.5 mt-2">
            {[
              { d:'Today', t:'Push Day Foundations · Mara', e:1420 },
              { d:'Yesterday', t:'Mobility Reset · Priya', e:320 },
              { d:'Mon', t:'Pull Day Heavy · Wes', e:1810 },
            ].map((s,i)=>(
              <div key={i} className="flex items-center gap-3 rounded-xl soft-card p-2.5">
                <div className="text-[11px] text-bone-100/55 w-16">{s.d}</div>
                <div className="text-sm flex-1">{s.t}</div>
                <div className="text-[12px] font-bold text-accent">{s.e}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───── 14. Profile ───── */
const ProfileScreen = ({ nav, state, setState }) => {
  const tierLabel = TIERS.find(t => t.id === state.tier)?.name || 'Starter';
  return (
    <div className="h-full bg-ink-800 phone-scroll overflow-y-auto pb-24">
      <div className="px-5 pt-4 pb-4 flex items-center gap-3 border-b border-white/5">
        <Avatar name="Jordan" size={64}/>
        <div className="flex-1">
          <div className="font-display text-lg" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Jason Hu</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[10px] font-bold bg-accent text-ink-900 px-2 py-0.5 rounded-full">{tierLabel}</span>
            <span className="text-[11px] text-bone-100/55">Member since May '26</span>
          </div>
        </div>
        <IconSettings size={18} className="text-bone-100/60"/>
      </div>

      <div className="grid grid-cols-3 px-5 py-4 border-b border-white/5 text-center">
        {[
          { l:'Day streak', v:'4' },
          { l:'Classes', v:128 },
          { l:'Energy', v:'42k' },
        ].map((s,i)=>(
          <div key={i}>
            <div className="font-display-tight text-2xl">{s.v}</div>
            <div className="text-[11px] text-bone-100/55 mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>

      <button onClick={() => nav('leaderboard')} className="w-full flex items-center gap-3 px-5 py-3 border-b border-white/5 hover:bg-white/5">
        <IconTrophy size={16} className="text-warm"/>
        <div className="flex-1 text-left">
          <div className="text-sm font-semibold">Leaderboard rank</div>
          <div className="text-[11px] text-bone-100/55">#42 · Friends · this week</div>
        </div>
        <IconChevronR size={14} className="text-bone-100/40"/>
      </button>

      <div className="px-5 pt-4">
        <SoftLabel><div className="mb-2 flex items-center gap-2">Gorilla Agent <AgentBadge label="Active"/></div></SoftLabel>
        <div className="rounded-2xl border border-accent/30 bg-accent/[0.04] overflow-hidden">
          {[
            { l:'Form Vision', s:'Camera analysis · live coaching · on' },
            { l:'Coaching voice', s:'Calm · concise · safety-first' },
            { l:'Gang & friends sync', s:'Suggest joint workouts when 2+ overlap' },
            { l:'Watch alerts', s:'Form, PR opportunities, gang invites' },
          ].map((r,i,arr)=>(
            <button key={i} className={`w-full flex items-center gap-3 px-3 py-3 hover:bg-white/5 text-left ${i<arr.length-1?'border-b border-accent/15':''}`}>
              <div className="w-7 h-7 rounded-full bg-accent/20 text-accent grid place-items-center"><IconSparkle size={12}/></div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{r.l}</div>
                <div className="text-[11px] text-bone-100/65">{r.s}</div>
              </div>
              <IconChevronR size={14} className="text-bone-100/40"/>
            </button>
          ))}
        </div>

        <SoftLabel><div className="mt-4 mb-2">Account</div></SoftLabel>
        <div className="rounded-2xl soft-card overflow-hidden">
          {[
            { l:'Subscription', s:`${tierLabel} · renews May 28`, onClick: () => nav('tier') },
            { l:'Your gear', s:'Smart Bow connected · 1 device', onClick: () => nav('connected') },
            { l:'Notifications', s:'Live reminders · on' },
          ].map((r,i,arr)=>(
            <button key={i} onClick={r.onClick} className={`w-full flex items-center gap-3 px-3 py-3 hover:bg-white/5 text-left ${i<arr.length-1?'border-b border-white/5':''}`}>
              <div className="flex-1">
                <div className="text-sm font-semibold">{r.l}</div>
                <div className="text-[11px] text-bone-100/55">{r.s}</div>
              </div>
              <IconChevronR size={14} className="text-bone-100/40"/>
            </button>
          ))}
        </div>

        <SoftLabel><div className="mt-4 mb-2">Privacy</div></SoftLabel>
        <div className="rounded-2xl soft-card px-3 py-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="text-sm font-semibold">Hide me from leaderboard</div>
            <div className="text-[11px] text-bone-100/55">Opt out of public ranking</div>
          </div>
          <button onClick={()=>setState(s=>({...s, leaderboardOptOut: !s.leaderboardOptOut}))}
            className={`w-11 h-6 rounded-full transition relative ${state.leaderboardOptOut?'bg-accent':'bg-white/15'}`}>
            <span className={`absolute top-0.5 ${state.leaderboardOptOut?'left-5':'left-0.5'} w-5 h-5 rounded-full bg-bone-100 transition-all`}/>
          </button>
        </div>

        <button className="w-full mt-4 mb-6 py-3 rounded-2xl border border-white/10 text-[12px] font-semibold text-bone-100/70 hover:bg-white/5">
          Sign out
        </button>
      </div>
    </div>
  );
};

/* ───── Map ───── */
const SCREENS = {
  splash:      { title:'Welcome',          tab:null,        comp: SplashScreen },
  onboarding:  { title:'Onboarding',       tab:null,        comp: OnboardingScreen },
  tier:        { title:'Pick a plan',      tab:null,        comp: TierScreen },
  home:        { title:'Home',             tab:'home',      comp: HomeScreen },
  classes:     { title:'Classes',          tab:'classes',   comp: ClassesScreen },
  player:      { title:'Class detail',     tab:'classes',   comp: PlayerScreen },
  programs:    { title:'Programs',         tab:'programs',  comp: ProgramsScreen },
  program:     { title:'Program detail',   tab:'programs',  comp: ProgramDetailScreen },
  active:      { title:'In a workout',     tab:null,        comp: ActiveScreen },
  complete:    { title:'Workout done',     tab:null,        comp: CompleteScreen },
  community:   { title:'Community',        tab:'community', comp: CommunityScreen },
  routine:     { title:'Shared routine',   tab:'community', comp: RoutineScreen },
  leaderboard: { title:'Leaderboard',      tab:null,        comp: LeaderboardScreen },
  connected:   { title:'Your gear',        tab:null,        comp: ConnectedScreen },
  profile:     { title:'You',              tab:'profile',   comp: ProfileScreen },
};

const SCREEN_ANNOTATIONS = {
  splash:      'Welcome — warm hero, coach photography, "free to start" CTA. The Agent is introduced as the always-on coach you train alongside.',
  onboarding:  'Onboarding — goals, experience, gear. Equipment owned unlocks classes; the Agent uses the same answers to shape every suggestion going forward.',
  tier:        'Pick a plan — three options. Form Vision and Agent coaching are native, not a paid add-on. More gear = more surfaces the Agent can analyze.',
  home:        'Home — the Agent opens with today\'s read on you (tempo, recovery, gang availability) and surfaces the one class to take next. Picked-for-you is Agent-curated.',
  classes:     'Classes — search and filter chips, gear-gated sections, and an Agent ribbon highlighting classes that match your goals + gang schedule.',
  player:      'Class detail — coach portrait + "Form Vision ready" chip. The Agent will count reps, score form, and coach in real time once you press play.',
  programs:    'Programs — multi-week plans, each anchored by a coach. Progress bar at a glance.',
  program:     'Program detail — cohort number ("847 doing this with you"), sessions, photo check-in, coach bio at the top.',
  active:      'In a workout — Form Vision panel is the hero: live pose skeleton, form score, AI rep count, and coaching tips between sets. The Agent calls out drift before the next rep.',
  complete:    'Workout done — coach celebrates, Agent reads the session out: form trend, ROM, tempo, what changed. Primary CTA is the social loop; secondary is the Agent\'s next-week plan.',
  community:   'Community — coaches post alongside friends. The Agent suggests gang workouts when 2+ members\' goals + availability overlap.',
  routine:     'Shared routine — deep-link landing. The recipient is one tap from starting the class with the right coach.',
  leaderboard: 'Leaderboard — Friends-first tab. Podium uses coach portraits. Opt out is one tap away in the header.',
  connected:   'Your gear — live Bow + Bells telemetry plus a Form Vision panel: per-pattern scores (press / pull / squat / hinge) and the Agent\'s read on what to drill next.',
  profile:     'You — tier, streak, lifetime stats. A dedicated Gorilla Agent settings block: Form Vision, coaching voice, gang sync, watch alerts.',
};

const TOUR = ['splash','onboarding','tier','home','classes','player','active','complete','community','routine','leaderboard','connected'];

Object.assign(window, { SCREENS, SCREEN_ANNOTATIONS, TIERS, TOUR, Avatar, TrainerPortrait, COACH_VIDEO, FEATURED_VIDEO_ID, thumbFor, AgentBadge, AgentTip, PoseVisionMini });
