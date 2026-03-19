import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';

/**
 * 404 Not Found Page
 * Design: Dark Elegant with Gold Accents
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col">
      <Header />

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <div className="text-9xl font-bold gradient-text mb-4">
            404
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
            Página não encontrada
          </h1>
          <p className="text-lg text-[#A0A0A0] mb-8">
            Desculpe, a página que você está procurando não existe ou foi movida.
          </p>

          <div className="gold-divider w-20 mx-auto mb-8"></div>

          <Link href="/" className="btn-gold inline-flex items-center gap-2 group">
            Voltar para Cursos
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
