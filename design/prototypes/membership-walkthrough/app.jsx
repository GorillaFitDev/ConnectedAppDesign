/* App root */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#7CC242",
  "accent2": "#B7E25A",
  "tourSpeedMs": 3800,
  "showCallouts": true
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  ['#7CC242','#B7E25A'],   // gorilla green (default — brand)
  ['#FF5A1F','#FFB42A'],   // amber/orange
  ['#C9F432','#7FE34F'],   // electric lime
  ['#3B9BFF','#7FE0FF'],   // ice blue
];

function App() {
  const [screen, setScreen] = React.useState('home');
  const [state, setState] = React.useState({
    tier: 'member',
    onboarding: { goal:'Get stronger', exp:'Some experience', gear:['Smart Bow'] },
    hasShared: false,
    leaderboardOptOut: false,
    currentWorkout: null,
    currentProgram: null,
    lastSession: null,
  });

  const nav = React.useCallback((to, payload = {}) => {
    setState(s => {
      const next = { ...s };
      if (payload.workout) next.currentWorkout = payload.workout;
      if (payload.program) next.currentProgram = payload.program;
      if (to === 'complete' && payload.totalReps) {
        next.lastSession = { totalReps: payload.totalReps, energy: payload.energy, sets: payload.sets };
      }
      return next;
    });
    setScreen(to);
  }, []);

  const tour = useTour(nav, screen);

  const scrollToEl = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top, behavior:'smooth' });
  };

  const startTour = () => {
    setScreen('splash');
    setTimeout(() => {
      scrollToEl('walkthrough');
      setTimeout(() => tour.start(), 400);
    }, 50);
  };

  const scrollToPhone = () => scrollToEl('walkthrough');

  /* Tweaks panel — accent + tour speed */
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(TWEAK_DEFAULTS)
    : [TWEAK_DEFAULTS, () => {}];

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--accent-2', tweaks.accent2);
  }, [tweaks.accent, tweaks.accent2]);

  return (
    <div className="min-h-screen">
      <TopNav onTour={startTour}/>
      <WalkthroughSection
        screen={screen}
        nav={nav}
        state={state}
        setState={setState}
        tour={tour}
      />
      <GorillaAgentSection/>
      <ConnectedClassSection/>
      <WatchSection/>
      <JourneyGrid nav={(id) => { nav(id); }}/>
      <Footer/>

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection title="Accent palette">
            <window.TweakColor
              label="Accent"
              value={[tweaks.accent, tweaks.accent2]}
              options={ACCENT_OPTIONS}
              onChange={(v)=>setTweak({ accent: v[0], accent2: v[1] })}
            />
          </window.TweakSection>
          <window.TweakSection title="Walkthrough">
            <window.TweakSlider label="Tour step (ms)" min={1800} max={6000} step={200}
              value={tweaks.tourSpeedMs} onChange={(v)=>setTweak('tourSpeedMs', v)} />
            <window.TweakButton onClick={startTour}>Restart the tour</window.TweakButton>
            <window.TweakButton onClick={()=>nav('splash')}>Jump to Splash</window.TweakButton>
            <window.TweakButton onClick={()=>nav('home')}>Jump to Home</window.TweakButton>
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
