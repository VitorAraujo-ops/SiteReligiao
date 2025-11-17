import { useEffect, useState, useRef } from 'react';

export default function WhatYouWillFind() {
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

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            O Que Você Vai<br />
            <span className="text-amber-300">Encontrar</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Conteúdos práticos e transformadores para sua jornada espiritual
          </p>
        </div>

        <div
          className={`relative max-w-4xl mx-auto transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
              >
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-amber-400/30 shadow-2xl shadow-amber-400/20 bg-gradient-to-br from-blue-900/80 via-blue-900/60 to-purple-900/70">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center text-center text-white px-8">
                <div className="w-20 h-20 rounded-full border border-amber-300/60 bg-amber-300/10 backdrop-blur-md flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-amber-200" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>

                <p className="text-2xl font-semibold mb-2">Vídeo da Área de Membros</p>
                <p className="text-gray-200 max-w-xl">
                  Insira aqui o embed do seu vídeo ou player para mostrar como funciona a experiência por dentro.
                </p>
              </div>
        </div>

            <div className="absolute left-6 bottom-6 bg-amber-400/10 border border-amber-300/30 text-amber-100 uppercase tracking-[0.3em] text-xs px-5 py-2 rounded-full">
              Espaço reservado
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
