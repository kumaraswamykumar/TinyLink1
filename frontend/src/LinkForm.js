import React, { useState } from 'react';

function LinkForm({ addLink }) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    const newLink = { id: Date.now(), url, code: Math.random().toString(36).substr(2, 6) };
    addLink(newLink);
    setUrl('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter URL to shorten"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button type="submit">Add Link</button>
    </form>
  );
}

export default LinkForm;
