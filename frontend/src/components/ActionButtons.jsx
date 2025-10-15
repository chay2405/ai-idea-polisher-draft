import React from 'react';

const ActionButtons = ({ handleAction }) => (
  <div className="button-section">
    <button className="polish-btn" onClick={() => handleAction('polish')}>Polish Idea</button>
    <button className="name-btn" onClick={() => handleAction('name')}>Generate Name</button>
    <button className="tagline-btn" onClick={() => handleAction('tagline')}>Generate Tagline</button>
  </div>
);

export default ActionButtons;