import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { BookOpen, Heart, Skull, Crown, Feather, Quote } from 'lucide-react';

export function LordByron() {
  const obras = [
    {
      title: 'Childe Harold\'s Pilgrimage',
      year: '1812-1818',
      description: 'Poema narrativo que consagrou Byron. Retrata um jovem desiludido viajando pela Europa.',
    },
    {
      title: 'Don Juan',
      year: '1819-1824',
      description: 'Sátira épica inacabada que mistura romance, aventura e crítica social.',
    },
    {
      title: 'Manfred',
      year: '1817',
      description: 'Drama poético sobre um nobre atormentado por culpa e remorso.',
    },
    {
      title: 'The Giaour',
      year: '1813',
      description: 'Conto oriental sobre amor, vingança e redenção.',
    },
  ];

  const frases = [
    'A vida é muito curta para ser pequena.',
    'Ela caminha em beleza, como a noite de climas sem nuvens e céus estrelados.',
    'O amor nunca morrerá enquanto o coração existir.',
    'A melancolia é a musa dos profundos.',
    'Sempre ri, quando pode. É um remédio barato.',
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
          <Crown className="w-16 h-16 mx-auto mb-6 text-blood-red" />
          <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-4">
            Lord <span className="text-blood-red">Byron</span>
          </h1>
          <p className="text-xl md:text-2xl text-mist-gray font-quote italic">
            O Mestre do Byronismo e Pai do Herói Romântico
          </p>
          <div className="mt-6 text-mist-gray">
            <p>George Gordon Byron (1788-1824)</p>
          </div>
        </motion.div>
      </section>

      {/* Biography */}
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
              Quem foi Lord Byron
            </h2>

            <div className="space-y-6 text-lg text-mist-gray leading-relaxed">
              <p>
                <strong className="text-ghost-white">George Gordon Byron, 6º Barão Byron</strong>, conhecido simplesmente como
                <strong className="text-crimson-red"> Lord Byron</strong>, foi um poeta britânico e uma das figuras mais
                influentes do movimento romântico europeu.
              </p>

              <p>
                Nascido em Londres em 1788, Byron tornou-se famoso não apenas por sua poesia, mas por seu estilo de vida
                controverso e rebelde. Sua personalidade carismática, combinada com uma beleza notável e um comportamento
                escandaloso para os padrões da época, fizeram dele uma celebridade em vida.
              </p>

              <p>
                Byron viajou extensivamente pela Europa, participou de movimentos revolucionários e manteve relacionamentos
                amorosos turbulentos que alimentaram sua poesia melancólica e apaixonada. Sua morte prematura aos 36 anos,
                na Grécia, lutando pela independência do país, apenas solidificou seu status de lenda romântica.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Influência no Ultrarromantismo */}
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
              Influência no Ultrarromantismo Brasileiro
            </h2>

            <div className="space-y-6 text-lg text-mist-gray leading-relaxed">
              <p>
                A influência de Byron sobre a <strong className="text-crimson-red">Segunda Geração Romântica Brasileira</strong> foi
                profunda e transformadora. O <strong className="text-ghost-white">byronismo</strong> tornou-se uma marca registrada
                dos poetas ultrarromânticos brasileiros.
              </p>

              <p>
                Álvares de Azevedo, em particular, foi um admirador fervoroso de Byron, traduzindo alguns de seus poemas e
                incorporando elementos byronianos em sua própria obra. A melancolia, o tédio existencial, o amor impossível
                e a fascinação pela morte - todos temas centrais da poesia de Byron - encontraram eco nos versos dos
                poetas brasileiros.
              </p>

              <p>
                O conceito do <strong className="text-crimson-red">"herói byroniano"</strong> - um protagonista sombrio, rebelde,
                desiludido e frequentemente autodestrutivo - tornou-se um arquétipo fundamental na literatura romântica brasileira.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Byronic Hero */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12 flex items-center justify-center"
          >
            <Skull className="w-8 h-8 mr-4 text-blood-red" />
            O Herói Byroniano
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Rebelde e desafiador de normas sociais',
              'Atormentado por culpa ou remorso',
              'Inteligente e carismático',
              'Desiludido com a sociedade',
              'Fascinado pela morte e pelo proibido',
              'Solitário e incompreendido',
              'Apaixonado de forma intensa e destrutiva',
              'Cínico e pessimista em relação ao futuro',
            ].map((trait, index) => (
              <GothicCard key={index} delay={index * 0.1}>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blood-red rounded-full mt-2 mr-4 flex-shrink-0" />
                  <p className="text-mist-gray">{trait}</p>
                </div>
              </GothicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Principais Obras */}
      <section className="py-20 bg-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12 flex items-center justify-center"
          >
            <Feather className="w-8 h-8 mr-4 text-blood-red" />
            Principais Obras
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

      {/* Frases Marcantes */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12 flex items-center justify-center"
          >
            <Quote className="w-8 h-8 mr-4 text-blood-red" />
            Frases Marcantes
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {frases.map((frase, index) => (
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
                  — Lord Byron
                </cite>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
