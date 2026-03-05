import { useState } from 'react';
import BackButton from './BackButton';
import ProfessionAvatar from './ProfessionAvatar';

const HOUR_HEIGHT = 60;
const START_HOUR = 7;
const END_HOUR = 18;
const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const CATEGORY_COLORS = [
  { bg: '#EDF3EF', text: '#3D5A45', border: '#4A7C59' },
  { bg: '#E8EFF5', text: '#2E4F6B', border: '#3D6B8E' },
  { bg: '#F5EDE7', text: '#7A4E2E', border: '#C17749' },
  { bg: '#F0EBF3', text: '#4E3660', border: '#6B4C82' },
  { bg: '#F0EAE1', text: '#5C4530', border: '#8B6B4A' },
];

const difficultyConfig = {
  easy: { label: 'Easy', className: 'diff-easy' },
  moderate: { label: 'Moderate', className: 'diff-moderate' },
  advanced: { label: 'Advanced', className: 'diff-advanced' },
};

function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return m === 0 ? `${hour12} ${suffix}` : `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

function EventModal({ event, onClose }) {
  if (!event) return null;

  const opp = event.ai_opportunity;
  const isEnhancer = opp.ai_type === 'enhancer';
  const diffCfg = difficultyConfig[opp.difficulty] || difficultyConfig.easy;
  const color = CATEGORY_COLORS[event.category_index] || CATEGORY_COLORS[0];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="event-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <div className="modal-category-bar" style={{ background: color.border }} />

        <div className="modal-body">
          <span className="modal-category" style={{ color: color.border }}>
            {event.category}
          </span>
          <h2 className="modal-title">{event.title}</h2>
          <p className="modal-time">
            {formatTime(event.start)} &ndash; {formatTime(event.end)}
          </p>
          <p className="modal-desc">{event.description}</p>

          <div className="modal-divider" />

          <div className="modal-ai-section">
            <div className="modal-ai-header">
              <span className="modal-ai-icon">{isEnhancer ? '✦' : '⚡'}</span>
              <span className={`modal-ai-label ${isEnhancer ? 'modal-ai-label-enhancer' : ''}`}>
                {isEnhancer ? 'AI Enhancement' : 'AI Opportunity'}
              </span>
              <span className={`diff-badge ${diffCfg.className}`}>
                {diffCfg.label}
              </span>
            </div>
            <p className="modal-ai-desc">{opp.description}</p>

            {isEnhancer ? (
              <>
                <div className="modal-enhancement-block">
                  <span className="modal-enhancement-icon">✦</span>
                  <div>
                    <span className="modal-enhancement-label">{opp.enhancement_label || 'Better results'}</span>
                    <span className="modal-enhancement-subtitle">Same time, better results</span>
                  </div>
                </div>
                <span className="enhancement-badge">{opp.enhancement_label || 'Enhanced'}</span>
              </>
            ) : (
              <>
                <div className="modal-time-comparison">
                  <div className="modal-time-block modal-time-current">
                    <span className="modal-time-label">Current time</span>
                    <span className="modal-time-value">
                      {formatTime(event.start)} &ndash; {formatTime(event.end)}
                    </span>
                  </div>
                  <div className="modal-time-arrow">&rarr;</div>
                  <div className="modal-time-block modal-time-ai">
                    <span className="modal-time-label">With AI</span>
                    <span className="modal-time-value">{opp.time_with_ai}</span>
                  </div>
                </div>
                <span className="time-saved-badge">{opp.time_saved}</span>
              </>
            )}

            {opp.tool && (
              <div className="modal-tool">
                <span className="modal-tool-label">Recommended tool:</span>
                <a
                  href={opp.tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-tool-link"
                >
                  {opp.tool.name}
                  {opp.tool.free_tier && (
                    <span className="tier-badge tier-free">Free</span>
                  )}
                  <span className="modal-tool-arrow">&rarr;</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarEvent({ event, onSelect }) {
  const startMin = timeToMinutes(event.start);
  const endMin = timeToMinutes(event.end);
  const top = ((startMin - START_HOUR * 60) / 60) * HOUR_HEIGHT;
  const height = ((endMin - startMin) / 60) * HOUR_HEIGHT;
  const color = CATEGORY_COLORS[event.category_index] || CATEGORY_COLORS[0];

  return (
    <button
      className="calendar-event"
      style={{
        top: `${top}px`,
        height: `${Math.max(height, 30)}px`,
        background: color.bg,
        borderLeftColor: color.border,
        color: color.text,
      }}
      onClick={() => onSelect(event)}
      title={`${event.title}\n${formatTime(event.start)} – ${formatTime(event.end)}`}
    >
      <span className="event-time">{formatTime(event.start)}</span>
      <span className="event-title">{event.title}</span>
      {event.ai_opportunity && (
        <span className={`event-ai-badge ${event.ai_opportunity.ai_type === 'enhancer' ? 'event-ai-badge-enhancer' : ''}`}>
          {event.ai_opportunity.ai_type === 'enhancer' ? '✦' : '⚡'}
        </span>
      )}
    </button>
  );
}

function TimeAxis() {
  const hours = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    const label = h === 0 ? '12 AM' : h < 12 ? `${h} AM` : h === 12 ? '12 PM' : `${h - 12} PM`;
    hours.push(
      <div
        key={h}
        className="time-axis-label"
        style={{ top: `${(h - START_HOUR) * HOUR_HEIGHT}px` }}
      >
        {label}
      </div>
    );
  }
  return <div className="time-axis">{hours}</div>;
}

function DayColumn({ day, events, onSelectEvent }) {
  return (
    <div className="day-column">
      {events.map((event, i) => (
        <CalendarEvent key={i} event={event} onSelect={onSelectEvent} />
      ))}
    </div>
  );
}

function CalendarView({ schedule, onSelectEvent, activeDay, onDayChange }) {
  const totalHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT;

  // Grid lines
  const gridLines = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    gridLines.push(
      <div
        key={h}
        className="calendar-grid-line"
        style={{ top: `${(h - START_HOUR) * HOUR_HEIGHT}px` }}
      />
    );
  }

  return (
    <div className="calendar-wrapper">
      {/* Day tabs for mobile */}
      <div className="day-tabs">
        {DAYS.map((day, i) => (
          <button
            key={day}
            className={`day-tab ${activeDay === day ? 'day-tab-active' : ''}`}
            onClick={() => onDayChange(day)}
          >
            {DAY_LABELS[i]}
          </button>
        ))}
      </div>

      <div className="calendar-scroll">
        <div className="calendar-grid" style={{ height: `${totalHeight}px` }}>
          <TimeAxis />

          {/* Desktop: all 5 days */}
          <div className="calendar-days-desktop">
            <div className="calendar-day-headers">
              {DAY_LABELS.map((label, i) => (
                <div key={i} className="day-header">{label}</div>
              ))}
            </div>
            <div className="calendar-day-columns" style={{ height: `${totalHeight}px` }}>
              {gridLines}
              {DAYS.map((day) => (
                <DayColumn
                  key={day}
                  day={day}
                  events={schedule[day] || []}
                  onSelectEvent={onSelectEvent}
                />
              ))}
            </div>
          </div>

          {/* Mobile: single day */}
          <div className="calendar-day-mobile">
            <div className="calendar-day-columns-mobile" style={{ height: `${totalHeight}px` }}>
              {gridLines.map((line) => ({ ...line, key: `m-${line.key}` }))}
              {/* Re-render grid lines for mobile */}
              {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
                <div
                  key={`mg-${i}`}
                  className="calendar-grid-line"
                  style={{ top: `${i * HOUR_HEIGHT}px` }}
                />
              ))}
              <DayColumn
                day={activeDay}
                events={schedule[activeDay] || []}
                onSelectEvent={onSelectEvent}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryBar({ summary }) {
  return (
    <div className="summary-bar">
      <div className="summary-stat">
        <span className="summary-stat-label">Your week</span>
        <span className="summary-stat-value">{summary.total_weekly_hours}</span>
      </div>
      <div className="summary-arrow">&rarr;</div>
      <div className="summary-stat summary-stat-ai">
        <span className="summary-stat-label">With AI</span>
        <span className="summary-stat-value">{summary.total_with_ai}</span>
      </div>
      <div className="summary-pills">
        <div className="summary-saved">
          <span className="summary-saved-icon">⚡</span>
          <span>Save {summary.time_saved}/week</span>
        </div>
        {summary.enhanced_tasks > 0 && (
          <div className="summary-enhanced">
            <span className="summary-enhanced-icon">✦</span>
            <span>{summary.enhanced_tasks} task{summary.enhanced_tasks === 1 ? '' : 's'} enhanced</span>
          </div>
        )}
      </div>
    </div>
  );
}

function CopyPromptButton({ prompt }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="prompt-block">
      <div className="prompt-label">
        <span className="prompt-label-icon">💬</span>
        <span>Ready-to-use prompt</span>
      </div>
      <div className="prompt-text">{prompt}</div>
      <button className="prompt-copy-btn" onClick={handleCopy}>
        {copied ? '✓ Copied!' : 'Copy prompt'}
      </button>
    </div>
  );
}

function QuickWinsBlock({ quickWins }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="quick-wins-block">
      <button
        className="quick-wins-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <div className="quick-wins-toggle-left">
          <span className="quick-wins-icon">🚀</span>
          <div>
            <h2 className="quick-wins-title">Start Today</h2>
            <p className="quick-wins-subtitle">
              {quickWins.length} things you can do right now
            </p>
          </div>
        </div>
        <span className={`chevron ${isExpanded ? 'chevron-open' : ''}`}>›</span>
      </button>
      {isExpanded && (
        <div className="quick-wins-content">
          {quickWins.map((win, i) => (
            <div key={i} className="quick-win-item">
              <div className="quick-win-item-header">
                <span className="quick-win-number">{i + 1}</span>
                <div>
                  <h3 className="quick-win-item-title">{win.title}</h3>
                  <span className="quick-win-time">{win.time_to_implement}</span>
                </div>
              </div>
              <p className="quick-win-item-desc">{win.description}</p>
              {win.prompt && <CopyPromptButton prompt={win.prompt} />}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function CategoryLegend({ schedule }) {
  const seen = new Map();
  for (const day of DAYS) {
    for (const event of schedule[day] || []) {
      if (!seen.has(event.category_index)) {
        seen.set(event.category_index, event.category);
      }
    }
  }
  const categories = Array.from(seen.entries()).sort((a, b) => a[0] - b[0]);

  return (
    <div className="category-legend">
      {categories.map(([index, name]) => (
        <div key={index} className="legend-item">
          <span
            className="legend-dot"
            style={{ background: CATEGORY_COLORS[index]?.border }}
          />
          <span className="legend-label">{name}</span>
        </div>
      ))}
    </div>
  );
}

export default function ResultsPage({ profession, content, onBack }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeDay, setActiveDay] = useState('monday');

  return (
    <div className="results-page results-page-calendar">
      <BackButton onClick={onBack} />

      <header
        className="results-header"
        style={{ background: profession.softBg }}
      >
        <span className="results-header-avatar">
          <ProfessionAvatar professionId={profession.id} size={72} avatarSvg={profession.avatar} />
        </span>
        <div>
          <h1 className="results-header-title">
            Your Week as {/^[aeiou]/i.test(profession.label) ? 'an' : 'a'} {profession.label}
          </h1>
          <p className="results-header-desc">
            Click any time block to see how AI can help
          </p>
        </div>
      </header>

      {content.summary && <SummaryBar summary={content.summary} />}

      <CategoryLegend schedule={content.schedule} />

      <CalendarView
        schedule={content.schedule}
        onSelectEvent={setSelectedEvent}
        activeDay={activeDay}
        onDayChange={setActiveDay}
      />

      {content.quick_wins && (
        <QuickWinsBlock quickWins={content.quick_wins} />
      )}

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
