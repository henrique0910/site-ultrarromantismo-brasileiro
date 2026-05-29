import { motion } from 'motion/react';
import { GothicCard } from '../GothicCard';
import { Users } from 'lucide-react';

export function Comparacao() {
  const comparacao = [
    {
      aspecto: 'Nacionalidade',
      byron: 'Inglês',
      azevedo: 'Brasileiro (São Paulo)',
      casimiro: 'Brasileiro (Rio de Janeiro)',
    },
    {
      aspecto: 'Anos de Vida',
      byron: '1788-1824 (36 anos)',
      azevedo: '1831-1852 (20 anos)',
      casimiro: '1839-1860 (21 anos)',
    },
    {
      aspecto: 'Tema Principal',
      byron: 'Rebeldia, aventura, herói sombrio',
      azevedo: 'Morte, amor impossível, ironia',
      casimiro: 'Saudade, infância, nostalgia',
    },
    {
      aspecto: 'Estilo',
      byron: 'Narrativo, épico, satírico',
      azevedo: 'Lírico, bipartido (luz/sombra)',
      casimiro: 'Lírico, simples, melódico',
    },
    {
      aspecto: 'Obra Principal',
      byron: 'Childe Harold\'s Pilgrimage',
      azevedo: 'Lira dos Vinte Anos',
      casimiro: 'As Primaveras',
    },
    {
      aspecto: 'Visão da Morte',
      byron: 'Romantizada, heroica',
      azevedo: 'Fascinação mórbida, libertação',
      casimiro: 'Melancólica, suave',
    },
    {
      aspecto: 'Amor',
      byron: 'Apaixonado, vivido intensamente',
      azevedo: 'Platônico, idealizado, virginal',
      casimiro: 'Inocente, puro, nostálgico',
    },
    {
      aspecto: 'Tom Predominante',
      byron: 'Rebelde, cínico, dramático',
      azevedo: 'Melancólico, irônico, sombrio',
      casimiro: 'Doce, sentimental, triste',
    },
    {
      aspecto: 'Influência',
      byron: 'Criou o byronismo',
      azevedo: 'Aplicou o byronismo ao Brasil',
      casimiro: 'Romantismo mais suave',
    },
    {
      aspecto: 'Vida Pessoal',
      byron: 'Escandalosa, aventureira',
      azevedo: 'Boêmia estudantil',
      casimiro: 'Simples, comerciante',
    },
    {
      aspecto: 'Causa da Morte',
      byron: 'Febre na Grécia (guerra)',
      azevedo: 'Complicações pós-cirurgia',
      casimiro: 'Tuberculose',
    },
    {
      aspecto: 'Legado',
      byron: 'Arquétipo do herói romântico',
      azevedo: 'Maior poeta ultrarromântico BR',
      casimiro: 'Poeta popular da saudade',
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
            <Users className="w-16 h-16 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-6">
              Comparação dos <span className="text-blood-red">Autores</span>
            </h1>
            <p className="text-xl text-mist-gray max-w-3xl mx-auto font-quote italic">
              "Byron, Azevedo e Casimiro: Semelhanças e Diferenças"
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
              <div className="space-y-4 text-lg text-mist-gray leading-relaxed">
                <p>
                  <strong className="text-ghost-white">Lord Byron</strong> foi a grande influência europeia sobre o
                  romantismo brasileiro. Sua personalidade rebelde e sua poesia sombria inspiraram toda uma geração
                  de poetas no Brasil.
                </p>
                <p>
                  <strong className="text-crimson-red">Álvares de Azevedo</strong> foi o principal discípulo do byronismo
                  no Brasil, incorporando e adaptando os temas byronianos à realidade brasileira com genialidade.
                </p>
                <p>
                  <strong className="text-crimson-red">Casimiro de Abreu</strong>, embora ultrarromântico, apresentou
                  uma poesia mais suave e nostálgica, menos influenciada pelo lado sombrio de Byron.
                </p>
              </div>
            </GothicCard>
          </motion.div>
        </div>
      </section>

      {/* Tabela Comparativa */}
      <section className="py-20 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Tabela <span className="text-blood-red">Comparativa</span>
          </motion.h2>

          <div className="max-w-7xl mx-auto overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="bg-blood-red/20 border-2 border-blood-red/50 rounded-lg p-4">
                  <h3 className="text-xl font-title text-ghost-white text-center">Aspecto</h3>
                </div>
                <div className="bg-blood-red/20 border-2 border-blood-red/50 rounded-lg p-4">
                  <h3 className="text-xl font-title text-crimson-red text-center">Lord Byron</h3>
                </div>
                <div className="bg-blood-red/20 border-2 border-blood-red/50 rounded-lg p-4">
                  <h3 className="text-xl font-title text-crimson-red text-center">Álvares de Azevedo</h3>
                </div>
                <div className="bg-blood-red/20 border-2 border-blood-red/50 rounded-lg p-4">
                  <h3 className="text-xl font-title text-crimson-red text-center">Casimiro de Abreu</h3>
                </div>
              </div>

              {/* Rows */}
              {comparacao.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-4 gap-4 mb-4"
                >
                  <div className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-4 flex items-center">
                    <h4 className="font-title text-ghost-white">{item.aspecto}</h4>
                  </div>
                  <div className="bg-dark-gray border border-blood-red/20 rounded-lg p-4 flex items-center hover:bg-blood-red/10 hover:border-crimson-red/40 transition-all">
                    <p className="text-mist-gray text-sm">{item.byron}</p>
                  </div>
                  <div className="bg-dark-gray border border-blood-red/20 rounded-lg p-4 flex items-center hover:bg-blood-red/10 hover:border-crimson-red/40 transition-all">
                    <p className="text-mist-gray text-sm">{item.azevedo}</p>
                  </div>
                  <div className="bg-dark-gray border border-blood-red/20 rounded-lg p-4 flex items-center hover:bg-blood-red/10 hover:border-crimson-red/40 transition-all">
                    <p className="text-mist-gray text-sm">{item.casimiro}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Análise Final */}
      <section className="py-20 bg-black-absolute">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-title text-center text-ghost-white mb-12"
          >
            Análise <span className="text-blood-red">Comparativa</span>
          </motion.h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4 text-center">
                Lord Byron
              </h3>
              <ul className="space-y-3 text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Vida longa e aventureira
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Criador do arquétipo
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Viveu seus ideais
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Reconhecimento em vida
                </li>
              </ul>
            </GothicCard>

            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4 text-center">
                Álvares de Azevedo
              </h3>
              <ul className="space-y-3 text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Genialidade precoce
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Originalidade na aplicação
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Dualidade poética única
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Maior expoente brasileiro
                </li>
              </ul>
            </GothicCard>

            <GothicCard>
              <h3 className="text-2xl font-title text-crimson-red mb-4 text-center">
                Casimiro de Abreu
              </h3>
              <ul className="space-y-3 text-mist-gray">
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Popularidade duradoura
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Acessibilidade poética
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Sinceridade emocional
                </li>
                <li className="flex items-start">
                  <span className="text-blood-red mr-2">+</span>
                  Tema universal (saudade)
                </li>
              </ul>
            </GothicCard>
          </div>
        </div>
      </section>
    </div>
  );
}
