import { useParams, Link } from 'wouter';
import { useState } from 'react';
import { ChevronLeft, Clock, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import LiveChat from '@/components/LiveChat';
import { coursesData } from '@/lib/courses-data';

/**
 * Lesson Page - Visualização de Aula com Chat ao Vivo
 * Design: Dark Elegant with Gold Accents
 * Layout: 2 colunas (vídeo + chat)
 */
export default function LessonPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  // Find course and lesson
  const course = coursesData.find(c => c.id === courseId);
  const lesson = course?.lessons.find(l => l.id === lessonId);

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#F5F5F5] mb-4">Aula não encontrada</h1>
          <Link href="/" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
            Voltar para cursos
          </Link>
        </div>
      </div>
    );
  }

  const toggleLessonComplete = (id: string) => {
    setCompletedLessons(prev =>
      prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]
    );
  };

  const currentLessonIndex = course.lessons.findIndex(l => l.id === lessonId);
  const nextLesson = course.lessons[currentLessonIndex + 1];
  const prevLesson = course.lessons[currentLessonIndex - 1];

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-[#1A1A1A] border-b border-[#2A2A2A]">
        <div className="container py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
              Cursos
            </Link>
            <span className="text-[#808080]">/</span>
            <Link href={`/course/${courseId}`} className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
              {course.title}
            </Link>
            <span className="text-[#808080]">/</span>
            <span className="text-[#F5F5F5]">{lesson.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video and Lesson Info - 2 columns */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="bg-[#1A1A1A] rounded-lg border border-[#2A2A2A] overflow-hidden mb-6">
              <div className="aspect-video bg-black relative">
                <iframe
                  width="100%"
                  height="100%"
                  src={lesson.videoUrl}
                  title={lesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* Lesson Info */}
            <div className="bg-[#1A1A1A] rounded-lg border border-[#2A2A2A] p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-[#F5F5F5] mb-2">
                    {lesson.title}
                  </h1>
                  <p className="text-[#A0A0A0] flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {lesson.duration} minutos
                  </p>
                </div>
                <button
                  onClick={() => toggleLessonComplete(lesson.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    completedLessons.includes(lesson.id)
                      ? 'bg-green-600/20 text-green-400'
                      : 'bg-[#2A2A2A] text-[#F5F5F5] hover:bg-[#D4A574]/20 hover:text-[#D4A574]'
                  }`}
                >
                  {completedLessons.includes(lesson.id) ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Concluída
                    </span>
                  ) : (
                    'Marcar como concluída'
                  )}
                </button>
              </div>

              <div className="gold-divider mb-6"></div>

              <div>
                <h3 className="text-lg font-bold text-[#F5F5F5] mb-3">Descrição</h3>
                <p className="text-[#A0A0A0] leading-relaxed">
                  {lesson.description}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {prevLesson && (
                <Link href={`/course/${courseId}/lesson/${prevLesson.id}`} className="flex-1 btn-secondary flex items-center justify-center gap-2">
                  <ChevronLeft className="w-5 h-5" />
                  Aula Anterior
                </Link>
              )}
              {nextLesson && (
                <Link href={`/course/${courseId}/lesson/${nextLesson.id}`} className="flex-1 btn-gold flex items-center justify-center gap-2">
                  Próxima Aula
                  <ChevronLeft className="w-5 h-5 rotate-180" />
                </Link>
              )}
            </div>
          </div>

          {/* Sidebar - Chat and Lessons List */}
          <div className="lg:col-span-1 space-y-6">
            {/* Live Chat */}
            <div className="h-96">
              <LiveChat lessonTitle={lesson.title} />
            </div>

            {/* Lessons List */}
            <div className="bg-[#1A1A1A] rounded-lg border border-[#2A2A2A] overflow-hidden">
              <div className="bg-[#0F0F0F] border-b border-[#2A2A2A] px-4 py-4">
                <h3 className="text-[#F5F5F5] font-bold">
                  {course.lessons.length} Aulas
                </h3>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {course.lessons.map((l, index) => (
                  <Link
                    key={l.id}
                    href={`/course/${courseId}/lesson/${l.id}`}
                    className={`block px-4 py-3 border-b border-[#2A2A2A] transition-colors ${
                      l.id === lessonId
                        ? 'bg-[#D4A574]/10 border-l-4 border-l-[#D4A574]'
                        : 'hover:bg-[#2A2A2A]'
                    }`}
                  >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {completedLessons.includes(l.id) ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-[#808080]"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold truncate ${
                            l.id === lessonId ? 'text-[#D4A574]' : 'text-[#F5F5F5]'
                          }`}>
                            {index + 1}. {l.title}
                          </p>
                          <p className="text-xs text-[#808080] mt-1">
                            {l.duration} min
                          </p>
                        </div>
                      </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
