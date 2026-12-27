export const PROJECT_LINKS = {
  github: 'https://github.com/srikeerthi06/crashaid',
  webApp: 'https://crashaid-a1d3c.web.app',
  demoVideo: 'https://drive.google.com/file/d/1CrUy_Eq_Usd4miIzwfQS4mLtHmyawmmR/view?usp=drivesdk',
  pitchDeck: 'https://drive.google.com/file/d/1YHTTRFzTPFtReAPun6aL8Lf2BWu4USQJ/view?usp=sharing',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Technology', href: '#technology' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROBLEMS = [
  {
    id: 'unable-to-call',
    number: '01',
    title: 'Unable to Call',
    description:
      'Accident victims may become unconscious, disoriented, or physically unable to unlock a phone and request emergency help.',
    icon: 'PhoneOff' as const,
    accent: 'emergency' as const,
  },
  {
    id: 'delayed-alerts',
    number: '02',
    title: 'Delayed Alerts',
    description:
      'Family members and emergency contacts often remain unaware of an incident until a bystander notices and places a call.',
    icon: 'BellOff' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'location-challenges',
    number: '03',
    title: 'Location Challenges',
    description:
      'Finding and communicating the exact accident spot on highways, rural roads, or unfamiliar routes is slow and error-prone.',
    icon: 'MapPinOff' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'delayed-assistance',
    number: '04',
    title: 'Delayed Assistance',
    description:
      'Locating nearby hospitals and retrieving reliable first-aid steps wastes critical minutes right after a crash occurs.',
    icon: 'ClockAlert' as const,
    accent: 'emergency' as const,
  },
] as const;

export const SOLUTION_PILLARS = [
  {
    phase: 'PREVENT',
    step: '01',
    subtitle: 'Proactive Road Awareness',
    description:
      'Empower drivers and commuters to flag dangerous road conditions before they become accident blackspots.',
    bullets: [
      'Road-hazard reporting',
      'GPS-tagged pothole reporting',
      'Photo-based hazard reports',
    ],
    accent: 'cyan' as const,
    icon: 'ShieldAlert' as const,
  },
  {
    phase: 'DETECT',
    step: '02',
    subtitle: 'Sensor & Voice Intelligence',
    description:
      'Continuously evaluates motion patterns and listens for SOS keywords with built-in safeguards against false alarms.',
    bullets: [
      'Accelerometer-based crash detection',
      'Speed validation',
      'Voice-triggered SOS',
      '10-second SOS cancellation countdown',
    ],
    accent: 'emergency' as const,
    icon: 'Activity' as const,
  },
  {
    phase: 'RESPOND',
    step: '03',
    subtitle: 'Coordinated Emergency Action',
    description:
      'Dispatches multi-channel alerts, shares live coordinates, guides responders to nearby care, and provides AI first-aid.',
    bullets: [
      'Multi-channel emergency notifications',
      'Live GPS tracking',
      'Nearby hospital discovery',
      'AI first-aid assistance',
    ],
    accent: 'cyan' as const,
    icon: 'Siren' as const,
  },
] as const;

export const CORE_FEATURES = [
  {
    id: 'crash-detection',
    title: 'Automatic Crash Detection',
    description:
      'Detect potential crashes using smartphone accelerometer readings combined with speed validation to reduce false triggers.',
    tag: 'Sensor Engine',
    icon: 'Gauge' as const,
    accent: 'emergency' as const,
  },
  {
    id: 'smart-sos',
    title: 'Smart SOS Alerts',
    description:
      'Send structured emergency notifications across SMS, WhatsApp, and email with critical incident context.',
    tag: 'Multi-Channel',
    icon: 'Send' as const,
    accent: 'emergency' as const,
  },
  {
    id: 'live-gps',
    title: 'Live GPS Tracking',
    description:
      'Share real-time location coordinates with trusted emergency contacts so assistance reaches the exact spot.',
    tag: 'Geolocator',
    icon: 'Navigation' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'ai-first-aid',
    title: 'AI First Aid Assistant',
    description:
      'Gemini-powered step-by-step first-aid guidance paired with offline fallback content for zero-signal scenarios.',
    tag: 'Google Gemini',
    icon: 'Sparkles' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'voice-sos',
    title: 'Voice-Activated Emergency SOS',
    description:
      'Trigger emergency assistance hands-free using spoken keywords such as "Help", "SOS", "Emergency", and "Bachao".',
    tag: 'Hands-Free',
    icon: 'Mic' as const,
    accent: 'emergency' as const,
  },
  {
    id: 'hospital-discovery',
    title: 'Nearby Hospital Discovery',
    description:
      'Locate nearby hospitals and emergency services with OpenStreetMap views and OSRM route-based navigation.',
    tag: 'Routing',
    icon: 'Hospital' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'hazard-reporting',
    title: 'Road Hazard Reporting',
    description:
      'Document potholes and dangerous road conditions with pinned GPS coordinates and attached photo evidence.',
    tag: 'Prevention',
    icon: 'Construction' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'offline-support',
    title: 'Offline Emergency Support',
    description:
      'Access SQLite-stored emergency service locations and essential first-aid guidance without relying solely on mobile data.',
    tag: 'Resilient',
    icon: 'WifiOff' as const,
    accent: 'cyan' as const,
  },
] as const;

export const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Monitor',
    detail: 'When monitoring is enabled, the smartphone continuously samples motion and sensor readings in the background.',
    badge: 'Sensors Active',
    icon: 'Radar' as const,
  },
  {
    step: '02',
    title: 'Detect',
    detail: 'Potential crash conditions are evaluated by combining sudden accelerometer spikes with speed validation thresholds.',
    badge: 'Threshold Check',
    icon: 'Activity' as const,
  },
  {
    step: '03',
    title: 'Confirm',
    detail: 'A 10-second cancellation countdown alerts the user, giving them a clear window to dismiss accidental triggers.',
    badge: '10s Safeguard',
    icon: 'Timer' as const,
  },
  {
    step: '04',
    title: 'Locate',
    detail: 'CrashAid acquires the user’s high-accuracy GPS latitude and longitude coordinates for pinpoint sharing.',
    badge: 'GPS Lock',
    icon: 'MapPin' as const,
  },
  {
    step: '05',
    title: 'Alert',
    detail: 'Trusted emergency contacts receive notifications via supported channels including SMS, WhatsApp, and email.',
    badge: 'Multi-Channel',
    icon: 'BellRing' as const,
  },
  {
    step: '06',
    title: 'Assist',
    detail: 'Users and contacts access live location tracking, nearby hospitals with routing, and AI or offline first-aid guidance.',
    badge: 'Guidance Ready',
    icon: 'HeartPulse' as const,
  },
] as const;

export const APP_SCREENS = [
  {
    id: 'home',
    label: 'Home Screen',
    shortLabel: 'Home',
    title: 'Monitoring Command Center',
    description:
      'At-a-glance crash monitoring toggle, active GPS lock status, voice SOS readiness, and quick access to nearby care and hazard reports.',
    highlights: ['Background sensor status', 'One-tap SOS trigger', 'Live location coordinates'],
  },
  {
    id: 'sos',
    label: 'Emergency SOS',
    shortLabel: 'SOS Alert',
    title: '10-Second Cancellation Countdown',
    description:
      'When a potential impact or voice keyword is detected, CrashAid opens a high-contrast countdown allowing instant cancel or immediate dispatch.',
    highlights: ['False-alert cancellation window', 'SMS, WhatsApp & email alert preview', 'Loud audible alert indicator'],
  },
  {
    id: 'tracking',
    label: 'Live Tracking Map',
    shortLabel: 'Live Map',
    title: 'Real-Time GPS Sharing',
    description:
      'Displays live location pinned on OpenStreetMap tiles with coordinate readout, movement speed, and shareable tracking session status.',
    highlights: ['OpenStreetMap rendering', 'Live coordinate updates', 'Emergency contact visibility'],
  },
  {
    id: 'hospitals',
    label: 'Hospital Discovery',
    shortLabel: 'Hospitals',
    title: 'Nearby Emergency Care',
    description:
      'Quickly browse preloaded and nearby hospitals sorted by distance with OSRM-powered turn-by-turn routing guidance.',
    highlights: ['Distance-sorted directory', 'Offline SQLite fallback list', 'Route preview integration'],
  },
  {
    id: 'firstaid',
    label: 'AI First-Aid',
    shortLabel: 'AI First-Aid',
    title: 'Gemini-Powered Guidance',
    description:
      'Conversational emergency guidance tailored to the situation, backed by offline first-aid reference protocols when connectivity drops.',
    highlights: ['Google Gemini integration', 'Structured step-by-step cards', 'Built-in offline fallback'],
  },
  {
    id: 'contacts',
    label: 'Emergency Contacts',
    shortLabel: 'Contacts',
    title: 'Trusted Response Circle',
    description:
      'Manage priority family members and trusted contacts with configured notification preferences across SMS, WhatsApp, and email.',
    highlights: ['Priority contact list', 'Multi-channel preferences', 'Synced with Firebase'],
  },
] as const;

export type AppScreenId = (typeof APP_SCREENS)[number]['id'];

export const TECH_STACK = [
  {
    name: 'Flutter',
    category: 'Mobile UI',
    role: 'Cross-platform mobile application powering the CrashAid rider and driver experience with smooth native rendering.',
    code: 'FL',
    accent: '#00D4FF',
  },
  {
    name: 'Dart',
    category: 'Language',
    role: 'Strongly typed language driving asynchronous sensor streams, state management, and reliable app logic.',
    code: 'DT',
    accent: '#38BDF8',
  },
  {
    name: 'Firebase',
    category: 'Cloud Backend',
    role: 'Real-time incident synchronization, authentication, cloud data storage, and hosting for the web management dashboard.',
    code: 'FB',
    accent: '#F59E0B',
  },
  {
    name: 'Google Gemini AI',
    category: 'AI Assistant',
    role: 'Powers contextual first-aid guidance to help bystanders and victims take safe, immediate steps while waiting for help.',
    code: 'AI',
    accent: '#00D4FF',
  },
  {
    name: 'SQLite',
    category: 'Offline Storage',
    role: 'On-device local database storing preloaded service locations and fallback first-aid content for offline resilience.',
    code: 'DB',
    accent: '#60A5FA',
  },
  {
    name: 'OpenStreetMap',
    category: 'Mapping',
    role: 'Open, detailed map layer used for displaying live accident coordinates, hazard pins, and hospital locations.',
    code: 'OSM',
    accent: '#34D399',
  },
  {
    name: 'GPS / Geolocator',
    category: 'Positioning',
    role: 'Captures accurate device coordinates and speed data for crash validation, hazard tagging, and live location sharing.',
    code: 'GPS',
    accent: '#FF3B4D',
  },
  {
    name: 'OSRM',
    category: 'Routing Engine',
    role: 'Calculates practical road routes and estimated distances to nearby hospitals and emergency service centers.',
    code: 'RT',
    accent: '#22D3EE',
  },
  {
    name: 'Android Sensor APIs',
    category: 'Hardware Telemetry',
    role: 'Streams smartphone accelerometer readings to identify sudden impact spikes when crash monitoring is enabled.',
    code: 'IMU',
    accent: '#A78BFA',
  },
] as const;

export const DASHBOARD_ROLES = [
  {
    role: 'Super Admin',
    level: 'Full System Access',
    color: 'emergency' as const,
    permissions: [
      'Manage all Admin & Responder accounts',
      'System configuration & role assignment',
      'Full incident history & analytics export',
    ],
  },
  {
    role: 'Admin',
    level: 'Operations Management',
    color: 'cyan' as const,
    permissions: [
      'Monitor active SOS feed & triage status',
      'Assign responders & verify hazard reports',
      'Review operational incident metrics',
    ],
  },
  {
    role: 'Responder',
    level: 'Field Response View',
    color: 'emerald' as const,
    permissions: [
      'View assigned SOS incident coordinates',
      'Update dispatch & arrival status live',
      'Access nearby hospital route context',
    ],
  },
] as const;

export const SAMPLE_INCIDENTS = [
  {
    id: 'INC-2041',
    type: 'Auto Crash Detection',
    location: 'Sample Sector A — Highway 44',
    time: '2 min ago',
    status: 'Active',
    severity: 'High',
    channel: 'SMS + WA + Email',
  },
  {
    id: 'INC-2040',
    type: 'Voice SOS ("Help")',
    location: 'Sample Sector B — Ring Road',
    time: '9 min ago',
    status: 'Dispatched',
    severity: 'High',
    channel: 'SMS + Email',
  },
  {
    id: 'HAZ-0819',
    type: 'Road Hazard (Pothole)',
    location: 'Sample Sector C — Main Ave',
    time: '24 min ago',
    status: 'Logged',
    severity: 'Medium',
    channel: 'GPS + Photo',
  },
  {
    id: 'INC-2038',
    type: 'Manual SOS Alert',
    location: 'Sample Sector D — Bypass North',
    time: '1 hr ago',
    status: 'Resolved',
    severity: 'Medium',
    channel: 'SMS + WA',
  },
] as const;

export const PROGRESS_STATS = [
  {
    value: 27000,
    suffix: '+',
    prefix: '~',
    label: 'Preloaded Service Locations',
    detail: 'Stored locally via SQLite for rapid hospital & service lookup.',
    isNumeric: true,
  },
  {
    value: 14,
    suffix: '',
    prefix: '',
    label: 'Widget Tests Completed',
    detail: 'Automated Flutter UI widget tests executed on core screens.',
    isNumeric: true,
  },
  {
    value: 3,
    suffix: '',
    prefix: '',
    label: 'Alert Delivery Channels',
    detail: 'SMS, WhatsApp, and email notification workflows implemented.',
    isNumeric: true,
  },
  {
    value: 10,
    suffix: 's',
    prefix: '',
    label: 'Cancellation Countdown',
    detail: 'User-controlled safeguard window before alerts are sent.',
    isNumeric: true,
  },
] as const;

export const PROTOTYPE_CAPABILITIES = [
  {
    title: 'Working Flutter Mobile Prototype',
    description: 'Core monitoring, SOS countdown, maps, hazard reporting, and offline flows built in Flutter.',
  },
  {
    title: 'Firebase-Powered Synchronization',
    description: 'Cloud sync linking mobile alerts, incident updates, and user profiles with the web dashboard.',
  },
  {
    title: 'AI First-Aid Integration',
    description: 'Google Gemini-powered guidance supported by offline fallback reference content.',
  },
  {
    title: 'Web-Based Incident Management Dashboard',
    description: 'Deployed companion dashboard supporting role-based incident tracking and hazard review.',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: 'Vengala Abhinay',
    role: 'Team Lead',
    focus: 'Product architecture, platform coordination & overall delivery',
    initials: 'VA',
    accent: 'from-[#00D4FF] to-[#0077B6]',
  },
  {
    name: 'Mandadi Srikeerthi',
    role: 'Crash Detection & GPS Tracking',
    focus: 'Accelerometer telemetry, speed validation & live location tracking',
    initials: 'MS',
    accent: 'from-[#FF3B4D] to-[#9E192A]',
  },
  {
    name: 'M. Jyothika',
    role: 'Firebase Backend & SOS Notifications',
    focus: 'Cloud sync, auth workflows & multi-channel SOS notification pipeline',
    initials: 'MJ',
    accent: 'from-[#38BDF8] to-[#1D4ED8]',
  },
  {
    name: 'Reniguntla Sreenivasulu',
    role: 'Hospital Routing, APIs & Testing',
    focus: 'OpenStreetMap, OSRM routing, SQLite dataset & automated testing',
    initials: 'RS',
    accent: 'from-[#22D3EE] to-[#0F766E]',
  },
] as const;
