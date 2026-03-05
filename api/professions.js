import { Redis } from '@upstash/redis';
import Anthropic from '@anthropic-ai/sdk';

export const config = {
  maxDuration: 30,
};

// Hardcoded profession IDs — community professions matching these are skipped
const HARDCODED_IDS = [
  'farmer', 'marketer', 'real-estate-agent', 'public-equities-investor',
  'elementary-school-teacher', 'college-economics-professor', 'mom',
  'bakery-owner', 'hair-stylist', 'formula-1-driver', 'reporter',
  'venture-capitalist', 'painter', 'influencer-creator', 'big-tech-employee',
  'series-a-startup-employee', 'construction-manager', 'architect',
  'functional-medicine-doctor', 'pilates-studio-owner',
];

const BLOCKED_TERMS = [
  'drug dealer', 'drug trafficker', 'hitman', 'assassin', 'hacker', 'cybercriminal',
  'human trafficker', 'arms dealer', 'weapons dealer', 'terrorist', 'pirate',
  'scammer', 'con artist', 'fraudster', 'identity thief', 'counterfeiter',
  'smuggler', 'poacher', 'loan shark', 'bookie', 'illegal gambling',
  'pickpocket', 'burglar', 'robber', 'thief', 'carjacker',
  'money launderer', 'extortionist', 'blackmailer', 'kidnapper',
  'sex worker', 'escort', 'pimp', 'prostitute', 'stripper',
  'child', 'minor', 'slave', 'slavery',
  'arsonist', 'stalker', 'spy', 'mercenary',
];

function isProfessionSafe(name) {
  const lower = name.toLowerCase().trim();
  if (lower.length < 3 || lower.length > 80) return false;
  for (const blocked of BLOCKED_TERMS) {
    if (lower.includes(blocked)) return false;
  }
  if (/https?:|www\.|<script|[{}();\[\]]|^\d+$/.test(lower)) return false;
  return true;
}

function toSlug(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function getRedis() {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

// Style reference: the Farmer avatar SVG (converted from JSX to plain SVG)
const EXAMPLE_AVATAR_SVG = `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="60" cy="38" rx="38" ry="8" fill="#D4A23A"/>
  <path d="M32 38 C32 18, 88 18, 88 38" fill="#E8B84B"/>
  <ellipse cx="60" cy="38" rx="28" ry="6" fill="#D4A23A"/>
  <rect x="46" y="24" width="28" height="4" rx="2" fill="#C1922E"/>
  <circle cx="60" cy="52" r="18" fill="#F5D0A9"/>
  <circle cx="53" cy="50" r="2.5" fill="#3D3125"/>
  <circle cx="67" cy="50" r="2.5" fill="#3D3125"/>
  <circle cx="54" cy="49" r="0.8" fill="white"/>
  <circle cx="68" cy="49" r="0.8" fill="white"/>
  <path d="M54 57 Q60 62 66 57" stroke="#3D3125" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <circle cx="48" cy="55" r="3" fill="#F0B090" opacity="0.6"/>
  <circle cx="72" cy="55" r="3" fill="#F0B090" opacity="0.6"/>
  <rect x="55" y="68" width="10" height="6" fill="#F5D0A9"/>
  <rect x="38" y="74" width="44" height="42" rx="4" fill="#5B8A3C"/>
  <rect x="42" y="74" width="36" height="12" rx="2" fill="#C94C4C"/>
  <rect x="44" y="84" width="12" height="32" rx="2" fill="#4A7830"/>
  <rect x="64" y="84" width="12" height="32" rx="2" fill="#4A7830"/>
  <rect x="48" y="88" width="24" height="16" rx="2" fill="#4A7830"/>
  <rect x="54" y="92" width="12" height="8" rx="1" fill="#3D6825"/>
  <rect x="26" y="76" width="14" height="8" rx="4" fill="#C94C4C"/>
  <rect x="80" y="76" width="14" height="8" rx="4" fill="#C94C4C"/>
  <circle cx="24" cy="80" r="5" fill="#F5D0A9"/>
  <circle cx="96" cy="80" r="5" fill="#F5D0A9"/>
  <rect x="94" y="40" width="3" height="50" rx="1" fill="#8B6914"/>
  <path d="M90 42 L95.5 30 L101 42" stroke="#8B6914" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <line x1="95.5" y1="30" x2="95.5" y2="42" stroke="#8B6914" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="40" y="114" width="16" height="10" rx="3" fill="#6B4226"/>
  <rect x="64" y="114" width="16" height="10" rx="3" fill="#6B4226"/>
  <rect x="36" y="120" width="22" height="8" rx="4" fill="#5A3720"/>
  <rect x="62" y="120" width="22" height="8" rx="4" fill="#5A3720"/>
</svg>`;

function sanitizeSvg(svg) {
  if (!svg || typeof svg !== 'string') return null;
  // Extract just the SVG tag if wrapped in markdown/text
  const match = svg.match(/<svg[\s\S]*<\/svg>/i);
  if (!match) return null;
  let clean = match[0];
  // Remove dangerous content
  clean = clean.replace(/<script[\s\S]*?<\/script>/gi, '');
  clean = clean.replace(/\s+on\w+="[^"]*"/gi, '');
  clean = clean.replace(/\s+on\w+='[^']*'/gi, '');
  clean = clean.replace(/<style[\s\S]*?<\/style>/gi, '');
  clean = clean.replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '');
  clean = clean.replace(/<image[^>]*\/?>/gi, '');
  clean = clean.replace(/<use[^>]*\/?>/gi, '');
  return clean;
}

async function generateAvatar(professionLabel) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  const client = new Anthropic({ apiKey });

  const response = await client.messages.create({
    model: 'claude-sonnet-4-5-20250514',
    max_tokens: 4096,
    messages: [{
      role: 'user',
      content: `Generate a simple, hand-drawn cartoon SVG avatar for a "${professionLabel}".

STRICT REQUIREMENTS:
- viewBox="0 0 120 160"
- Same cartoon style as this Farmer example:
${EXAMPLE_AVATAR_SVG}
- Show a full cartoon person from head to feet
- Include profession-specific clothing and ONE prop/tool in a hand
- Use simple shapes: circle, rect, ellipse, path, line
- Warm, friendly face with dot eyes, small white eye shine circles, a curved smile path, rosy cheek circles
- Muted, pleasant color palette
- Hair on top of head (style appropriate to character)
- Two arms extending from torso with circle hands
- Shoes/boots at the bottom
- NO text, NO foreignObject, NO image tags, NO script tags, NO style tags
- NO event handlers (onclick, onmouseover, etc.)
- Use standard SVG attributes (stroke-width, stroke-linecap, NOT camelCase)
- Output ONLY the raw <svg>...</svg> tag. No markdown fences, no explanation.`
    }]
  });

  const svg = sanitizeSvg(response.content[0].text);
  return svg;
}

export default async function handler(req, res) {
  try {
  // CORS headers for frontend
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  let redis;
  try {
    redis = getRedis();
  } catch (initErr) {
    console.error('Redis init error:', initErr);
    redis = null;
  }

  // ── GET: return community professions ──
  if (req.method === 'GET') {
    if (!redis) {
      return res.status(200).json({ professions: [] });
    }

    try {
      // Get top 50 slugs by popularity (descending score)
      const slugs = await redis.zrange('community_professions_sorted', 0, 49, { rev: true });

      if (!slugs || slugs.length === 0) {
        return res.status(200).json({ professions: [] });
      }

      // Fetch details for each slug
      const pipeline = redis.pipeline();
      for (const slug of slugs) {
        pipeline.hgetall(`community_profession:${slug}`);
      }
      const results = await pipeline.exec();

      const professions = results
        .map((data, i) => {
          if (!data || !data.label) return null;
          return {
            id: `custom:${slugs[i]}`,
            label: data.label,
            slug: slugs[i],
            count: parseInt(data.count, 10) || 1,
            avatar: data.avatar || null,
          };
        })
        .filter(Boolean);

      return res.status(200).json({ professions });
    } catch (err) {
      console.error('GET /api/professions error:', err);
      return res.status(200).json({ professions: [] });
    }
  }

  // ── POST: save a community profession ──
  if (req.method === 'POST') {
    if (!redis) {
      return res.status(200).json({ status: 'skipped', reason: 'no storage configured' });
    }

    const { label } = req.body || {};

    if (!label || typeof label !== 'string') {
      return res.status(400).json({ error: 'Missing profession label' });
    }

    const trimmed = label.trim();

    if (!isProfessionSafe(trimmed)) {
      return res.status(400).json({ error: 'Invalid profession' });
    }

    const slug = toSlug(trimmed);

    // Don't duplicate hardcoded professions
    if (HARDCODED_IDS.includes(slug)) {
      return res.status(200).json({ status: 'already_exists' });
    }

    try {
      const exists = await redis.exists(`community_profession:${slug}`);

      if (exists) {
        // Increment count for existing profession
        await redis.hincrby(`community_profession:${slug}`, 'count', 1);
        await redis.zincrby('community_professions_sorted', 1, slug);
      } else {
        // Create new community profession
        await redis.hset(`community_profession:${slug}`, {
          label: trimmed,
          createdAt: new Date().toISOString(),
          count: 1,
        });
        await redis.zadd('community_professions_sorted', { score: 1, member: slug });

        // Generate SVG avatar for the new profession
        try {
          const avatar = await generateAvatar(trimmed);
          if (avatar) {
            await redis.hset(`community_profession:${slug}`, { avatar });
          }
        } catch (avatarErr) {
          console.error('Avatar generation error:', avatarErr);
          // Non-fatal — profession is saved, avatar can be retried later
        }
      }

      return res.status(201).json({ status: 'created', id: `custom:${slug}` });
    } catch (err) {
      console.error('POST /api/professions error:', err);
      return res.status(500).json({ error: 'Failed to save profession' });
    }
  }

  // ── DELETE: admin-only removal of community professions ──
  if (req.method === 'DELETE') {
    const adminSecret = process.env.ADMIN_SECRET;
    if (!adminSecret) {
      return res.status(403).json({ error: 'Admin not configured' });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '');
    if (token !== adminSecret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { slug } = req.body || {};
    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({ error: 'Missing slug' });
    }

    if (!redis) {
      return res.status(500).json({ error: 'No storage configured' });
    }

    try {
      await redis.del(`community_profession:${slug}`);
      await redis.zrem('community_professions_sorted', slug);
      return res.status(200).json({ status: 'deleted', slug });
    } catch (err) {
      console.error('DELETE /api/professions error:', err);
      return res.status(500).json({ error: 'Failed to delete profession' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
  } catch (topErr) {
    console.error('Unhandled error in /api/professions:', topErr);
    return res.status(500).json({ error: topErr.message });
  }
}
