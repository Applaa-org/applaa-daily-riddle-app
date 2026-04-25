import type { ThemeName } from "@/components/applaa/presets/themes";

export interface AppItem {
  id: number;
  title: string;
  subtitle?: string;
  image?: string;
  badge?: string;
  value?: string;
  category?: string;
  date?: string;
  progress?: number;
  [key: string]: unknown;
}

export interface AppStat {
  label: string;
  value: string;
  icon: string;
  trend?: "up" | "down" | "neutral";
}

export interface AppConfig {
  name: string;
  tagline: string;
  emoji: string;
  theme: ThemeName;
  stats: AppStat[];
  items: AppItem[];
  categories: string[];
  cta: {
    label: string;
    icon?: string;
  };
  features: {
    search?: boolean;
    filter?: boolean;
    stats?: boolean;
    detail?: boolean;
    counter?: boolean;
    progress?: boolean;
    admin?: boolean;
    offline?: boolean;
  };
}

export const APP_CONFIG: AppConfig = {
  name: "Daily Riddle",
  tagline: "One brain teaser, every day",
  emoji: "🧩",
  theme: "DARK_ACADEMIA",
  stats: [
    { label: "Total Riddles", value: "24", icon: "📚" },
    { label: "Solved", value: "18", icon: "✅" },
    { label: "Streak", value: "7 days", icon: "🔥" },
  ],
  items: [
    {
      id: 1,
      title: "The More You Take",
      subtitle: "What has hands but can't clap?",
      badge: "🧠",
      image: "https://picsum.photos/seed/clock/400/200",
      category: "Classic",
      date: "Today",
    },
    {
      id: 2,
      title: "Shadow Walker",
      subtitle: "I have no feet, yet I always run. What am I?",
      badge: "👻",
      image: "https://picsum.photos/seed/shadow/400/200",
      category: "Classic",
      date: "Yesterday",
    },
    {
      id: 3,
      title: "The Secret Keeper",
      subtitle: "I can be cracked, I can be made. I can be told, I can be played. What am I?",
      badge: "🗝️",
      image: "https://picsum.photos/seed/joke/400/200",
      category: "Wordplay",
      date: "2 days ago",
    },
    {
      id: 4,
      title: "Morning Mystery",
      subtitle: "What gets wetter the more it dries?",
      badge: "💧",
      image: "https://picsum.photos/seed/towel/400/200",
      category: "Classic",
      date: "3 days ago",
    },
    {
      id: 5,
      title: "The Silent Messenger",
      subtitle: "I speak without a mouth and hear without ears. I have no body, but I come alive with the wind. What am I?",
      badge: "🌬️",
      image: "https://picsum.photos/seed/echo/400/200",
      category: "Nature",
      date: "4 days ago",
    },
    {
      id: 6,
      title: "The Traveler",
      subtitle: "I can fly without wings. I can cry without eyes. Wherever I go, darkness follows me. What am I?",
      badge: "🌙",
      image: "https://picsum.photos/seed/cloud/400/200",
      category: "Nature",
      date: "5 days ago",
    },
  ],
  categories: ["All", "Classic", "Wordplay", "Nature", "Logic"],
  cta: {
    label: "Today's Riddle",
    icon: "🎯",
  },
  features: {
    stats: true,
    search: false,
    filter: true,
    detail: true,
    counter: false,
    progress: false,
    admin: false,
    offline: false,
  },
};
