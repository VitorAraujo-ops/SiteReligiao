import { Heart, Mail, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 border-t border-amber-400/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <img
              src="https://i.imgur.com/ipoeNTM.png"
              alt="Ilustração da comunidade 1"
              className="w-40 h-40 object-contain"
              loading="lazy"
            />
            <img
              src="https://i.imgur.com/KJN8ELa.png"
              alt="Ilustração da comunidade 2"
              className="w-40 h-40 object-contain"
              loading="lazy"
            />
            <img
              src="https://i.imgur.com/egDoMRm.png"
              alt="Ilustração da comunidade 3"
              className="w-48 h-48 object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold text-amber-400 mb-4">Área da Presença</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Uma comunidade dedicada a ajudar cristãos a encontrarem direção espiritual e sentirem a presença de Deus em suas
              vidas.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <Heart className="w-4 h-4 text-amber-400" />
              <span className="text-sm">Feito com fé e propósito</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <a
                href="mailto:contato@areadapresenca.com"
                className="flex items-center gap-3 text-gray-400 hover:text-amber-400 transition-colors duration-300 group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>contato@areadapresenca.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-amber-400 transition-colors duration-300 group"
              >
                <Shield className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Termos de Uso</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-amber-400 transition-colors duration-300 group"
              >
                <Shield className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Política de Privacidade</span>
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent mb-8"></div>

        <div className="text-center">
          <div className="mb-6">
            <p className="text-xl font-serif text-gray-300 italic mb-2">
              "Busquem, pois, em primeiro lugar o Reino de Deus e a sua justiça,"
            </p>
            <p className="text-xl font-serif text-gray-300 italic">
              "e todas essas coisas serão acrescentadas a vocês."
            </p>
            <p className="text-amber-400 font-semibold mt-2">Mateus 6:33</p>
          </div>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Área da Presença. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
