import { useState } from "react";

const useCommandHistory = () => {
  const [history, setHistory] = useState([]);
  const [position, setPosition] = useState(-1);

  const addCommand = (command) => {
    if (command.trim() !== "") {
      setHistory([command, ...history]);
      setPosition(-1);
    }
  };

  const navigateUp = () => {
    if (history.length === 0) return null;
    const newPosition = Math.min(position + 1, history.length - 1);
    setPosition(newPosition);
    return history[newPosition];
  };

  const navigateDown = () => {
    if (position <= 0) {
      setPosition(-1);
      return "";
    }
    const newPosition = position - 1;
    setPosition(newPosition);
    return history[newPosition];
  };

  const resetPosition = () => {
    setPosition(-1);
  };

  return {
    history,
    addCommand,
    navigateUp,
    navigateDown,
    resetPosition,
  };
};

export default useCommandHistory;
