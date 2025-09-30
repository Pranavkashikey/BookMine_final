import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';



const Hero = () => {
  const [showPanel, setShowPanel] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

const handleGeminiPrompt = async () => {
  if (!prompt.trim()) return;
  setLoading(true);
  setResponse('');

  try {
    const res = await axios.post('http://localhost:1000/api/v1/generate', { prompt });
    setResponse(res.data.response);
  } catch (error) {
    console.error(error);
    setResponse('Error contacting Gemini API.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="relative mt-8 h-auto flex flex-col md:flex-row items-center justify-center px-4">
      {/* Text Content */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center text-center md:text-left">
        <h1 className="mt-8 md:mt-0 text-4xl md:text-6xl font-semibold text-yellow-100">
          Discover your Next Great Read
        </h1>
        <p className="mt-4 text-lg md:text-xl text-zinc-300">
          A book is a garden, an orchard, a storehouse, a party, a company by the way, a counselor, a multitude of counselors.
          When I look back, I am so impressed again with the life-giving power of literature.
        </p>
        <div className="mt-8">
          <Link
            to="/all-books"
            className="text-yellow-100 text-2xl font-semibold border border-yellow-100 px-10 py-3 hover:bg-zinc-800 rounded-full"
          >
            Discover Books
          </Link>
        </div>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center mt-8 md:mt-0">
        <img
          src="./logoo.png"
          alt="hero"
          className="w-full md:w-3/4 h-auto object-contain"
        />
      </div>

      {/* Floating Gemini AI Button */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="fixed bottom-6 right-6 bg-yellow-100 text-zinc-800 w-16 h-16 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center text-2xl font-bold z-50"
      >
        ✨
      </button>

      {/* Gemini Chat Panel */}
      {showPanel && (
        <div className="fixed right-0 bottom-0 top-0 w-80 bg-zinc-900 shadow-2xl p-4 flex flex-col z-40">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-yellow-100">Gemini Chat</h2>
            <button
              onClick={() => setShowPanel(false)}
              className="text-yellow-100 text-lg hover:text-red-400"
            >
              ✕
            </button>
          </div>
          <textarea
            className="w-full h-32 p-2 rounded bg-zinc-800 text-white resize-none"
            placeholder="Ask Gemini anything..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button
            onClick={handleGeminiPrompt}
            className="mt-4 bg-yellow-100 text-zinc-800 font-semibold px-4 py-2 rounded hover:bg-yellow-200 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Thinking...' : 'Ask Gemini'}
          </button>
          {response && (
            <div className="mt-4 p-2 bg-zinc-800 text-white rounded text-sm whitespace-pre-wrap max-h-64 overflow-y-auto">
              {response}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Hero;
