import React from 'react';

interface ChatEntry {
  question: string;
  answer: string;
}

interface ChatBoxProps {
  chatHistory: ChatEntry[];
}

const ChatBox: React.FC<ChatBoxProps> = ({ chatHistory }) => (
  <div className="h-full overflow-y-auto p-4 border bg-white rounded shadow max-h-[90vh]">
    {chatHistory.map((entry, idx) => (
      <div key={idx} className="mb-4">
        <div className="font-semibold text-blue-600">🧑 You:</div>
        <div className="mb-2">{entry.question}</div>
        <div className="font-semibold text-green-700">🤖 AiRA:</div>
        <div>{entry.answer}</div>
        <hr className="my-2" />
      </div>
    ))}
  </div>
);

export default ChatBox;
