/* Phone device chrome + state machine + tour mode. */

const StatusBar = () => (
  <div className="absolute top-0 left-0 right-0 h-11 flex items-center px-7 z-30 text-bone-100 text-xs font-semibold pointer-events-none">
    <span className="font-mono">9:41</span>
    <div className="flex-1"/>
    <div className="flex items-center gap-1">
      {/* signal */}
      <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="6" width="3" height="4" rx="0.5"/><rect x="4" y="4" width="3" height="6" rx="0.5"/><rect x="8" y="2" width="3" height="8" rx="0.5"/><rect x="12" y="0" width="3" height="10" rx="0.5"/></svg>
      {/* wifi */}
      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M7 1.5C4.5 1.5 2.2 2.4.4 4l1.4 1.4C3.3 4 5.1 3.3 7 3.3s3.7.7 5.2 2.1L13.6 4C11.8 2.4 9.5 1.5 7 1.5zm0 3c-1.6 0-3.2.6-4.4 1.7l1.4 1.4C5 6.8 6 6.4 7 6.4s2 .4 2.9 1.2l1.4-1.4C10.2 5.1 8.6 4.5 7 4.5zm0 3c-.8 0-1.6.3-2.2.9L7 9.5l2.2-2.1c-.6-.6-1.4-.9-2.2-.9z"/></svg>
      {/* battery */}
      <svg width="24" height="10" viewBox="0 0 24 10" fill="none">
        <rect x="0.5" y="0.5" width="20" height="9" rx="2" stroke="currentColor" opacity="0.5"/>
        <rect x="2" y="2" width="17" height="6" rx="1" fill="currentColor"/>
        <rect x="21" y="3" width="2" height="4" rx="1" fill="currentColor" opacity="0.5"/>
      </svg>
    </div>
  </div>
);

const DynamicIsland = () => (
  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[110px] h-[34px] rounded-full bg-black z-40 flex items-center justify-end pr-3">
    <div className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot" title="Bow live"/>
  </div>
);

const HomeIndicator = () => (
  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-bone-100/60 z-30"/>
);

const TabBar = ({ active, onChange, show }) => {
  if (!show) return null;
  const tabs = [
    { id:'home',      label:'Home',     I: IconHome },
    { id:'classes',   label:'Classes',  I: IconDumbbell },
    { id:'programs',  label:'Programs', I: IconCalendar },
    { id:'community', label:'Gang',     I: IconUsers },
    { id:'profile',   label:'You',      I: IconUser },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-ink-900/95 backdrop-blur border-t border-white/5 px-2 pt-2 pb-6 z-20">
      <div className="flex items-center justify-around">
        {tabs.map(t => {
          const a = active === t.id;
          return (
            <button key={t.id} onClick={() => onChange(t.id)} className="flex flex-col items-center gap-1 px-2 py-1 group">
              <div className={`w-10 h-10 rounded-2xl grid place-items-center transition ${a?'bg-accent text-ink-900':'text-bone-100/60 group-hover:text-bone-100/90'}`}>
                <t.I size={18}/>
              </div>
              <span className={`text-[10px] font-semibold ${a?'text-accent':'text-bone-100/55'}`}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Phone = ({ screen, nav, state, setState }) => {
  const meta = SCREENS[screen] || SCREENS.splash;
  const Comp = meta.comp;
  const showTabBar = !!meta.tab;
  const [key, setKey] = React.useState(0);
  React.useEffect(() => { setKey(k => k+1); }, [screen]);

  return (
    <div className="relative" style={{ width: 390, height: 844 }}>
      {/* Outer bezel */}
      <div className="absolute inset-0 rounded-[3.2rem] bg-gradient-to-b from-ink-500 to-ink-700 phone-shadow"/>
      {/* Inner screen */}
      <div className="absolute inset-[6px] rounded-[2.9rem] overflow-hidden bg-ink-900">
        <StatusBar/>
        <DynamicIsland/>
        <div className="absolute inset-0 pt-11" key={key}>
          <div className="h-full screen-enter screen-enter-active">
            <Comp nav={nav} state={state} setState={setState}/>
          </div>
        </div>
        <TabBar active={meta.tab} onChange={(t)=>nav(t)} show={showTabBar}/>
        <HomeIndicator/>
      </div>
      {/* Side buttons */}
      <div className="absolute top-28 -left-[3px] w-[3px] h-12 bg-ink-500 rounded-l"/>
      <div className="absolute top-44 -left-[3px] w-[3px] h-20 bg-ink-500 rounded-l"/>
      <div className="absolute top-44 -right-[3px] w-[3px] h-28 bg-ink-500 rounded-r"/>
    </div>
  );
};

/* Tour controller with typewriter annotations */
const useTour = (nav, screen) => {
  const [running, setRunning] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const timerRef = React.useRef(null);

  React.useEffect(() => {
    if (!running) return;
    if (step >= TOUR.length) { setRunning(false); return; }
    const target = TOUR[step];
    if (screen !== target) nav(target);
    timerRef.current = setTimeout(() => setStep(s => s + 1), 3800);
    return () => clearTimeout(timerRef.current);
  }, [running, step]);

  const start = () => { setStep(0); setRunning(true); };
  const pause = () => { setRunning(false); clearTimeout(timerRef.current); };
  const stop  = () => { setRunning(false); setStep(0); clearTimeout(timerRef.current); };
  return { running, step, start, pause, stop };
};

/* Typewriter hook */
const useTypewriter = (text, speed = 18) => {
  const [shown, setShown] = React.useState('');
  React.useEffect(() => {
    setShown('');
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text]);
  return shown;
};

window.Phone = Phone;
window.useTour = useTour;
window.useTypewriter = useTypewriter;
