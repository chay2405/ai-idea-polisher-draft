import React from 'react';

const IdeaInput = ({ idea, setIdea }) => (
  <div className="input-section">
    <label htmlFor="idea-input">Describe Your Idea:</label>
    <textarea
      id="idea-input"
      value={idea}
      onChange={(e) => setIdea(e.target.value)}
      placeholder="Type your idea here..."
    />
  </div>
);

export default IdeaInput;