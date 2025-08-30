import { useState } from "react";
import { useIpInfo } from "../contexts/IpInfoContext";

const useTerminalCommands = () => {
  const [output, setOutput] = useState([]);

  const { ipInfo, browserInfo, isLoading, error } = useIpInfo();

  const commands = {
    help: (args) => {
      if (args.length > 0) {
        const commandName = args[0].toLowerCase();
        if (commands[commandName]) {
          return `${commandName} - ${
            helpTexts[commandName] ||
            "No help information available for this command."
          }`;
        } else {
          return `Error: Command '${commandName}' not found. Type 'help' to see available commands.`;
        }
      }

      return [
        "Available commands:",
        "help        - Display this help information",
        "about       - Display information about me",
        "clear       - Clear the terminal screen",
        "echo [text] - Display a line of text",
        "date        - Display the current date",
        "time        - Display the current time",
        "skills      - List my programming skills",
        "projects    - Show my projects",
        "contact     - Display contact information",
        "sysinfo     - Display browser and IP information",
        "",
        'Type "help [command]" for more information about a specific command.',
      ].join("\n");
    },

    about: () => {
      return [
        "About PandaaFX:",
        "----------------",
        "Hello! I'm PandaaFX, also known as Philip, a 19-year-old developer from Germany.",
        "I'm passionate about building interactive front-end and back-end experiences and always eager to learn new technologies.",
        "I strive to create elegant and efficient solutions as a developer.",
        "Skilled in both front-end and back-end development.",
        "",
        'Type "skills" to view my technical skills.',
        'Type "projects" to explore my portfolio projects.',
        'Type "contact" for ways to reach me.',
      ].join("\n");
    },

    clear: () => {
      setOutput([]);
      return "";
    },

    date: () => {
      const today = new Date();
      return `Current date: ${today.toLocaleDateString()}`;
    },

    time: () => {
      const now = new Date();
      return `Current time: ${now.toLocaleTimeString()}`;
    },

    echo: (args) => {
      if (args.length === 0) return "";
      return args.join(" ");
    },

    skills: () => {
      return [
        "Programming Skills:",
        "-------------------",
        "- JavaScript",
        "- HTML",
        "- CSS",
        "- Lua",
        "- MySQL",
        "- Java (Learning)",
        "- C++ (Learning)",
        "",
        "Frameworks & Tools:",
        "------------------",
        "- Node.js",
        "- React.js",
        "- Git",
        "- RESTful APIs",
      ].join("\n");
    },

    projects: () => {
      return [
        "Projects:",
        "-------------------",
        "1. Terminal Portfolio",
        "   Interactive command-line style portfolio website",
        "   Tech stack: React, CSS",
        "",
        "2. FiveM Server Development",
        "   Custom server scripts and resources for GTA FiveM",
        "   -> Discord: https://web-services.io",
        "   -> Shop: https://web-services.shop/ - (Use code 'pandaa-10' for 10% off)",
        "",
        "3. Web Development",
        "   Various web applications and tools",
        "   Mostly projects for personal use",
        "   Tech stack: JavaScript, HTML, CSS, React, Node.js",
        "",
        "4. Backend Development",
        "   Custom APIs and server-side applications",
        "   Mostly projects for personal use",
        "   One of the projects is a discord service called 'Cheater Stats' -> https://discord.gg/cheaterstats",
        "   Tech stack: Node.js, JavaScript, MySQL, Java (Spring Boot)",
        "",
        "5. Discord Bot Development",
        "   Custom Discord bots for various purposes",
        "   Tech stack: Node.js, JavaScript, MySQL",
        "-------------------",
      ].join("\n");
    },

    contact: () => {
      return [
        "Contact Information:",
        "-------------------",
        "Discord: pandaafx",
        "GitHub: github.com/PandaaFX",
      ].join("\n");
    },

    sysinfo: () => {
      const systemInfoLines = ["System Information:", "-------------------"];

      if (browserInfo) {
        systemInfoLines.push(
          `Browser: ${browserInfo.browserName} ${browserInfo.browserVersion}`,
          `Operating System: ${browserInfo.osName}`,
          `User Agent: ${browserInfo.userAgent}`
        );
      } else {
        systemInfoLines.push("Browser information: Loading...");
      }

      systemInfoLines.push("");
      systemInfoLines.push("Network Information:");
      systemInfoLines.push("-------------------");

      if (ipInfo && ipInfo.status === "success") {
        systemInfoLines.push(
          `IP Address: ${ipInfo.ip}`,
          `Location: ${ipInfo.flag} ${ipInfo.city}, ${ipInfo.regionName}, ${ipInfo.country} (${ipInfo.countryCode})`,
          `Coordinates: ${ipInfo.latitude}, ${ipInfo.longitude}`,
          `Timezone: ${ipInfo.timezone}`,
          `ISP: ${ipInfo.isp}`
        );
      } else if (ipInfo && ipInfo.ip) {
        systemInfoLines.push(`IP Address: ${ipInfo.ip}`);

        if (error) {
          systemInfoLines.push(
            `Geolocation: Unavailable (API error)`,
            `Note: There was an issue connecting to the geolocation service.`
          );
        } else if (isLoading) {
          systemInfoLines.push("Geolocation: Loading...");
        }
      } else {
        systemInfoLines.push(
          "IP Address: Loading...",
          "(Please wait a moment, fetching data from IP service)"
        );
      }

      return systemInfoLines.join("\n");
    },
  };

  const helpTexts = {
    help: "Displays information about available commands",
    about: "Displays information about PandaaFX",
    clear: "Clear the terminal screen",
    date: "Display the current date",
    time: "Display the current time",
    echo: "Display a line of text",
    skills: "List programming skills",
    projects: "Show portfolio projects",
    contact: "Show contact information",
    sysinfo: "Display browser and IP information",
  };

  const processCommand = (commandLine) => {
    const trimmedCommand = commandLine.trim();
    if (!trimmedCommand) return "";

    const parts = trimmedCommand.split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (commands[command]) {
      return commands[command](args);
    } else {
      return `Command not found: ${command}. Type 'help' to see available commands.`;
    }
  };

  return {
    output,
    setOutput,
    processCommand,
    currentDirectory: () => "/",
  };
};

export default useTerminalCommands;
