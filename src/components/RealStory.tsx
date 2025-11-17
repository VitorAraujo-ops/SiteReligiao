import { useEffect, useState, useRef } from 'react';
import { Heart, BookOpen, Users } from 'lucide-react';

export default function RealStory() {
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
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Uma História<br />
            <span className="text-amber-300">Real</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Criado por alguém que passou pelo mesmo que você
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-lg border border-amber-400/30 rounded-3xl p-12 transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-gray-200 text-lg leading-relaxed mb-6">
              Eu sei o que é sentir que Deus está distante. Passei anos buscando respostas, me questionando se estava fazendo algo errado, se minhas orações eram suficientes.
            </p>

            <p className="text-gray-200 text-lg leading-relaxed mb-6">
              Foi nessa jornada de busca que descobri que <span className="text-amber-400 font-semibold">não estava sozinho</span>. Milhares de cristãos passam pela mesma situação, mas poucos têm acesso a uma direção espiritual verdadeira.
            </p>

            <p className="text-gray-200 text-lg leading-relaxed">
              A <span className="text-amber-400 font-semibold">Área da Presença</span> nasceu desse desejo de ajudar pessoas como você a encontrarem o caminho de volta para a presença de Deus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/10">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-amber-400/10 rounded-2xl mb-4">
                <Heart className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Com Propósito</h3>
              <p className="text-gray-400 text-sm">Criado com fé e dedicação</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-amber-400/10 rounded-2xl mb-4">
                <BookOpen className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Baseado na Bíblia</h3>
              <p className="text-gray-400 text-sm">Fundamentos sólidos</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-amber-400/10 rounded-2xl mb-4">
                <Users className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Comunidade Real</h3>
              <p className="text-gray-400 text-sm">Apoio verdadeiro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
