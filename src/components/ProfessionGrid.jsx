import { useState } from 'react';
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

export default function ProfessionGrid({ onSelect }) {
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState('');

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
