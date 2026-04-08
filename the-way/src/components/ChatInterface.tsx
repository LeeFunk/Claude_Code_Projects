import { useState, useRef, useEffect } from 'react';
import { renderMarkdown } from '../utils/markdown';
import type { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isStreaming: boolean;
  streamingContent: string;
}

export default function ChatInterface({
  messages,
  onSendMessage,
  isStreaming,
  streamingContent,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  useEffect(() => {
    if (!isStreaming) {
      inputRef.current?.focus();
    }
  }, [isStreaming]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col animate-fade-in">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto max-h-[calc(100vh-340px)] px-4 py-2 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`${
              message.role === 'user' ? 'ml-8' : 'mr-4'
            } animate-fade-in`}
          >
            {message.role === 'user' ? (
              <div className="text-right">
                <span className="handwriting text-xs text-[var(--color-pencil-ghost)] block mb-1">
                  you wrote
                </span>
                <p className="chat-message-user inline-block text-left bg-[var(--color-highlight)] rounded-lg px-4 py-2">
                  {message.content}
                </p>
              </div>
            ) : (
              <div>
                <span className="handwriting text-xs text-[var(--color-pencil-ghost)] block mb-1">
                  the professor notes
                </span>
                <div
                  className="study-content chat-message-assistant"
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdown(message.content),
                  }}
                />
              </div>
            )}
          </div>
        ))}

        {/* Streaming message */}
        {isStreaming && streamingContent && (
          <div className="mr-4 animate-fade-in">
            <span className="handwriting text-xs text-[var(--color-pencil-ghost)] block mb-1">
              the professor notes
            </span>
            <div className="study-content chat-message-assistant">
              <div
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(streamingContent),
                }}
              />
              <span className="pencil-cursor inline-block" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSubmit} className="px-4 pt-4 pb-2 border-t border-[var(--color-pencil-ghost)]">
        <div className="relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isStreaming
                ? 'Waiting for response...'
                : 'Share your thoughts, or say "yeah, but what about..."'
            }
            className="journal-input w-full resize-none min-h-[2.5rem] max-h-32 text-left"
            rows={1}
            disabled={isStreaming}
          />
        </div>
        <p className="handwriting text-[var(--color-pencil-ghost)] text-xs mt-2 text-center">
          Press Enter to send &middot; Shift+Enter for a new line
        </p>
      </form>
    </div>
  );
}
