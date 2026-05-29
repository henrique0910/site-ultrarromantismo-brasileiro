import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { BookOpen, Heart, Home, Music, Feather, Quote } from 'lucide-react';

export function CasimiroDeAbreu() {
  const obras = [
    {
      title: 'As Primaveras',
      year: '1859',
      description: 'Única obra publicada em vida. Reúne poemas sobre amor, saudade e infância.',
    },
    {
      title: 'Meus Oito Anos',
      year: '1859',
      description: 'Seu poema mais famoso, uma nostálgica evocação da infância perdida.',
    },
    {
      title: 'Canções de Setembro',
      year: 'Póstumo',
      description: 'Coletânea de poemas líricos publicados após sua morte.',
    },
  ];

  const caracteristicas = [
    {
      icon: Home,
      title: 'Saudade da Infância',
      description: 'Idealização do passado e nostalgia da inocência perdida.',
    },
    {
      icon: Heart,
      title: 'Amor e Nostalgia',
      description: 'Sentimentos puros e melancólicos sobre o amor não correspondido.',
    },
    {
      icon: Music,
      title: 'Lirismo Suave',
      description: 'Versos musicais e melodiosos, menos sombrios que Azevedo.',
    },
    {
      icon: Feather,
      title: 'Simplicidade',
      description: 'Linguagem acessível e temas universais sobre a condição humana.',
    },
  ];

  const poemas = [
    {
      title: 'Meus Oito Anos',
      versos: [
        'Oh! que saudades que tenho',
        'Da aurora da minha vida,',
        'Da minha infância querida',
        'Que os anos não trazem mais!',
      ],
    },
    {
      title: 'Amor e Medo',
      versos: [
        'Quando eu te fujo e me desvio cauto',
        'Da luz de fogo que te cerca, oh! bela,',
        'Contigo dizes, suspirando amores:',
        '— "Meu Deus! que gelo, que frieza aquela!"',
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
          <Heart className="w-16 h-16 mx-auto mb-6 text-blood-red" />
          <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-4">
            Casimiro de <span className="text-blood-red">Abreu</span>
          </h1>
          <p className="text-xl md:text-2xl text-mist-gray font-quote italic">
            O Poeta da Saudade e da Inocência Perdida
          </p>
          <div className="mt-6 text-mist-gray">
            <p>Casimiro José Marques de Abreu (1839-1860)</p>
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
                <strong className="text-ghost-white">Casimiro José Marques de Abreu</strong> nasceu em Barra de São João,
                Rio de Janeiro, em 1839. Diferente da maioria dos poetas ultrarromânticos, Casimiro não veio de família
                abastada, mas conseguiu cultivar seu amor pelas letras desde jovem.
              </p>

              <p>
                Aos 16 anos, viajou para Portugal para trabalhar no comércio, uma experiência que marcaria profundamente
                sua poesia com temas de <strong className="text-crimson-red">saudade</strong> e
                <strong className="text-crimson-red"> nostalgia da pátria</strong>. Durante sua estadia em Lisboa,
                conviveu com importantes figuras do romantismo português e começou a escrever seus versos mais célebres.
              </p>

              <p>
                Em 1857, retornou ao Brasil e publicou seu único livro em vida,
                <strong className="text-ghost-white"> "As Primaveras"</strong> (1859), que foi muito bem recebido pelo
                público e pela crítica. Seu poema <strong className="text-blood-red">"Meus Oito Anos"</strong> tornou-se
                um dos mais populares da literatura brasileira.
              </p>

              <p>
                Infelizmente, como muitos de sua geração, Casimiro teve vida breve. Morreu de tuberculose em 1860,
                aos apenas 21 anos, deixando um legado poético marcado pela doçura, simplicidade e profunda melancolia.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Características Literárias */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Características <span className="text-blood-red">Literárias</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {caracteristicas.map((carac, index) => {
              const Icon = carac.icon;
              return (
                <GothicCard key={index} delay={index * 0.1}>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-blood-red/10 border-2 border-blood-red/30">
                      <Icon className="w-6 h-6 text-blood-red" />
                    </div>
                    <div>
                      <h3 className="text-xl font-title text-ghost-white mb-2">
                        {carac.title}
                      </h3>
                      <p className="text-mist-gray leading-relaxed">
                        {carac.description}
                      </p>
                    </div>
                  </div>
                </GothicCard>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mt-12"
          >
            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4">
                Um Ultrarromântico Diferente
              </h3>
              <p className="text-mist-gray leading-relaxed">
                Embora pertença à Segunda Geração Romântica, Casimiro de Abreu apresenta uma poesia menos sombria
                e mórbida que a de Álvares de Azevedo. Sua melancolia é mais suave, nostálgica e esperançosa.
                Enquanto Azevedo cultivava o satanismo e a morte, Casimiro celebrava a inocência, a pureza e
                a saudade de tempos felizes. Isso o tornou extremamente popular entre o público da época e
                suas obras continuam sendo apreciadas até hoje pela sinceridade emocional e beleza lírica.
              </p>
            </GothicCard>
          </motion.div>
        </div>
      </section>

      {/* Obras */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Obras <span className="text-blood-red">Principais</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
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
      <section className="py-20 bg-black-absolute">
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
                  — Casimiro de Abreu
                </cite>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Frases e Citações */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Frases <span className="text-blood-red">Marcantes</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              'Oh! que saudades que tenho da aurora da minha vida, da minha infância querida que os anos não trazem mais!',
              'Minh\'alma é triste como a rola aflita que procura o seu ninho.',
              'Quem passou pela vida em branca nuvem e em plácido repouso adormeceu.',
              'Deus te guie e te faça sempre boa, meiga, modesta e terna.',
              'A saudade é o amor que fica, é a dor que a gente esquece.',
            ].map((frase, index) => (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-l-4 border-blood-red pl-6 py-4 bg-dark-gray/50 rounded-r-lg"
              >
                <p className="text-lg text-mist-gray font-quote italic">
                  "{frase}"
                </p>
                <cite className="block mt-2 text-sm text-ghost-white/70 not-italic">
                  — Casimiro de Abreu
                </cite>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Legado */}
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
                <span className="text-blood-red">Legado</span> e Influência
              </h2>
              <div className="space-y-4 text-lg text-mist-gray leading-relaxed">
                <p>
                  Casimiro de Abreu permanece um dos poetas mais queridos da literatura brasileira, especialmente
                  pela autenticidade emocional de seus versos. Seu poema "Meus Oito Anos" é até hoje memorizado
                  e recitado em escolas por todo o Brasil.
                </p>
                <p>
                  Diferente dos poetas ultrarromânticos mais sombrios, Casimiro conquistou o coração do público
                  com sua sinceridade, simplicidade e capacidade de expressar sentimentos universais de maneira
                  acessível e bela. Sua obra representa a face mais doce e nostálgica do Ultrarromantismo brasileiro.
                </p>
              </div>
            </GothicCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
