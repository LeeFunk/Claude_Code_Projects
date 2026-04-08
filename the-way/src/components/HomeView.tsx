import SearchBar from './SearchBar';

interface HomeViewProps {
  onSearch: (query: string, isReference: boolean) => void;
  isLoading: boolean;
}

export default function HomeView({ onSearch, isLoading }: HomeViewProps) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-8 animate-fade-in">
      <div className="mb-12 text-center">
        <h2 className="handwriting text-6xl font-bold text-[var(--color-ink)] mb-4 tracking-wide">
          the way
        </h2>
        <p className="text-[var(--color-pencil-light)] text-lg max-w-lg mx-auto leading-relaxed">
          A place to study scripture as it was meant to be understood &mdash;
          in its original language, in its original context, for its original audience.
        </p>
        <p className="handwriting text-[var(--color-pencil-faint)] text-base mt-3 italic">
          Before we decide what it means for us, let&apos;s discover what it actually says.
        </p>
      </div>

      <SearchBar onSearch={onSearch} isLoading={isLoading} />

      <div className="mt-16 max-w-xl mx-auto">
        <p className="handwriting text-[var(--color-pencil-ghost)] text-center text-sm leading-relaxed">
          Every study walks through six layers: the original language, historical context,
          connections across scripture, what&apos;s been taught vs. what the text says,
          how theology evolved, and finally &mdash; what it means to you.
        </p>
      </div>
    </div>
  );
}
