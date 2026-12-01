import React, { useEffect, useRef, useState } from 'react';
import { FiCopy, FiCheck, FiTerminal } from 'react-icons/fi';
import './BlogComponents.css';

interface BlogTerminalProps {
  commands: string[];
  title?: string;
}

export const BlogTerminal: React.FC<BlogTerminalProps> = ({
  commands,
  title = 'Terminal',
}) => {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleCopy = () => {
    const text = commands.join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="blog-terminal">
      <div className="blog-terminal-header">
        <div className="blog-terminal-title">
          <FiTerminal />
          <span>{title}</span>
        </div>
        <button
          className={`blog-terminal-copy ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <FiCheck /> Copied!
            </>
          ) : (
            <>
              <FiCopy /> Copy
            </>
          )}
        </button>
      </div>
      <div className="blog-terminal-body">
        {commands.map((cmd, index) => (
          <div key={index}>
            <span className="blog-terminal-prompt">$</span>
            <span className="blog-terminal-command">{cmd}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
