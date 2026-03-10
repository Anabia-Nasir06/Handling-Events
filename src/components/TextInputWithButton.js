import React, { useState } from "react";
import "./TextInputWithButton.css";

function TextInputWithButton() {
  const [text, setText] = useState("");
  const [displayText, setDisplayText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);

    // Simulate API call with 1.5s delay
    setTimeout(() => {
      setDisplayText(text);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="text-container">
      <h2>Event Handling Example</h2>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClick}>Submit</button>

      {loading ? <p className="loading">Loading...</p> : <p>You typed: {displayText}</p>}
    </div>
  );
}

export default TextInputWithButton;