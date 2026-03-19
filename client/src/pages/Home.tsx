import { Link } from 'wouter';
import Header from '@/components/Header';
import CourseCard from '@/components/CourseCard';
import { coursesData } from '@/lib/courses-data';
import { ArrowRight } from 'lucide-react';

/**
 * Home Page - Listagem de Cursos
 * Design: Dark Elegant with Gold Accents
 * Layout: Hero section + Grid de cursos
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      {/* Hero Section */}
      <section
        className="relative py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663435692589/WuidKX9RKqRr2qQmk4RbqJ/hero-background-jKuSPF2dVMkjQJ9rGLCsJF.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6 leading-tight">
              Aprenda com os <span className="gradient-text">Melhores</span>
            </h1>
            <p className="text-lg text-[#D0D0D0] mb-8 leading-relaxed">
              Cursos online de alta qualidade em design, programação e desenvolvimento web. Aprenda no seu próprio ritmo com instrutores experientes.
            </p>
            <Link href="/register" className="btn-gold inline-flex items-center gap-2 group">
              Explorar Cursos
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#1A1A1A] border-y border-[#2A2A2A] py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                7.5K+
              </div>
              <p className="text-[#A0A0A0] text-sm">Alunos Ativos</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                50+
              </div>
              <p className="text-[#A0A0A0] text-sm">Cursos Disponíveis</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                4.8★
              </div>
              <p className="text-[#A0A0A0] text-sm">Avaliação Média</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                24/7
              </div>
              <p className="text-[#A0A0A0] text-sm">Suporte</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
              Cursos em Destaque
            </h2>
            <div className="gold-divider w-20 mb-6"></div>
            <p className="text-[#A0A0A0] text-lg max-w-2xl">
              Selecione um de nossos cursos populares e comece sua jornada de aprendizado hoje mesmo.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coursesData.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#1A1A1A] to-[#2A2A2A] border-y border-[#2A2A2A] py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-6">
            Pronto para começar?
          </h2>
          <p className="text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de alunos que já transformaram suas carreiras com nossos cursos.
          </p>
          <Link href="/register" className="btn-gold inline-flex items-center gap-2 group">
            Inscrever-se Agora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F0F0F] border-t border-[#2A2A2A] py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-[#F5F5F5] mb-4">Sobre</h4>
              <ul className="space-y-2 text-sm text-[#A0A0A0]">
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#F5F5F5] mb-4">Cursos</h4>
              <ul className="space-y-2 text-sm text-[#A0A0A0]">
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Todos os Cursos</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Categorias</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Bestsellers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#F5F5F5] mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-[#A0A0A0]">
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#F5F5F5] mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-[#A0A0A0]">
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-[#D4A574] transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="gold-divider mb-8"></div>

          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-[#808080]">
            <p>&copy; 2024 CursoVideo. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#D4A574] transition-colors">Twitter</a>
              <a href="#" className="hover:text-[#D4A574] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#D4A574] transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
