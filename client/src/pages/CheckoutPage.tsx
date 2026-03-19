import { useState } from 'react';
import { useParams, Link, useLocation } from 'wouter';
import { CreditCard, Lock, ArrowLeft, Check } from 'lucide-react';
import Header from '@/components/Header';
import { coursesData } from '@/lib/courses-data';

/**
 * Checkout Page - Pagamento de Cursos
 * Design: Dark Elegant with Gold Accents
 */
export default function CheckoutPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const [, setLocation] = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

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

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simular processamento de pagamento
    setTimeout(() => {
      setLocation(`/course/${courseId}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      <div className="container py-12">
        <Link href={`/course/${courseId}`} className="text-[#D4A574] hover:text-[#C9A961] transition-colors inline-flex items-center gap-2 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-8">
              <h1 className="text-3xl font-bold text-[#F5F5F5] mb-8">Finalizar Compra</h1>

              {/* Payment Method Selection */}
              <div className="mb-8">
                <h2 className="text-lg font-bold text-[#F5F5F5] mb-4">Método de Pagamento</h2>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border border-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#2A2A2A]/50 transition-colors" style={{ borderColor: paymentMethod === 'card' ? '#D4A574' : '#2A2A2A' }}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <CreditCard className="w-5 h-5 text-[#D4A574] ml-3" />
                    <span className="text-[#F5F5F5] font-semibold ml-3">Cartão de Crédito</span>
                  </label>

                  <label className="flex items-center p-4 border border-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#2A2A2A]/50 transition-colors" style={{ borderColor: paymentMethod === 'pix' ? '#D4A574' : '#2A2A2A' }}>
                    <input
                      type="radio"
                      name="payment"
                      value="pix"
                      checked={paymentMethod === 'pix'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-[#F5F5F5] font-semibold ml-3">PIX</span>
                  </label>

                  <label className="flex items-center p-4 border border-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#2A2A2A]/50 transition-colors" style={{ borderColor: paymentMethod === 'paypal' ? '#D4A574' : '#2A2A2A' }}>
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-[#F5F5F5] font-semibold ml-3">PayPal</span>
                  </label>
                </div>
              </div>

              <div className="gold-divider mb-8"></div>

              {/* Card Details */}
              {paymentMethod === 'card' && (
                <form onSubmit={handlePayment} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                      Nome no Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="João Silva"
                      className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                        Validade
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={processing}
                    className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0F0F0F] border-t-[#D4A574] rounded-full animate-spin"></div>
                        Processando...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Confirmar Pagamento
                      </>
                    )}
                  </button>
                </form>
              )}

              {paymentMethod === 'pix' && (
                <form onSubmit={handlePayment} className="space-y-6">
                  <div className="bg-[#2A2A2A] rounded-lg p-6 text-center">
                    <p className="text-[#A0A0A0] mb-4">Escaneie o código QR com seu app de banco</p>
                    <div className="w-48 h-48 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <span className="text-[#0F0F0F] text-sm">QR Code</span>
                    </div>
                    <p className="text-sm text-[#808080]">Ou copie a chave PIX:</p>
                    <p className="text-[#D4A574] font-mono text-sm mt-2 break-all">
                      abc123def456ghi789jkl000
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={processing}
                    className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0F0F0F] border-t-[#D4A574] rounded-full animate-spin"></div>
                        Processando...
                      </>
                    ) : (
                      <>
                        <Check className="w-5 h-5" />
                        Confirmar Pagamento
                      </>
                    )}
                  </button>
                </form>
              )}

              {paymentMethod === 'paypal' && (
                <form onSubmit={handlePayment} className="space-y-6">
                  <div className="bg-[#2A2A2A] rounded-lg p-6 text-center">
                    <p className="text-[#A0A0A0] mb-4">Você será redirecionado para PayPal</p>
                    <p className="text-sm text-[#808080]">Clique no botão abaixo para continuar com sua conta PayPal</p>
                  </div>

                  <button
                    type="submit"
                    disabled={processing}
                    className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0F0F0F] border-t-[#D4A574] rounded-full animate-spin"></div>
                        Redirecionando...
                      </>
                    ) : (
                      <>
                        Continuar com PayPal
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-bold text-[#F5F5F5] mb-6">Resumo do Pedido</h2>

              {/* Course Info */}
              <div className="mb-6">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <h3 className="text-[#F5F5F5] font-bold mb-2">{course.title}</h3>
                <p className="text-sm text-[#A0A0A0]">
                  {course.lessons.length} aulas • {Math.round(course.lessons.reduce((acc, l) => acc + l.duration, 0) / 60)}h de conteúdo
                </p>
              </div>

              <div className="gold-divider mb-6"></div>

              {/* Pricing */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-[#A0A0A0]">
                  <span>Preço do curso</span>
                  <span>R$ {course.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#A0A0A0]">
                  <span>Desconto (10%)</span>
                  <span className="text-green-400">-R$ {(course.price * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="gold-divider mb-6"></div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[#F5F5F5] font-bold">Total</span>
                <span className="text-2xl font-bold gradient-text">
                  R$ {(course.price * 0.9).toFixed(2)}
                </span>
              </div>

              {/* Benefits */}
              <div className="bg-[#2A2A2A] rounded-lg p-4 space-y-3">
                <h4 className="text-sm font-bold text-[#F5F5F5] mb-3">O que você ganha:</h4>
                <div className="space-y-2 text-sm text-[#A0A0A0]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Acesso vitalício ao curso
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Certificado de conclusão
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Suporte por email
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    Comunidade exclusiva
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
