import { weddingConfig } from '../config/weddingConfig';

export interface RsvpPayload {
  guestName: string;
  attending: boolean;
  guestCount: number;
  events: string[];
  notes: string;
  createdAt: string;
}

export interface WishPayload {
  name: string;
  family: 'Both Families' | 'Gaur Family' | 'Kishore Family';
  message: string;
  createdAt: string;
}

const RSVP_KEY = 'amanika_rsvps';
const WISH_KEY = 'amanika_wishes';

const DEFAULT_WISHES: WishPayload[] = [
  {
    name: 'The Gaur & Kishore Elders',
    family: 'Both Families',
    message: 'May your union be blessed with lifelong harmony, laughter, and shared purpose.',
    createdAt: '2026-12-01T10:00:00Z',
  },
  {
    name: 'Dr. R. K. Sharma & Family',
    family: 'Gaur Family',
    message: 'Heartiest congratulations to Dr. Aman & Dr. Malvika! Counting down the days to Jim Corbett.',
    createdAt: '2026-12-02T10:00:00Z',
  },
  {
    name: 'Mehta Family, Delhi',
    family: 'Kishore Family',
    message: 'Two wonderful doctors and two gracious families coming together — wishing you endless joy!',
    createdAt: '2026-12-03T10:00:00Z',
  },
];

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export async function submitRsvp(payload: RsvpPayload): Promise<{ ok: boolean; synced: boolean }> {
  const { mode, supabaseUrl, supabaseAnonKey, googleAppsScriptWebhookUrl } = weddingConfig.backend;
  let synced = false;

  try {
    if (mode === 'supabase' && supabaseUrl && supabaseAnonKey) {
      const res = await fetch(`${supabaseUrl}/rest/v1/rsvps`, {
        method: 'POST',
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      });
      synced = res.ok;
    } else if (mode === 'googleAppsScript' && googleAppsScriptWebhookUrl) {
      await fetch(googleAppsScriptWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'rsvp', ...payload }),
      });
      synced = true;
    }
  } catch {
    // Keep a local copy; the guest is also offered WhatsApp delivery.
  }

  const list = safeRead<RsvpPayload[]>(RSVP_KEY, []);
  list.unshift(payload);
  safeWrite(RSVP_KEY, list);
  return { ok: true, synced };
}

export async function fetchWishes(): Promise<WishPayload[]> {
  const { mode, supabaseUrl, supabaseAnonKey } = weddingConfig.backend;
  if (mode === 'supabase' && supabaseUrl && supabaseAnonKey) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/wishes?order=createdAt.desc&limit=40`, {
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      });
      if (res.ok) return (await res.json()) as WishPayload[];
    } catch {
      // Fallback to localStorage below
    }
  }
  return safeRead<WishPayload[]>(WISH_KEY, DEFAULT_WISHES);
}

export async function submitWish(payload: WishPayload): Promise<WishPayload[]> {
  const { mode, supabaseUrl, supabaseAnonKey, googleAppsScriptWebhookUrl } = weddingConfig.backend;

  try {
    if (mode === 'supabase' && supabaseUrl && supabaseAnonKey) {
      await fetch(`${supabaseUrl}/rest/v1/wishes`, {
        method: 'POST',
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } else if (mode === 'googleAppsScript' && googleAppsScriptWebhookUrl) {
      await fetch(googleAppsScriptWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'wish', ...payload }),
      });
    }
  } catch {
    // Keep the wish locally if the remote service is unavailable.
  }

  const current = safeRead<WishPayload[]>(WISH_KEY, DEFAULT_WISHES);
  const next = [payload, ...current];
  safeWrite(WISH_KEY, next);
  return next;
}
