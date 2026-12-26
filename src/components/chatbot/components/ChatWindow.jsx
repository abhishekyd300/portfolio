import React, { useState, useRef, useEffect } from 'react';
import {
  LuMaximize2,
  LuMinimize2,
  LuEllipsisVertical,
  LuRefreshCw,
  LuX,
  LuSend,
} from 'react-icons/lu';
import { MessageBubble } from './MessageBubble.jsx';
import { ThinkingIndicator } from './ThinkingIndicator.jsx';
import { QuickSuggestions } from './QuickSuggestions.jsx';

/**
 * Chat Window Modal Component.
 */
export function ChatWindow({
  isOpen,
  onClose,
  messages,
  isLoading,
  onSendMessage,
  onClearHistory,
}) {
  const [inputText, setInputText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const menuRef = useRef(null);

  // Close dropdown menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Auto-scroll to bottom on new messages or thinking states
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={`pc-window ${isOpen ? 'pc-visible' : ''} ${isExpanded ? 'pc-expanded' : ''}`}>
      {/* Header */}
      <div className="pc-header">
        <div className="pc-header-left">
          <div className="pc-header-avatar">DE</div>
          <div className="pc-header-info">
            <h4>DUM-E</h4>
            <div className="pc-header-status">
              <span className="pc-header-dot"></span>
              <span>Online</span>
            </div>
          </div>
        </div>

        <div className="pc-header-actions">
          {/* Quick Expand / Compress toggle */}
          <button
            type="button"
            className="pc-icon-btn"
            title={isExpanded ? 'Restore compact size' : 'Expand chat window'}
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? 'Restore window size' : 'Expand window size'}
          >
            {isExpanded ? (
              <LuMinimize2 size={15} />
            ) : (
              <LuMaximize2 size={15} />
            )}
          </button>

          {/* Three-dot menu button & dropdown */}
          <div className="pc-menu-anchor" ref={menuRef}>
            <button
              type="button"
              className={`pc-icon-btn ${isMenuOpen ? 'pc-active' : ''}`}
              title="More options"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="More options"
              aria-expanded={isMenuOpen}
            >
              <LuEllipsisVertical size={18} />
            </button>

            {isMenuOpen && (
              <div className="pc-dropdown-menu">
                <button
                  type="button"
                  className="pc-menu-item"
                  onClick={() => {
                    setIsExpanded((prev) => !prev);
                    setIsMenuOpen(false);
                  }}
                >
                  {isExpanded ? (
                    <>
                      <LuMinimize2 size={15} />
                      <span>Restore Compact Size</span>
                    </>
                  ) : (
                    <>
                      <LuMaximize2 size={15} />
                      <span>Expand Chat Window</span>
                    </>
                  )}
                </button>

                <div className="pc-menu-divider" />

                <button
                  type="button"
                  className="pc-menu-item pc-menu-danger"
                  onClick={() => {
                    onClearHistory();
                    setIsMenuOpen(false);
                  }}
                >
                  <LuRefreshCw size={15} />
                  <span>Clear & Refresh Chat</span>
                </button>
              </div>
            )}
          </div>

          {/* Close button */}
          <button
            type="button"
            className="pc-icon-btn"
            title="Close chat"
            onClick={onClose}
          >
            <LuX size={18} />
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="pc-messages-container">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            onAction={(actionText) => onSendMessage(actionText)}
          />
        ))}

        {isLoading && <ThinkingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions Pills */}
      {messages.length <= 2 && !isLoading && (
        <QuickSuggestions onSelect={(text) => onSendMessage(text)} />
      )}

      {/* Input Bar */}
      <form className="pc-input-area" onSubmit={handleSubmit}>
        <input
          type="text"
          className="pc-input"
          placeholder="Ask about projects, skills, or contact..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="pc-send-btn"
          disabled={!inputText.trim() || isLoading}
          title="Send message"
        >
          <LuSend size={18} />
        </button>
      </form>
    </div>
  );
}

export default ChatWindow;
