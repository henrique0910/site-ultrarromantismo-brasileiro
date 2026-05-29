import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { BookOpen, Moon, Skull, Heart, Feather, Quote } from 'lucide-react';

export function AlvaresDeAzevedo() {
  const obras = [
    {
      title: 'Lira dos Vinte Anos',
      year: '1853',
      description: 'Obra póstuma dividida em três partes, considerada sua obra-prima. Mistura amor idealizado e ironia.',
    },
    {
      title: 'Noite na Taverna',
      year: '1855',
      description: 'Contos macabros que exploram o lado obscuro da alma humana com elementos góticos.',
    },
    {
      title: 'Macário',
      year: '1855',
      description: 'Peça teatral que dialoga com o Fausto de Goethe, explorando pactos demoníacos.',
    },
    {
      title: 'Conde Lopo',
      year: '1886',
      description: 'Drama inacabado sobre vingança e amor proibido.',
    },
  ];

  const temas = [
    {
      icon: Skull,
      title: 'Morte',
      description: 'Fascinação mórbida pela morte como libertação e beleza.',
    },
    {
      icon: Moon,
      title: 'Sonhos',
      description: 'Fuga para o mundo onírico e fantástico como escape da realidade.',
    },
    {
      icon: Heart,
      title: 'Amor Idealizado',
      description: 'Mulher angelical e inatingível, objeto de desejo platônico.',
    },
    {
      icon: Feather,
      title: 'Tédio Existencial',
      description: 'Mal do século, spleen e desilusão com a vida.',
    },
  ];

  const poemas = [
    {
      title: 'Se Eu Morresse Amanhã',
      versos: [
        'Se eu morresse amanhã, viria ao menos',
        'Fechar meus olhos minha triste irmã;',
        'Minha mãe de saudades morreria',
        'Se eu morresse amanhã!',
      ],
    },
    {
      title: 'Lembrança de Morrer',
      versos: [
        'Quando em meu peito rebentar-se a fibra,',
        'Que o espírito enlaça à dor vivente,',
        'Não derramem por mim nenhuma lágrima',
        'Em pálpebra demente.',
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-red/40 via-black-absolute/80 to-black-absolute" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center container mx-auto px-4"
        >
          <Skull className="w-16 h-16 mx-auto mb-6 text-blood-red" />
          <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-4">
            Álvares de <span className="text-blood-red">Azevedo</span>
          </h1>
          <p className="text-xl md:text-2xl text-mist-gray font-quote italic">
            O Poeta da Morte e da Melancolia Suprema
          </p>
          <div className="mt-6 text-mist-gray">
            <p>Manuel Antônio Álvares de Azevedo (1831-1852)</p>
          </div>
        </motion.div>
      </section>

      {/* Biografia */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-title text-ghost-white mb-8 flex items-center">
              <BookOpen className="w-8 h-8 mr-4 text-blood-red" />
              Biografia
            </h2>

            <div className="space-y-6 text-lg text-mist-gray leading-relaxed">
              <p>
                <strong className="text-ghost-white">Manuel Antônio Álvares de Azevedo</strong> nasceu em São Paulo
                em 1831 e é considerado o maior expoente do <strong className="text-crimson-red">Ultrarromantismo brasileiro</strong>.
                Sua vida curta e intensa - morreu aos apenas 20 anos - encarna perfeitamente o espírito melancólico de sua geração.
              </p>

              <p>
                Estudante de Direito na Faculdade de Direito do Largo de São Francisco, em São Paulo, Azevedo era membro
                da <strong className="text-ghost-white">Sociedade Epicureia</strong>, um grupo de jovens boêmios que cultivavam
                a poesia, o vinho e discussões filosóficas noturnas.
              </p>

              <p>
                Profundamente influenciado por <strong className="text-crimson-red">Lord Byron</strong>, Azevedo desenvolveu
                uma poesia marcada pelo <strong className="text-blood-red">mal do século</strong>, a obsessão pela morte,
                o amor platônico e o escapismo. Suas obras, publicadas postumamente, revelam um gênio precoce que nunca
                chegou a conhecer sua própria glória literária.
              </p>

              <p>
                Morreu em 25 de abril de 1852, vítima de complicações após uma queda de cavalo e uma cirurgia malsucedida,
                deixando um legado poético que influenciaria gerações futuras.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lira dos Vinte Anos */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-title text-ghost-white mb-8 flex items-center">
              <Heart className="w-8 h-8 mr-4 text-blood-red" />
              Lira dos Vinte Anos
            </h2>

            <div className="space-y-6 text-lg text-mist-gray leading-relaxed">
              <p>
                <strong className="text-crimson-red">Lira dos Vinte Anos</strong> é a obra-prima de Álvares de Azevedo,
                publicada postumamente em 1853. O título faz referência à juventude do poeta e à brevidade de sua vida.
              </p>

              <p>
                A obra é dividida em três partes que mostram diferentes facetas de sua poesia:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                <GothicCard>
                  <h3 className="text-xl font-title text-crimson-red mb-3">Primeira Parte</h3>
                  <p className="text-mist-gray">
                    Poemas de amor idealizado, mulheres angelicais e sentimentos puros. Influência clara do byronismo.
                  </p>
                </GothicCard>

                <GothicCard>
                  <h3 className="text-xl font-title text-crimson-red mb-3">Segunda Parte</h3>
                  <p className="text-mist-gray">
                    Ironia, sarcasmo e visão mais realista e crua da vida. Contraste deliberado com a primeira parte.
                  </p>
                </GothicCard>

                <GothicCard>
                  <h3 className="text-xl font-title text-crimson-red mb-3">Terceira Parte</h3>
                  <p className="text-mist-gray">
                    "O Poema do Frade" - narrativa que mescla elementos religiosos e eróticos com ironia.
                  </p>
                </GothicCard>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Temas Recorrentes */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Temas <span className="text-blood-red">Recorrentes</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {temas.map((tema, index) => {
              const Icon = tema.icon;
              return (
                <GothicCard key={index} delay={index * 0.1}>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-blood-red/10 border-2 border-blood-red/30">
                      <Icon className="w-6 h-6 text-blood-red" />
                    </div>
                    <div>
                      <h3 className="text-xl font-title text-ghost-white mb-2">
                        {tema.title}
                      </h3>
                      <p className="text-mist-gray leading-relaxed">
                        {tema.description}
                      </p>
                    </div>
                  </div>
                </GothicCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Obras Principais */}
      <section className="py-20 bg-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Obras <span className="text-blood-red">Principais</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {obras.map((obra, index) => (
              <GothicCard key={index} delay={index * 0.15}>
                <h3 className="text-2xl font-title text-crimson-red mb-2">
                  {obra.title}
                </h3>
                <p className="text-sm text-mist-gray mb-4">{obra.year}</p>
                <p className="text-mist-gray leading-relaxed">
                  {obra.description}
                </p>
              </GothicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Poemas Célebres */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12 flex items-center justify-center"
          >
            <Quote className="w-8 h-8 mr-4 text-blood-red" />
            Poemas Célebres
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-12">
            {poemas.map((poema, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-8"
              >
                <h3 className="text-2xl font-title text-crimson-red mb-6 text-center">
                  {poema.title}
                </h3>
                <div className="space-y-2">
                  {poema.versos.map((verso, vIndex) => (
                    <p key={vIndex} className="text-lg text-mist-gray font-quote italic text-center">
                      {verso}
                    </p>
                  ))}
                </div>
                <cite className="block mt-6 text-sm text-ghost-white/70 not-italic text-center">
                  — Álvares de Azevedo
                </cite>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curiosidades */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            <span className="text-blood-red">Curiosidades</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              'Morreu virgem aos 20 anos, sem nunca ter vivido os amores que tanto idealizou em sua poesia.',
              'Traduziu obras de Lord Byron, Shakespeare e Musset, demonstrando profundo conhecimento de línguas.',
              'Era conhecido pela boemia noturna e pelos encontros da Sociedade Epicureia, onde bebia vinho e discutia literatura.',
              'Sua morte foi causada por complicações de uma queda de cavalo seguida de uma cirurgia malfeita.',
              'Muitos de seus poemas foram encontrados entre seus papéis após sua morte, mostrando que ele não esperava publicá-los.',
              'Influenciou profundamente a geração seguinte de poetas brasileiros, incluindo Castro Alves.',
            ].map((curiosidade, index) => (
              <GothicCard key={index} delay={index * 0.1}>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blood-red rounded-full mt-2 mr-4 flex-shrink-0" />
                  <p className="text-mist-gray">{curiosidade}</p>
                </div>
              </GothicCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
