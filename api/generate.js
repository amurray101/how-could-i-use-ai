import Anthropic from '@anthropic-ai/sdk';

export const config = {
  maxDuration: 60,
};

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const PROFESSION_CONTEXT = {
  farmer:
    'Farmer (agriculture, crops, livestock, farm management, soil health, irrigation, supply chain)',
  marketer:
    'Marketer (digital marketing, advertising, brand management, content creation, analytics, social media)',
  'real-estate-agent':
    'Real Estate Agent (property sales, listings, client management, market analysis, staging, negotiations)',
  'public-equities-investor':
    'Public Equities Investor (stock analysis, portfolio management, financial research, market monitoring, earnings analysis)',
  'elementary-school-teacher':
    'Elementary School Teacher (K-5 education, lesson planning, classroom management, parent communication, grading, differentiated instruction, IEPs)',
  'college-economics-professor':
    'College Economics Professor (university teaching, research papers, curriculum design, office hours, graduate advising, peer review, grant writing)',
  mom:
    'Mom / Stay-at-Home Parent (family scheduling, meal planning, household management, budgeting, childcare coordination, school volunteering, errands)',
  'bakery-owner':
    'Bakery Owner (baking production, recipe development, inventory management, pricing, customer orders, social media marketing, health inspections, staffing)',
  'hair-stylist':
    'Hair Stylist (client consultations, cutting & coloring, appointment scheduling, product inventory, social media marketing, continuing education, salon management)',
  'formula-1-driver':
    'Formula 1 Driver (race preparation, simulator training, physical conditioning, data analysis, media obligations, sponsor events, team engineering briefings, travel)',
  reporter:
    'Reporter / Journalist (news gathering, source development, interviewing, writing articles, fact-checking, deadline management, beat coverage, editorial meetings)',
  'venture-capitalist':
    'Venture Capitalist (deal sourcing, due diligence, pitch meetings, portfolio management, board meetings, LP reporting, market research, networking)',
  painter:
    'Painter / Fine Artist (studio practice, commission work, gallery submissions, art shows, materials sourcing, social media presence, pricing, client relations)',
  'influencer-creator':
    'Influencer / Content Creator (content filming & editing, social media management, brand partnerships, audience engagement, analytics, sponsorship negotiations, trend research)',
  'big-tech-employee':
    'Big Tech Employee / Software Engineer (coding, code reviews, sprint planning, design docs, 1-on-1s, performance reviews, oncall rotations, cross-team collaboration)',
  'series-a-startup-employee':
    'Series A Startup Employee (wearing many hats, product development, customer calls, fundraising support, rapid iteration, documentation, hiring, growth experiments)',
  'construction-manager':
    'Construction Manager (project scheduling, subcontractor coordination, safety inspections, budget tracking, permit management, client updates, site walkthroughs, RFIs)',
  architect:
    'Architect (design development, client presentations, CAD/BIM modeling, building code review, construction administration, site visits, project management, specifications)',
  'functional-medicine-doctor':
    'Functional Medicine Doctor (patient intake, lab interpretation, treatment protocols, supplement recommendations, follow-up care, research review, practice management)',
  'pilates-studio-owner':
    'Boutique Pilates Studio Owner (teaching classes, client programming, studio scheduling, marketing, instructor management, equipment maintenance, bookkeeping, retention)',
};

const ALLOWED_PROFESSIONS = Object.keys(PROFESSION_CONTEXT);

const BLOCKED_PROFESSIONS = [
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
  for (const blocked of BLOCKED_PROFESSIONS) {
    if (lower.includes(blocked)) return false;
  }
  if (/https?:|www\.|<script|[{}();\[\]]|^\d+$/.test(lower)) return false;
  return true;
}

function buildPrompt(professionId, customProfession) {
  const context = customProfession
    ? customProfession
    : PROFESSION_CONTEXT[professionId];

  return `You are a domain expert AND an AI tools expert. Generate a concise JSON weekly schedule for: ${context}

EXACT structure (follow precisely):
{
  "schedule": {
    "monday": [
      {
        "title": "Short task name",
        "start": "08:00",
        "end": "09:30",
        "category": "Category name",
        "category_index": 0,
        "description": "One sentence: what this task involves concretely.",
        "ai_opportunity": {
          "ai_type": "time_saver",
          "description": "One sentence: how AI helps with this specific task.",
          "time_with_ai": "20 min",
          "time_saved": "Save ~70 min",
          "difficulty": "easy",
          "tool": { "name": "Claude", "url": "https://claude.ai", "free_tier": true }
        }
      }
    ],
    "tuesday": [], "wednesday": [], "thursday": [], "friday": []
  },
  "summary": { "total_weekly_hours": "42 hrs", "total_with_ai": "28 hrs", "time_saved": "14 hrs", "enhanced_tasks": 5 },
  "quick_wins": [
    {
      "title": "Action title",
      "description": "What to do (1 sentence).",
      "time_to_implement": "15 min",
      "prompt": "Ready-to-paste prompt with [PLACEHOLDERS]."
    }
  ]
}

Rules:
- EXACTLY 3 events per day (Mon-Fri). No more, no less.
- 24-hour time format, events between 06:00-19:00, no overlaps.
- 5 categories: 0=planning/strategy, 1=communication/meetings, 2=creative/content, 3=analysis/research, 4=admin/operations.
- Keep ALL descriptions to 1 sentence max. Keep ai_opportunity descriptions to 1 sentence max.
- Be profession-specific: a farmer starts at 6am, an investor watches market hours, etc.
- Recommend Claude (https://claude.ai, free_tier: true) as default tool. Only use others (Canva, Otter.ai, etc.) when Claude genuinely can't do the task.
- quick_wins: exactly 3 items. Each prompt should use [BRACKETS] for user placeholders.
- summary totals must be realistic and consistent. "enhanced_tasks" counts total enhancer-type events.

AI TYPE — CRITICAL DISTINCTION:
- "ai_type": "time_saver" — AI genuinely reduces the time this task takes. Set "time_saved" to actual savings (e.g. "Save ~45 min"). Set "time_with_ai" to the reduced duration.
- "ai_type": "enhancer" — AI improves quality, accuracy, or experience but the task takes roughly the same time. Set "time_saved" to "Same time". Set "time_with_ai" to the same duration as the original task. Add "enhancement_label" describing the benefit (e.g. "More accurate", "Better insights", "Higher quality", "More data-driven", "Better client experience").
- Be honest: a haircut still takes 45 min with AI — that's an enhancer. Writing a report in 20 min instead of 60 min — that's a time_saver. Don't fabricate time savings.
- Every schedule should have a realistic MIX of both types.

- Return ONLY valid JSON. No markdown, no code fences, no trailing commas.`;
}

function parseJsonResponse(text) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
  }

  // Extract the JSON object between first { and last }
  const firstBrace = cleaned.indexOf('{');
  if (firstBrace === -1) throw new Error('No JSON object found in response');
  const lastBrace = cleaned.lastIndexOf('}');
  if (lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  } else {
    cleaned = cleaned.slice(firstBrace);
  }

  // Try parsing as-is first
  try {
    return JSON.parse(cleaned);
  } catch { /* continue to repair */ }

  // Repair pass: fix common issues
  let repaired = cleaned
    .replace(/,\s*([}\]])/g, '$1')                    // trailing commas
    .replace(/([^\\])\\(?!["\\/bfnrtu])/g, '$1\\\\')  // stray backslashes
    .replace(/}\s*{/g, '},{')                          // missing commas between objects
    .replace(/]\s*\[/g, '],[')                         // missing commas between arrays
    .replace(/"\s*{/g, '",{')                          // missing comma after string before object
    .replace(/}\s*"/g, '},"')                          // missing comma after object before string
    .replace(/"\s*"/g, '","');                          // missing comma between strings

  try {
    return JSON.parse(repaired);
  } catch { /* continue to truncation repair */ }

  // Last resort: find the longest valid JSON by progressively truncating
  // Walk backwards from the end, trying to close brackets at each } or ] boundary
  for (let i = repaired.length - 1; i > repaired.length / 2; i--) {
    if (repaired[i] === '}' || repaired[i] === ']' || repaired[i] === '"') {
      const slice = repaired.slice(0, i + 1);
      // Count open/close brackets to determine what needs closing
      let inStr = false, esc = false;
      const stack = [];
      for (let j = 0; j < slice.length; j++) {
        const ch = slice[j];
        if (esc) { esc = false; continue; }
        if (ch === '\\' && inStr) { esc = true; continue; }
        if (ch === '"') { inStr = !inStr; continue; }
        if (inStr) continue;
        if (ch === '{') stack.push('}');
        else if (ch === '[') stack.push(']');
        else if ((ch === '}' || ch === ']') && stack.length) stack.pop();
      }
      let candidate = slice;
      if (inStr) candidate += '"';
      while (stack.length) candidate += stack.pop();
      try {
        return JSON.parse(candidate);
      } catch { continue; }
    }
  }

  throw new Error('Could not parse or repair JSON response');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { profession, custom_profession } = req.body;

  if (custom_profession) {
    if (!isProfessionSafe(custom_profession)) {
      return res.status(400).json({
        error: 'Sorry, we can only generate schedules for legal, ethical, and safe professions. Please try a different one.',
      });
    }
  } else if (!profession || !ALLOWED_PROFESSIONS.includes(profession)) {
    return res.status(400).json({ error: 'Invalid profession' });
  }

  // Use streaming to keep the connection alive and avoid Vercel gateway timeouts.
  // Stream text chunks as newline-delimited JSON events, with the final event
  // containing the complete parsed result.
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  // Send initial ping immediately to establish the stream
  res.write(`data: {"type":"progress"}\n\n`);

  // Send heartbeat every 3 seconds to keep the Vercel gateway alive
  const heartbeat = setInterval(() => {
    try {
      res.write(`data: {"type":"progress"}\n\n`);
    } catch {
      clearInterval(heartbeat);
    }
  }, 3000);

  const prompt = buildPrompt(profession, custom_profession);

  // Retry up to 2 times for transient API errors (overloaded, rate limited)
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      let fullText = '';

      const stream = client.messages.stream({
        model: 'claude-sonnet-4-5',
        max_tokens: 4096,
        messages: [{ role: 'user', content: prompt }],
      });

      stream.on('text', (text) => {
        fullText += text;
      });

      const finalMessage = await stream.finalMessage();
      clearInterval(heartbeat);
      fullText = finalMessage.content[0].text;

      const parsed = parseJsonResponse(fullText);
      res.write(`data: ${JSON.stringify({ type: 'result', data: parsed })}\n\n`);
      res.end();
      return;
    } catch (err) {
      const isTransient = err?.status === 529 || err?.status === 429 ||
        err?.message?.includes('Overloaded') || err?.message?.includes('overloaded');
      console.error(`Attempt ${attempt + 1} error:`, err?.message || err);

      if (isTransient && attempt === 0) {
        // Wait 3 seconds before retry for transient errors
        await new Promise(r => setTimeout(r, 3000));
        continue;
      }

      clearInterval(heartbeat);
      res.write(`data: ${JSON.stringify({ type: 'error', error: 'Failed to generate content. Please try again.', _debug: { msg: err?.message?.slice(0, 200), status: err?.status } })}\n\n`);
      res.end();
      return;
    }
  }
}
