import { useState, useEffect } from 'react';
import { professions } from '../data/professions';
import ProfessionCard from './ProfessionCard';

const BLOCKED_TERMS = [
  'drug dealer', 'drug trafficker', 'hitman', 'assassin', 'hacker', 'cybercriminal',
  'human trafficker', 'arms dealer', 'weapons dealer', 'terrorist', 'pirate',
  'scammer', 'con artist', 'fraudster', 'identity thief', 'counterfeiter',
  'smuggler', 'poacher', 'loan shark', 'bookie', 'illegal gambling',
  'pickpocket', 'burglar', 'robber', 'thief', 'carjacker',
  'money launderer', 'extortionist', 'blackmailer', 'kidnapper',
  'sex worker', 'escort', 'pimp', 'prostitute', 'stripper',
  'child', 'minor', 'slave', 'slavery',
  'arsonist', 'stalker', 'mercenary',
];

function isProfessionSafe(name) {
  const lower = name.toLowerCase().trim();
  if (lower.length < 3) return false;
  for (const term of BLOCKED_TERMS) {
    if (lower.includes(term)) return false;
  }
  if (/https?:|www\.|<script|[{}();\[\]]|^\d+$/.test(lower)) return false;
  return true;
}

// Deterministic color palette for community professions
const COMMUNITY_COLORS = [
  { gradient: 'linear-gradient(135deg, #6B7280, #9CA3AF)', softBg: '#F3F4F6', accentColor: '#6B7280' },
  { gradient: 'linear-gradient(135deg, #7C6B82, #A08DAC)', softBg: '#F2EDF3', accentColor: '#7C6B82' },
  { gradient: 'linear-gradient(135deg, #5B7C82, #8DA8AC)', softBg: '#EDF2F3', accentColor: '#5B7C82' },
  { gradient: 'linear-gradient(135deg, #82775B, #ACA08D)', softBg: '#F3F1ED', accentColor: '#82775B' },
  { gradient: 'linear-gradient(135deg, #6B8272, #8DAC96)', softBg: '#EDF3EF', accentColor: '#6B8272' },
  { gradient: 'linear-gradient(135deg, #7B6B82, #9F8DAC)', softBg: '#F1EDF3', accentColor: '#7B6B82' },
];

function hashSlug(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

export default function ProfessionGrid({ onSelect }) {
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState('');
  const [communityProfessions, setCommunityProfessions] = useState([]);
  const [isAdmin] = useState(() => new URLSearchParams(window.location.search).has('admin'));
  const [adminSecret, setAdminSecret] = useState(() => sessionStorage.getItem('admin_secret') || '');

  // Fetch community-added professions on mount
  useEffect(() => {
    fetch('/api/professions')
      .then((res) => res.json())
      .then((data) => setCommunityProfessions(data.professions || []))
      .catch(() => setCommunityProfessions([]));
  }, []);

  const handleDelete = async (slug) => {
    let secret = adminSecret;
    if (!secret) {
      secret = prompt('Enter admin secret:');
      if (!secret) return;
      setAdminSecret(secret);
      sessionStorage.setItem('admin_secret', secret);
    }
    if (!confirm(`Delete community profession "${slug}"?`)) return;
    try {
      const res = await fetch('/api/professions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret}` },
        body: JSON.stringify({ slug }),
      });
      if (res.ok) {
        setCommunityProfessions((prev) => prev.filter((p) => p.slug !== slug));
      } else {
        const data = await res.json();
        alert(data.error || 'Delete failed');
      }
    } catch {
      alert('Network error');
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;

    if (!isProfessionSafe(trimmed)) {
      setCustomError('Sorry, we can only generate schedules for legal, ethical, and safe professions. Please try a different one.');
      return;
    }

    const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    onSelect({
      id: `custom:${slug}`,
      label: trimmed,
      description: 'Custom profession',
      gradient: 'linear-gradient(135deg, #6B7280, #9CA3AF)',
      softBg: '#F3F4F6',
      accentColor: '#6B7280',
      isCustom: true,
      customName: trimmed,
    });
  };

  // Build community cards, filtering out any that match hardcoded profession IDs
  const hardcodedIds = new Set(professions.map((p) => p.id));
  const communityCards = communityProfessions
    .filter((cp) => !hardcodedIds.has(cp.slug))
    .map((cp) => ({
      id: cp.id,
      label: cp.label,
      slug: cp.slug,
      description: 'Community-added',
      avatar: cp.avatar || null,
      ...COMMUNITY_COLORS[hashSlug(cp.slug) % COMMUNITY_COLORS.length],
      isCustom: true,
      customName: cp.label,
      isCommunity: true,
    }));

  return (
    <div className="char-select-screen">
      <header className="char-select-header">
        <h1 className="char-select-title">How Could I Use AI?</h1>
        <p className="char-select-subtitle">Choose your character</p>
      </header>
      <div className="char-select-stage">
        <div className="char-select-roster">
          {professions.map((p) => (
            <ProfessionCard key={p.id} profession={p} onSelect={onSelect} />
          ))}
        </div>

        {communityCards.length > 0 && (
          <>
            <p className="community-section-label">Added by the community</p>
            <div className="char-select-roster community-roster">
              {communityCards.map((p) => (
                <ProfessionCard
                  key={p.id}
                  profession={p}
                  onSelect={onSelect}
                  isAdmin={isAdmin}
                  onDelete={isAdmin ? () => handleDelete(p.slug) : undefined}
                />
              ))}
            </div>
          </>
        )}

        <div className="char-select-platform" />
      </div>
      <div className="custom-profession-bar">
        <p className="custom-profession-label">Don't see your profession?</p>
        <form className="custom-profession-form" onSubmit={handleCustomSubmit}>
          <input
            type="text"
            className="custom-profession-input"
            placeholder="Type your profession..."
            value={customInput}
            onChange={(e) => { setCustomInput(e.target.value); setCustomError(''); }}
            maxLength={80}
          />
          <button
            type="submit"
            className="custom-profession-btn"
            disabled={!customInput.trim()}
          >
            Go
          </button>
        </form>
        {customError && <p className="custom-profession-error">{customError}</p>}
      </div>
    </div>
  );
}
