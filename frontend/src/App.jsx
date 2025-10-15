import React, { useState } from 'react';
import IdeaInput from './components/IdeaInput';
import ActionButtons from './components/ActionButtons';
import OutputList from './components/OutputList';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [idea, setIdea] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAction = async (type) => {
    if (!idea.trim()) return;
    setLoading(true);
    setResults([]);

    try {
      const res = await fetch(`http://localhost:5000/api/${type}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });
      const data = await res.json();

      let outputArray = [];
      if (type === 'polish') outputArray = [data.polished_idea];
      else if (type === 'name') outputArray = Array.isArray(data.startup_names) ? data.startup_names : [data.startup_names];
      else if (type === 'tagline') outputArray = Array.isArray(data.taglines) ? data.taglines : [data.taglines];

      setResults(outputArray);
    } catch (err) {
      setResults(['Error: Unable to fetch result.']);
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <header>
        <h1>AI Idea Polisher</h1>
        <p>Refine your ideas, generate creative names, and catchy taglines instantly!</p>
      </header>

      <IdeaInput idea={idea} setIdea={setIdea} />

      <ActionButtons handleAction={handleAction} />

      {loading && <LoadingSpinner />}

      <OutputList results={results} />
    </div>
  );
}

export default App;