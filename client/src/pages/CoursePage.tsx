import { useParams, Link } from 'wouter';
import { Star, Users, Clock, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import { coursesData } from '@/lib/courses-data';

/**
 * Course Page - Detalhes do Curso e Listagem de Aulas
 * Design: Dark Elegant with Gold Accents
 */
export default function CoursePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = coursesData.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#F5F5F5] mb-4">Curso não encontrado</h1>
          <Link href="/">
            <a className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
              Voltar para cursos
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${course.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="container relative z-10">
          <Link href="/" className="text-[#D4A574] hover:text-[#C9A961] transition-colors mb-6 inline-block">
            ← Voltar
          </Link>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-4">
              {course.title}
            </h1>
            <p className="text-lg text-[#D0D0D0] mb-6">
              {course.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-[#D4A574] text-[#D4A574]" />
                <span className="text-[#F5F5F5] font-semibold">{course.rating}</span>
                <span className="text-[#A0A0A0]">({course.students.toLocaleString()} alunos)</span>
              </div>
              <div className="flex items-center gap-2 text-[#A0A0A0]">
                <Users className="w-5 h-5" />
                <span>Instrutor: <span className="text-[#D4A574] font-semibold">{course.instructor}</span></span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={`/course/${course.id}/checkout`} className="btn-gold flex items-center justify-center gap-2">
                Inscrever-se Agora
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="btn-secondary">
                Compartilhar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Course Info Section */}
      <section className="bg-[#1A1A1A] border-y border-[#2A2A2A] py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">
                {course.lessons.length}
              </div>
              <p className="text-[#A0A0A0] text-sm">Aulas</p>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">
                {Math.round(course.lessons.reduce((acc, l) => acc + l.duration, 0) / 60)}h
              </div>
              <p className="text-[#A0A0A0] text-sm">Horas de Conteúdo</p>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">
                Iniciante
              </div>
              <p className="text-[#A0A0A0] text-sm">Nível</p>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-2">
                R$ {course.price.toFixed(2)}
              </div>
              <p className="text-[#A0A0A0] text-sm">Preço</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-[#F5F5F5] mb-4">
              Conteúdo do Curso
            </h2>
            <div className="gold-divider w-20"></div>
          </div>

          <div className="space-y-3">
            {course.lessons.map((lesson, index) => (
              <Link key={lesson.id} href={`/course/${courseId}/lesson/${lesson.id}`} className="block">
                  <div className="card-premium group">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-[#D4A574]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4A574]/20 transition-colors">
                        <span className="text-[#D4A574] font-bold">{index + 1}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-[#F5F5F5] group-hover:text-[#D4A574] transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-[#A0A0A0] mt-1">
                          {lesson.description}
                        </p>
                      </div>

                      <div className="flex-shrink-0 flex items-center gap-4">
                        <div className="flex items-center gap-1 text-[#A0A0A0]">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{lesson.duration} min</span>
                        </div>
                        <ArrowRight className="w-5 h-5 text-[#D4A574] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
            </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Instructor Section */}
      <section className="bg-[#1A1A1A] border-y border-[#2A2A2A] py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold text-[#F5F5F5] mb-6">
              Sobre o Instrutor
            </h2>
            <div className="gold-divider w-20 mb-6"></div>

            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-[#D4A574] to-[#C9A961] rounded-full flex-shrink-0"></div>
              <div>
                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">
                  {course.instructor}
                </h3>
                <p className="text-[#A0A0A0] leading-relaxed mb-4">
                  Especialista em {course.title.toLowerCase()} com mais de 10 anos de experiência na indústria. Apaixonado por ensinar e ajudar outros a alcançarem seus objetivos.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
                    LinkedIn
                  </a>
                  <a href="#" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
                    Twitter
                  </a>
                  <a href="#" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
                    Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-[#F5F5F5] mb-6">
            Pronto para começar?
          </h2>
          <p className="text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto">
            Inscreva-se agora e tenha acesso a todas as aulas, recursos e comunidade exclusiva.
          </p>
          <Link href={`/course/${course.id}/checkout`} className="btn-gold inline-flex items-center gap-2 group">
            Inscrever-se Agora - R$ {course.price.toFixed(2)}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F0F0F] border-t border-[#2A2A2A] py-12">
        <div className="container text-center text-sm text-[#808080]">
          <p>&copy; 2024 CursoVideo. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
