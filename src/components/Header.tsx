interface HeaderProps {
  onJumpToSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'sec-text', label: 'Текст' },
  { id: 'sec-vocab', label: 'Словарь' },
  { id: 'ex-blanks', label: 'Упражнения' },
  { id: 'sec-questions', label: 'Вопросы' },
];

export function Header({ onJumpToSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-200/80 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-xl font-semibold tracking-tight text-blue-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Aula Léxico
        </button>

        {/* Zone 2: Clean single-line section links */}
        <nav aria-label="Разделы билета" className="hidden md:flex items-center gap-7 text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onJumpToSection(link.id)}
              className="py-1 text-slate-600 hover:text-blue-700 hover:underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onJumpToSection('sec-questions')}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            К вопросам
          </button>
        </div>
      </div>

      {/* Compact mobile section bar */}
      <nav
        aria-label="Мобильная навигация"
        className="flex md:hidden items-center justify-around border-t border-sky-100 bg-sky-50/40 px-4 py-2 text-xs font-semibold text-blue-900/80"
      >
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => onJumpToSection(link.id)}
            className="py-1 hover:text-blue-700 whitespace-nowrap shrink-0"
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
