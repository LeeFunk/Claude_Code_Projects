interface HeaderProps {
  onHomeClick: () => void;
  showBack: boolean;
}

export default function Header({ onHomeClick, showBack }: HeaderProps) {
  return (
    <header className="w-full py-6 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {showBack && (
          <button
            onClick={onHomeClick}
            className="handwriting text-[var(--color-pencil-faint)] hover:text-[var(--color-pencil)] transition-colors text-lg cursor-pointer"
          >
            &larr; new study
          </button>
        )}
      </div>
      <button
        onClick={onHomeClick}
        className="cursor-pointer bg-transparent border-none"
      >
        <h1 className="handwriting text-3xl font-semibold text-[var(--color-ink)] tracking-wide m-0">
          the way
        </h1>
      </button>
      <div className="w-20" />
    </header>
  );
}
