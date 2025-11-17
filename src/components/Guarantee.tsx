import { useEffect, useState, useRef } from 'react';
import { Shield, CheckCircle } from 'lucide-react';

export default function Guarantee() {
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
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        ></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="text-center mb-12">
            <div className="mx-auto mb-6 w-20 h-20 flex items-center justify-center rounded-2xl bg-emerald-400/15 border border-emerald-300/30">
              <Shield className="w-10 h-10 text-emerald-300" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Nossa <span className="text-emerald-300">Garantia</span>
            </h2>
          </div>

          <div className="bg-gradient-to-br from-emerald-800/30 to-emerald-900/30 backdrop-blur-lg border border-emerald-400/30 rounded-3xl p-10">
            <div className="text-center mb-8">
              <p className="text-2xl md:text-3xl text-white font-semibold mb-4">
                Garantia de 7 Dias
              </p>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Teste a Área da Presença por 7 dias. Se você sentir que não é para você, devolvemos 100% do seu investimento, sem perguntas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-emerald-400/10 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Sem Riscos</h3>
                  <p className="text-gray-300">Você não corre nenhum risco ao entrar</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-emerald-400/10 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Processo Simples</h3>
                  <p className="text-gray-300">Devolução rápida e sem burocracia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-emerald-400/10 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">100% Reembolso</h3>
                  <p className="text-gray-300">Todo seu investimento de volta</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-emerald-400/10 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Sem Perguntas</h3>
                  <p className="text-gray-300">Respeitamos sua decisão</p>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <p className="text-gray-400 italic">
                "Queremos que você tenha certeza de que este é o lugar certo para sua jornada espiritual."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
