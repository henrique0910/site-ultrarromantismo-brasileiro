import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { X, Image as ImageIcon } from 'lucide-react';

export function Galeria() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      title: 'Cemitério Gótico',
      description: 'A morada final dos poetas melancólicos',
      gradient: 'from-dark-red/40 to-black-absolute',
    },
    {
      title: 'Castelo em Ruínas',
      description: 'Símbolo da decadência e do passado glorioso',
      gradient: 'from-mist-gray/40 to-black-absolute',
    },
    {
      title: 'Corvo Solitário',
      description: 'Mensageiro da morte e da solidão',
      gradient: 'from-blood-red/30 to-black-absolute',
    },
    {
      title: 'Velas na Escuridão',
      description: 'A luz que luta contra as trevas',
      gradient: 'from-dark-gray to-black-absolute',
    },
    {
      title: 'Lua Vermelha',
      description: 'Testemunha silenciosa das noites sombrias',
      gradient: 'from-blood-red/40 to-black-absolute',
    },
    {
      title: 'Floresta Nebulosa',
      description: 'Onde os segredos se escondem',
      gradient: 'from-mist-gray/30 to-black-absolute',
    },
    {
      title: 'Manuscrito Antigo',
      description: 'Versos imortalizados no papel',
      gradient: 'from-dark-red/20 to-black-absolute',
    },
    {
      title: 'Rosa Negra',
      description: 'Beleza sombria e amor impossível',
      gradient: 'from-blood-red/50 to-black-absolute',
    },
    {
      title: 'Portão do Cemitério',
      description: 'Entrada para o reino da morte',
      gradient: 'from-dark-gray to-black-absolute',
    },
    {
      title: 'Catedral Gótica',
      description: 'Arquitetura que toca os céus sombrios',
      gradient: 'from-mist-gray/40 to-black-absolute',
    },
    {
      title: 'Neblina ao Luar',
      description: 'O véu que cobre os mistérios',
      gradient: 'from-dark-red/30 to-black-absolute',
    },
    {
      title: 'Livro de Poesias',
      description: 'Portal para mundos melancólicos',
      gradient: 'from-blood-red/20 to-black-absolute',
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
            <ImageIcon className="w-16 h-16 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl md:text-7xl font-title text-ghost-white mb-6">
              Galeria <span className="text-blood-red">Gótica</span>
            </h1>
            <p className="text-xl text-mist-gray max-w-3xl mx-auto font-quote italic">
              "Imagens que capturam a essência sombria do Ultrarromantismo"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-gradient-to-b from-black-absolute to-dark-gray">
        <div className="container mx-auto px-4">
          <Masonry columnsCount={3} gutter="1.5rem">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(index)}
                className="cursor-pointer group relative overflow-hidden rounded-lg border-2 border-blood-red/30 hover:border-crimson-red/50 transition-all"
                style={{ aspectRatio: index % 3 === 0 ? '3/4' : index % 2 === 0 ? '4/3' : '1/1' }}
              >
                {/* Gradient background (simulating image) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${image.gradient} flex items-center justify-center`}
                >
                  <ImageIcon className="w-16 h-16 text-blood-red/30 group-hover:text-blood-red/50 transition-colors" />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black-absolute/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="text-xl font-title text-ghost-white mb-2">
                    {image.title}
                  </h3>
                  <p className="text-sm text-mist-gray font-quote italic">
                    {image.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </Masonry>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black-absolute/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-blood-red/20 hover:bg-blood-red/40 transition-colors"
            >
              <X className="w-6 h-6 text-ghost-white" />
            </button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <div className="relative rounded-lg overflow-hidden border-2 border-blood-red/50">
                {/* Image placeholder */}
                <div
                  className={`w-full aspect-video bg-gradient-to-br ${images[selectedImage].gradient} flex items-center justify-center`}
                >
                  <ImageIcon className="w-32 h-32 text-blood-red/30" />
                </div>

                {/* Info */}
                <div className="bg-dark-gray p-6 border-t-2 border-blood-red/30">
                  <h2 className="text-3xl font-title text-ghost-white mb-2">
                    {images[selectedImage].title}
                  </h2>
                  <p className="text-lg text-mist-gray font-quote italic">
                    {images[selectedImage].description}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage((selectedImage - 1 + images.length) % images.length);
                  }}
                  className="px-6 py-3 bg-blood-red/20 hover:bg-blood-red/40 rounded-lg border-2 border-blood-red/30 hover:border-crimson-red/50 transition-all text-ghost-white font-title"
                >
                  Anterior
                </button>
                <span className="text-mist-gray font-title">
                  {selectedImage + 1} / {images.length}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage((selectedImage + 1) % images.length);
                  }}
                  className="px-6 py-3 bg-blood-red/20 hover:bg-blood-red/40 rounded-lg border-2 border-blood-red/30 hover:border-crimson-red/50 transition-all text-ghost-white font-title"
                >
                  Próxima
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Description */}
      <section className="py-20 bg-dark-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-8"
            >
              <h2 className="text-3xl font-title text-ghost-white mb-6">
                A Estética <span className="text-blood-red">Visual</span> do Ultrarromantismo
              </h2>
              <p className="text-lg text-mist-gray leading-relaxed">
                As imagens góticas - cemitérios, castelos em ruínas, corvos, lua vermelha, névoa - não são meras
                ilustrações, mas representações visuais dos temas que obcecavam os poetas ultrarromânticos.
                Cada elemento visual carrega simbolismo profundo: a morte, a solidão, o mistério, o passado perdido,
                e a beleza sombria que fascina e aterroriza ao mesmo tempo.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
