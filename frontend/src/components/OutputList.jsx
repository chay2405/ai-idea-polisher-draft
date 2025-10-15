import React from 'react';

const OutputList = ({ results }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="output-section">
      {results.length > 0 && <h2>Here’s What the AI Suggests:</h2>}
      <div className="output-cards">
        {results.map((res, idx) => (
          <div key={idx} className="output-card">
            <pre>{res}</pre>
            <button onClick={() => copyToClipboard(res)} className="copy-btn">Copy</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OutputList;