import { useEffect, useState, useRef } from 'react';
import { Quote } from 'lucide-react';

export default function GodsSilence() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.03) 35px, rgba(255,255,255,.03) 70px)',
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
            <div className="relative">
              <Quote
                className={`absolute -top-6 -left-6 w-16 h-16 text-amber-400/20 transform transition-all duration-1000 delay-300 ${
                  isVisible ? 'scale-100 rotate-0' : 'scale-0 -rotate-180'
                }`}
              />

              <div className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 rounded-2xl p-12 shadow-2xl border border-white/10">
                <div className="relative">
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 leading-tight">
                    O silêncio de Deus<br />
                    <span className="text-amber-400 font-bold">também é resposta</span>
                  </h3>

                  <div className="h-1 w-24 bg-gradient-to-r from-amber-500 to-transparent rounded-full mb-6"></div>

                  <p className="text-lg text-gray-200 leading-relaxed mb-4">
                    Há momentos em que sentimos que Deus está distante, mas essa distância não é abandono.
                  </p>

                  <p className="text-lg text-gray-200 leading-relaxed">
                    É um tempo de <span className="font-semibold text-amber-400">preparação</span>, de{' '}
                    <span className="font-semibold text-amber-400">fortalecimento</span>, de{' '}
                    <span className="font-semibold text-amber-400">transformação</span> para o que Ele está preparando para você.
                  </p>
                </div>
              </div>

              <Quote
                className={`absolute -bottom-6 -right-6 w-16 h-16 text-amber-400/20 rotate-180 transform transition-all duration-1000 delay-500 ${
                  isVisible ? 'scale-100 rotate-180' : 'scale-0 rotate-0'
                }`}
              />
            </div>
          </div>

          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent z-10"></div>
              <img
                src="https://i.imgur.com/kzhO9Eo.png"
                alt="Pessoa em oração"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                style={{
                  filter: 'grayscale(30%) sepia(20%)',
                }}
              />
              <div className="absolute bottom-8 left-8 z-20">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                  <p className="text-white text-lg font-light italic">"Confie no processo..."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
