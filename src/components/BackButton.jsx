export default function BackButton({ onClick }) {
  return (
    <button className="back-button" onClick={onClick}>
      <span className="back-arrow">&larr;</span>
      All professions
    </button>
  );
}
