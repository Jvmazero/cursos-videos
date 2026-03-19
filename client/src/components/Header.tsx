import { Link } from 'wouter';
import { Play } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0F0F0F] border-b border-[#2A2A2A]">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-[#D4A574] to-[#C9A961] rounded-lg flex items-center justify-center">
            <Play className="w-6 h-6 text-[#0F0F0F] fill-[#0F0F0F]" />
          </div>
          <span className="text-xl font-bold text-[#F5F5F5] group-hover:text-[#D4A574] transition-colors">
            CursoVideo
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-[#F5F5F5] hover:text-[#D4A574] transition-colors font-medium">
            Cursos
          </Link>
          <a href="#" className="text-[#F5F5F5] hover:text-[#D4A574] transition-colors font-medium">
            Sobre
          </a>
          <a href="#" className="text-[#F5F5F5] hover:text-[#D4A574] transition-colors font-medium">
            Contato
          </a>
        </nav>

        {/* CTA Button */}
        <Link href="/login" className="btn-gold hidden md:block">
          Entrar
        </Link>
      </div>
    </header>
  );
}
