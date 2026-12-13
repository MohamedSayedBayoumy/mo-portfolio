import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Mohamed Sayed Bayoumi",
  initials: "",
  url: "https://mohamed-bayoumi.github.io/portfolio",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/Heliopolis,+Cairo,+Egypt",
  description:
    "Senior Flutter Developer | Fintech | Offline-First Apps | B2B & B2C System Design",
  summary:
    "Flutter Engineer with 4 years of experience shipping production apps (200K+ downloads) across Booking & Payments, B2B Operations, and EdTech. Specializes in mobile security architecture, offline-first data sync, and performance engineering, aligning system design and technical trade-offs with business scope, budget, and timelines.",
  avatarUrl: "/me.jpg",
  skills: [
    {
      category: "Core",
      items: ["Dart", "Flutter", "Clean Architecture", "MVVM", "Offline-First Architecture", "BLoC/Cubit", "Riverpod", "GetX"],
    },
    {
      category: "Product Security",
      items: ["OWASP MASVS-L2", "STRIDE Threat Modeling", "TEE / Secure Enclave", "mTLS", "SSL/TLS Pinning", "Play Integrity & App Attest", "Crypto-Bound Biometrics", "Envelope Encryption", "JWT (Refresh-Token)"],
    },
    {
      category: "System Design",
      items: ["System Architecture", "ADRs", "ERD", "Domain Analysis & Technical Scoping (SRS/PRD)"],
    },
    {
      category: "Performance & Storage",
      items: ["Sentry", "Dart Isolates", "Flutter DevTools (Memory & UI Profiling)", "R8/ProGuard", "Offline Sync & Conflict Resolution", "Caching", "SQLite", "Hive"],
    },
    {
      category: "APIs & Real-Time",
      items: ["REST APIs (Dio, OkHttp/URLSession)", "Pigeon", "WebSockets", "Mapbox SDK (GeoJSON & Live Tracking)", "Firebase (FCM, Crashlytics, Analytics)", "OneSignal"],
    },
    {
      category: "Testing, CI/CD & Release",
      items: ["Unit, Widget & Integration Testing (Mocktail, bloc_test)", "Git", "GitHub Actions", "Fastlane", "Codemagic", "Flavors", "Play Console", "App Store Connect", "AppGallery"],
    },
  ] as readonly { category: string; items: readonly string[] }[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "mohamedsayedbayoumy639@gmail.com",
    tel: "+201114205280",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mohamed-bayoumi",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/mohamed-bayoumi",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "#",
        icon: Icons.x,

        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "#",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:mohamedsayedbayoumy639@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "iNote",
      href: "",
      badges: [],
      location: "Maadi, Egypt (Hybrid)",
      title: "Senior Flutter Engineer",
      logoUrl: "/logos/inote.jpg",
      start: "Aug 2025",
      end: "Present",
      description: [
        "Led the threat modeling design of the app's client security layer (mTLS pinning, Play Integrity / App Attest, crypto-bound biometrics), protecting booking and payment flows for 180K+ users.",
        "Authored ADRs, STRIDE threat models, ERDs, and API contracts with backend teams, setting delivery timelines from effort estimates.",
        "Reduced reported performance and UI lag bugs by 57% by profiling with Flutter DevTools, moving heavy work to Dart Isolates, removing redundant widget rebuilds, adding memory caching, and sizing images by DPR.",
        "Reduced map UI jank under heavy data loads with Mapbox GeoJSON layers, marker clustering, frame throttling, and batched rendering.",
        "Owned production releases across Google Play, App Store, and Huawei AppGallery, alongside PR reviews and mentoring developers.",
      ],
    },
    {
      company: "Softlock",
      href: "",
      badges: [],
      location: "Remote",
      title: "Flutter Engineer (Contract)",
      logoUrl: "/logos/softlock.jpg",
      start: "Jan 2025",
      end: "Aug 2025",
      description: [
        "Built and shipped Monglish (3K+ downloads) from scratch and secured exam payloads with Envelope Encryption, routing traffic through native OkHttp/URLSession, and bridging native APIs via Pigeon.",
        "Built unit, widget, and integration tests (Mocktail) for the offline sync queue and exam flows, mocking SQLite and network layers to verify retry ordering, idempotency, and conflict resolution.",
        "Reduced Android release build size from 300 MB to 30 MB via R8 code shrinking, debug symbol stripping, icon tree-shaking, and dependency cleanup.",
        "Built an offline-first sync engine using a persistent local queue (SQLite), idempotency keys, and conflict resolution to prevent data loss on unstable networks.",
        "Built real-time chat with text and voice messages over WebSockets, including audio waveform rendering.",
      ],
    },
    {
      company: "StartTech",
      href: "",
      badges: [],
      location: "UAE (Remote)",
      title: "Flutter Engineer",
      logoUrl: "/logos/starttech.jpg",
      start: "Dec 2023",
      end: "Jan 2025",
      description: [
        "Built and owned core sports booking flows for Spor Qatar (5K+ downloads, 800+ daily active users).",
        "Cut core screen load times from 3s to 10ms with a cache validation pipeline (stale-while-revalidate, cache seeding, cursor-based pagination) that removed UI blocking.",
        "Cut recurring production crashes by 40% through Firebase Crashlytics tracing, root-cause fixes, and core code refactoring.",
      ],
    },
    {
      company: "Trinavo",
      href: "",
      badges: [],
      location: "UAE (Remote)",
      title: "Flutter Developer",
      logoUrl: "/logos/trinavo.jpg",
      start: "Feb 2023",
      end: "Dec 2023",
      description: [
        "Built UI screens, core features, and REST API integrations for client mobile apps, including the SpareGO app (10K+ downloads).",
        "Developed cross-platform Flutter applications targeting Web and Windows desktop alongside mobile deliverables.",
      ],
    },
  ],
  education: [
    {
      school: "Ain Shams University",
      href: "https://www.asu.edu.eg",
      degree: "Bachelor's Degree",
      logoUrl: "",
      start: "2019",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Super Jet",
      href: "",
      dates: "180K+ downloads",
      active: true,
      description:
        "Intercity bus booking platform with trip search, interactive seat selection, online payments, and cancellations. Trusted by 180K+ users.",
      technologies: ["Flutter", "Dart", "REST", "Mapbox", "Firebase"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "TDH",
      href: "",
      dates: "2K+ downloads",
      active: true,
      description:
        "B2B hospitality operations app with WebSocket Push-to-Talk, geofencing, restricted WebViews, domain-verified AutoFill, and disabled OS backups.",
      technologies: ["Flutter", "Dart", "WebSockets", "Geofencing"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Monglish",
      href: "",
      dates: "3K+ downloads",
      active: true,
      description:
        "EdTech learning platform delivering offline course materials, secure exam flows, and deep-link navigation guards.",
      technologies: ["Flutter", "SQLite", "Pigeon", "Envelope Encryption"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Spor Qatar",
      href: "",
      dates: "5K+ downloads, 800+ DAU",
      active: true,
      description:
        "Sports facility booking app for venue discovery and slot reservations, released via GitHub Actions and Fastlane CI/CD.",
      technologies: ["Flutter", "Firebase", "GitHub Actions", "Fastlane"],
      links: [],
      image: "",
      video: "",
    },
  ],
  hackathons: [] as {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    win?: string;
    mlh?: string;
    icon?: React.ReactNode;
    links: { title: string; icon: React.ReactNode; href: string }[];
  }[],
} as const;
