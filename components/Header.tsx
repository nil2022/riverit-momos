'use client';

interface HeaderProps {
  totalCount: number;
  onOpenBag: () => void;
}

export function Header({ totalCount, onOpenBag }: HeaderProps) {
  return (
    <header>
      <a className="logo" href="#">
        riverit<span>✳</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#story">Our kitchen</a>
        <a href="#menu">The menu</a>
      </nav>
      <button id="bag" type="button" onClick={onOpenBag}>
        Your bag <span id="count">{totalCount}</span>
      </button>
    </header>
  );
}
