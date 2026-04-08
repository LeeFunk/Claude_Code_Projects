import { useState, useCallback, useRef } from 'react';
import { streamStudy, streamChat } from '../utils/api';
import type { Message, AppView } from '../types';

export function useStudy() {
  const [view, setView] = useState<AppView>('home');
  const [studyContent, setStudyContent] = useState('');
  const [isStudyStreaming, setIsStudyStreaming] = useState(false);
  const [studyComplete, setStudyComplete] = useState(false);
  const [currentQuery, setCurrentQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isChatStreaming, setIsChatStreaming] = useState(false);
  const [chatStreamingContent, setChatStreamingContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Keep a ref to the full study content for chat context
  const studyContextRef = useRef('');

  const startStudy = useCallback((query: string, isReference: boolean) => {
    setCurrentQuery(query);
    setStudyContent('');
    setStudyComplete(false);
    setIsStudyStreaming(true);
    setMessages([]);
    setError(null);
    setView('study');
    studyContextRef.current = '';

    streamStudy(
      query,
      isReference,
      (text) => {
        setStudyContent((prev) => {
          const updated = prev + text;
          studyContextRef.current = updated;
          return updated;
        });
      },
      () => {
        setIsStudyStreaming(false);
        setStudyComplete(true);
      },
      (err) => {
        setIsStudyStreaming(false);
        setError(err);
      }
    );
  }, []);

  const sendChatMessage = useCallback((content: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsChatStreaming(true);
    setChatStreamingContent('');
    setView('chat');

    // Build the messages array for the API
    const allMessages = [...messages, userMessage].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    let accumulated = '';

    streamChat(
      allMessages,
      studyContextRef.current,
      (text) => {
        accumulated += text;
        setChatStreamingContent(accumulated);
      },
      () => {
        const assistantMessage: Message = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: accumulated,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setChatStreamingContent('');
        setIsChatStreaming(false);

        // Update study context with the conversation
        studyContextRef.current += `\n\nUser: ${content}\n\nAssistant: ${accumulated}`;
      },
      (err) => {
        setIsChatStreaming(false);
        setChatStreamingContent('');
        setError(err);
      }
    );
  }, [messages]);

  const goHome = useCallback(() => {
    setView('home');
    setStudyContent('');
    setStudyComplete(false);
    setIsStudyStreaming(false);
    setMessages([]);
    setIsChatStreaming(false);
    setChatStreamingContent('');
    setError(null);
    setCurrentQuery('');
    studyContextRef.current = '';
  }, []);

  return {
    view,
    studyContent,
    isStudyStreaming,
    studyComplete,
    currentQuery,
    messages,
    isChatStreaming,
    chatStreamingContent,
    error,
    startStudy,
    sendChatMessage,
    goHome,
  };
}
