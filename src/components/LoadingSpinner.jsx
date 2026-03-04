import { useState, useEffect } from 'react';

const MESSAGES = [
  'Consulting the AI oracle...',
  'Analyzing your profession...',
  'Discovering AI superpowers...',
  'Crunching the possibilities...',
  'Finding the best tools for you...',
];

export default function LoadingSpinner({ profession }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="loading-emoji">{profession.emoji}</div>
      <div className="spinner" />
      <p className="loading-message">{MESSAGES[messageIndex]}</p>
    </div>
  );
}
