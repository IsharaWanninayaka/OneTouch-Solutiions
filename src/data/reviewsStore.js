// Shared Reviews Store & Top-10 Best Reviews Selection Logic

export const REVIEWS_STORAGE_KEY = "ots_client_reviews_v1";
export const REVIEWS_UPDATED_EVENT = "ots-reviews-updated";

// 10 Spaced Constellation Coordinates for the desktop orbit display
export const CONSTELLATION_SLOTS = [
  { left: "1%", top: "12%", size: "w-12 h-12", delay: "0s", parallax: 0.25 },
  { left: "18%", top: "25%", size: "w-14 h-14", delay: "1.2s", parallax: -0.2 },
  { left: "1%", top: "58%", size: "w-11 h-11", delay: "2.4s", parallax: 0.18 },
  { left: "19%", top: "45%", size: "w-7 h-7", delay: "1.8s", parallax: -0.15 },
  { left: "10%", top: "82%", size: "w-10 h-10", delay: "0.6s", parallax: 0.22 },
  { right: "1%", top: "14%", size: "w-14 h-14", delay: "0.9s", parallax: -0.25 },
  { right: "19%", top: "28%", size: "w-7 h-7", delay: "2.1s", parallax: 0.16 },
  { right: "1%", top: "52%", size: "w-12 h-12", delay: "1.5s", parallax: -0.18 },
  { right: "19%", top: "60%", size: "w-8 h-8", delay: "2.7s", parallax: 0.14 },
  { right: "10%", top: "82%", size: "w-10 h-10", delay: "1.8s", parallax: -0.2 },
];

const AVATAR_GRADIENTS = [
  "from-blue-500 to-indigo-600",
  "from-sky-500 to-cyan-600",
  "from-purple-500 to-indigo-600",
  "from-emerald-500 to-teal-700",
  "from-indigo-500 to-blue-700",
  "from-teal-500 to-emerald-700",
  "from-amber-500 to-rose-600",
  "from-rose-500 to-pink-700",
  "from-violet-500 to-indigo-800",
];

// Existing 10 Curated Reviews (natural, human-written software/web/mobile client feedback)
export const DEFAULT_REVIEWS = [
  {
    id: "default-0",
    name: "Ravindu Jay",
    role: "Founder, JayCorp Digital",
    image: "/images/ravindu%20.png",
    fallbackInitials: "RJ",
    avatarBg: "from-blue-500 to-indigo-600",
    rating: 5,
    date: "2 weeks ago",
    createdAt: 1700000010000,
    quote:
      "Great service! They built our company website and booking page, and it looks really clean. Easy to talk to and finished right on time.",
    pos: CONSTELLATION_SLOTS[0],
  },
  {
    id: "default-1",
    name: "Nimesh.M",
    role: "Operations Manager, LankaTrade",
    image: "/images/Nimesh%20M.png",
    fallbackInitials: "NM",
    avatarBg: "from-sky-500 to-cyan-600",
    rating: 5,
    date: "3 weeks ago",
    createdAt: 1700000009000,
    quote:
      "We used to track all our stock in Excel before OneTouch made our billing and inventory system. Staff picked it up fast and their support is always quick.",
    pos: CONSTELLATION_SLOTS[1],
  },
  {
    id: "default-2",
    name: "Malshi Wijesekara",
    role: "Co-Owner, Aura Retail",
    image: "/images/malshi.jpeg",
    fallbackInitials: "MW",
    avatarBg: "from-purple-500 to-indigo-600",
    rating: 5,
    date: "1 month ago",
    createdAt: 1700000008000,
    quote:
      "Really happy with our order app. We asked for a few layout changes along the way and they updated everything without any hassle. Very friendly team.",
    pos: CONSTELLATION_SLOTS[2],
  },
  {
    id: "default-3",
    name: "Namal Sadun",
    role: "Director, Ceylon Transit",
    image: "/images/Namal%20Sadun.png",
    fallbackInitials: "NS",
    avatarBg: "from-emerald-500 to-teal-700",
    rating: 5,
    date: "1 month ago",
    createdAt: 1700000007000,
    quote:
      "Good team to work with. They built our Android app and admin dashboard, and everything runs smoothly. Whenever we need a small update they help right away.",
    pos: CONSTELLATION_SLOTS[3],
  },
  {
    id: "default-4",
    name: "Viraj",
    role: "Manager, SmartWarehouse",
    image: "/images/Viraj.jpeg",
    fallbackInitials: "V",
    avatarBg: "from-indigo-500 to-blue-700",
    rating: 5,
    date: "2 months ago",
    createdAt: 1700000006000,
    quote:
      "Got our warehouse management web app built by OneTouch. Everything is simple to use and works well on both desktop and phone. Definitely recommend them.",
    pos: CONSTELLATION_SLOTS[4],
  },
  {
    id: "default-5",
    name: "Salvic C",
    role: "Product Lead, FreshCart",
    image: "/images/Salvic%20C.jpeg",
    fallbackInitials: "SC",
    avatarBg: "from-teal-500 to-emerald-700",
    rating: 5,
    date: "2 months ago",
    createdAt: 1700000005000,
    quote:
      "Our old site was super slow on mobile phones. After they redesigned our online store, checkout is much faster and customers love it.",
    pos: CONSTELLATION_SLOTS[5],
  },
  {
    id: "default-6",
    name: "J Dissanayaka",
    role: "Owner, JD Retail Store",
    image: "/images/J%20Dissanayaka.png",
    fallbackInitials: "JD",
    avatarBg: "from-amber-500 to-rose-600",
    rating: 5,
    date: "3 months ago",
    createdAt: 1700000004000,
    quote:
      "We got our retail store POS system done by OneTouch. Billing is super fast now, stock updates automatically, and our cashiers learned it in one day.",
    pos: CONSTELLATION_SLOTS[6],
  },
  {
    id: "default-7",
    name: "Naveed H",
    role: "Owner, MetroMart Group",
    image: "/images/Naveed%20H.jpeg",
    fallbackInitials: "NH",
    avatarBg: "from-sky-500 to-indigo-700",
    rating: 5,
    date: "3 months ago",
    createdAt: 1700000003000,
    quote:
      "Using their POS system across our shops now. Daily sales reports are automatic and whenever we call for support they sort it out fast.",
    pos: CONSTELLATION_SLOTS[7],
  },
  {
    id: "default-8",
    name: "Dananjaya N",
    role: "Founder, QuickDrop Logistics",
    image: "/images/Dananjaya.jpeg",
    fallbackInitials: "DN",
    avatarBg: "from-rose-500 to-pink-700",
    rating: 5,
    date: "4 months ago",
    createdAt: 1700000002000,
    quote:
      "Honest pricing and solid work. They built our delivery tracking app with SMS alerts and everything works great. Thank you guys!",
    pos: CONSTELLATION_SLOTS[8],
  },
  {
    id: "default-9",
    name: "Tharaka Nuwan",
    role: "Tuition Lecturer, SmartClass",
    image: "/images/Tharaka%20Nuwan.png",
    fallbackInitials: "TN",
    avatarBg: "from-violet-500 to-indigo-800",
    rating: 5,
    date: "5 months ago",
    createdAt: 1700000001000,
    quote:
      "OneTouch built my online tuition class app. Marking attendance, sharing class recordings, and tracking monthly fees is so easy for both me and my students now.",
    pos: CONSTELLATION_SLOTS[9],
  },
];

function computeInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Ranks all reviews by quality and returns ONLY the best `limit` (default 10) reviews:
 * 1. Higher star rating (5 > 4 > 3...)
 * 2. Quality score: having a profile photo (+25) + comment richness (up to +30)
 * 3. Recency (newer submissions win ties so fresh 5-star client reviews appear in the top 10)
 * Each selected review is mapped onto a Constellation slot (0..9).
 */
export function selectBestReviews(allReviews, limit = 10) {
  const scoreReview = (rev) => {
    const rating = Number(rev.rating) || 0;
    const hasPhoto = Boolean(rev.image && String(rev.image).trim().length > 0) ? 25 : 0;
    const quoteLen = String(rev.quote || "").trim().length;
    const detailScore = Math.min(quoteLen, 300) / 10; // up to 30 pts
    const recency = Number(rev.createdAt) || 0;
    return { rating, quality: hasPhoto + detailScore, recency };
  };

  const sorted = [...allReviews].sort((a, b) => {
    const sa = scoreReview(a);
    const sb = scoreReview(b);

    if (sb.rating !== sa.rating) return sb.rating - sa.rating;
    if (Math.abs(sb.quality - sa.quality) >= 5) return sb.quality - sa.quality;
    return sb.recency - sa.recency;
  });

  return sorted.slice(0, limit).map((rev, idx) => ({
    ...rev,
    id: idx,
    pos: CONSTELLATION_SLOTS[idx % CONSTELLATION_SLOTS.length],
  }));
}

export function loadSubmittedReviews() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getDisplayReviews() {
  const submitted = loadSubmittedReviews();
  return selectBestReviews([...submitted, ...DEFAULT_REVIEWS], 10);
}

export function saveClientReview({ name, role, rating, quote, image }) {
  const cleanName = String(name || "").trim();
  const cleanRole = String(role || "").trim() || "Verified Client";
  const cleanQuote = String(quote || "").trim();
  const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));

  const newReview = {
    id: `client-${Date.now()}`,
    name: cleanName,
    role: cleanRole,
    image: image || "",
    fallbackInitials: computeInitials(cleanName),
    avatarBg: AVATAR_GRADIENTS[Math.floor(Math.random() * AVATAR_GRADIENTS.length)],
    rating: numericRating,
    date: "Just now",
    createdAt: Date.now(),
    quote: cleanQuote,
  };

  if (typeof window !== "undefined") {
    const existing = loadSubmittedReviews();
    const updated = [newReview, ...existing];
    window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(REVIEWS_UPDATED_EVENT));
  }

  return newReview;
}
