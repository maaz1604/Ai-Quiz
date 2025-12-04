
import React, { useState } from "react";

const TopicSelection = ({ onStartQuiz }) => {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onStartQuiz(topic);
    }
  };

  return (
    <div className="card">
      <h1>AI Knowledge Quiz</h1>
      <p>Enter a topic to generate a quiz!</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="e.g., React, Wellness, History"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="input-field"
        />
        <button type="submit" className="btn primary-btn" disabled={!topic}>
          Generate Quiz
        </button>
      </form>
    </div>
  );
};

export default TopicSelection;