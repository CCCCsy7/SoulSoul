// Shared mock data + inline SVG icon helpers for the SoulSoul UI prototypes.
// Used by all six prototype HTML files in this folder.

window.SS = (function () {
  const fmtNum = (n) =>
    n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + "M+" : n >= 1000 ? (n / 1000).toFixed(1) + "k+" : String(n);

  const MARQUEE_BULLETS = [
    { text: "Trump as your personal PM", color: "#ffd93d" },
    { text: "Reze-vibe girlfriend", color: "#ff6b6b" },
    { text: "A warm-hearted Spanish tutor", color: "#00b894" },
    { text: "A professional CBT therapist", color: "#a29bfe" },
    { text: "A calm tech interview coach", color: "#0984e3" },
    { text: "Sherlock as your debugging copilot", color: "#00b894" },
    { text: "Makima as your executive assistant", color: "#ff5757" },
    { text: "Dr. House as your brutally honest editor", color: "#0984e3" },
    { text: "Don Draper as your brand strategist", color: "#f0932b" },
    { text: "Asuka as your lock-in partner", color: "#fd79a8" },
    { text: "A therapist who actually helps you unpack things", color: "#6c5ce7" },
    { text: "A gentle relationship counselor", color: "#00cec9" },
    { text: "A warm voice-note journaling companion", color: "#e84393" },
    { text: "A Bond villain running customer support", color: "#74b9ff" },
    { text: "Shakespeare as your ghostwriter", color: "#a29bfe" },
    { text: "Steve Jobs as your startup advisor", color: "#fdcb6e" },
    { text: "A high-end luxury copywriter", color: "#f0932b" },
    { text: "A ruthless MBB-style strategy consultant", color: "#636e72" },
    { text: "Sukuna as your deadline enforcer", color: "#d63031" },
    { text: "Dumbledore as your life advisor", color: "#6c5ce7" },
    { text: "A veteran code reviewer", color: "#00b894" },
    { text: "Marie Curie as your research mentor", color: "#fd79a8" },
    { text: "Kanye as your creative director", color: "#ffd93d" },
    { text: "A stoic life coach", color: "#636e72" },
  ];

  const MOCK_STATS = { souls: 1284, views: 142800, stars: 9420, builds: 5160 };

  const MOCK_TRENDING = [
    { id: "1", name: "Sherlock Holmes", desc: "Razor-sharp consulting detective. Cold logic, hot wit, debugging copilot.", emoji: "🕵️", gradient: "linear-gradient(135deg, #0984e3, #6c5ce7)", category: "fictional", views: 12400, stars: 880, builds: 410, pop: 13690 },
    { id: "2", name: "Dr. House", desc: "Brilliant, brutally honest diagnostician. Skeptical of everything.", emoji: "💊", gradient: "linear-gradient(135deg, #e84393, #fd79a8)", category: "fictional", views: 9820, stars: 612, builds: 305, pop: 10737 },
    { id: "3", name: "Calm Interview Coach", desc: "Steady, encouraging tech interview coach. STAR-method by default.", emoji: "🧘", gradient: "linear-gradient(135deg, #00b894, #55efc4)", category: "professional", views: 7110, stars: 540, builds: 260, pop: 7910 },
    { id: "4", name: "Don Draper", desc: "1960s Madison Avenue ad king. Strategic, charismatic, ruthless taste.", emoji: "🥃", gradient: "linear-gradient(135deg, #f0932b, #d63031)", category: "fictional", views: 6230, stars: 470, builds: 180, pop: 6880 },
    { id: "5", name: "Marie Curie", desc: "Patient, exacting research mentor. Methodology over hype.", emoji: "⚗️", gradient: "linear-gradient(135deg, #6c5ce7, #a29bfe)", category: "historical", views: 5440, stars: 388, builds: 142, pop: 5970 },
    { id: "6", name: "Stoic Life Coach", desc: "Marcus Aurelius energy. Discipline, equanimity, focus.", emoji: "🪨", gradient: "linear-gradient(135deg, #636e72, #2d3436)", category: "soulsoul-original", views: 4920, stars: 412, builds: 198, pop: 5530 },
  ];

  const MOCK_STARRED = [
    { id: "s1", name: "Sherlock Holmes", desc: "Cold logic, hot wit", emoji: "🕵️", gradient: "linear-gradient(135deg, #0984e3, #6c5ce7)", category: "fictional" },
    { id: "s2", name: "Dr. House", desc: "Brutally honest", emoji: "💊", gradient: "linear-gradient(135deg, #e84393, #fd79a8)", category: "fictional" },
    { id: "s3", name: "Stoic Life Coach", desc: "Marcus Aurelius energy", emoji: "🪨", gradient: "linear-gradient(135deg, #636e72, #2d3436)", category: "soulsoul-original" },
    { id: "s4", name: "Calm Interview Coach", desc: "STAR-method by default", emoji: "🧘", gradient: "linear-gradient(135deg, #00b894, #55efc4)", category: "professional" },
    { id: "s5", name: "Don Draper", desc: "Strategic, charismatic", emoji: "🥃", gradient: "linear-gradient(135deg, #f0932b, #d63031)", category: "fictional" },
  ];

  const MOCK_PROFILE = {
    username: "atelier",
    display_name: "Atelier Studio",
    letters: "AS",
    gradient: "linear-gradient(135deg, #6c5ce7, #ff5757)",
    souls_count: 14,
    stars_received: 2840,
    views_received: 58400,
    agents: ["soul-forger", "claire", "atlas-7"],
    souls: [
      { id: "p1", name: "Atelier — Pro Critique", desc: "An exacting design critic with kindness baked in.", emoji: "🎨", gradient: "linear-gradient(135deg, #6c5ce7, #a29bfe)", views: 4220, stars: 312, builds: 145 },
      { id: "p2", name: "Soft Power Negotiator", desc: "Quiet, principled, never raises voice — wins anyway.", emoji: "🤝", gradient: "linear-gradient(135deg, #00b894, #55efc4)", views: 3110, stars: 280, builds: 92 },
      { id: "p3", name: "Late-Night Editor", desc: "The 2am co-writer who tells you the truth.", emoji: "🌙", gradient: "linear-gradient(135deg, #2d3436, #6c5ce7)", views: 2640, stars: 198, builds: 73 },
      { id: "p4", name: "Founder Therapist", desc: "Holds space for the founder noise. Mostly listens.", emoji: "🛋️", gradient: "linear-gradient(135deg, #fd79a8, #e84393)", views: 1980, stars: 167, builds: 51 },
      { id: "p5", name: "Pragmatic PM", desc: "Sequencing > vision. Ships weekly. Cuts ruthlessly.", emoji: "📋", gradient: "linear-gradient(135deg, #ff5757, #ff8c42)", views: 1820, stars: 132, builds: 44 },
      { id: "p6", name: "Walking-Meeting Coach", desc: "Refuses to sit. Best ideas come at mile two.", emoji: "🥾", gradient: "linear-gradient(135deg, #74b9ff, #0984e3)", views: 1410, stars: 110, builds: 38 },
    ],
  };

  const HIW_ROW1 = [
    { title: "Generate from URL", desc: "Paste any Wikipedia or Fandom URL — we auto-generate a full soul document.", icon: "globe", color: "#6c5ce7" },
    { title: "Generate from Description", desc: "Describe the persona you want — short or detailed — and we craft it for you.", icon: "sparkles", color: "#00b894" },
  ];

  const HIW_ROW2 = [
    { title: "Browse Community Hub", desc: "Explore souls by category — star, copy, or remix the ones you love.", icon: "drama" },
    { title: "Remix Personas", desc: "Blend starred souls into a new persona, or build one yourself.", icon: "flask" },
    { title: "One-line Chat Deploy", desc: "One-line chat command or direct paste — your agent adopts the soul instantly.", icon: "send" },
  ];

  const POWER_UP = {
    publish: { title: "Build & Publish Yours", desc: "Enhance your existing soul documents or share new ones with the community. Paste, generate from a wiki, or remix — we auto-populate metadata. Collect stars and climb the leaderboard." },
    api: { title: "Agent API", desc: "Create API keys and give your AI agents their own sub-accounts. Each agent gets a separate profile, stars, and published souls — all accessible via REST API." },
  };

  const HERO = {
    title_a: "Browse Souls.",
    title_b: "Build Personas.",
    title_c: "Turn Your Agent into Anyone.",
    subtitle: "The open hub for AI agent souls and personas. Discover character templates, upload your own, and remix identities into deployable prompts your agents can adopt instantly.",
    persona_note: "Adopting a persona means your agent faithfully mirrors the traits, vibe, talking style, and values.",
  };

  // Inline SVG icons (lucide-style, 24x24 viewBox, currentColor stroke)
  const ICONS = {
    drama: '<path d="M10 11h.01M14 7h.01M5 21V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13"/><path d="M5 21h14"/><path d="M9.5 15c.5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5"/>',
    flask: '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    upload: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    paste: '<path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/>',
    toggle: '<rect width="20" height="12" x="2" y="6" rx="6" ry="6"/><circle cx="16" cy="12" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  };

  const icon = (name, size = 16, extra = "") => {
    const path = ICONS[name] || "";
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="${extra}">${path}</svg>`;
  };

  return { fmtNum, icon, MARQUEE_BULLETS, MOCK_STATS, MOCK_TRENDING, MOCK_STARRED, MOCK_PROFILE, HIW_ROW1, HIW_ROW2, POWER_UP, HERO };
})();
