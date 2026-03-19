import { useState } from 'react';
import { useParams, Link } from 'wouter';
import { Star, Send, ArrowLeft, User } from 'lucide-react';
import Header from '@/components/Header';
import { coursesData } from '@/lib/courses-data';

interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
}

/**
 * Reviews Page - Avaliações e Comentários
 * Design: Dark Elegant with Gold Accents
 */
export default function ReviewsPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      author: 'Marina Silva',
      rating: 5,
      title: 'Excelente curso!',
      comment: 'Conteúdo muito bem estruturado e didático. O instrutor explica de forma clara e objetiva. Recomendo!',
      date: '2 semanas atrás',
      helpful: 24
    },
    {
      id: '2',
      author: 'João Santos',
      rating: 4,
      title: 'Muito bom, mas poderia melhorar',
      comment: 'O curso é ótimo, mas senti falta de mais exercícios práticos. Mesmo assim, aprendi bastante.',
      date: '1 mês atrás',
      helpful: 15
    },
    {
      id: '3',
      author: 'Ana Costa',
      rating: 5,
      title: 'Transformou minha carreira',
      comment: 'Após fazer este curso, consegui um emprego melhor. Muito obrigada!',
      date: '2 meses atrás',
      helpful: 42
    }
  ]);

  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  const course = coursesData.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#F5F5F5] mb-4">Curso não encontrado</h1>
          <Link href="/" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
            Voltar para cursos
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.title && newReview.comment) {
      const review: Review = {
        id: Date.now().toString(),
        author: 'Você',
        rating: newReview.rating,
        title: newReview.title,
        comment: newReview.comment,
        date: 'Agora',
        helpful: 0
      };
      setReviews([review, ...reviews]);
      setNewReview({ rating: 5, title: '', comment: '' });
    }
  };

  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      <div className="container py-12">
        <Link href={`/course/${courseId}`} className="text-[#D4A574] hover:text-[#C9A961] transition-colors inline-flex items-center gap-2 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Voltar para o curso
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-4xl font-bold text-[#F5F5F5] mb-8">
              Avaliações e Comentários
            </h1>

            {/* New Review Form */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-[#F5F5F5] mb-6">Deixe sua avaliação</h2>

              <form onSubmit={handleSubmitReview} className="space-y-6">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-semibold text-[#F5F5F5] mb-3">
                    Sua avaliação
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= newReview.rating
                              ? 'fill-[#D4A574] text-[#D4A574]'
                              : 'text-[#808080]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                    Título da avaliação
                  </label>
                  <input
                    type="text"
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    placeholder="Resumo sua experiência em uma frase"
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                    Seu comentário
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Compartilhe sua experiência com este curso..."
                    rows={5}
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Publicar Avaliação
                </button>
              </form>
            </div>

            {/* Reviews */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#D4A574] to-[#C9A961] rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-[#0F0F0F]" />
                      </div>
                      <div>
                        <p className="text-[#F5F5F5] font-semibold">{review.author}</p>
                        <p className="text-xs text-[#808080]">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-[#D4A574] text-[#D4A574]'
                              : 'text-[#808080]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Title and Comment */}
                  <h3 className="text-lg font-bold text-[#F5F5F5] mb-2">
                    {review.title}
                  </h3>
                  <p className="text-[#A0A0A0] mb-4 leading-relaxed">
                    {review.comment}
                  </p>

                  {/* Helpful Button */}
                  <div className="flex items-center gap-4">
                    <button className="text-sm text-[#808080] hover:text-[#D4A574] transition-colors flex items-center gap-1">
                      👍 Útil ({review.helpful})
                    </button>
                    <button className="text-sm text-[#808080] hover:text-[#D4A574] transition-colors">
                      👎 Não útil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Rating Summary */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-[#F5F5F5] mb-6">Avaliação do Curso</h3>

              <div className="text-center mb-6">
                <div className="text-5xl font-bold gradient-text mb-2">
                  {averageRating}
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(parseFloat(averageRating))
                          ? 'fill-[#D4A574] text-[#D4A574]'
                          : 'text-[#808080]'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-[#A0A0A0]">
                  {reviews.length} avaliações
                </p>
              </div>

              <div className="gold-divider mb-6"></div>

              {/* Rating Distribution */}
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = reviews.filter(r => r.rating === rating).length;
                  const percentage = (count / reviews.length) * 100;
                  return (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm text-[#A0A0A0] w-8">{rating}★</span>
                      <div className="flex-1 h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#D4A574] transition-all"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-[#808080] w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
