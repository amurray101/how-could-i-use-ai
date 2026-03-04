import { useState } from 'react';
import ProfessionGrid from './components/ProfessionGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ResultsPage from './components/ResultsPage';
import useGenerateContent from './hooks/useGenerateContent';
import './App.css';

export default function App() {
  const [selectedProfession, setSelectedProfession] = useState(null);
  const { content, loading, error } = useGenerateContent(selectedProfession);

  const handleBack = () => setSelectedProfession(null);

  if (!selectedProfession) {
    return <ProfessionGrid onSelect={setSelectedProfession} />;
  }

  if (loading) {
    return <LoadingSpinner profession={selectedProfession} />;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-emoji">😕</p>
        <h2>Something went wrong</h2>
        <p className="error-message">{error}</p>
        <button className="error-retry" onClick={handleBack}>
          &larr; Back to professions
        </button>
      </div>
    );
  }

  if (content) {
    return (
      <ResultsPage
        profession={selectedProfession}
        content={content}
        onBack={handleBack}
      />
    );
  }

  return null;
}
