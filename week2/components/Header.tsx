type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-card/90 px-4 py-3 backdrop-blur">
      <h1 className="text-lg font-semibold">{title}</h1>
    </header>
  );
}
