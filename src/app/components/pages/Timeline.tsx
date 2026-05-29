import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { Clock } from 'lucide-react';

export function Timeline() {
  const events = [
    {
      year: '1788',
      title: 'Nascimento de Lord Byron',
      description: 'George Gordon Byron nasce em Londres, Inglaterra.',
      type: 'byron',
    },
    {
      year: '1812',
      title: 'Childe Harold\'s Pilgrimage',
      description: 'Byron publica sua obra-prima e torna-se célebre overnight.',
      type: 'byron',
    },
    {
      year: '1824',
      title: 'Morte de Lord Byron',
      description: 'Byron morre na Grécia aos 36 anos, lutando pela independência grega.',
      type: 'byron',
    },
    {
      year: '1831',
      title: 'Nascimento de Álvares de Azevedo',
      description: 'Manuel Antônio Álvares de Azevedo nasce em São Paulo.',
      type: 'azevedo',
    },
    {
      year: '1839',
      title: 'Nascimento de Casimiro de Abreu',
      description: 'Casimiro José Marques de Abreu nasce em Barra de São João, RJ.',
      type: 'casimiro',
    },
    {
      year: '1847',
      title: 'Faculdade de Direito',
      description: 'Azevedo ingressa na Faculdade de Direito de São Paulo.',
      type: 'azevedo',
    },
    {
      year: '1850',
      title: 'Sociedade Epicureia',
      description: 'Azevedo participa ativamente das reuniões boêmias dos estudantes.',
      type: 'azevedo',
    },
    {
      year: '1852',
      title: 'Morte de Álvares de Azevedo',
      description: 'Azevedo morre aos 20 anos, deixando vasta obra póstuma.',
      type: 'azevedo',
    },
    {
      year: '1853',
      title: 'Lira dos Vinte Anos',
      description: 'Publicação póstuma da obra-prima de Azevedo.',
      type: 'azevedo',
    },
    {
      year: '1855',
      title: 'Casimiro vai a Portugal',
      description: 'Casimiro viaja para Lisboa para trabalhar no comércio.',
      type: 'casimiro',
    },
    {
      year: '1859',
      title: 'As Primaveras',
      description: 'Casimiro publica seu único livro em vida.',
      type: 'casimiro',
    },
    {
      year: '1860',
      title: 'Morte de Casimiro de Abreu',
      description: 'Casimiro morre de tuberculose aos 21 anos.',
      type: 'casimiro',
    },
    {
      year: '1870',
      title: 'Consolidação do Movimento',
      description: 'O Ultrarromantismo é reconhecido como movimento literário consolidado.',
      type: 'movimento',
    },
  ];

  const getColor = (type: string) => {
    switch (type) {
      case 'byron':
        return 'border-crimson-red bg-crimson-red/10';
      case 'azevedo':
        return 'border-blood-red bg-blood-red/10';
      case 'casimiro':
        return 'border-ruby-red bg-ruby-red/10';
      default:
        return 'border-mist-gray bg-mist-gray/10';
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case 'byron':
        return 'Lord Byron';
      case 'azevedo':
        return 'Álvares de Azevedo';
      case 'casimiro':
        return 'Casimiro de Abreu';
      default:
        return 'Movimento';
    }
  };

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
            <Clock className="w-16 h-16 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-6">
              Linha do <span className="text-blood-red">Tempo</span>
            </h1>
            <p className="text-xl text-mist-gray max-w-3xl mx-auto font-quote italic">
              "A cronologia dos eventos que marcaram o Ultrarromantismo"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blood-red/30" />

              {/* Events */}
              <div className="space-y-12">
                {events.map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-row`}
                  >
                    {/* Year Circle */}
                    <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-16 h-16 rounded-full bg-blood-red border-4 border-dark-gray flex items-center justify-center z-10">
                      <span className="text-xs font-title text-ghost-white">
                        {event.year}
                      </span>
                    </div>

                    {/* Content */}
                    <div className={`w-full md:w-[calc(50%-4rem)] ${index % 2 === 0 ? 'md:pr-12 pl-24' : 'md:pl-12 pl-24'} md:pl-0`}>
                      <GothicCard hover={false}>
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-2xl font-title text-ghost-white">
                            {event.title}
                          </h3>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-title border-2 ${getColor(
                              event.type
                            )}`}
                          >
                            {getLabel(event.type)}
                          </span>
                        </div>
                        <p className="text-mist-gray leading-relaxed">
                          {event.description}
                        </p>
                      </GothicCard>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Context Section */}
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
                O Contexto <span className="text-blood-red">Histórico</span>
              </h2>
              <div className="space-y-4 text-lg text-mist-gray leading-relaxed">
                <p>
                  A Segunda Geração Romântica desenvolveu-se em um período de transformações políticas e sociais
                  no Brasil e no mundo. O Império Brasileiro vivia seu apogeu, enquanto a Europa se recuperava
                  das guerras napoleônicas.
                </p>
                <p>
                  Os jovens poetas, em sua maioria estudantes da Faculdade de Direito de São Paulo, formavam
                  sociedades literárias onde discutiam poesia, filosofia e política, sempre entre vinho e
                  melancolia. Muitos não chegaram a completar 25 anos, morrendo prematuramente de tuberculose,
                  acidentes ou complicações médicas.
                </p>
                <p>
                  Essa brevidade de vida apenas reforçou o mito do poeta ultrarromântico: jovem, belo,
                  melancólico e destinado a uma morte precoce. A arte imitava a vida, e a vida imitava a arte,
                  em um ciclo trágico e fascinante.
                </p>
              </div>
            </GothicCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
