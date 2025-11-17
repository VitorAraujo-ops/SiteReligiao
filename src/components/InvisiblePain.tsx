import { useEffect, useState, useRef } from 'react';
import { HeartCrack, Moon, Brain, Heart, Church } from 'lucide-react';

const painPoints = [
  {
    icon: HeartCrack,
    text: 'Sente que está sozinho, mesmo orando',
  },
  {
    icon: Brain,
    text: 'Questiona por que as coisas não funcionam',
  },
  {
    icon: Moon,
    text: 'Perde noites de sono com pensamentos',
  },
  {
    icon: Heart,
    text: 'Sente um vazio que nada preenche',
  },
  {
    icon: Church,
    text: 'Vai à igreja mas volta com a mesma tristeza',
  },
];

export default function InvisiblePain() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          painPoints.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 150);
          });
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
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-white mb-16">
          Se Você Está Aqui,<br />
          <span className="text-amber-300">É Porque...</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            const isVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`group relative transform transition-all duration-700 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-amber-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-300">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-amber-400/0 to-purple-600/0 group-hover:from-amber-400/5 group-hover:to-purple-600/5 rounded-2xl transition-all duration-300`}
                  ></div>

                  <div className="relative">
                    <div
                      className={`mb-4 transform transition-all duration-500 ${
                        isVisible ? 'rotate-0' : 'rotate-180'
                      }`}
                    >
                      <Icon className="w-12 h-12 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    <p className="text-gray-200 text-lg leading-relaxed">{point.text}</p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/10 to-transparent animate-pulse-glow"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-gray-300 font-light italic">
            "Você não está sozinho nessa jornada..."
          </p>
        </div>
      </div>
    </section>
  );
}
