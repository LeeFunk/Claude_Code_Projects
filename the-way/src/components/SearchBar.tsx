import { useState, useRef, useEffect } from 'react';

interface SearchBarProps {
  onSearch: (query: string, isReference: boolean) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    // Detect if it's a scripture reference (e.g., "John 3:16", "Genesis 1:1-3", "Rom 8:28")
    const referencePattern = /^(?:\d\s+)?[A-Za-z]+\.?\s+\d+(?::\d+(?:\s*-\s*\d+)?)?$/;
    const isReference = referencePattern.test(query.trim());

    onSearch(query.trim(), isReference);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a scripture reference or topic to study..."
          className="journal-input w-full text-center"
          disabled={isLoading}
        />
        {isLoading && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            <span className="handwriting text-[var(--color-pencil-faint)] text-sm animate-pulse">
              studying...
            </span>
          </div>
        )}
      </div>
      <p className="handwriting text-[var(--color-pencil-ghost)] text-center mt-3 text-base">
        try "Genesis 1:1" or "what does the Bible say about hell" or "Matthew 5:3-12"
      </p>
    </form>
  );
}
