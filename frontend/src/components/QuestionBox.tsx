import React, { useState } from 'react';

interface QuestionBoxProps {
  onAsk: (question: string) => void;
}

const QuestionBox: React.FC<QuestionBoxProps> = ({ onAsk }) => {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      onAsk(question);
      setQuestion('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
      <input
        type="text"
        placeholder="Ask something about the PDF..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: '70%', padding: '0.5rem', fontSize: '1rem' }}
      />
      <button type="submit" style={{ padding: '0.5rem 1rem', marginLeft: '1rem' }}>
        Ask
      </button>
    </form>
  );
};

export default QuestionBox;
