import React, { useState, useEffect } from "react";

const TypingOutput = ({ text, onComplete, typingSpeed = 15 }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!text) return;

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prevIdx) => prevIdx + 1);
      }, typingSpeed);

      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, typingSpeed, onComplete]);

  return <span className="typing-text">{displayText}</span>;
};

export default TypingOutput;
