import React from 'react';

interface AnswerDisplayProps {
  answer: string;
}

const AnswerDisplay: React.FC<AnswerDisplayProps> = ({ answer }) => {
  if (!answer) return null;

  return (
    <div style={{ marginTop: '2rem', backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
      <h3>AiRA-9184 says:</h3>
      <p>{answer}</p>
    </div>
  );
};

export default AnswerDisplay;
