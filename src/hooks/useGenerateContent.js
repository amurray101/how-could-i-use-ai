import { useState, useEffect } from 'react';
import { getCache, setCache, isCacheStale } from '../utils/cache';
import { devMocks } from '../data/devMocks';

async function fetchContent(profession) {
  const body = profession.isCustom
    ? { custom_profession: profession.customName }
    : { profession: profession.id };

  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error('Failed to generate content');
  }

  // Handle SSE streaming response from the API
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('text/event-stream')) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      // Process complete SSE events
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const event = JSON.parse(line.slice(6));
            if (event.type === 'result') {
              return event.data;
            }
            if (event.type === 'error') {
              throw new Error(event.error);
            }
          } catch (parseErr) {
            // Ignore progress pings or malformed events
            if (parseErr.message !== 'Failed to generate content. Please try again.') {
              continue;
            }
            throw parseErr;
          }
        }
      }
    }

    throw new Error('Stream ended without result');
  }

  // Fallback: regular JSON response
  return res.json();
}

function buildCustomMock(professionName) {
  const name = professionName || 'Professional';
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const schedule = {};
  const tasks = [
    { title: 'Morning planning & email triage', cat: 'Planning & Strategy', ci: 0, start: '08:00', end: '08:45' },
    { title: 'Core work block', cat: 'Creative & Content', ci: 2, start: '09:00', end: '11:30' },
    { title: 'Team check-in / client calls', cat: 'Communication & Meetings', ci: 1, start: '11:30', end: '12:30' },
    { title: 'Research & skill development', cat: 'Analysis & Research', ci: 3, start: '13:30', end: '15:00' },
    { title: 'Admin, invoicing & scheduling', cat: 'Admin & Operations', ci: 4, start: '15:30', end: '16:30' },
  ];
  for (const day of days) {
    schedule[day] = tasks.map((t) => ({
      title: t.title,
      start: t.start,
      end: t.end,
      category: t.cat,
      category_index: t.ci,
      description: `Typical ${name.toLowerCase()} task: ${t.title.toLowerCase()}. This placeholder will be replaced with real AI-generated content in production.`,
      ai_opportunity: {
        description: `Use Claude to help with this task — paste your context and ask for specific help. In production, this will contain detailed, profession-specific AI advice for ${name.toLowerCase()} work.`,
        time_with_ai: '15 min',
        time_saved: 'Save ~30 min',
        difficulty: 'easy',
        tool: { name: 'Claude', url: 'https://claude.ai', free_tier: true },
      },
    }));
  }
  return {
    schedule,
    summary: { total_weekly_hours: 45, total_with_ai: 34, time_saved: 11 },
    quick_wins: [
      {
        title: `Ask Claude about your ${name.toLowerCase()} workflow`,
        description: `Describe your typical day as a ${name.toLowerCase()} and ask Claude to identify the top 5 tasks where AI could save you time.`,
        time_to_implement: '5 min',
        prompt: `I'm a ${name.toLowerCase()}. Here's what my typical work week looks like: [describe your key tasks and responsibilities]. What are the top 5 areas where AI tools could save me the most time? For each, explain exactly what I'd do step-by-step.`,
      },
      {
        title: 'Draft templates for recurring work',
        description: 'Identify your most repetitive writing tasks and have Claude create reusable templates you can customize each time.',
        time_to_implement: '10 min',
        prompt: `I'm a ${name.toLowerCase()} and I frequently need to write [type of document, e.g., "client proposals", "weekly reports", "project updates"]. Create a professional, reusable template that I can quickly customize. Include [specific sections you need] and placeholders where I fill in details.`,
      },
      {
        title: 'Summarize industry reading in minutes',
        description: 'Paste articles, reports, or long emails into Claude and get the key takeaways in seconds.',
        time_to_implement: '2 min',
        prompt: `Summarize the following [article/report/email thread] in 5 bullet points. Focus on: 1) Key decisions or findings 2) Action items relevant to me as a ${name.toLowerCase()} 3) Any deadlines or time-sensitive information. Here's the text: [paste content]`,
      },
    ],
  };
}

async function fetchWithDevFallback(profession) {
  try {
    return await fetchContent(profession);
  } catch {
    if (import.meta.env.DEV) {
      // In development without the API server, return mock data
      if (devMocks[profession.id]) {
        await new Promise((r) => setTimeout(r, 2000));
        return devMocks[profession.id];
      }
      // For custom professions, generate a generic mock
      if (profession.isCustom) {
        await new Promise((r) => setTimeout(r, 2000));
        return buildCustomMock(profession.label);
      }
    }
    throw new Error('Failed to generate content');
  }
}

export default function useGenerateContent(profession) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!profession) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }

    const cached = getCache(profession.id);

    if (cached) {
      setContent(cached);
      setLoading(false);
      setError(null);

      // Silent background refresh if stale
      if (isCacheStale(profession.id)) {
        fetchWithDevFallback(profession)
          .then((data) => {
            setCache(profession.id, data);
            setContent(data);
          })
          .catch(() => {
            // Keep showing cached content on refresh failure
          });
      }
      return;
    }

    // No cache — full fetch with loading
    setLoading(true);
    setError(null);

    fetchWithDevFallback(profession)
      .then((data) => {
        setCache(profession.id, data);
        setContent(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [profession]);

  return { content, loading, error };
}
