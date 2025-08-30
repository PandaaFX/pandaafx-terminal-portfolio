import React, { useState, useEffect, useRef } from "react";
import TerminalHeader from "./TerminalHeader";
import TerminalInput from "./TerminalInput";
import TerminalOutput from "./TerminalOutput";
import EasterEggPopup from "./EasterEggPopup";
import useCommandHistory from "../hooks/useCommandHistory";
import useTerminalCommands from "../hooks/useTerminalCommands";
import { useIpInfo } from "../contexts/IpInfoContext";

const BOOT_HEADER = [
  {
    text: "BIOS VERSION 3.64.2",
    className: "output-line bios-header",
    style: { color: "#ffffff", fontWeight: "bold" },
  },
  {
    text: "TERMINAL OS v1.0.2",
    className: "output-line system-type",
    style: { color: "#FFAA00", fontWeight: "bold" },
  },
  { text: "Build 07AUG2025-1.0.0", className: "output-line" },
  { text: "Copyright (c) 2025 PandaaFX Systems", className: "output-line" },
  { text: "", className: "", style: { height: "10px" } },
  {
    text: "Press DEL to enter SETUP, ESC to cancel boot sequence",
    className: "output-line bios-instruction",
    style: { color: "#cccccc", fontSize: "0.9em" },
  },
  { text: "", className: "", style: { height: "10px" } },
];

const bootSequence = [
  { text: "Performing system check...", type: "system", delay: 40 },
  { text: "Memory Test: OK", type: "success-message", delay: 30 },
  { text: "Initializing disk subsystem...", type: "system", delay: 40 },
  { text: "Storage devices detected", type: "success-message", delay: 30 },
  { text: "Initializing devices...", type: "system", delay: 40 },
  { text: "Video controller: OK", type: "success-message", delay: 20 },
  { text: "Network controller: OK", type: "success-message", delay: 20 },
  { text: "Audio device: OK", type: "success-message", delay: 20 },
  { text: "Loading operation system...", type: "system", delay: 50 },
  { text: "Initializing kernel modules...", type: "system", delay: 40 },
  { text: "Loading system drivers... ", type: "system", delay: 40 },
  { text: "Starting networking services...", type: "system", delay: 40 },
  {
    text: "Network connection established [PORT:443]",
    type: "success-message",
    delay: 30,
  },
  { text: "Starting security services...", type: "system", delay: 40 },
  { text: "Loading user profile: PandaaFX...", type: "system", delay: 40 },
  { text: "Authentication successful", type: "success-message", delay: 30 },
  { text: "Setting up environment variables...", type: "system", delay: 40 },
  { text: "Initializing command processor...", type: "system", delay: 40 },
  { text: "System ready", type: "success-message", delay: 30 },
  { text: "", type: "blank-line", delay: 20 },
  { text: "TERMINAL OS READY", type: "boot-complete", delay: 60 },
  {
    text: "Type 'help' to view available commands",
    type: "help-hint",
    delay: 30,
  },
];

const App = () => {
  const [input, setInput] = useState("");
  const [bootIndex, setBootIndex] = useState(0);
  const [bootMessages, setBootMessages] = useState([]);
  const [bootFade, setBootFade] = useState(false);
  const [bootSequenceComplete, setBootSequenceComplete] = useState(false);

  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [bootCanceled, setBootCanceled] = useState(false);

  const [bootAnimationStopped, setBootAnimationStopped] = useState(false);
  const terminalRef = useRef(null);
  const bottomRef = useRef(null);
  const bootSequenceModified = useRef(false);

  const { addCommand, navigateUp, navigateDown } = useCommandHistory();
  const { output, setOutput, processCommand } = useTerminalCommands();

  const { ipInfo, browserInfo } = useIpInfo();

  useEffect(() => {
    if (
      browserInfo &&
      ipInfo &&
      !bootAnimationStopped &&
      !bootSequenceModified.current
    ) {
      const extendedBootInfo = [
        {
          text: "Detecting client environment...",
          type: "user-info-heading",
          delay: 40,
        },
        {
          text: `Browser detected: ${browserInfo.browserName} ${browserInfo.browserVersion}`,
          type: "user-info",
          delay: 30,
        },
        {
          text: `Operating system: ${browserInfo.osName}`,
          type: "user-info",
          delay: 30,
        },
        {
          text: `Public IP address detected: ${ipInfo.ip}`,
          type: "user-info",
          delay: 40,
        },
      ];

      if (ipInfo.status === "success") {
        extendedBootInfo.push({
          text: `Location: ${ipInfo.flag} ${ipInfo.city || "Unknown"}, ${
            ipInfo.regionName || "Unknown"
          }, ${ipInfo.country || "Unknown"}`,
          type: "user-location",
          delay: 40,
        });

        extendedBootInfo.push({
          text: `ISP: ${ipInfo.isp || "Unknown"}`,
          type: "user-location",
          delay: 40,
        });
      } else {
        extendedBootInfo.push({
          text: "Location data unavailable (API rate limit or network error)",
          type: "warning-message",
          delay: 30,
        });
      }

      setBootAnimationStopped(true);
      bootSequenceModified.current = true;

      const updatedBootSequence = [...bootSequence];

      const networkIndex = updatedBootSequence.findIndex((item) =>
        item.text.includes("Network connection established")
      );

      if (networkIndex !== -1) {
        updatedBootSequence.splice(networkIndex + 1, 0, ...extendedBootInfo);

        bootSequence.splice(0, bootSequence.length, ...updatedBootSequence);
      }

      setTimeout(() => {
        setBootAnimationStopped(false);
      }, 100);
    }
  }, [browserInfo, ipInfo, bootAnimationStopped]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = () => {
    if (input.trim() === "") return;

    addCommand(input);

    setOutput([
      ...output,
      {
        text: `<span class="prompt-text">PandaaFX@portfolio:~$</span> ${input}`,
        type: "command-line",
        html: true,
      },
    ]);

    const result = processCommand(input);

    if (input.trim().toLowerCase() !== "clear") {
      if (result) {
        const resultLines = result.split("\n");
        const newOutputLines = resultLines.map((line) => ({
          text: line,
          type: "output",
        }));

        setTimeout(() => {
          setOutput((prev) => [...prev, ...newOutputLines]);
          scrollToBottom();
        }, 50);
      }
    }

    setInput("");

    setTimeout(scrollToBottom, 0);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      const previousCommand = navigateUp();
      if (previousCommand) setInput(previousCommand);

      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = e.target.value.length;
      }, 0);
    } else if (e.key === "ArrowDown") {
      const nextCommand = navigateDown();
      setInput(nextCommand || "");
    }
  };

  const scrollToBottom = () => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }

    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "auto" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (bootSequenceComplete || bootCanceled) return;

      if (e.key === "Delete") {
        setShowEasterEgg(true);

        setTimeout(() => setShowEasterEgg(false), 4000);
      }

      if (e.key === "Escape") {
        setBootCanceled(true);
        setBootAnimationStopped(true);

        setBootMessages((prev) => [
          ...prev,
          { text: "Boot sequence canceled by user.", type: "warning-message" },
          { text: "Press F5 to restart...", type: "system" },
        ]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bootSequenceComplete, bootCanceled]);

  useEffect(() => {
    if (bootCanceled || bootAnimationStopped) return;

    if (bootIndex === 0) {
      const initialDelay = setTimeout(() => {
        setBootIndex(1);
      }, 2000);
      return () => clearTimeout(initialDelay);
    }

    const currentIndex = bootIndex - 1;

    if (currentIndex >= bootSequence.length) {
      console.log("Boot sequence complete, transitioning to terminal...");

      const fadeTimer = setTimeout(() => setBootFade(true), 800);
      const completeTimer = setTimeout(() => {
        setBootSequenceComplete(true);
        console.log("Terminal transition complete!");
      }, 1300);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(completeTimer);
      };
    }

    if (currentIndex < bootSequence.length) {
      const { text, type, delay } = bootSequence[currentIndex];
      setBootMessages((prev) => [...prev, { text, type }]);
      scrollToBottom();

      const wait = type === "progress-bar" ? delay : text.length * 5 + delay;

      const timer = setTimeout(() => {
        setBootIndex(bootIndex + 1);
      }, wait);

      return () => clearTimeout(timer);
    }
  }, [bootIndex, bootCanceled, bootAnimationStopped]);

  useEffect(() => {
    scrollToBottom();
  }, [output]);

  return (
    <div className="terminal" ref={terminalRef}>
      {showEasterEgg && <EasterEggPopup />}

      {!bootSequenceComplete && (
        <div className={`boot-sequence${bootFade ? " boot-fade-out" : ""}`}>
          {BOOT_HEADER.map((h, i) => (
            <div key={i} className={h.className} style={h.style}>
              {h.text}
            </div>
          ))}
          {bootMessages.map((message, idx) => (
            <div key={idx} className={`output-line ${message.type}`}>
              <span>{message.text}</span>
            </div>
          ))}
        </div>
      )}

      {bootSequenceComplete && (
        <div className="terminal-fade-in">
          <TerminalHeader />
          <div className="terminal-content">
            <TerminalOutput lines={output} />
            <TerminalInput
              value={input}
              onChange={handleInputChange}
              onSubmit={handleSubmit}
              onKeyDown={handleKeyDown}
            />

            <div ref={bottomRef} className="scroll-anchor"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
