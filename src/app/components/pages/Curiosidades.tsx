import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { Eye, Skull, Heart, Book, Ghost, Moon } from 'lucide-react';

export function Curiosidades() {
  const curiosidades = [
    {
      icon: Skull,
      title: 'A Sociedade Epicureia',
      description: 'Álvares de Azevedo e outros estudantes da Faculdade de Direito de São Paulo formaram a "Sociedade Epicureia", um grupo que se reunia à noite para beber vinho, recitar poesias e discutir filosofia. As reuniões eram marcadas por um clima boêmio e melancólico.',
    },
    {
      icon: Heart,
      title: 'Amor Platônico de Azevedo',
      description: 'Álvares de Azevedo nunca teve uma namorada e morreu virgem aos 20 anos. Todo o amor idealizado e intenso de sua poesia era fruto de sua imaginação e dos ideais românticos que ele cultuava.',
    },
    {
      icon: Book,
      title: 'Byron, o Escandaloso',
      description: 'Lord Byron teve um relacionamento incestuoso com sua meia-irmã Augusta Leigh, o que causou enorme escândalo na sociedade vitoriana. Ele também mantinha um urso de estimação em seu quarto na universidade.',
    },
    {
      icon: Ghost,
      title: 'A Morte Prematura',
      description: 'A maioria dos poetas ultrarromânticos brasileiros morreu antes dos 25 anos. Álvares de Azevedo tinha 20, Casimiro de Abreu 21, Junqueira Freire 31, Fagundes Varela 34. A morte precoce era quase uma marca da geração.',
    },
    {
      icon: Moon,
      title: 'Influência do Ópio',
      description: 'Muitos poetas românticos europeus, incluindo Byron, usavam ópio (láudano) para fins "criativos" e para aliviar a melancolia. Essa prática influenciou a estética onírica e sombria do movimento.',
    },
    {
      icon: Eye,
      title: 'A Queda de Cavalo Fatal',
      description: 'Álvares de Azevedo morreu após sofrer uma queda de cavalo durante uma viagem. Ele desenvolveu um tumor no quadril que foi operado sem anestesia adequada. A cirurgia malsucedida e as complicações o mataram em poucos dias.',
    },
    {
      icon: Skull,
      title: 'Noite na Taverna',
      description: 'O livro "Noite na Taverna" de Azevedo contém contos macabros com incesto, necrofilia, canibalismo e orgias. Era sua exploração do lado sombrio e transgressor da alma humana.',
    },
    {
      icon: Heart,
      title: 'Meus Oito Anos - O Poema Imortal',
      description: 'O poema "Meus Oito Anos" de Casimiro de Abreu é um dos mais populares da literatura brasileira e foi decorado por gerações de estudantes. Sua simplicidade e sinceridade emocional conquistaram o público.',
    },
    {
      icon: Book,
      title: 'Byron e a Revolução Grega',
      description: 'Lord Byron morreu lutando pela independência da Grécia do Império Otomano. Ele gastou sua fortuna financiando a revolução e é considerado um herói nacional grego até hoje.',
    },
    {
      icon: Ghost,
      title: 'A Tuberculose Romântica',
      description: 'A tuberculose era vista pelos românticos como uma "doença poética" que conferia palidez, fragilidade e beleza aos doentes. Casimiro de Abreu e muitos outros morreram dessa doença.',
    },
    {
      icon: Moon,
      title: 'Vampirismo Literário',
      description: 'Em 1816, Lord Byron, Percy Shelley e Mary Shelley se reuniram na Villa Diodati na Suíça e decidiram escrever histórias de terror. Desse encontro nasceu "Frankenstein" de Mary Shelley e "O Vampiro" de John Polidori.',
    },
    {
      icon: Eye,
      title: 'Casimiro e o Comércio',
      description: 'Diferente dos outros poetas ultrarromânticos que eram de famílias abastadas, Casimiro de Abreu precisou trabalhar no comércio em Portugal para ajudar a família. Sua poesia nasceu da necessidade de expressão em meio ao trabalho.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-red/20 to-black-absolute" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Eye className="w-16 h-16 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-6">
              <span className="text-blood-red">Curiosidades</span> Sombrias
            </h1>
            <p className="text-xl text-mist-gray max-w-3xl mx-auto font-quote italic">
              "Fatos fascinantes e macabros sobre os poetas ultrarromânticos"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Curiosidades Grid */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {curiosidades.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GothicCard>
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-blood-red/10 border-2 border-blood-red/30">
                        <Icon className="w-6 h-6 text-blood-red" />
                      </div>
                      <div>
                        <h3 className="text-xl font-title text-crimson-red mb-3">
                          {item.title}
                        </h3>
                        <p className="text-mist-gray leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </GothicCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extra Facts Section */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <GothicCard>
              <h2 className="text-3xl font-title text-ghost-white mb-6 text-center">
                Outras <span className="text-blood-red">Curiosidades</span>
              </h2>
              <ul className="space-y-4 text-lg text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-3 mt-1">•</span>
                  <span>
                    A palavra "byroniano" entrou no vocabulário para descrever um tipo de herói sombrio, rebelde
                    e misterioso, baseado nos personagens de Lord Byron.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-3 mt-1">•</span>
                  <span>
                    Álvares de Azevedo tinha apenas 20 anos quando morreu, mas deixou uma obra que incluía poesia,
                    contos, teatro e ensaios críticos, demonstrando genialidade precoce.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-3 mt-1">•</span>
                  <span>
                    Muitos poemas ultrarromânticos foram escritos sob influência de álcool, durante as noitadas
                    boêmias dos estudantes.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-3 mt-1">•</span>
                  <span>
                    A estética gótica dos cemitérios, castelos e noites enluaradas influenciou não apenas a
                    literatura, mas também a moda da época, com roupas escuras e dramáticas.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-3 mt-1">•</span>
                  <span>
                    Casimiro de Abreu nunca se casou e dedicou seus versos a amores não correspondidos,
                    mantendo a tradição ultrarromântica do amor impossível.
                  </span>
                </li>
              </ul>
            </GothicCard>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <blockquote className="text-2xl md:text-3xl font-quote italic text-mist-gray leading-relaxed">
              "A vida é curta demais para ser pequena, mas longa o suficiente para ser melancólica."
            </blockquote>
            <cite className="block mt-6 text-xl text-crimson-red font-title not-italic">
              — Espírito do Ultrarromantismo
            </cite>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
