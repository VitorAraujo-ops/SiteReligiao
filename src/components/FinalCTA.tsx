import { useEffect, useState, useRef } from 'react';
import { Sparkles, ArrowDown, CheckCircle, Users, BookOpen, MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = () => {
    alert('Obrigado pelo interesse! Em breve você será redirecionado para a página de inscrição.');
  };

  return (
    <section id="final-cta" ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-transparent to-purple-600/10 animate-gradient"></div>
        <div className="absolute top-20 left-20 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Não É Coincidência<br />
              <span className="text-amber-300">Você Estar Aqui</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto font-light">
              Esse pode ser o momento que você estava esperando
            </p>
          </div>

          <div
            className={`flex justify-center gap-4 mb-12 transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
          >
            <ArrowDown className="w-8 h-8 text-amber-400 animate-bounce" />
            <ArrowDown className="w-8 h-8 text-amber-400 animate-bounce delay-100" />
            <ArrowDown className="w-8 h-8 text-amber-400 animate-bounce delay-200" />
          </div>

          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}
          >
            <button
              onClick={handleCTAClick}
              className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-size-200 bg-pos-0 hover:bg-pos-100 text-blue-950 px-12 py-6 rounded-full text-xl md:text-2xl font-bold shadow-2xl hover:shadow-amber-400/50 transition-all duration-500 hover:scale-110 animate-pulse-subtle"
            >
              <Sparkles className="w-8 h-8 animate-spin-slow" />
              SIM, QUERO ENTRAR NA ÁREA DA PRESENÇA
              <Sparkles className="w-8 h-8 animate-spin-slow" />

              <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"></div>
            </button>
          </div>
        </div>

        <div
          className={`bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-lg border border-amber-400/30 rounded-3xl p-10 mt-16 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <h3 className="text-2xl font-bold text-amber-300 text-center mb-8">
            O Que Você Recebe Ao Entrar:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 bg-amber-400/10 rounded-xl">
                <CheckCircle className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Conteúdo Completo</h4>
                <p className="text-gray-300">6 módulos transformadores de direção espiritual</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 bg-amber-400/10 rounded-xl">
                <Users className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Comunidade Exclusiva</h4>
                <p className="text-gray-300">Acesso a grupo de apoio e crescimento</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 bg-amber-400/10 rounded-xl">
                <BookOpen className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Material de Apoio</h4>
                <p className="text-gray-300">Recursos práticos para sua jornada</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 bg-amber-400/10 rounded-xl">
                <MessageCircle className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Suporte Contínuo</h4>
                <p className="text-gray-300">Acompanhamento durante toda jornada</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-full px-8 py-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <p className="text-red-400 font-semibold">Vagas Limitadas - Comunidade Fechada</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            "Porque onde estiverem dois ou três reunidos em meu nome, ali estou eu no meio deles."
            <br />
            <span className="text-amber-400 font-semibold">Mateus 18:20</span>
          </p>
        </div>
      </div>
    </section>
  );
}
