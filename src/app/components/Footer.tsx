import { Skull, Heart, BookOpen, Feather } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 bg-black-absolute border-t border-blood-red/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Skull className="w-6 h-6 text-blood-red" />
              <h3 className="text-xl font-title text-ghost-white">Ultrarromantismo</h3>
            </div>
            <p className="text-mist-gray text-sm leading-relaxed">
              Uma jornada através da melancolia, do amor impossível e da busca pela morte.
              A Segunda Geração do Romantismo Brasileiro em toda sua glória sombria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-title text-ghost-white mb-4 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blood-red" />
              <span>Autores</span>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/lord-byron" className="text-mist-gray hover:text-crimson-red transition-colors">
                  Lord Byron
                </a>
              </li>
              <li>
                <a href="/alvares-de-azevedo" className="text-mist-gray hover:text-crimson-red transition-colors">
                  Álvares de Azevedo
                </a>
              </li>
              <li>
                <a href="/casimiro-de-abreu" className="text-mist-gray hover:text-crimson-red transition-colors">
                  Casimiro de Abreu
                </a>
              </li>
            </ul>
          </div>

          {/* Quote */}
          <div>
            <h3 className="text-xl font-title text-ghost-white mb-4 flex items-center space-x-2">
              <Feather className="w-5 h-5 text-blood-red" />
              <span>Citação</span>
            </h3>
            <blockquote className="text-mist-gray text-sm italic leading-relaxed border-l-2 border-blood-red pl-4">
              "Pálida, à luz da lâmpada sombria,
              Sobre o leito de flores reclinada,
              Como a lua por noite embalsamada,
              Entre as nuvens do amor ela dormia!"
              <cite className="block mt-2 text-xs not-italic text-ghost-white/70">
                — Álvares de Azevedo
              </cite>
            </blockquote>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blood-red/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
          <p className="text-mist-gray flex items-center space-x-2">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-blood-red fill-blood-red" />
            <span>e melancolia</span>
          </p>
          <p className="text-mist-gray mt-4 md:mt-0">
            © 2026 Ultrarromantismo Brasileiro
          </p>
        </div>
      </div>
    </footer>
  );
}
