import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { Skull, Moon, Heart, Cloud, Ghost, Feather, Book, Eye } from 'lucide-react';

export function Caracteristicas() {
  const caracteristicas = [
    {
      icon: Skull,
      title: 'Mal do Século',
      description: 'Tédio existencial profundo, desilusão com a vida e sensação de vazio.',
      detalhes: [
        'Spleen baudelairiano',
        'Sentimento de inadequação ao mundo',
        'Busca por sentido em uma existência sem propósito',
        'Melancolia crônica e pessimismo',
      ],
    },
    {
      icon: Heart,
      title: 'Subjetivismo Extremo',
      description: 'Mergulho profundo no mundo interior e nas emoções do eu lírico.',
      detalhes: [
        'Egocentrismo poético',
        'Valorização das emoções pessoais',
        'Confissões íntimas e autobiográficas',
        'O eu como centro da criação poética',
      ],
    },
    {
      icon: Cloud,
      title: 'Escapismo',
      description: 'Fuga da realidade através de sonhos, fantasia e idealização.',
      detalhes: [
        'Refúgio no mundo dos sonhos',
        'Idealização do passado',
        'Criação de realidades alternativas',
        'Uso de álcool e ópio como escape',
      ],
    },
    {
      icon: Moon,
      title: 'Idealização Amorosa',
      description: 'Amor platônico, puro e inalcançável como fonte de sofrimento.',
      detalhes: [
        'Mulher como anjo inatingível',
        'Amor não correspondido',
        'Virgindade como virtude suprema',
        'Impossibilidade do amor real',
      ],
    },
    {
      icon: Ghost,
      title: 'Obsessão pela Morte',
      description: 'Morte vista como libertação, beleza e solução para o sofrimento.',
      detalhes: [
        'Morte como poesia',
        'Fascinação pelo mórbido',
        'Cemitérios e túmulos',
        'Morte prematura idealizada',
      ],
    },
    {
      icon: Eye,
      title: 'Influência Europeia',
      description: 'Forte inspiração nos românticos europeus, especialmente Byron.',
      detalhes: [
        'Byronismo',
        'Leitura de autores ingleses e franceses',
        'Herói byroniano',
        'Gótico vitoriano',
      ],
    },
    {
      icon: Feather,
      title: 'Lirismo Intenso',
      description: 'Poesia emotiva, sentimental e carregada de pathos.',
      detalhes: [
        'Versos musicais',
        'Rimas ricas',
        'Linguagem elevada',
        'Recursos sonoros abundantes',
      ],
    },
    {
      icon: Book,
      title: 'Pessimismo e Niilismo',
      description: 'Visão negativa da existência e questionamento do sentido da vida.',
      detalhes: [
        'Desesperança',
        'Ceticismo religioso',
        'Crítica à sociedade',
        'Rejeição dos valores burgueses',
      ],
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
            <Skull className="w-16 h-16 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-6">
              Características da <span className="text-blood-red">Segunda Geração</span>
            </h1>
            <p className="text-xl text-mist-gray max-w-3xl mx-auto font-quote italic">
              "Os elementos que definem o Ultrarromantismo e o Mal do Século"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introdução */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <GothicCard>
              <h2 className="text-3xl font-title text-crimson-red mb-6">
                O Espírito da Geração
              </h2>
              <div className="space-y-4 text-lg text-mist-gray leading-relaxed">
                <p>
                  A <strong className="text-ghost-white">Segunda Geração Romântica</strong> representou uma ruptura radical
                  com o otimismo e o nacionalismo da primeira geração. Influenciados pelo contexto europeu pós-napoleônico
                  e pela filosofia do <strong className="text-crimson-red">mal do século</strong>, esses jovens poetas
                  mergulharam em uma estética sombria, melancólica e autodestrutiva.
                </p>
                <p>
                  O movimento foi marcado pela morte prematura de seus principais representantes - Álvares de Azevedo
                  aos 20 anos, Casimiro de Abreu aos 21, Junqueira Freire aos 31. Essa brevidade de vida apenas reforçou
                  o imaginário romântico da morte jovem como ideal poético.
                </p>
              </div>
            </GothicCard>
          </motion.div>
        </div>
      </section>

      {/* Características Detalhadas */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-16"
          >
            Características <span className="text-blood-red">Fundamentais</span>
          </motion.h2>

          <div className="max-w-6xl mx-auto space-y-8">
            {caracteristicas.map((carac, index) => {
              const Icon = carac.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GothicCard hover={false}>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blood-red/10 border-2 border-blood-red/30">
                          <Icon className="w-8 h-8 text-blood-red" />
                        </div>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-2xl font-title text-ghost-white mb-3">
                          {carac.title}
                        </h3>
                        <p className="text-mist-gray text-lg mb-6 leading-relaxed">
                          {carac.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {carac.detalhes.map((detalhe, dIndex) => (
                            <div key={dIndex} className="flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-crimson-red rounded-full flex-shrink-0" />
                              <span className="text-mist-gray text-sm">{detalhe}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GothicCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contexto Histórico */}
      <section className="py-20 bg-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Contexto <span className="text-blood-red">Histórico</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4">
                Influências Europeias
              </h3>
              <ul className="space-y-3 text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Romantismo de Lord Byron
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Gótico vitoriano inglês
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Spleen de Baudelaire
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Pessimismo de Schopenhauer
                </li>
              </ul>
            </GothicCard>

            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4">
                Contexto Brasileiro
              </h3>
              <ul className="space-y-3 text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Brasil Imperial (1840-1870)
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Faculdade de Direito de São Paulo
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Sociedades literárias estudantis
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">•</span>
                  Juventude boêmia e idealista
                </li>
              </ul>
            </GothicCard>
          </div>
        </div>
      </section>

      {/* Comparação com outras gerações */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-title text-center text-ghost-white mb-12">
              Diferenças entre as <span className="text-blood-red">Gerações Românticas</span>
            </h2>

            <div className="space-y-6">
              <GothicCard>
                <h3 className="text-2xl font-title text-crimson-red mb-4">
                  1ª Geração - Nacionalista
                </h3>
                <p className="text-mist-gray leading-relaxed">
                  Otimista, patriótica, indianista. Gonçalves Dias e José de Alencar celebravam a natureza brasileira
                  e idealizavam o índio como herói nacional. Visão positiva do futuro do Brasil.
                </p>
              </GothicCard>

              <GothicCard>
                <h3 className="text-2xl font-title text-crimson-red mb-4">
                  2ª Geração - Ultrarromântica
                </h3>
                <p className="text-mist-gray leading-relaxed">
                  Pessimista, melancólica, individualista. Álvares de Azevedo e Casimiro de Abreu mergulharam no
                  eu interior, na morte e no amor impossível. Visão negativa da existência e fuga da realidade.
                </p>
              </GothicCard>

              <GothicCard>
                <h3 className="text-2xl font-title text-crimson-red mb-4">
                  3ª Geração - Condoreira
                </h3>
                <p className="text-mist-gray leading-relaxed">
                  Engajada, social, abolicionista. Castro Alves voltou o olhar para questões sociais, defendendo
                  a abolição da escravatura com uma poesia vigorosa e retórica.
                </p>
              </GothicCard>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
