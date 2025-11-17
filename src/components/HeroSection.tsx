import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCTAClick = () => {
    const finalCTA = document.getElementById('final-cta');
    if (finalCTA) {
      finalCTA.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="mb-8 inline-flex items-center gap-3 bg-amber-400/10 border border-amber-400/30 rounded-full px-6 py-3">
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <span className="text-amber-300 font-semibold">Área da Presença</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Você Não Está<br />
            <span className="text-amber-300">Sozinho</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Se você sente que Deus está distante, que suas orações não são ouvidas, ou que perdeu o rumo da sua fé...
            <br />
            <span className="text-amber-400 font-semibold">Este lugar foi feito para você.</span>
          </p>

          <button
            onClick={handleCTAClick}
            className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-size-200 bg-pos-0 hover:bg-pos-100 text-blue-950 px-10 py-5 rounded-full text-lg md:text-xl font-bold shadow-2xl hover:shadow-amber-400/50 transition-all duration-500 hover:scale-110"
          >
            <Sparkles className="w-6 h-6" />
            QUERO ENCONTRAR DIREÇÃO
            <Sparkles className="w-6 h-6" />
            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"></div>
          </button>

          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-gray-400 text-sm">Continue para saber mais</p>
            <ChevronDown className="w-8 h-8 text-amber-400 animate-bounce" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent"></div>
    </section>
  );
}
