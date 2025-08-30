import React, { useState, useRef, useEffect } from "react";

const TerminalInput = ({ value, onChange, onSubmit, onKeyDown, disabled }) => {
  const inputRef = useRef(null);
  const [cursorPosition, setCursorPosition] = useState(0);

  useEffect(() => {
    if (inputRef.current && !disabled) {
      inputRef.current.focus();
    }
  }, [disabled]);

  const sanitizeInput = (input) => {
    const sanitized = input.replace(/https?:\/\/[^\s]+/g, "");
    return sanitized;
  };

  const handleInputChange = (e) => {
    const sanitizedValue = sanitizeInput(e.target.value);
    onChange({ ...e, target: { ...e.target, value: sanitizedValue } });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !disabled) {
      e.preventDefault();
      onSubmit();
    } else if (onKeyDown) {
      onKeyDown(e);
    }
  };

  const handleSelectionChange = () => {
    if (inputRef.current) {
      setCursorPosition(inputRef.current.selectionStart);
    }
  };

  const getCursorStyle = () => {
    const textBeforeCursor = value.substring(0, cursorPosition);
    const textWidth = getTextWidth(textBeforeCursor);

    return {
      left: `${textWidth}px`,
    };
  };

  const getTextWidth = (text) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    context.font = getComputedStyle(inputRef.current).font;
    return context.measureText(text).width;
  };

  return (
    <div className="terminal-prompt">
      <span className="prompt-symbol">PandaaFX@portfolio:~$</span>
      <form onSubmit={(e) => e.preventDefault()} style={{ width: "100%" }}>
        <div className="terminal-input-wrapper">
          <input
            ref={inputRef}
            className="terminal-input"
            type="text"
            value={value}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
            onSelect={handleSelectionChange}
            onClick={handleSelectionChange}
            disabled={disabled}
            aria-label="Terminal input"
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
          {!disabled && (
            <span
              className="cursor"
              style={inputRef.current ? getCursorStyle() : { left: "0px" }}
            ></span>
          )}
        </div>
      </form>
    </div>
  );
};

export default TerminalInput;
