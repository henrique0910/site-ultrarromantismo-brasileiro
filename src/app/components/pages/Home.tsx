import { motion } from 'motion/react';
import { GothicButton } from '../GothicButton';
import { GothicCard } from '../GothicCard';
import { Skull, Moon, Heart, Book, Cloud, Ghost } from 'lucide-react';

export function Home() {
  const characteristics = [
    {
      icon: Skull,
      title: 'Morte',
      description: 'Obsessão pela morte como escape da realidade e da dor existencial.',
    },
    {
      icon: Moon,
      title: 'Pessimismo',
      description: 'Visão negativa do mundo, mal do século e tédio existencial.',
    },
    {
      icon: Heart,
      title: 'Amor Platônico',
      description: 'Idealização do amor impossível, puro e inatingível.',
    },
    {
      icon: Book,
      title: 'Egocentrismo',
      description: 'Mergulho profundo no eu interior e nas próprias emoções.',
    },
    {
      icon: Cloud,
      title: 'Fuga da Realidade',
      description: 'Escapismo através de sonhos, fantasia e idealização.',
    },
    {
      icon: Ghost,
      title: 'Sofrimento',
      description: 'Valorização da dor, da melancolia e do martírio emocional.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black-absolute via-dark-red/20 to-black-absolute" />

        {/* Animated moon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 2 }}
          className="absolute top-20 right-10 md:right-20 w-32 h-32 md:w-48 md:h-48 rounded-full bg-blood-red blur-3xl"
        />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Skull className="w-20 h-20 md:w-32 md:h-32 mx-auto mb-8 text-blood-red" />

            <h1 className="text-4xl md:text-6xl lg:text-8xl font-title text-ghost-white mb-6 leading-tight">
              A Segunda Geração do
              <span className="block text-blood-red mt-2">Ultrarromantismo</span>
            </h1>

            <p className="text-lg md:text-2xl text-mist-gray max-w-3xl mx-auto mb-12 font-body-alt italic">
              "O culto à melancolia, ao amor impossível e à morte"
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GothicButton to="/caracteristicas">
                Explorar Movimento
              </GothicButton>
              <GothicButton to="/lord-byron" variant="secondary">
                Conhecer os Autores
              </GothicButton>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-blood-red rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-blood-red rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* What is Ultrarromantismo */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-title text-center text-ghost-white mb-12">
              O que foi o <span className="text-blood-red">Ultrarromantismo</span>?
            </h2>

            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-mist-gray leading-relaxed mb-6">
                A <strong className="text-ghost-white">Segunda Geração do Romantismo Brasileiro</strong>, também conhecida como
                <strong className="text-crimson-red"> Ultrarromantismo</strong> ou <strong className="text-crimson-red">Mal do Século</strong>,
                representou o auge do sentimentalismo e da melancolia na literatura brasileira do século XIX.
              </p>

              <p className="text-lg text-mist-gray leading-relaxed mb-6">
                Influenciados por <strong className="text-ghost-white">Lord Byron</strong> e pelo byronismo europeu,
                os poetas ultrarromânticos brasileiros mergulharam em temas sombrios: a morte como libertação,
                o amor impossível, o tédio existencial e a fuga da realidade através de sonhos e idealização.
              </p>

              <p className="text-lg text-mist-gray leading-relaxed">
                Essa geração produziu obras marcadas por um <strong className="text-blood-red">pessimismo profundo</strong>,
                onde a vida era vista como um fardo insuportável e a morte, uma doce promessa de paz.
                Poetas como <strong className="text-ghost-white">Álvares de Azevedo</strong> e
                <strong className="text-ghost-white"> Casimiro de Abreu</strong> eternizaram essa estética melancólica
                e gótica que ainda hoje fascina leitores.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Characteristics */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-title text-center text-ghost-white mb-16"
          >
            Principais <span className="text-blood-red">Características</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {characteristics.map((char, index) => {
              const Icon = char.icon;
              return (
                <GothicCard key={index} delay={index * 0.1}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-blood-red/10 border-2 border-blood-red/30">
                      <Icon className="w-8 h-8 text-blood-red" />
                    </div>
                    <h3 className="text-2xl font-title text-ghost-white mb-3">
                      {char.title}
                    </h3>
                    <p className="text-mist-gray leading-relaxed">
                      {char.description}
                    </p>
                  </div>
                </GothicCard>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <GothicButton to="/caracteristicas">
              Explorar Todas as Características
            </GothicButton>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-title text-ghost-white mb-6">
              Mergulhe na <span className="text-blood-red">Melancolia</span>
            </h2>
            <p className="text-xl text-mist-gray mb-10">
              Explore as vidas, obras e o legado dos maiores poetas ultrarromânticos
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GothicButton to="/timeline">
                Ver Linha do Tempo
              </GothicButton>
              <GothicButton to="/quiz" variant="secondary">
                Testar Conhecimento
              </GothicButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
