import React from "react";

const Loader = ({ topic }) => {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>AI is generating questions for: <strong>{topic}</strong>...</p>
    </div>
  );
};

export default Loader;