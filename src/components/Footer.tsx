export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/10">
      <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-white/60 flex items-center justify-between flex-wrap gap-3">
        <span>© {new Date().getFullYear()} Brian.dev</span>
        <a className="hover:text-white transition-colors" href="/contact">
          Contact
        </a>
      </div>
    </footer>
  );
}

