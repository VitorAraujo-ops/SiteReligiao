import { useEffect, useState, useRef } from 'react';
import { X, Check } from 'lucide-react';

const notItems = [
  'Fórmula mágica instantânea',
  'Ebook de orações milagrosas',
  'Promessas vazias de 21 dias',
  'Solução sem esforço seu',
];

const isItems = [
  'Direção espiritual genuína',
  'Conteúdo que transforma vidas',
  'Comunidade de apoio real',
  'Práticas bíblicas comprovadas',
];

export default function NotEmptyPromise() {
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
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Aqui Não Tem<br />
            <span className="text-amber-300">Milagre de 21 Dias</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Essa é a diferença entre transformação real e promessas vazias
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >
            <div className="bg-gradient-to-br from-red-900/30 to-red-950/30 backdrop-blur-sm border border-red-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-3">
                <X className="w-8 h-8" />
                O que você não vai encontrar
              </h3>

              <div className="space-y-4">
                {notItems.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-4 transform transition-all duration-500 ${
                      isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="p-2 bg-red-500/20 rounded-lg">
                        <X className="w-5 h-5 text-red-400 animate-pulse" />
                      </div>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}
          >
            <div className="bg-gradient-to-br from-emerald-800/40 to-emerald-900/40 backdrop-blur-sm border border-emerald-400/40 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-emerald-300 mb-6 flex items-center gap-3">
                <Check className="w-8 h-8" />
                O que você vai encontrar
              </h3>

              <div className="space-y-4">
                {isItems.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-4 transform transition-all duration-500 ${
                      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
                    }`}
                    style={{ transitionDelay: `${(index + 3) * 100}ms` }}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="p-2 bg-emerald-400/20 rounded-lg">
                        <Check className="w-5 h-5 text-emerald-300 animate-pulse" />
                      </div>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`relative mt-12 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full transition-all duration-2000 ${
            isVisible ? 'scale-x-100' : 'scale-x-0'
          }`}
        ></div>

        <div
          className={`mt-12 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="inline-block bg-gradient-to-br from-amber-400/10 to-purple-600/10 backdrop-blur-sm border border-amber-400/30 rounded-2xl p-8 max-w-2xl">
            <p className="text-2xl text-white font-light leading-relaxed mb-4">
              "A transformação real exige{' '}
              <span className="text-amber-300 font-bold">comprometimento</span>,{' '}
              <span className="text-amber-300 font-bold">tempo</span> e{' '}
              <span className="text-amber-300 font-bold">dedicação</span>."
            </p>
            <p className="text-lg text-gray-400 italic">
              Mas os resultados são eternos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
