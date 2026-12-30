import { Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#FAF9FF] border-t border-purple-100 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-purple-gradient text-white font-extrabold text-xs flex items-center justify-center">
            RP
          </span>
          <span className="text-sm font-bold text-[#19152B]">
            Rajan Prajapati — Digital Solutions
          </span>
        </div>

        <p className="text-xs text-[#19152B]/60">
          © {new Date().getFullYear()} Rajan Prajapati. All rights reserved.
        </p>

        <a
          href="https://github.com/lezigoO"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] hover:text-[#7C3AED]"
        >
          <Github className="w-4 h-4" />
          GitHub
        </a>
      </div>
    </footer>
  );
}
