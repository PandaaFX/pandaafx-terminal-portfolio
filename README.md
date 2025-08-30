# PandaaFX Terminal Portfolio

An interactive command-line interface portfolio website built with React.js that simulates a terminal/command prompt experience.

## Features

- **Terminal-Style Interface**: Authentic command-line experience with a blinking cursor
- **Interactive Commands**: Functional commands like `help`, `clear`, `about`, etc.
- **Command History**: Navigate through previous commands using up/down arrow keys
- **Typing Animation**: Realistic typing effect for terminal responses
- **Custom Cursor**: Customized blinking cursor for authentic terminal experience
- **System/Network Info**: `sysinfo` shows browser, OS, IP address, geolocation and ISP; date/time commands also included
- **Fully Responsive Design**: Works on all screen sizes from mobile to desktop
- **Error Handling**: Displays error messages for invalid commands

## Available Commands

- **help**: Display available commands and their descriptions
- **about**: Show information about PandaaFX
- **skills**: List programming skills (JavaScript, HTML, CSS, Lua, MySQL, Java (Learning), C++ (Learning))
- **clear**: Clear the terminal screen
- **date**: Display current date
- **time**: Display current time
- **echo**: Display a line of text
- **projects**: Show portfolio projects
- **contact**: Display contact information
- **sysinfo**: Display browser, OS, IP and geolocation information

## Technology Stack

- React.js
- Modern JavaScript (ES6+)
- CSS3 with custom animations
- styled-components
- DOMPurify (via isomorphic-dompurify) for safe HTML rendering
- Custom React hooks for terminal functionality

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

### Installation

1. Clone the repository or download the source code
2. Navigate to the project directory:
   ```
   cd pandaafx-terminal-portfolio
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```
5. Open your browser and visit `http://localhost:3000`

### Building for Production

To create a production build:

```
npm run build
```

The build files will be located in the `build` directory.

## Customization

You can customize various aspects of the terminal:

- **Color Scheme**: Edit color variables in `src/assets/css/terminal.css`
- **Terminal Commands**: Add or modify commands in `src/hooks/useTerminalCommands.js`
- **Add New Commands**: Extend functionality by adding new commands to the `commands` object in `src/hooks/useTerminalCommands.js`; also add a description in `helpTexts` (and update the static list inside the `help` command if you want it shown in the base help output) so `help` and `help <command>` reflect it

## License

This project is open source and available for anyone to use and modify.

## Author

Created by PandaaFX
