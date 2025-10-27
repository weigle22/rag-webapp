import React, { useState } from 'react';
import './App.css';
import PDFViewer from './components/PdfViewer';
import ChatBox from './components/ChatBox';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [filename, setFilename] = useState('');
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{ question: string; answer: string }[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    const formData = new FormData();
    formData.append('file', selectedFile);
    fetch('http://localhost:8000/upload', {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => setFilename(data.filename))
      .catch(err => console.error('Upload error', err));
  };

  const handleAsk = () => {
    if (!filename || !question) return;

    const formData = new FormData();
    formData.append('filename', filename);
    formData.append('question', question);

    fetch('http://localhost:8000/ask', {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        setChatHistory([...chatHistory, { question, answer: data.answer }]);
        setQuestion('');
      })
      .catch(err => {
        console.error('Ask error', err);
      });
  };

  return (
    <div className="flex h-screen w-full p-4 gap-4 bg-gray-100">
      {/* Left Column */}
      <div className="w-1/2 flex flex-col gap-4">
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="mb-2"
        />
        <PDFViewer file={file} />
      </div>

      {/* Right Column */}
      <div className="w-1/2 flex flex-col gap-4">
        <ChatBox chatHistory={chatHistory} />
        <div className="flex mt-auto">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask something about the PDF..."
            className="flex-1 border p-2 rounded-l"
          />
          <button
            onClick={handleAsk}
            className="bg-blue-600 text-white px-4 rounded-r"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
