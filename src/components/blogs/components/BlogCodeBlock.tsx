import React, { useEffect, useRef, useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';
import './BlogComponents.css';

interface BlogCodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
}

const highlightJSON = (code: string) => {
  return code.split('\n').map((line, lineIndex) => {
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;

    // Match strings (property names and values)
    const stringRegex = /"([^"\\]*(\\.[^"\\]*)*)"/g;
    const matches = [...line.matchAll(stringRegex)];

    matches.forEach((match, i) => {
      const matchIndex = match.index!;

      // Add text before the match
      if (matchIndex > currentIndex) {
        const beforeText = line.substring(currentIndex, matchIndex);
        parts.push(beforeText);
      }

      const matchedString = match[0];

      // Check if it's a property name (followed by :) or a value
      const afterMatch = line
        .substring(matchIndex + matchedString.length)
        .trim();
      const isProperty = afterMatch.startsWith(':');

      if (isProperty) {
        // Property name
        parts.push(
          <span key={`prop-${lineIndex}-${i}`} className="property">
            {matchedString}
          </span>,
        );
      } else {
        // String value
        parts.push(
          <span key={`str-${lineIndex}-${i}`} className="string">
            {matchedString}
          </span>,
        );
      }

      currentIndex = matchIndex + matchedString.length;
    });

    // Add remaining text and highlight other tokens
    const remaining = line.substring(currentIndex);
    const remainingHighlighted = remaining
      .replace(/\b(true|false)\b/g, '<span class="boolean">$1</span>')
      .replace(/\bnull\b/g, '<span class="null">null</span>')
      .replace(/\b(\d+)\b/g, '<span class="number">$1</span>');

    return (
      <React.Fragment key={lineIndex}>
        {parts}
        <span dangerouslySetInnerHTML={{ __html: remainingHighlighted }} />
        {lineIndex < code.split('\n').length - 1 && '\n'}
      </React.Fragment>
    );
  });
};

export const BlogCodeBlock: React.FC<BlogCodeBlockProps> = ({
  code,
  filename,
  language,
}) => {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const highlightedCode = language === 'json' ? highlightJSON(code) : code;

  return (
    <div className="blog-code-block">
      <div className="blog-code-header">
        <div className="blog-code-header-left">
          <div className="blog-code-dots">
            <div className="blog-code-dot red"></div>
            <div className="blog-code-dot yellow"></div>
            <div className="blog-code-dot green"></div>
          </div>
          {filename && <span className="blog-code-filename">{filename}</span>}
        </div>
        <button
          className={`blog-code-copy ${copied ? 'copied' : ''}`}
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
      <div className="blog-code-body">
        <pre className="blog-code-pre">
          <code>{highlightedCode}</code>
        </pre>
      </div>
    </div>
  );
};
