// ============================================================
// EDIT THIS FILE WITH YOUR OWN DETAILS & SOCIAL LINKS
// ============================================================
const CONTACT = {
  // Country code + number with NO '+' or spaces (India +91)
  whatsappNumber: "917302266571",
  // Formatted display number for vCard & labels
  displayPhone: "+91 73022 66571",
  // Your WhatsApp Community invite URL
  whatsappCommunityUrl: "https://chat.whatsapp.com/BOHJHD5dYpd43VzcNBgLpw",
  // Your email address for direct "Send via Email" & vCard
  email: "anmolgola1318@gmail.com",
  // GitHub username for live stats badge
  githubUsername: "ANMOLGOLA",
  // Optional: paste a free Web3Forms access key (https://web3forms.com)
  // to send emails silently without opening the mail app
  web3formsKey: "",
};

window.PROFILE_CONFIG = {
  // Canonical public URL of this LinkTree hub
  siteUrl: "https://links.anmolgola.me",
  // Basic Info
  name: "Anmol Gola",
  handle: "@anmolgola",
  roles: [
    "Full-Stack Developer",
    "Cloud & AI Builder",
    "Open-Source Creator",
    "Tech Explorer",
  ],
  bio: "Building modern web & AI experiences, shipping projects, and connecting with creators & engineers everywhere. Tap any link, save my contact, or flip this card for my instant QR!",
  location: "India",
  status: "Open to collaborations",
  avatarUrl: "./avatar.jpg",
  initials: "AG",

  contact: CONTACT,

  // Default appearance: "dark" | "light"
  defaultMode: "dark",
  // Default color mood: "violet" | "aurora" | "sunset"
  defaultAccent: "violet",

  // Uploaded Live Video Wallpapers
  // heavy: true is automatically skipped on mobile/slow connections for instant load
  wallpapers: [
    { id: "wp1", label: "Scene 1", src: "./22070-325253460_medium.mp4", heavy: false },
    { id: "wp2", label: "Scene 2", src: "./26097-357512275_medium.mp4", heavy: true },
    { id: "wp3", label: "Scene 3", src: "./51587-465226632_medium.mp4", heavy: false },
  ],

  links: [
    {
      id: "linkedin",
      title: "LinkedIn",
      subtitle: "Professional profile & network",
      handle: "in/anmolgola66571",
      url: "https://www.linkedin.com/in/anmolgola66571",
      category: "work",
      color: "#0A66C2",
      icon: "linkedin",
      badge: "Connect",
    },
    {
      id: "github",
      title: "GitHub",
      subtitle: "Open-source repositories & code",
      handle: "@ANMOLGOLA",
      url: "https://github.com/ANMOLGOLA",
      category: "work",
      color: "#8B5CF6",
      icon: "github",
      badge: "Code",
    },
    {
      id: "portfolio",
      title: "Portfolio Website",
      subtitle: "Projects, experience & interactive showcases",
      handle: "anmolgola.me",
      url: "https://anmolgola.me",
      category: "work",
      color: "#6366F1",
      icon: "globe",
      badge: "Featured",
    },
    {
      id: "google-dev",
      title: "Google Developer",
      subtitle: "Badges, events & dev profile",
      handle: "g.dev/anmolgola",
      url: "https://g.dev/anmolgola",
      category: "work",
      color: "#4285F4",
      icon: "googleDev",
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      subtitle: "Chat with me directly on WhatsApp",
      handle: CONTACT.displayPhone,
      url: `https://wa.me/${CONTACT.whatsappNumber}`,
      category: "connect",
      color: "#25D366",
      icon: "whatsapp",
    },
    {
      id: "whatsapp-community",
      title: "WhatsApp Community",
      subtitle: "Join our tech & builders community group",
      handle: "Community Invite",
      url: CONTACT.whatsappCommunityUrl,
      category: "connect",
      color: "#128C7E",
      icon: "whatsappCommunity",
      badge: "Join",
    },
    {
      id: "instagram-1",
      title: "Instagram",
      subtitle: "Personal life & daily updates",
      handle: "@anmol_gola_18",
      url: "https://www.instagram.com/anmol_gola_18",
      category: "social",
      color: "#E1306C",
      icon: "instagram",
    },
    {
      id: "instagram-2",
      title: "Instagram Creator",
      subtitle: "Tech, reels & community page",
      handle: "@anmolgola.in",
      url: "https://www.instagram.com/anmolgola.in",
      category: "social",
      color: "#C13584",
      icon: "instagram",
      badge: "Creator",
    },
    {
      id: "x",
      title: "X (Twitter)",
      subtitle: "Thoughts, threads & tech updates",
      handle: "@Anmol46503",
      url: "https://x.com/Anmol46503",
      category: "social",
      color: "#38BDF8",
      icon: "x",
    },
    {
      id: "email",
      title: "Email",
      subtitle: "Direct inbox for work & collabs",
      handle: CONTACT.email,
      url: `mailto:${CONTACT.email}`,
      category: "connect",
      color: "#EA4335",
      icon: "mail",
    },
  ],
};
