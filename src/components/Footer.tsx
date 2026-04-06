export default function Footer() {
  return (
    <footer
      className="py-8 px-6 border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="단디소프트" className="h-5 w-auto" />
          <span className="text-sm font-semibold">단디소프트</span>
          <span className="text-xs" style={{ color: "var(--fg-subtle)" }}>
            &copy; 2026
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/dandihera"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors"
            style={{ color: "var(--fg-subtle)" }}
          >
            GitHub
          </a>
          <a
            href="mailto:contact@dandisoft.kr"
            className="text-xs transition-colors"
            style={{ color: "var(--fg-subtle)" }}
          >
            contact@dandisoft.kr
          </a>
        </div>
      </div>
    </footer>
  );
}
