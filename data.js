/**
 * cheyonleeka.com — Personal Content Config (Synced from Resume)
 * 以后修改文案、项目、经历、邮票笔记或链接，直接改这个文件即可。
 */

export const SITE_DATA = {
  brand: {
    displayName: "cheyonleeka",
    fullName: "Cheyonleeka",
    agencyName: "Brambelle",
    agencyUrl: "https://brambelle.com",
    email: "cheyonleeka@gmail.com",
    handle: "@cheyonleeka",
    bookingUrl: "mailto:cheyonleeka@gmail.com?subject=Hello%20Cheyonleeka",
    heroRoles: [
      "Hi, there. I’m an Attention Arbitrage Engineer.",
      "Full-Stack Growth Engineer · Designer · Media Buyer (5X+ ROAS).",
      "Founder of Brambelle — viral launches & growth systems for AI startups."
    ],
    heroBio:
      "Based in Hangzhou, China · English, Cantonese & Mandarin. UC Berkeley STEM dropout (all-in on AI), bridging Sasaki-trained design, JPMorgan finance rigor, 10M+ view storytelling, and full-stack growth engineering.",
    locationTag: "Hangzhou, China · EN / 粤 / 中",
  },

  socials: [
    { label: "Brambelle ↗", href: "https://brambelle.com" },
    { label: "X @cheyonleeka", href: "https://x.com/cheyonleeka" },
    { label: "GitHub", href: "https://github.com/cheyonleeka" },
    { label: "WeChat / WhatsApp: @cheyonleeka", href: "mailto:cheyonleeka@gmail.com" },
    { label: "cheyonleeka@gmail.com", href: "mailto:cheyonleeka@gmail.com" },
  ],

  /** 左侧 3 个重磅实战案例（全部来自简历真实数据，结果导向标题） */
  featuredWork: [
    {
      id: "simplex-ai",
      tags: ["Founding GTM & Growth", "Viral Launch", "AI OS"],
      headline: "1M+ X launch video views, 5K+ GitHub stars in 1 week, #1 on TikTok CN & RedNote",
      subtitle: "Simplex AI (GL Ventures, $6M Seed) · Linger & Polystrata · 2026.11 – 2026.12",
      href: "https://brambelle.com",
      theme: "cinema",
      metric: "1M+ Views · 5K★ / 7d",
      previewType: "film",
      summary:
        "2-person GTM team launching Linger (local open-source personal agent) & Polystrata (inference engine). Earned top-tier media & AWS/NVIDIA partnerships, tripled email conversion (1% → 3%), shipped 100+ UX/UI GitHub PRs, and pushed Tech SEO to 100%.",
    },
    {
      id: "ulupia-ai",
      tags: ["0-to-1 PMF & GTM", "AI Robotics", "Full-Stack Growth"],
      headline: "4.5M+ views & 5K+ waitlist pre-launch for Orbi — the world’s first flying pet",
      subtitle: "Ulupia AI (RedNote-backed, $1.5M Seed) · Founding Growth Engineer · 2025.10 – 2026.10",
      href: "https://brambelle.com",
      theme: "cobalt",
      metric: "4.5M+ Views · 5K Waitlist",
      previewType: "orbi",
      summary:
        "Solo-built the entire web & growth stack (Sites, SEO/GEO for AI search citations, attribution). Ran IG character matrix, AI concept film (Robinhood investor inbound), 16-concept landing page voting, CES & 700+ user interviews, Angry Birds IP deal, and Meta tests validating 86% female ICP.",
    },
    {
      id: "brambelle",
      tags: ["Solo Founder", "Boutique Growth Studio", "Paid Ads · Launch"],
      headline: "Boutique growth studio helping AI & tech startups turn launches into unfair attention",
      subtitle: "Brambelle.com · Launch Films · Brand Positioning · 5X+ ROAS Media Buying",
      href: "https://brambelle.com",
      theme: "editorial",
      metric: "5X+ ROAS · Boutique Studio",
      previewType: "agency",
      summary:
        "Combining viral launch storytelling, full-stack GTM engineering, and performance media buying into a single founder-led studio built for high-velocity AI and tech teams.",
    },
  ],

  /** 右侧 Visual & Growth Lab（个人战绩与跨界切片） */
  snapshots: [
    {
      title: "30+ YouTube Channels",
      category: "Content Engine",
      accent: "#FF5C35",
      note: "2024–2025: Solo-operated 30+ YouTube channels, monetizing over 2/3 to generate $40K+ in revenue with a single video topping 10M+ views.",
      pattern: "wave",
    },
    {
      title: "Linger Launch Film",
      category: "1M+ X Views",
      accent: "#0D99FF",
      note: "Storytelling + event marketing launch for Linger & Polystrata at Simplex AI — #1 on TikTok CN & RedNote on launch day, 5K+ GitHub stars in 7 days, 4K+ waitlist.",
      pattern: "timeline",
    },
    {
      title: "Orbi Flying Pet Flywheel",
      category: "4.5M+ IG Views",
      accent: "#7C3AED",
      note: "0-to-1 GTM playbook: IG character matrix → AI concept film → 16-concept voting → 700+ CES interviews → Angry Birds IP deal → SEO/GEO & Shopify subscription funnel.",
      pattern: "orb",
    },
    {
      title: "100% Tech SEO & GEO",
      category: "Growth Infra",
      accent: "#10B981",
      note: "Built cross-platform attribution, AI-search citation (GEO) architecture, tripled email conversion (1% → 3%), and shipped 100+ UX/UI GitHub PRs.",
      pattern: "grid",
    },
    {
      title: "2× ASLA Awards",
      category: "Sasaki · Harvard",
      accent: "#D97706",
      note: "Delivered 2 urban design projects from 0 to 1 at Sasaki (Boston, founded by former Harvard GSD chair Hideo Sasaki), winning 2 ASLA Awards — the highest honor in the field.",
      pattern: "type",
    },
    {
      title: "Equity Research × 10+",
      category: "JPMorgan · CICC",
      accent: "#111111",
      note: "11 months in finance including JPMorgan (Shanghai) & CICC — co-authored 10+ deep research reports covering US & HK industry benchmarking and valuation.",
      pattern: "frames",
    },
    {
      title: "UC Berkeley STEM",
      category: "10-Person Cohort",
      accent: "#0D99FF",
      note: "Transitioned from Arts to STEM (Master of Urban Design, CS, Finance & AI coursework) before dropping out to go all-in on AI.",
      pattern: "dots",
    },
    {
      title: "Home Cooking",
      category: "Off-Screen · 2026–",
      accent: "#EC4899",
      note: "Cantonese roots meet Hangzhou kitchen experiments. Great taste in growth starts with real taste offline.",
      pattern: "pulse",
    },
  ],

  /** 简历精选时间线（Experience — 使用官方高清公司 Logo） */
  experience: [
    {
      period: "Now",
      role: "Head of Growth Engineering",
      org: "Tripo",
      logo: "./assets/logos/tripo-tile.svg",
      logoFit: "cover",
      highlight: "Scaling growth through data, engineering, monetization & pricing at a top-tier AI 3D unicorn (20M+ users).",
    },
    {
      period: "2026",
      role: "Founding Full-Stack GTM & Growth Engineer",
      org: "Simplex AI",
      logo: "./assets/logos/simplex.png",
      logoFit: "cover",
      highlight: "Launched Linger & Polystrata (#1 TikTok CN & RedNote on day 1): 1M+ X launch video views, 5K+ GitHub stars in 1 week, 3× email conversion, 100% Tech SEO.",
    },
    {
      period: "2025 – 2026",
      role: "Founding Full-Stack GTM & Growth Engineer",
      org: "Ulupia AI",
      logo: "./assets/logos/ulupia.png",
      logoFit: "contain",
      highlight: "0-to-1 PMF & GTM for Orbi (world’s first flying pet): 4.5M+ IG views, 700+ CES interviews, 5K+ waitlist, Angry Birds IP deal & solo-built web/SEO/GEO stack.",
    },
    {
      period: "2024 – now",
      role: "Solo Founder & Content Creator (5X+ ROAS)",
      org: "Brambelle",
      logo: "./assets/obj-berry.png",
      logoFit: "contain",
      highlight: "Boutique growth studio for AI & tech startups; solo-operated 30+ YouTube channels with a single video topping 10M+ views.",
    },
    {
      period: "2024",
      role: "Equity Research Intern",
      org: "JPMorgan",
      logo: "./assets/logos/jpmorgan.png",
      logoFit: "cover",
      highlight: "Industry research, competitive benchmarking, and valuation analysis across US & HK stocks, co-authoring 10+ deep research reports.",
    },
    {
      period: "2022 – 2023",
      role: "Urban Design Intern (2× ASLA Awards)",
      org: "Sasaki & Tekuma",
      logo: "./assets/logos/sasaki.png",
      logoFit: "contain",
      highlight: "Delivered 2 projects from 0 to 1 at Sasaki (Harvard GSD) winning 2 ASLA Awards; contributed to US, Dubai & China urban design projects at Tekuma Frenchman (MIT).",
    },
  ],

  /** 教育背景（Education — 官方校徽 Logo） */
  education: [
    {
      period: "2023 – 2024",
      org: "UC Berkeley",
      logo: "./assets/logos/berkeley.png",
      logoFit: "cover",
      role: "Master of Urban Design, STEM · 10-person cohort (Dropped out to all-in on AI)",
    },
    {
      period: "2018 – 2022",
      org: "SCAU",
      logo: "./assets/logos/scau.png",
      logoFit: "contain",
      role: "Bachelor of Environmental Design · 10+ International Design Awards & CHSLA Honor",
    },
  ],

  /** Beyond Work 可拖拽/键盘旋转的个人切片环 */
  beyondRing: [
    {
      label: "Attention Arbitrage",
      caption: "Spotting underpriced distribution before it saturates",
      color: "#E8F4FF",
      ink: "#075985",
      tag: "GROWTH",
    },
    {
      label: "30+ YouTube Labs",
      caption: "10M+ view storytelling tested at scale",
      color: "#FDF2F8",
      ink: "#9D174D",
      tag: "MEDIA",
    },
    {
      label: "Home Cooking",
      caption: "Cantonese roots · Hangzhou kitchen · 2026–now",
      color: "#FEF3C7",
      ink: "#92400E",
      tag: "OFFLINE",
    },
    {
      label: "Sasaki & MIT Roots",
      caption: "2× ASLA Awards · spatial craft meets digital UI",
      color: "#ECFDF5",
      ink: "#065F46",
      tag: "DESIGN",
    },
    {
      label: "Berkeley → All-in AI",
      caption: "Left a 10-person STEM cohort to build in AI",
      color: "#F3E8FF",
      ink: "#5B21B6",
      tag: "PIVOT",
    },
    {
      label: "ISTJ Systems",
      caption: "Attribution, GEO, pricing & repeatable flywheels",
      color: "#F4F4F5",
      ink: "#18181B",
      tag: "SYSTEMS",
    },
  ],

  /** Taste Notes 复古邮票式笔记（紧扣你的真实经历与洞察） */
  tasteNotes: [
    {
      issue: "15",
      date: "2026-12",
      title: "Attention is an engineering problem",
      color: "#E6F4FF",
      stampColor: "#0D99FF",
      glyph: "spark",
      excerpt: "Viral launches aren’t luck — they are narrative tension wired into measurable growth infra.",
      body: [
        "When we launched Linger and Polystrata at Simplex AI, the viral day-one spike (#1 on TikTok CN & RedNote, 1M+ X launch video views, 5K+ GitHub stars in a week) wasn't magic — it was pairing a crisp visual hook with tight attribution, landing page conversion, and 100+ rapid UX fixes.",
        "Most teams separate 'brand storytelling' from 'growth engineering'. The real arbitrage lives right at the seam where creative taste meets code and data."
      ],
    },
    {
      issue: "14",
      date: "2026-10",
      title: "Validate PMF before building the factory",
      color: "#FCE7F3",
      stampColor: "#DB2777",
      glyph: "film",
      excerpt: "How 4.5M IG views, 16 landing concepts, and 700 CES interviews de-risked a flying pet.",
      body: [
        "For Orbi at Ulupia AI, we didn't guess what people wanted. We shipped an IG character matrix (4.5M+ views), an AI concept film that brought inbound investor interest, 16-concept landing page voting, and Meta ad experiments that nailed our 'flying pet' angle and 86% female ICP.",
        "Storytelling is the fastest market research engine on earth — if you instrument every click."
      ],
    },
    {
      issue: "13",
      date: "2026-06",
      title: "From urban design to growth systems",
      color: "#FEF3C7",
      stampColor: "#D97706",
      glyph: "scissors",
      excerpt: "What winning 2 ASLA Awards at Sasaki taught me about interfaces and launch films.",
      body: [
        "Urban design trains you to orchestrate how humans move through space — where eyes pause, where friction builds, and where delight releases. Digital products and 60-second launch films obey the exact same choreography.",
        "Add JPMorgan valuation rigor on top of visual craft, and every creative decision connects straight back to conversion and monetization."
      ],
    },
    {
      issue: "12",
      date: "2025-11",
      title: "Why I run Brambelle solo",
      color: "#ECFDF5",
      stampColor: "#059669",
      glyph: "cursor",
      excerpt: "High-agency AI startups don't need 12-person agency decks; they need senior execution.",
      body: [
        "Traditional agencies separate strategy, video, web dev, and paid acquisition into four silos. By the time a launch goes live, the original spark is gone.",
        "Brambelle keeps launch film narrative, web/SEO/GEO infra, and 5X+ ROAS media buying under one roof — direct, fast, and accountable to real growth numbers."
      ],
    },
  ],

  /** Small Talk 折叠 FAQ（按真实简历更新） */
  faqs: [
    {
      q: "What is an “Attention Arbitrage Engineer”?",
      a: "It’s the intersection of creative storytelling, full-stack web/growth engineering, and performance media buying — finding underpriced channels, crafting high-craft launch films & sites, and wiring them to measurable conversion.",
    },
    {
      q: "What do you do through Brambelle?",
      a: "Brambelle (brambelle.com) is my boutique growth studio for AI & tech startups. I help founders ship viral launch videos, brand positioning, full-stack GTM/SEO/GEO infrastructure, and 5X+ ROAS paid acquisition.",
    },
    {
      q: "Why did you leave UC Berkeley to go all-in on AI?",
      a: "After transitioning from Arts (Sasaki, 2× ASLA Awards) to UC Berkeley's 10-person STEM cohort and finance internships (JPMorgan, CICC), I realized AI was a once-in-a-generation distribution shift — and shipping 0-to-1 growth in the arena beat staying in classrooms.",
    },
    {
      q: "Where are you based & what languages do you work in?",
      a: "I’m currently based in Hangzhou, China, working globally across US & APAC time zones in English, Cantonese, and Mandarin.",
    },
    {
      q: "How can we get in touch?",
      a: "Email me directly at cheyonleeka@gmail.com, or find me via @cheyonleeka across WeChat, WhatsApp, X, and all major socials.",
    },
  ],

  /** 预设的 2 条 Figma 风格画布批注 */
  initialComments: [
    {
      id: "seed-1",
      author: "Cheyonleeka",
      initials: "CL",
      color: "#0D99FF",
      xPercent: 80,
      yPx: 162,
      text: "Hi, I'm an Attention Arbitrage Engineer 👋 Press C anywhere to drop a note on my canvas!",
      time: "Hangzhou",
    },
    {
      id: "seed-2",
      author: "Brambelle",
      initials: "BR",
      color: "#111111",
      xPercent: 16,
      yPx: 334,
      text: "Need a viral launch video or GTM engine for your AI startup? Visit brambelle.com ↗",
      time: "Studio",
    },
  ],

  /** 页脚实时多城市时钟（贴合杭州 + 湾区 + 纽约） */
  clocks: [
    { label: "Hangzhou", timeZone: "Asia/Shanghai" },
    { label: "Bay Area", timeZone: "America/Los_Angeles" },
    { label: "New York", timeZone: "America/New_York" },
  ],
};
