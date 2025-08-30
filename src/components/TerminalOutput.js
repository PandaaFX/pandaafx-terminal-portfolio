import DOMPurify from "isomorphic-dompurify";

const TerminalOutput = ({ lines }) => {
  return (
    <div className="terminal-output">
      {lines.map((line, index) => (
        <div
          key={index}
          className={`output-line ${line.type || ""}`}
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(linkify(line.text)),
          }}
        />
      ))}
    </div>
  );
};

function linkify(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(
    urlRegex,
    (url) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color: inherit;">${url}</a>`
  );
}

export default TerminalOutput;
