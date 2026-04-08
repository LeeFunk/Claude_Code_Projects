import Header from './components/Header';
import HomeView from './components/HomeView';
import StudyView from './components/StudyView';
import ChatInterface from './components/ChatInterface';
import { useStudy } from './hooks/useStudy';

export default function App() {
  const {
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
  } = useStudy();

  return (
    <div className="paper-texture min-h-screen flex flex-col">
      <Header
        onHomeClick={goHome}
        showBack={view !== 'home'}
      />

      <main className="flex-1 flex flex-col px-4 pb-8">
        {error && (
          <div className="max-w-2xl mx-auto mb-4 animate-fade-in">
            <div className="layer-card border-l-red-400">
              <p className="handwriting text-red-700 text-lg">{error}</p>
              <p className="handwriting text-[var(--color-pencil-faint)] text-sm mt-1">
                Make sure your ANTHROPIC_API_KEY is set in the .env file and the server is running.
              </p>
            </div>
          </div>
        )}

        {view === 'home' && (
          <HomeView
            onSearch={startStudy}
            isLoading={isStudyStreaming}
          />
        )}

        {(view === 'study' || view === 'chat') && (
          <div className="flex flex-col flex-1 max-w-3xl mx-auto w-full">
            {/* Study query label */}
            <div className="text-center mb-4">
              <span className="handwriting text-[var(--color-pencil-faint)] text-sm">
                studying
              </span>
              <h2 className="handwriting text-2xl font-semibold text-[var(--color-ink)]">
                {currentQuery}
              </h2>
            </div>

            {/* Study content */}
            <StudyView
              content={studyContent}
              isStreaming={isStudyStreaming}
              onStudyComplete={() => {}}
              studyComplete={studyComplete}
            />

            {/* Chat interface - appears after study is complete */}
            {studyComplete && (
              <div className="mt-6 border-t border-[var(--color-pencil-ghost)] pt-4">
                <p className="handwriting text-[var(--color-pencil-faint)] text-center text-sm mb-4 italic">
                  This is your space. Share what you&apos;re thinking, push back, ask questions.
                  Whatever comes up is welcome here.
                </p>
                <ChatInterface
                  messages={messages}
                  onSendMessage={sendChatMessage}
                  isStreaming={isChatStreaming}
                  streamingContent={chatStreamingContent}
                />
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="py-4 text-center">
        <p className="handwriting text-[var(--color-pencil-ghost)] text-xs">
          the truth was always there &mdash; we just need to look closer
        </p>
      </footer>
    </div>
  );
}
