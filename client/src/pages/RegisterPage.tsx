import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';

/**
 * Register Page - Criação de Conta
 * Design: Dark Elegant with Gold Accents
 */
export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular registro bem-sucedido
    if (formData.name && formData.email && formData.password === formData.confirmPassword) {
      setLocation('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <Header />

      <div className="container py-12 md:py-20">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#F5F5F5] mb-3">
              Criar Conta
            </h1>
            <p className="text-[#A0A0A0]">
              Junte-se a milhares de alunos e comece a aprender hoje
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-8 mb-6">
            <form onSubmit={handleRegister} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                  Nome Completo
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-[#D4A574]" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-[#D4A574]" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-[#D4A574]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-[#808080] hover:text-[#D4A574] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-semibold text-[#F5F5F5] mb-2">
                  Confirmar Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-[#D4A574]" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-[#808080] hover:text-[#D4A574] transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-[#2A2A2A] border border-[#D4A574] rounded cursor-pointer mt-1"
                />
                <span className="text-sm text-[#A0A0A0]">
                  Concordo com os{' '}
                  <a href="#" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
                    Termos de Serviço
                  </a>{' '}
                  e{' '}
                  <a href="#" className="text-[#D4A574] hover:text-[#C9A961] transition-colors">
                    Política de Privacidade
                  </a>
                </span>
              </label>

              {/* Divider */}
              <div className="gold-divider"></div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-gold w-full flex items-center justify-center gap-2"
              >
                Criar Conta
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Sign In Link */}
          <div className="text-center">
            <p className="text-[#A0A0A0]">
              Já tem uma conta?{' '}
              <Link href="/login" className="text-[#D4A574] hover:text-[#C9A961] transition-colors font-semibold">
                Fazer login
              </Link>
            </p>
          </div>

          {/* Social Register */}
          <div className="mt-8 pt-8 border-t border-[#2A2A2A]">
            <p className="text-center text-sm text-[#808080] mb-4">Ou registre-se com</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-[#2A2A2A] text-[#F5F5F5] py-3 rounded-lg hover:bg-[#404040] transition-colors font-semibold">
                Google
              </button>
              <button className="bg-[#2A2A2A] text-[#F5F5F5] py-3 rounded-lg hover:bg-[#404040] transition-colors font-semibold">
                GitHub
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
