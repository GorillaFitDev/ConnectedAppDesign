/* Gorilla — Cloud & AI Architecture visualization
 * Single self-contained React app. Aesthetic shared with the membership walkthrough.
 * Purpose: communicate the architecture & build-out to CEO and stakeholders.
 * Posture: Be correct, be high-level, be visual. No premature commitment.
 */

/* ───── Icons (lucide-style, stroke-based) ───── */
const Icon = ({ children, size = 18, stroke = 1.7, className = '', ...rest }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none"
    stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
    {children}
  </svg>
);
const IPhone     = (p) => <Icon {...p}><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/></Icon>;
const IWatch     = (p) => <Icon {...p}><circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13.5 13.5"/><path d="M16.5 4.5 15 2H9L7.5 4.5M7.5 19.5 9 22h6l1.5-2.5"/></Icon>;
const IWeb       = (p) => <Icon {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/></Icon>;
const IGear      = (p) => <Icon {...p}><path d="M6 5v14M2 9v6M18 5v14M22 9v6M6 12h12"/></Icon>;
const IGlobe     = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></Icon>;
const ICloud     = (p) => <Icon {...p}><path d="M17 18a4 4 0 0 0 0-8 6 6 0 0 0-11.7 1.5A3.5 3.5 0 0 0 6.5 18z"/></Icon>;
const IShield    = (p) => <Icon {...p}><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/></Icon>;
const ICompute   = (p) => <Icon {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></Icon>;
const IDatabase  = (p) => <Icon {...p}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/></Icon>;
const IBolt      = (p) => <Icon {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor"/></Icon>;
const ISparkle   = (p) => <Icon {...p}><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></Icon>;
const IPlug      = (p) => <Icon {...p}><path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/></Icon>;
const IEye       = (p) => <Icon {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></Icon>;
const IScan      = (p) => <Icon {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></Icon>;
const IArrowR    = (p) => <Icon {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></Icon>;
const ICheck     = (p) => <Icon {...p}><polyline points="20 6 9 17 4 12"/></Icon>;
const ILock      = (p) => <Icon {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></Icon>;
const IPlay      = (p) => <Icon {...p}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></Icon>;
const IUsers     = (p) => <Icon {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></Icon>;
const IMessage   = (p) => <Icon {...p}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></Icon>;
const IBrain     = (p) => <Icon {...p}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44A2.5 2.5 0 0 1 4.5 16 2.5 2.5 0 0 1 2 13a2.5 2.5 0 0 1 .96-2 2.5 2.5 0 0 1 0-4 2.5 2.5 0 0 1 1-3 2.5 2.5 0 0 1 5.04-2zM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44A2.5 2.5 0 0 0 19.5 16 2.5 2.5 0 0 0 22 13a2.5 2.5 0 0 0-.96-2 2.5 2.5 0 0 0 0-4 2.5 2.5 0 0 0-1-3 2.5 2.5 0 0 0-5.04-2z"/></Icon>;
const ICamera    = (p) => <Icon {...p}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></Icon>;
const ICompass   = (p) => <Icon {...p}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.6"/></Icon>;
const IGit       = (p) => <Icon {...p}><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M6 8v8a2 2 0 0 0 2 2h2M18 8v2a4 4 0 0 1-4 4h-2"/></Icon>;

/* Cross-link to the app walkthrough — resolves at runtime so it works
 * both in local dev (paths under /prototypes/) and on the docs/ deploy
 * structure used by GitHub Pages (siblings: /walkthrough and /architecture).
 */
const WALKTHROUGH_HREF = (typeof location !== 'undefined' && location.pathname.includes('/prototypes/'))
  ? '../../../design/prototypes/membership-walkthrough/'
  : '../walkthrough/';

/* ───── Helper components ───── */
const Badge = ({ children, tone = 'accent', className = '', size = 10 }) => (
  <span className={`inline-flex items-center gap-1 border rounded-full px-2 py-0.5 font-bold uppercase tracking-wide ${className}`}
    style={{
      fontSize: size,
      color: `var(--${tone})`,
      borderColor: `color-mix(in srgb, var(--${tone}) 40%, transparent)`,
      backgroundColor: `color-mix(in srgb, var(--${tone}) 10%, transparent)`,
    }}>
    {children}
  </span>
);

const SectionKicker = ({ number, title, tone = 'accent' }) => (
  <div className="text-[12px] font-semibold flex items-center gap-2" style={{ color: `var(--${tone})` }}>
    {number && <span className="font-mono">{number}</span>}
    <span>{title}</span>
  </div>
);

const ServiceChip = ({ name, sub, tone = 'accent', tier, dim = false }) => (
  <div className={`rounded-xl border px-3 py-2 ${dim ? 'opacity-65' : ''}`}
    style={{
      borderColor: `color-mix(in srgb, var(--${tone}) 28%, transparent)`,
      background: `linear-gradient(180deg, color-mix(in srgb, var(--${tone}) 8%, transparent), color-mix(in srgb, var(--${tone}) 2%, transparent))`,
    }}>
    <div className="flex items-center justify-between gap-2">
      <div className="text-[12.5px] font-bold leading-tight" style={{ color: `var(--${tone})` }}>{name}</div>
      {tier && <span className="text-[8px] font-mono uppercase tracking-wider text-bone-100/45">{tier}</span>}
    </div>
    {sub && <div className="text-[11px] text-bone-100/65 mt-1 leading-snug">{sub}</div>}
  </div>
);

const LayerHeader = ({ title, summary, tone, icon, kicker }) => (
  <div className="flex items-start justify-between gap-4 flex-wrap">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl grid place-items-center"
        style={{ background: `color-mix(in srgb, var(--${tone}) 15%, transparent)`, color: `var(--${tone})` }}>
        {icon}
      </div>
      <div>
        {kicker && <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55">{kicker}</div>}
        <div className="font-display text-2xl leading-tight" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>{title}</div>
        {summary && <div className="text-[13px] text-bone-100/65 mt-1 max-w-2xl leading-relaxed">{summary}</div>}
      </div>
    </div>
  </div>
);

const FlowNode = ({ title, sub, tone = 'accent', icon, accent = false }) => (
  <div className={`rounded-2xl px-3 py-2.5 min-w-[120px] ${accent ? 'agent-glow' : ''}`}
    style={{
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: `color-mix(in srgb, var(--${tone}) ${accent ? 55 : 30}%, transparent)`,
      background: `linear-gradient(180deg, color-mix(in srgb, var(--${tone}) ${accent ? 18 : 10}%, transparent), color-mix(in srgb, var(--${tone}) 2%, transparent))`,
    }}>
    <div className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: `var(--${tone})` }}>
      {icon}<span className="truncate">{title}</span>
    </div>
    {sub && <div className="text-[10px] text-bone-100/65 mt-1 leading-tight">{sub}</div>}
  </div>
);

const FlowArrow = ({ label, tone = 'accent', dashed = true, direction = 'right', short = false }) => {
  const isUp = direction === 'up';
  const isDown = direction === 'down';
  const w = short ? 36 : 72;
  return (
    <div className="flex flex-col items-center justify-center min-w-[40px]">
      {label && <div className="text-[9px] font-mono uppercase tracking-wider mb-0.5 text-center" style={{ color: `var(--${tone})` }}>{label}</div>}
      <svg width={isUp||isDown ? 20 : w} height={isUp||isDown ? 36 : 16} viewBox={isUp||isDown ? '0 0 20 36' : `0 0 ${w} 16`}>
        {isDown && (
          <g stroke={`var(--${tone})`} strokeWidth="1.5" fill="none" className={dashed ? 'flow-dash' : ''} strokeLinecap="round">
            <line x1="10" y1="0" x2="10" y2="28"/>
            <polyline points="5 26 10 32 15 26"/>
          </g>
        )}
        {isUp && (
          <g stroke={`var(--${tone})`} strokeWidth="1.5" fill="none" className={dashed ? 'flow-dash' : ''} strokeLinecap="round">
            <line x1="10" y1="36" x2="10" y2="8"/>
            <polyline points="5 10 10 4 15 10"/>
          </g>
        )}
        {!isUp && !isDown && (
          <g stroke={`var(--${tone})`} strokeWidth="1.5" fill="none" className={dashed ? 'flow-dash' : ''} strokeLinecap="round">
            <line x1="0" y1="8" x2={w-8} y2="8"/>
            <polyline points={`${w-12} 4 ${w} 8 ${w-12} 12`}/>
          </g>
        )}
      </svg>
    </div>
  );
};

/* ───── Wordmark ───── */
const Wordmark = () => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="w-10 h-10 rounded-xl grid place-items-center bg-bone-100 text-ink-900">
      <ISparkle size={20}/>
    </div>
    <div className="flex flex-col leading-none">
      <div className="font-display text-xl" style={{ fontVariationSettings: '"opsz" 24, "wght" 700' }}>Gorilla</div>
      <div className="text-[10px] text-bone-100/55 mt-1">Cloud & AI Architecture</div>
    </div>
  </div>
);

/* ───── Sections ───── */

const TopNav = () => (
  <div className="sticky top-0 z-50 bg-ink-900/85 backdrop-blur border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <Wordmark/>
      <nav className="hidden md:flex items-center gap-5 text-[12px] font-medium text-bone-100/70">
        <a href="#system" className="hover:text-bone-100">System map</a>
        <a href="#layers" className="hover:text-bone-100">Layers</a>
        <a href="#ai" className="hover:text-bone-100 inline-flex items-center gap-1"><ISparkle size={11} className="text-accent"/>AI</a>
        <a href="#flows" className="hover:text-bone-100">Flows</a>
        <a href="#stages" className="hover:text-bone-100">Crawl · Walk · Run</a>
        <a href="#guardrails" className="hover:text-bone-100">Guardrails</a>
      </nav>
      <a href={WALKTHROUGH_HREF} className="text-[11px] text-bone-100/55 font-mono hidden md:inline">← back to app walkthrough</a>
    </div>
  </div>
);

/* ───── System Map: the canonical diagram ───── */
const SystemMap = () => {
  return (
    <section id="system" className="relative py-20 border-b border-white/5 bg-ink-900/30">
      <div className="absolute inset-0 hero-glow opacity-30"/>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-end mb-10">
          <div>
            <SectionKicker number="01" title="The canonical system map"/>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
              How a tap on the<br/><span className="text-accent">phone reaches</span> a cloud.
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            One opinionated picture. Every layer named, color-coded, and connected. Detail comes in the sections below.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-ink-900/40 p-6 md:p-8 space-y-3">
          {/* Layer 1 — Clients */}
          <div className="layer-card-green rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2"><IPhone size={16} className="text-accent"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Clients</span></div>
              <span className="text-[10px] font-mono text-accent">USER SURFACES</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <ServiceChip tone="accent" name="iOS · SwiftUI"      sub="Core ML pose · APNs"      tier="native"/>
              <ServiceChip tone="accent" name="Android · Compose"  sub="TFLite pose · FCM"         tier="native"/>
              <ServiceChip tone="accent" name="watchOS / Wear OS"  sub="HR · haptic Agent cues"   tier="wearable"/>
              <ServiceChip tone="accent" name="Web · Next.js"      sub="Marketing · admin portal"  tier="web"/>
              <ServiceChip tone="accent" name="Smart Bow / Bells"  sub="BLE → phone → IoT Core"    tier="device"/>
            </div>
          </div>
          <FlowArrow direction="down" tone="accent" label="HTTPS · WSS · MQTT"/>

          {/* Layer 2 — Edge */}
          <div className="layer-card-ice rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2"><IGlobe size={16} className="text-ice"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Edge &amp; API</span></div>
              <span className="text-[10px] font-mono text-ice">FRONT DOOR</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              <ServiceChip tone="ice" name="Route 53"       sub="DNS · health · failover"/>
              <ServiceChip tone="ice" name="CloudFront"     sub="CDN · VOD · static"/>
              <ServiceChip tone="ice" name="AWS WAF"        sub="OWASP · bot rules"/>
              <ServiceChip tone="ice" name="AWS Shield"     sub="DDoS protection"/>
              <ServiceChip tone="ice" name="API Gateway · REST"  sub="OpenAPI · JWT · throttle"/>
              <ServiceChip tone="ice" name="API Gateway · WebSocket" sub="Class · Agent · feed"/>
            </div>
          </div>
          <FlowArrow direction="down" tone="ice" label="Signed JWT · Routing"/>

          {/* Layer 3 — Compute */}
          <div className="layer-card-green rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2"><ICompute size={16} className="text-accent"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Application services</span></div>
              <span className="text-[10px] font-mono text-accent">SERVERLESS-FIRST · MODULAR MONOLITH</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              <ServiceChip tone="accent" name="Amazon Cognito"     sub="Users · OIDC · MFA"/>
              <ServiceChip tone="accent" name="AWS Lambda"         sub="Stateless APIs · webhooks"/>
              <ServiceChip tone="accent" name="ECS Fargate"        sub="Agent broker · ingest · long-lived"/>
              <ServiceChip tone="accent" name="Step Functions"     sub="Billing · onboarding · programs"/>
              <ServiceChip tone="accent" name="EventBridge"        sub="Domain events · decoupling"/>
              <ServiceChip tone="accent" name="SQS · SNS"          sub="Queues · push fan-out"/>
            </div>
          </div>

          {/* Split layer — Real-time + AI */}
          <div className="grid lg:grid-cols-2 gap-3 items-stretch">
            <div className="flex flex-col">
              <FlowArrow direction="down" tone="coral" label="Live media · device telemetry"/>
              <div className="layer-card-coral rounded-2xl p-4 flex-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2"><IBolt size={16} className="text-coral"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Real-time &amp; streaming</span></div>
                  <span className="text-[10px] font-mono text-coral">LIVE CLASSES · GEAR · EVENTS</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <ServiceChip tone="coral" name="Amazon IVS"        sub="Live ingest · sub-3s player · auto-VOD"/>
                  <ServiceChip tone="coral" name="MediaConvert"      sub="VOD transcode · ABR · captions"/>
                  <ServiceChip tone="coral" name="AWS IoT Core"      sub="MQTT · device shadows"/>
                  <ServiceChip tone="coral" name="Kinesis Streams"   sub="Session events · pose summaries"/>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <FlowArrow direction="down" tone="accent" label="Agent reasoning · curation"/>
              <div className="layer-card-green rounded-2xl p-4 flex-1 agent-glow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2"><ISparkle size={16} className="text-accent"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>AI · Gorilla Agent brain</span></div>
                  <span className="text-[10px] font-mono text-accent">CLOUD-SIDE INTELLIGENCE</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <ServiceChip tone="accent" name="Bedrock · Claude"        sub="Agent reasoning · NL coaching"/>
                  <ServiceChip tone="accent" name="Bedrock Agents + KB"     sub="Tool-using · grounded in your content"/>
                  <ServiceChip tone="accent" name="Bedrock Guardrails"      sub="Safety · medical filter · brand voice"/>
                  <ServiceChip tone="accent" name="Amazon Personalize"      sub="Class · gang · program curation"/>
                  <ServiceChip tone="accent" name="Amazon SageMaker"        sub="Custom models · drift · pattern grading" tier="walk+"/>
                  <ServiceChip tone="accent" name="On-device · Core ML/TFLite" sub="Pose detection · NEVER leaves device"/>
                </div>
              </div>
            </div>
          </div>

          <FlowArrow direction="down" tone="warm" label="Persistent state · analytics lake"/>

          {/* Layer 4 — Data */}
          <div className="layer-card-warm rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2"><IDatabase size={16} className="text-warm"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Data</span></div>
              <span className="text-[10px] font-mono text-warm">HOT · WARM · COLD</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              <ServiceChip tone="warm" name="DynamoDB"        sub="Sessions · feed · leaderboard · 1-digit ms"/>
              <ServiceChip tone="warm" name="DDB Streams"     sub="CDC into pipelines"/>
              <ServiceChip tone="warm" name="Aurora SLS v2 (PG)" sub="Billing · entitlements · admin"/>
              <ServiceChip tone="warm" name="ElastiCache · Redis" sub="Hot counters · agent context cache"/>
              <ServiceChip tone="warm" name="OpenSearch"      sub="Content · filters · trainer/muscle"/>
              <ServiceChip tone="warm" name="Amazon S3"       sub="VOD · attachments · lake"/>
              <ServiceChip tone="warm" name="Glue + Athena"   sub="BI lake · QuickSight" tier="walk+"/>
            </div>
          </div>

          {/* Cross-cutting — Integrations & Observability */}
          <div className="grid lg:grid-cols-2 gap-3 mt-2">
            <div className="layer-card-orchid rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2"><IPlug size={16} className="text-orchid"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Integrations</span></div>
                <span className="text-[10px] font-mono text-orchid">BEST-OF-BREED, NOT BUILT</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ServiceChip tone="orchid" name="Stripe"             sub="Subs · checkout · webhooks"/>
                <ServiceChip tone="orchid" name="Shopify"            sub="Hardware → membership attribution"/>
                <ServiceChip tone="orchid" name="APNs · FCM"         sub="via Amazon Pinpoint"/>
                <ServiceChip tone="orchid" name="Sendbird / Stream"  sub="Group chat fabric (TBD)" tier="walk+"/>
              </div>
            </div>
            <div className="layer-card-bone rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2"><IEye size={16} className="text-bone-100/80"/><span className="font-display text-base" style={{ fontVariationSettings:'"opsz" 24,"wght" 700' }}>Observability &amp; security</span></div>
                <span className="text-[10px] font-mono text-bone-100/55">CROSS-CUTTING</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ServiceChip tone="bone" name="CloudWatch · X-Ray"  sub="Logs · metrics · traces · RUM"/>
                <ServiceChip tone="bone" name="GuardDuty · Sec Hub" sub="Threat detection"/>
                <ServiceChip tone="bone" name="KMS · Secrets Mgr"   sub="CMK · rotation"/>
                <ServiceChip tone="bone" name="CloudTrail"          sub="Audit · admin override log"/>
              </div>
            </div>
          </div>
        </div>

        {/* Map legend */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-bone-100/55">
          <span className="font-mono uppercase tracking-wider">Legend</span>
          {[
            { tone:'accent', l:'AI · Clients · Compute' },
            { tone:'ice',    l:'Edge' },
            { tone:'coral',  l:'Real-time' },
            { tone:'warm',   l:'Data' },
            { tone:'orchid', l:'Integrations' },
            { tone:'bone',   l:'Observability' },
          ].map((g,i)=>(
            <div key={i} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background:`var(--${g.tone})`, opacity: g.tone==='bone' ? 0.6 : 1 }}/>
              <span>{g.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── AI Architecture — the heart ───── */
const AIArchitecture = () => (
  <section id="ai" className="relative py-20 border-b border-white/5">
    <div className="absolute inset-0 hero-glow opacity-40"/>
    <div className="relative max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
        <div>
          <SectionKicker number="02" title="AI architecture · the heart"/>
          <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
            Pose on the device.<br/><span className="text-accent">Reasoning in Bedrock.</span>
          </h2>
        </div>
        <p className="text-base text-bone-100/70 leading-relaxed">
          Two-tier AI: high-frequency, latency-critical inference runs locally on the user's phone and watch — raw video never crosses the wire. The Agent's reasoning, curation, and content generation run on AWS Bedrock with grounded knowledge of the user, their gang, and the catalog.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_60px_1fr] gap-3 items-stretch">
        {/* On-device column */}
        <div className="rounded-3xl border border-accent/30 bg-accent/[0.05] p-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/15 blur-3xl rounded-full pointer-events-none"/>
          <div className="relative">
            <Badge tone="accent" size={11}><IPhone size={11}/> ON-DEVICE</Badge>
            <h3 className="font-display-tight text-3xl mt-3 leading-[1]">Privacy &amp; speed.<br/>Locally inferred.</h3>
            <p className="text-[13px] text-bone-100/70 mt-3 leading-relaxed">
              Every camera frame, every BLE reading from Bow / Bells is processed where it's captured. The model is small, mobile-tuned, and ships with the app.
            </p>
            <div className="mt-5 space-y-2">
              <ServiceChip tone="accent" name="Pose detection · 17 keypoints" sub="MediaPipe BlazePose · Core ML · TFLite GPU/NPU"/>
              <ServiceChip tone="accent" name="Form score · ROM · tempo" sub="Joint-angle features → small on-device classifier per pattern"/>
              <ServiceChip tone="accent" name="AI rep counting" sub="Peak detection on smoothed joint trajectory"/>
              <ServiceChip tone="accent" name="Drift / safety cues" sub="Trigger on threshold; latency budget < 80 ms"/>
              <ServiceChip tone="accent" name="Watch HR + haptic fusion" sub="Sensors + class plan → haptic taps for cues / set complete"/>
            </div>
            <div className="mt-5 rounded-2xl bg-ink-900/60 border border-accent/30 p-3">
              <div className="text-[10px] font-mono uppercase tracking-wider text-accent">What crosses the wire</div>
              <div className="text-[12px] text-bone-100/85 mt-1.5 leading-relaxed">
                Only <b>summary metrics</b> — form score per set, rep counts, ROM percentile, tempo, anonymized drift events.
                <br/><span className="text-bone-100/55">Never: raw frames, raw video, raw pose coordinates.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 text-center leading-tight">summary<br/>metrics<br/>over WSS</div>
          <svg width="40" height="160" viewBox="0 0 40 160">
            <g stroke="var(--accent)" strokeWidth="1.5" fill="none" className="flow-dash" strokeLinecap="round">
              <line x1="20" y1="0" x2="20" y2="148"/>
              <polyline points="14 138 20 152 26 138"/>
              <polyline points="14 8 20 0 26 8" transform="translate(0 0)"/>
              <line x1="20" y1="0" x2="20" y2="148" transform="translate(0 0)" opacity="0"/>
            </g>
            <g stroke="var(--accent)" strokeWidth="1.5" fill="none" className="flow-dash" strokeLinecap="round" transform="rotate(180 20 80)">
              <line x1="20" y1="0" x2="20" y2="148" opacity="0"/>
            </g>
          </svg>
          <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 text-center leading-tight">coaching<br/>cues<br/>back</div>
        </div>

        {/* Cloud column */}
        <div className="rounded-3xl border border-accent/30 bg-accent/[0.05] p-6 relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-accent/15 blur-3xl rounded-full pointer-events-none"/>
          <div className="relative">
            <Badge tone="accent" size={11}><ICloud size={11}/> CLOUD-SIDE</Badge>
            <h3 className="font-display-tight text-3xl mt-3 leading-[1]">Deep reasoning.<br/>Grounded curation.</h3>
            <p className="text-[13px] text-bone-100/70 mt-3 leading-relaxed">
              The Agent's "thinking" — multi-turn reasoning, gang matchmaking, session read-outs, proactive nudges. Bedrock is the LLM substrate; Personalize and SageMaker shape the inputs.
            </p>
            <div className="mt-5 space-y-2">
              <ServiceChip tone="accent" name="Bedrock · Claude (Sonnet/Opus)" sub="Natural-language coaching · session read-outs · ad-hoc Q&A"/>
              <ServiceChip tone="accent" name="Bedrock Agents + Knowledge Bases" sub="Tool-using agent; grounded in catalog, programs, your sessions"/>
              <ServiceChip tone="accent" name="Bedrock Guardrails" sub="Block medical advice · keep brand voice · PII redaction"/>
              <ServiceChip tone="accent" name="Amazon Personalize" sub="Class &amp; program recs · gang-match candidate generation"/>
              <ServiceChip tone="accent" name="Amazon SageMaker" sub="Custom: drift detection, trend models, churn risk" tier="walk+"/>
              <ServiceChip tone="accent" name="Pinpoint + Personalize" sub="Decision engine: when to ping the watch / push"/>
            </div>
            <div className="mt-5 rounded-2xl bg-ink-900/60 border border-accent/30 p-3">
              <div className="text-[10px] font-mono uppercase tracking-wider text-accent">What the cloud Agent uses as inputs</div>
              <div className="text-[12px] text-bone-100/85 mt-1.5 leading-relaxed">
                Summary metrics · class plan · your history · gang availability · catalog content. Plus a system prompt that says: <i>"You're a calm, technique-first coach. Defer to humans on injury."</i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI principles strip */}
      <div className="mt-6 grid md:grid-cols-3 gap-3">
        {[
          { i:<ILock size={14}/>,    t:'Privacy is a feature',   s:'Pose &amp; raw camera frames are local-only. The cloud sees aggregate, not pixels.' },
          { i:<IBolt size={14}/>,    t:'Speed budget < 80 ms',   s:'Mid-rep cues need to land in the same rep. We design every loop to the budget.' },
          { i:<ICompass size={14}/>, t:'Grounded, not guessing', s:'Bedrock Agents read from Knowledge Bases of your content + your history. No free-floating LLM.' },
        ].map((p,i)=>(
          <div key={i} className="rounded-2xl soft-card p-4">
            <div className="flex items-center gap-2 text-accent text-[11px] font-bold uppercase tracking-wide">{p.i}{p.t}</div>
            <div className="text-[13px] text-bone-100/75 mt-2 leading-relaxed" dangerouslySetInnerHTML={{__html: p.s}}/>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ───── Layers detail ───── */
const LayersDetail = () => {
  const layers = [
    {
      tone:'accent', icon:<IPhone size={18}/>, kicker:'01', title:'Clients & devices',
      summary:'Native mobile is the default per spec §9.4 — best path to camera, BLE, wearable, and store rankings. Web for marketing and admin.',
      services:[
        { name:'iOS · Swift / SwiftUI',     sub:'Core ML pose inference; Apple Watch app via WatchKit. APNs for push.' },
        { name:'Android · Kotlin / Compose', sub:'TFLite (GPU/NPU delegates); Wear OS companion. FCM for push.' },
        { name:'Web (member + admin)',       sub:'Next.js on Vercel or AWS Amplify; SEO content hub; admin portal.' },
        { name:'Wearable apps',              sub:'In v1 plan (per spec). Heart rate, set-complete haptics, Agent cues.' },
        { name:'Smart Bow / Bells',          sub:'BLE → phone → IoT Core. Phone is the bridge; gear never goes direct.' },
      ],
      decisions: [
        'Native > hybrid for v1 — camera, BLE, wearable, store ASO all favor it.',
        'On-device ML SDKs ship inside the app bundle; updateable via OTA when needed.',
      ],
    },
    {
      tone:'ice', icon:<IGlobe size={18}/>, kicker:'02', title:'Edge & API',
      summary:'How traffic enters the platform. Two API styles run in parallel: REST for shape and idempotency, WebSocket for everything live.',
      services:[
        { name:'Amazon CloudFront',           sub:'Global CDN — VOD HLS, static, image variants. Edge cache lifecycles per content type.' },
        { name:'AWS WAF + Shield Standard',   sub:'OWASP managed rules, bot mitigation, account-takeover protection.' },
        { name:'Amazon Route 53',             sub:'DNS, health checks, multi-region failover when we land in "run".' },
        { name:'API Gateway · REST',          sub:'OpenAPI-defined; Cognito JWT authorizer; per-route throttling and usage plans.' },
        { name:'API Gateway · WebSocket',     sub:'Bidirectional sockets for live class, agent stream, gang presence, leaderboard.' },
        { name:'AppSync (option, walk+)',     sub:'GraphQL with real-time subs — strong fit for community feed if REST becomes a bottleneck.' },
      ],
      decisions: [
        'REST + OpenAPI baseline per §9.1. GraphQL is a deferred option, not v1.',
        'WebSockets via API Gateway in v1; can graduate to a dedicated Fargate broker if connection density requires it.',
      ],
    },
    {
      tone:'accent', icon:<ICompute size={18}/>, kicker:'03', title:'Application services',
      summary:'Modular monolith inside an event-driven shell. Most services are Lambda for v1; the few that need persistence or sockets run on Fargate.',
      services:[
        { name:'Amazon Cognito',          sub:'User pools, social federation, MFA, hosted UI fallback.' },
        { name:'AWS Lambda',              sub:'REST handlers, webhook receivers, light orchestration. Cold-start budget < 250 ms.' },
        { name:'ECS Fargate',             sub:'Agent message broker, IoT ingest workers, leaderboard reducer, long-lived sockets.' },
        { name:'AWS Step Functions',      sub:'Onboarding flow, Stripe reconciliation, program graduation, content publish pipeline.' },
        { name:'Amazon EventBridge',      sub:'Domain event bus — subscription.created, workout.completed, agent.cue.fired, etc.' },
        { name:'SQS + SNS',               sub:'Queues for async work, SNS for push fan-out into APNs/FCM (via Pinpoint).' },
      ],
      decisions: [
        'Modular monolith per §9.1 ADR-0001. Service decomposition is an option for later, not a v1 cost.',
        'Event-driven for cross-domain side-effects; RPC inside a domain.',
      ],
    },
    {
      tone:'warm', icon:<IDatabase size={18}/>, kicker:'04', title:'Data',
      summary:'Pick the right store per access pattern. Not everything is a row in Postgres.',
      services:[
        { name:'Amazon DynamoDB',         sub:'Session logs, social feed, leaderboard, device events. Single-digit ms reads at scale.' },
        { name:'DynamoDB Streams',        sub:'CDC into Lambda → Personalize, OpenSearch, S3 lake.' },
        { name:'Aurora Serverless v2 (Postgres)', sub:'Billing, entitlements, admin tables, audit log. Relational integrity matters here.' },
        { name:'Amazon ElastiCache (Redis)',     sub:'Hot leaderboard counters, presence, Agent context cache (last N events per user).' },
        { name:'Amazon OpenSearch',       sub:'Content catalog search and filters (per §5.7 — search is a launch requirement, not a nice-to-have).' },
        { name:'Amazon S3',               sub:'Video VOD masters + ABR variants, PDF attachments, ML data lake bronze layer.' },
        { name:'Glue + Athena + QuickSight (walk+)', sub:'Lake metadata, ad-hoc queries, BI dashboards for the admin portal.' },
      ],
      decisions: [
        'DynamoDB is the workhorse — chosen for predictable cost and zero-ops scale at our hot paths.',
        'Aurora SLS v2 scales to zero on dev/staging — keeps non-prod cost negligible.',
      ],
    },
    {
      tone:'coral', icon:<IBolt size={18}/>, kicker:'05', title:'Real-time & streaming',
      summary:'Live classes are managed by IVS — no custom media pipeline in v1. Device telemetry flows through IoT Core; pose summaries flow over WebSockets.',
      services:[
        { name:'Amazon IVS',              sub:'Coach streams in via RTMPS; viewers play at sub-3 s latency (or sub-300 ms with low-latency channels). Auto-record to S3.' },
        { name:'AWS Elemental MediaConvert', sub:'VOD encoding ladder, captions, thumbnails. Triggered on S3 upload via EventBridge.' },
        { name:'AWS IoT Core',            sub:'MQTT for Smart Bow / Bells telemetry from the phone bridge. Device shadows for connection state.' },
        { name:'Amazon Kinesis Data Streams', sub:'Pose-summary stream + device event stream. Fanout to Lambda / SageMaker / S3.' },
        { name:'Kinesis Data Firehose',   sub:'Buffered delivery to S3 lake and OpenSearch.' },
      ],
      decisions: [
        'IVS over a custom MediaLive pipeline for v1 — faster to ship, lower ops, scales to plenty of viewers.',
        'IoT Core is the right ingest even though gear pairs via BLE — the phone bridges BLE to MQTT.',
      ],
    },
    {
      tone:'accent', icon:<ISparkle size={18}/>, kicker:'06', title:'AI · Gorilla Agent',
      summary:'See "AI architecture" above for the on-device / cloud split. This is the inventory of services that make the Agent the Agent.',
      services:[
        { name:'AWS Bedrock — Claude',          sub:'Foundation-model API; primary LLM for the Agent. Multi-model swap-in is one line of config.' },
        { name:'Bedrock Agents + Knowledge Bases', sub:'Tool-using agent grounded in your catalog, programs, and user session history.' },
        { name:'Bedrock Guardrails',            sub:'Refuse medical advice, hold brand voice, redact PII at the boundary.' },
        { name:'Amazon Personalize',            sub:'User-item recommendations: classes, programs, gang-match candidate generation.' },
        { name:'Amazon SageMaker (walk+)',      sub:'Custom models for form drift detection, churn risk, per-pattern grading.' },
        { name:'On-device ML SDKs',             sub:'Core ML (iOS), TFLite + NNAPI (Android), MediaPipe BlazePose. Ships with the app.' },
      ],
      decisions: [
        'Bedrock over self-hosted LLM — privacy-by-region, no model ops, Claude works today.',
        'On-device pose first; SageMaker stays a "walk+" investment once we have data to train on.',
      ],
    },
    {
      tone:'orchid', icon:<IPlug size={18}/>, kicker:'07', title:'Integrations',
      summary:'Lean on best-of-breed. Build only where we can be uniquely better.',
      services:[
        { name:'Stripe',                  sub:'Subscriptions, checkout, customer portal, webhooks. PCI scope minimization (§9.2).' },
        { name:'Shopify',                 sub:'Hardware purchase → membership attribution via order-paid webhook (per §5.11).' },
        { name:'Amazon Pinpoint',         sub:'Single fabric for APNs + FCM + email + SMS with per-channel preferences.' },
        { name:'Group chat (TBD walk+)',  sub:'Sendbird / Stream / GetStream — evaluate vs. building on WebSocket API + Dynamo.' },
        { name:'Partner API (walk+)',     sub:'OAuth or API-key auth, OpenAPI-versioned (per §5.11).' },
      ],
      decisions: [
        'Stripe-hosted checkout for v1 — keeps PCI scope minimal.',
        'Build the partner API on top of the same Cognito + API Gateway stack with scoped tokens.',
      ],
    },
    {
      tone:'bone', icon:<IEye size={18}/>, kicker:'08', title:'Observability & security',
      summary:'See it, alert on it, lock it down. Cross-cuts every layer above.',
      services:[
        { name:'CloudWatch + X-Ray',      sub:'Logs, metrics, distributed traces. Custom dashboards for video QoS and Agent latency.' },
        { name:'GuardDuty + Security Hub',sub:'Continuous threat detection, posture management.' },
        { name:'KMS + Secrets Manager',   sub:'Customer-managed keys per environment; secrets rotation on a schedule.' },
        { name:'CloudTrail',              sub:'Every API call logged. Admin override audit trail goes here.' },
        { name:'AWS Backup',              sub:'Cross-service backups; tested restores quarterly (per §9.2 DR).' },
        { name:'Sentry / Datadog RUM',    sub:'Real user monitoring on mobile & web for end-to-end app QoS.' },
      ],
      decisions: [
        'SOC 2 readiness path documented from day one; the artifacts come as we grow.',
        'GDPR/CCPA data-export + delete are first-class APIs, not a back-office bolt-on.',
      ],
    },
  ];
  return (
    <section id="layers" className="relative py-20 border-b border-white/5 bg-ink-900/30">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
          <div>
            <SectionKicker number="03" title="Layer by layer"/>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
              Every layer.<br/><span className="text-accent">Every service.</span>
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            For each layer in the canonical map: what we picked, why, and the trade-offs we made. Concise on purpose. Each one is one ADR away from a deeper write-up.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {layers.map((l, i) => (
            <div key={i} className={`layer-card-${l.tone === 'accent' ? 'green' : l.tone === 'bone' ? 'bone' : l.tone} rounded-3xl p-5 md:p-6`}>
              <LayerHeader title={l.title} kicker={l.kicker} tone={l.tone} icon={l.icon} summary={l.summary}/>
              <div className="mt-5 space-y-2">
                {l.services.map((s,j)=><ServiceChip key={j} tone={l.tone} name={s.name} sub={s.sub} tier={s.tier}/>)}
              </div>
              <div className="mt-5 rounded-2xl bg-ink-900/40 border border-white/5 p-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 mb-1.5">Decisions</div>
                <ul className="space-y-1.5">
                  {l.decisions.map((d,k)=>(
                    <li key={k} className="text-[12px] text-bone-100/80 leading-relaxed flex items-start gap-2">
                      <ICheck size={11} className="mt-1 shrink-0" style={{ color:`var(--${l.tone})` }}/>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Data flows ───── */
const FlowRow = ({ steps }) => (
  <div className="flex items-stretch gap-1 overflow-x-auto pb-2 scroll-hide">
    {steps.map((s,i) => (
      <React.Fragment key={i}>
        <FlowNode title={s.t} sub={s.s} tone={s.tone || 'accent'} icon={s.i} accent={s.accent}/>
        {i < steps.length - 1 && <FlowArrow label={s.via} tone={s.via_tone || 'accent'} short/>}
      </React.Fragment>
    ))}
  </div>
);

const DataFlows = () => {
  const flows = [
    {
      kicker:'FLOW · A',
      tone:'coral',
      title:'Live class · Form Vision · Agent whisper',
      blurb:'The marquee loop from the walkthrough. Coach streams in, viewers play at low latency, every viewer\'s camera analyzes their own form locally, and the Agent whispers coaching back.',
      lanes:[
        {
          label:'Coach → viewer media',
          steps:[
            { t:'Coach studio',       s:'OBS / native camera', i:<ICamera size={11}/>, tone:'coral', via:'RTMPS', via_tone:'coral' },
            { t:'IVS ingest',         s:'Live channel',         i:<IBolt size={11}/>,  tone:'coral', via:'HLS · sub-3s', via_tone:'coral' },
            { t:'CloudFront',         s:'Global distribution',  i:<IGlobe size={11}/>, tone:'ice',   via:'HLS', via_tone:'ice' },
            { t:'Viewer player',      s:'iOS · Android · TV',   i:<IPhone size={11}/>, tone:'accent' },
          ],
        },
        {
          label:'Viewer device → Agent → viewer',
          steps:[
            { t:'Camera frame',       s:'Local only',           i:<ICamera size={11}/>, tone:'accent', via:'on-device', via_tone:'accent' },
            { t:'Pose model',         s:'Core ML / TFLite',     i:<IScan size={11}/>,   tone:'accent', accent:true, via:'summary metrics', via_tone:'accent' },
            { t:'WebSocket',          s:'API Gateway WSS',      i:<IBolt size={11}/>,   tone:'ice',    via:'JSON', via_tone:'ice' },
            { t:'Agent broker',       s:'Fargate',              i:<ICompute size={11}/>,tone:'accent', via:'context · history', via_tone:'accent' },
            { t:'Bedrock · Claude',   s:'Cue generation',       i:<ISparkle size={11}/>,tone:'accent', accent:true, via:'cue', via_tone:'accent' },
            { t:'Push to viewer',     s:'WSS · haptic',         i:<IPhone size={11}/>,  tone:'accent' },
          ],
        },
        {
          label:'Class room state',
          steps:[
            { t:'Viewer events',      s:'rep · HR · score',     i:<IBolt size={11}/>,   tone:'warm', via:'WSS', via_tone:'warm' },
            { t:'Redis room',         s:'ElastiCache',          i:<IDatabase size={11}/>,tone:'warm', via:'pub/sub', via_tone:'warm' },
            { t:'Leaderboard',        s:'Sorted set',           i:<IDatabase size={11}/>,tone:'warm', via:'fanout', via_tone:'warm' },
            { t:'All viewers',        s:'WSS broadcast',        i:<IUsers size={11}/>,  tone:'accent' },
          ],
        },
      ],
    },
    {
      kicker:'FLOW · B',
      tone:'orchid',
      title:'Community feed · gang invite · Agent suggestion',
      blurb:'A post becomes a feed update for friends, an Agent decides if any gang members\' goals overlap, and a watch alert lands at the right moment.',
      lanes:[
        {
          label:'Post & fan-out',
          steps:[
            { t:'User posts',         s:'Phone',                i:<IPhone size={11}/>,  tone:'accent', via:'POST', via_tone:'ice' },
            { t:'API Gateway',        s:'REST',                 i:<IGlobe size={11}/>,  tone:'ice',    via:'invoke', via_tone:'ice' },
            { t:'Lambda',             s:'Validate · persist',   i:<ICompute size={11}/>,tone:'accent', via:'write', via_tone:'warm' },
            { t:'DynamoDB',           s:'posts table',          i:<IDatabase size={11}/>,tone:'warm',   via:'CDC', via_tone:'warm' },
            { t:'DDB Streams',        s:'',                     i:<IBolt size={11}/>,    tone:'warm',   via:'fan-out', via_tone:'orchid' },
            { t:'Pinpoint',           s:'APNs · FCM',           i:<IMessage size={11}/>, tone:'orchid', via:'push', via_tone:'orchid' },
            { t:'Friends',            s:'Notification',         i:<IUsers size={11}/>,   tone:'accent' },
          ],
        },
        {
          label:'Agent gang matchmaker (scheduled or event-driven)',
          steps:[
            { t:'EventBridge tick',   s:'5-min cadence',        i:<IBolt size={11}/>,    tone:'accent', via:'invoke', via_tone:'accent' },
            { t:'Lambda · matcher',   s:'Read recent activity', i:<ICompute size={11}/>, tone:'accent', via:'context', via_tone:'accent' },
            { t:'Bedrock Agent',      s:'KB: catalog + history',i:<ISparkle size={11}/>, tone:'accent', accent:true, via:'suggestion', via_tone:'accent' },
            { t:'Pinpoint engine',    s:'Best channel · time',  i:<IMessage size={11}/>, tone:'orchid', via:'send', via_tone:'orchid' },
            { t:'Watch / phone',      s:'Surface the cue',      i:<IWatch size={11}/>,   tone:'accent' },
          ],
        },
      ],
    },
    {
      kicker:'FLOW · C',
      tone:'warm',
      title:'On-demand class · resume · personalize',
      blurb:'The everyday path. Video is cached at the edge; what the user did flows back into the recommendation engine the moment it lands.',
      lanes:[
        {
          label:'Playback',
          steps:[
            { t:'User taps Play',     s:'Phone',                i:<IPhone size={11}/>,  tone:'accent', via:'GET', via_tone:'ice' },
            { t:'CloudFront edge',    s:'Cached HLS',           i:<IGlobe size={11}/>,  tone:'ice',    via:'origin-pull on miss', via_tone:'ice' },
            { t:'S3 VOD',             s:'ABR ladder',           i:<IDatabase size={11}/>,tone:'warm',   via:'segments', via_tone:'ice' },
            { t:'Player',             s:'Plays · tracks resume',i:<IPlay size={11}/>,   tone:'accent' },
          ],
        },
        {
          label:'Resume + completion learning',
          steps:[
            { t:'Resume ping',        s:'Every 10s',            i:<IBolt size={11}/>,   tone:'warm',   via:'PUT', via_tone:'ice' },
            { t:'API Gateway',        s:'REST',                 i:<IGlobe size={11}/>,  tone:'ice',    via:'invoke', via_tone:'ice' },
            { t:'Lambda',             s:'Write through',        i:<ICompute size={11}/>,tone:'accent', via:'upsert', via_tone:'warm' },
            { t:'DynamoDB',           s:'progress',             i:<IDatabase size={11}/>,tone:'warm',   via:'CDC', via_tone:'warm' },
            { t:'Kinesis',            s:'activity stream',      i:<IBolt size={11}/>,   tone:'coral',  via:'ingest', via_tone:'coral' },
            { t:'Personalize',        s:'Real-time events',     i:<ISparkle size={11}/>,tone:'accent', accent:true, via:'updated recs', via_tone:'accent' },
            { t:'Next home load',     s:'Picked-for-you',       i:<IPhone size={11}/>,  tone:'accent' },
          ],
        },
      ],
    },
  ];

  return (
    <section id="flows" className="relative py-20 border-b border-white/5">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
          <div>
            <SectionKicker number="04" title="Data flows · how it actually moves"/>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
              Three journeys.<br/><span className="text-accent">One platform.</span>
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            Each flow is read left-to-right; lanes inside a flow are separate concurrent loops. Dashed arrows = data in motion.
          </p>
        </div>

        <div className="space-y-6">
          {flows.map((f,i) => (
            <div key={i} className="rounded-3xl border border-white/10 bg-ink-900/40 p-5 md:p-6">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color:`var(--${f.tone})` }}>{f.kicker}</div>
                  <div className="font-display text-2xl mt-1" style={{ fontVariationSettings: '"opsz" 32, "wght" 700' }}>{f.title}</div>
                </div>
                <p className="text-[13px] text-bone-100/70 max-w-2xl leading-relaxed">{f.blurb}</p>
              </div>
              <div className="space-y-4">
                {f.lanes.map((lane, j) => (
                  <div key={j}>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 mb-2">{lane.label}</div>
                    <FlowRow steps={lane.steps}/>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Crawl · Walk · Run ───── */
const CrawlWalkRun = () => {
  const stages = [
    {
      label:'CRAWL',
      tone:'accent',
      headline:'MVP · 0 – 1 K users',
      pitch:'Ship the app. Prove the loop. Buy nothing we don\'t need.',
      have:[
        { t:'Cognito · API Gateway (REST + WSS) · Lambda', s:'The serverless core. One region (us-east-1).' },
        { t:'DynamoDB · S3 · Aurora SLS v2', s:'Three stores cover hot, blob, and relational.' },
        { t:'CloudFront + IVS', s:'Managed VOD delivery + managed live classes.' },
        { t:'Bedrock · Claude (on-demand)', s:'Agent reasoning. No custom models. No fine-tunes.' },
        { t:'Core ML / TFLite + MediaPipe', s:'On-device pose. Ships with the app.' },
        { t:'Stripe · Pinpoint · APNs/FCM', s:'Billing and notifications.' },
        { t:'CloudWatch baseline', s:'Logs, metrics, single on-call dashboard.' },
      ],
      defer:[ 'Multi-region', 'SageMaker', 'OpenSearch', 'IoT Core', 'Personalize', 'Glue/Athena' ],
    },
    {
      label:'WALK',
      tone:'warm',
      headline:'PMF · 1 K – 50 K users',
      pitch:'Make it personal, searchable, and stickier. Add the data muscle.',
      have:[
        { t:'OpenSearch · Algolia (decide)', s:'Search + filter, the launch-blocker per §5.7.' },
        { t:'ElastiCache Redis', s:'Hot leaderboards, presence, Agent context cache.' },
        { t:'Amazon Personalize', s:'Real-time recommendations powering "Picked for you".' },
        { t:'IoT Core', s:'Smart Bow / Bells telemetry online.' },
        { t:'Kinesis Streams + Firehose', s:'Activity stream → S3 lake + OpenSearch.' },
        { t:'Bedrock Knowledge Bases', s:'Agent grounded in your catalog + your user history.' },
        { t:'ECS Fargate steady', s:'Agent broker and ingest move off Lambda for stable cost.' },
        { t:'Multi-AZ everywhere', s:'Single region still; AZ-redundant data.' },
      ],
      defer:[ 'Multi-region', 'SageMaker custom models', 'Cohort analytics warehouse' ],
    },
    {
      label:'RUN',
      tone:'coral',
      headline:'Scale · 50 K – 1 M+ users',
      pitch:'Multi-region, custom models, BI lake. Invest where the numbers say so.',
      have:[
        { t:'DynamoDB Global Tables', s:'Multi-region active-passive with low-RPO replication.' },
        { t:'SageMaker', s:'Custom models: form drift detection, churn risk, pattern grading.' },
        { t:'Bedrock fine-tuned adapters', s:'Brand voice + coaching style baked in.' },
        { t:'Glue · Athena · QuickSight', s:'BI warehouse for ops and product analytics.' },
        { t:'CloudFront Functions / Lambda@Edge', s:'Edge personalization for content hub and gating.' },
        { t:'Partner API tier (§5.11)', s:'OpenAPI public + OAuth-scoped tokens. Wellhub, Mirror, smart scales.' },
        { t:'Cost-aware autoscaling', s:'Aurora SLS ceilings, DynamoDB on-demand vs provisioned audit, IVS channels lifecycle.' },
      ],
      defer:[ 'Build-vs-buy on group chat', 'Custom media pipeline (only if IVS economics break)' ],
    },
  ];
  return (
    <section id="stages" className="relative py-20 border-b border-white/5 bg-ink-900/30">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
          <div>
            <SectionKicker number="05" title="Crawl · walk · run"/>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
              Don't scale<br/><span className="text-accent">what you haven't shipped.</span>
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            Three stages, each with a clear "what we have" and "what we deliberately defer." The architecture above is the destination; we walk to it.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {stages.map((s,i) => (
            <div key={i} className="rounded-3xl border bg-ink-900/40 p-5 md:p-6 relative overflow-hidden"
              style={{ borderColor: `color-mix(in srgb, var(--${s.tone}) 35%, transparent)` }}>
              <div className="absolute -top-12 -right-12 w-48 h-48 blur-3xl rounded-full pointer-events-none"
                style={{ background: `color-mix(in srgb, var(--${s.tone}) 18%, transparent)` }}/>
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider"
                    style={{ background: `color-mix(in srgb, var(--${s.tone}) 15%, transparent)`, color: `var(--${s.tone})` }}>
                    {s.label}
                  </div>
                  <div className="text-[10px] font-mono text-bone-100/45">0{i+1}/03</div>
                </div>
                <div className="font-display-tight text-3xl mt-3 leading-tight">{s.headline}</div>
                <p className="text-[13px] text-bone-100/70 mt-2 leading-relaxed">{s.pitch}</p>
                <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 mt-5 mb-2">What we have</div>
                <div className="space-y-1.5">
                  {s.have.map((h,j)=>(
                    <div key={j} className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2">
                      <div className="text-[12px] font-semibold leading-tight" style={{ color: `var(--${s.tone})` }}>{h.t}</div>
                      <div className="text-[11px] text-bone-100/65 mt-0.5 leading-snug">{h.s}</div>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-bone-100/55 mt-5 mb-2">Deliberately deferred</div>
                <div className="flex flex-wrap gap-1.5">
                  {s.defer.map((d,k)=>(
                    <span key={k} className="text-[10px] px-2 py-1 rounded-full border border-white/10 bg-white/[0.02] text-bone-100/55">{d}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Guardrails · Security · NFRs ───── */
const Guardrails = () => {
  const pillars = [
    {
      i:<IShield size={16}/>, tone:'accent', t:'Privacy by design',
      bullets:[
        'Camera frames + raw pose never leave the device. Cloud sees summary metrics only.',
        'Leaderboard opt-out is one tap (§5.13). Community privacy controls are first-class.',
        'GDPR + CCPA data export & delete exposed as user-facing APIs from day one.',
      ],
    },
    {
      i:<ILock size={16}/>, tone:'ice', t:'Security posture',
      bullets:[
        'OWASP Top-10 review + pen test before launch (§9.7).',
        'KMS customer-managed keys per environment; secrets rotated on a schedule.',
        'WAF managed rules + Shield Standard. GuardDuty + Security Hub for posture.',
        'SOC 2 readiness path documented from week one.',
      ],
    },
    {
      i:<ICompass size={16}/>, tone:'warm', t:'Reliability targets',
      bullets:[
        'Platform 99.9% · playback path 99.95% (§9.7).',
        'Cold-start app < 2.5 s on mid-tier · video start < 2 s on 4G · search < 300 ms p95.',
        'RPO 15 min · RTO 1 h for billing & user identity. Tested quarterly.',
      ],
    },
    {
      i:<IEye size={16}/>, tone:'coral', t:'Observability',
      bullets:[
        'CloudWatch logs / metrics, X-Ray traces, Sentry / Datadog RUM.',
        'Custom dashboards for video QoS, Agent end-to-end latency, WebSocket density.',
        'One on-call rotation per surface (mobile, web, platform). Runbooks per critical service.',
      ],
    },
    {
      i:<IGit size={16}/>, tone:'orchid', t:'Build & ship',
      bullets:[
        'IaC: AWS CDK (TypeScript) — same language as services where possible.',
        'Trunk-based + short-lived branches. CI on PR. Promotion model dev → staging → prod.',
        'Mobile signing, store submission, OTA pipelines wired into CI.',
      ],
    },
    {
      i:<IBolt size={16}/>, tone:'bone', t:'Cost discipline',
      bullets:[
        'Default to managed (Lambda, IVS, Bedrock) — pay for what we use until the math says otherwise.',
        'Reserved capacity only on services with stable usage shape (Aurora, OpenSearch when added).',
        'Quarterly cost-by-feature review tied to product analytics.',
      ],
    },
  ];
  return (
    <section id="guardrails" className="relative py-20 border-b border-white/5">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-end mb-12">
          <div>
            <SectionKicker number="06" title="Guardrails · the non-negotiables"/>
            <h2 className="font-display-tight text-5xl md:text-6xl mt-2 leading-[0.95]">
              Built right.<br/><span className="text-accent">From the first commit.</span>
            </h2>
          </div>
          <p className="text-base text-bone-100/70 leading-relaxed">
            Privacy, security, reliability, observability, build hygiene, and cost — six pillars that hold across every stage. Driven by spec §9.7.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {pillars.map((p,i)=>(
            <div key={i} className="rounded-3xl soft-card p-5">
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider"
                style={{ background: `color-mix(in srgb, var(--${p.tone}) 12%, transparent)`, color: `var(--${p.tone})`, border:`1px solid color-mix(in srgb, var(--${p.tone}) 30%, transparent)` }}>
                {p.i}{p.t}
              </div>
              <ul className="mt-4 space-y-2">
                {p.bullets.map((b,j)=>(
                  <li key={j} className="text-[12.5px] text-bone-100/80 leading-relaxed flex items-start gap-2">
                    <ICheck size={11} className="mt-1 shrink-0" style={{ color:`var(--${p.tone})` }}/>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Footer ───── */
const Footer = () => (
  <footer className="py-12">
    <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-6">
      <Wordmark/>
      <div className="text-[11px] text-bone-100/55 max-w-md text-right">
        Companion to the <a href={WALKTHROUGH_HREF} className="text-accent hover:underline">app walkthrough</a>. Sourced from <span className="font-mono">specs.md</span> §5, §9. Concept design · subject to ADR review.
      </div>
    </div>
  </footer>
);

/* ───── App ───── */
function App() {
  return (
    <div className="min-h-screen">
      <TopNav/>
      <SystemMap/>
      <AIArchitecture/>
      <LayersDetail/>
      <DataFlows/>
      <CrawlWalkRun/>
      <Guardrails/>
      <Footer/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
