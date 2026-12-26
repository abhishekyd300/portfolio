import React from 'react';
import { LuRocket, LuBrain, LuBriefcase, LuMail } from 'react-icons/lu';

const DEFAULT_SUGGESTIONS = [
  { icon: LuRocket, text: 'What MERN projects has Abhishek built?' },
  { icon: LuBrain, text: 'Explain the architecture of SAERS' },
  { icon: LuBriefcase, text: 'What are Abhishek’s technical skills?' },
  { icon: LuMail, text: 'How can I contact or hire Abhishek?' },
];

/**
 * Quick Suggestions Pills component.
 *
 * @param {Object} props
 * @param {Array<string|{icon: React.ComponentType, text: string}>} [props.suggestions]
 * @param {Function} props.onSelect
 */
export function QuickSuggestions({ suggestions = DEFAULT_SUGGESTIONS, onSelect }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="pc-suggestions">
      {suggestions.map((item, idx) => {
        const isObj = typeof item === 'object' && item !== null;
        const text = isObj ? item.text : item;
        const Icon = isObj ? item.icon : null;
        return (
          <button
            key={idx}
            type="button"
            className="pc-pill"
            onClick={() => onSelect && onSelect(text)}
          >
            {Icon && <Icon size={13} style={{ flexShrink: 0 }} />}
            <span>{text}</span>
          </button>
        );
      })}
    </div>
  );
}

export default QuickSuggestions;
