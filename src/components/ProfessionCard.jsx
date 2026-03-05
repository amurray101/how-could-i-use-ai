import ProfessionAvatar from './ProfessionAvatar';

export default function ProfessionCard({ profession, onSelect, isAdmin, onDelete }) {
  return (
    <button
      className="char-select-slot"
      onClick={() => onSelect(profession)}
      style={{
        '--plate-bg': profession.accentColor,
      }}
    >
      {isAdmin && onDelete && (
        <span
          className="admin-delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete profession"
        >
          ×
        </span>
      )}
      <div className="char-select-figure">
        <div className="char-select-avatar">
          <ProfessionAvatar professionId={profession.id} size={150} avatarSvg={profession.avatar} />
        </div>
        <div className="char-select-shadow" />
      </div>
      <div className="char-select-nameplate">
        <span className="char-select-name">{profession.label}</span>
        <span className="char-select-desc">{profession.description}</span>
      </div>
    </button>
  );
}
