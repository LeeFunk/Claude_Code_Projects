import { useEffect, useRef } from 'react';
import { renderMarkdown } from '../utils/markdown';

interface StudyViewProps {
  content: string;
  isStreaming: boolean;
  onStudyComplete: () => void;
  studyComplete: boolean;
}

export default function StudyView({
  content,
  isStreaming,
  onStudyComplete: _onStudyComplete,
  studyComplete,
}: StudyViewProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const prevContentLength = useRef(0);

  // Auto-scroll as content streams in
  useEffect(() => {
    if (content.length > prevContentLength.current && contentRef.current) {
      const el = contentRef.current;
      // Only auto-scroll if user is near the bottom
      const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 200;
      if (isNearBottom) {
        el.scrollTop = el.scrollHeight;
      }
      prevContentLength.current = content.length;
    }
  }, [content]);

  const renderedContent = renderMarkdown(content);

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div
        ref={contentRef}
        className="study-content max-h-[calc(100vh-280px)] overflow-y-auto px-4 py-2"
      >
        <div
          dangerouslySetInnerHTML={{ __html: renderedContent }}
        />
        {isStreaming && (
          <span className="pencil-cursor inline-block handwriting text-[var(--color-pencil-faint)]" />
        )}
      </div>

      {studyComplete && !isStreaming && (
        <div className="mt-4 pt-4 border-t border-[var(--color-pencil-ghost)] animate-fade-in" />
      )}
    </div>
  );
}
