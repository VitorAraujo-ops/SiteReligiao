import { useEffect, useState, useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria S.',
    location: 'São Paulo, SP',
    text: 'Passei vários e vários anos me sentindo distante de Deus. Já tomei vários golpes na internet, mas eu me senti tocada com o vídeo e decidi acreditar. Foi a melhor coisa que eu fiz na minha vida! Desde que comprei, sinto a presença de Deus cada vez mais perto e agora eu sei o que estou fazendo e as palavras certas de cada oração.',
    rating: 5,
  },
  {
    name: 'João P.',
    location: 'Rio de Janeiro, RJ',
    text: 'Pra ser sincero, só esperava que fosse só mais um ebook. Mas depois que tive acesso aos módulos percebi que o conteúdo é de valor.',
    rating: 5,
  },
  {
    name: 'Ana R.',
    location: 'Belo Horizonte, MG',
    text: 'Às vezes um conteúdo que nem dá valor, é o que mais nos surpreende. Amei cada vídeo, sem palavras…',
    rating: 5,
  },
];

export default function Testimonials() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          testimonials.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 200);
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
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.4) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Vidas Sendo<br />
            <span className="text-amber-300">Transformadas</span>
          </h2>
          <p className="text-xl text-gray-300">Histórias reais de pessoas como você</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const isVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-amber-400/30 hover:scale-105 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-300 h-full group">
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-amber-400/10 group-hover:text-amber-400/20 transition-colors duration-300" />

                  <div className="relative z-10">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>

                    <p className="text-gray-200 text-lg leading-relaxed mb-6 italic">"{testimonial.text}"</p>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-blue-950 font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-semibold">{testimonial.name}</p>
                        <p className="text-gray-400 text-sm">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/0 to-purple-600/0 group-hover:from-amber-400/5 group-hover:to-purple-600/5 transition-all duration-300"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-amber-400/10 border border-amber-400/30 rounded-full px-8 py-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full border-2 border-blue-950 flex items-center justify-center text-blue-950 font-bold"
                >
                  +
                </div>
              ))}
            </div>
            <p className="text-amber-300 font-semibold">Mais de 500 vidas transformadas</p>
          </div>
        </div>
      </div>
    </section>
  );
}
