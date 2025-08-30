import React, { useRef } from "react";

const TerminalHeader = () => {
  const loginDate = useRef(new Date().toLocaleString()).current;

  const asciiArt = `
   ██████╗  █████╗ ███╗   ██╗██████╗  █████╗  █████╗ ███████╗██╗  ██╗
   ██╔══██╗██╔══██╗████╗  ██║██╔══██╗██╔══██╗██╔══██╗██╔════╝╚██╗██╔╝
   ██████╔╝███████║██╔██╗ ██║██║  ██║███████║███████║█████╗   ╚███╔╝ 
   ██╔═══╝ ██╔══██║██║╚██╗██║██║  ██║██╔══██║██╔══██║██╔══╝   ██╔██╗ 
   ██║     ██║  ██║██║ ╚████║██████╔╝██║  ██║██║  ██║██║     ██╔╝ ██╗
   ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝

  ══════════════════════════════════════════════════════════════════════
                   Terminal Portfolio v1.0.2
  ══════════════════════════════════════════════════════════════════════
`;

  const systemInfo = `
  System Information:
  ------------------
  Username: PandaaFX
  OS: Terminal OS
  Last Login: ${loginDate}

  Type 'help' to see available commands.
`;

  return (
    <div className="terminal-header">
      <pre className="ascii-art">{asciiArt}</pre>
      <div className="system-info">{systemInfo}</div>
    </div>
  );
};

export default TerminalHeader;
