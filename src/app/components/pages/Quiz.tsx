import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GothicButton } from '../GothicButton';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions: Question[] = [
    {
      question: 'Quem é considerado o maior expoente do Ultrarromantismo brasileiro?',
      options: [
        'Gonçalves Dias',
        'Álvares de Azevedo',
        'Castro Alves',
        'José de Alencar',
      ],
      correct: 1,
      explanation: 'Álvares de Azevedo é considerado o maior expoente do Ultrarromantismo brasileiro, tendo incorporado perfeitamente o byronismo em sua obra.',
    },
    {
      question: 'Com que idade Álvares de Azevedo morreu?',
      options: ['18 anos', '20 anos', '25 anos', '30 anos'],
      correct: 1,
      explanation: 'Álvares de Azevedo morreu aos 20 anos, em 1852, vítima de complicações após uma queda de cavalo.',
    },
    {
      question: 'Qual poeta inglês influenciou profundamente o Ultrarromantismo brasileiro?',
      options: ['William Shakespeare', 'Lord Byron', 'John Keats', 'Percy Shelley'],
      correct: 1,
      explanation: 'Lord Byron foi a maior influência europeia sobre o Ultrarromantismo brasileiro, criando o conceito do herói byroniano.',
    },
    {
      question: 'Qual obra é considerada a obra-prima de Álvares de Azevedo?',
      options: ['As Primaveras', 'Lira dos Vinte Anos', 'Canções de Setembro', 'Espumas Flutuantes'],
      correct: 1,
      explanation: '"Lira dos Vinte Anos" é a obra-prima de Azevedo, publicada postumamente em 1853.',
    },
    {
      question: 'Qual é o poema mais famoso de Casimiro de Abreu?',
      options: ['Lembrança de Morrer', 'Meus Oito Anos', 'Se Eu Morresse Amanhã', 'Canção do Exílio'],
      correct: 1,
      explanation: '"Meus Oito Anos" é o poema mais famoso de Casimiro de Abreu, celebrando a nostalgia da infância.',
    },
    {
      question: 'O que é o "Mal do Século"?',
      options: [
        'Uma doença física que matava os poetas',
        'Tédio existencial e melancolia profunda',
        'Um movimento político da época',
        'Uma escola literária anterior ao Romantismo',
      ],
      correct: 1,
      explanation: 'O "Mal do Século" refere-se ao tédio existencial, pessimismo e melancolia profunda característicos da Segunda Geração Romântica.',
    },
    {
      question: 'Qual é o tema central do livro "Noite na Taverna" de Azevedo?',
      options: [
        'Amor platônico',
        'Natureza brasileira',
        'Contos macabros e transgressores',
        'Saudade da infância',
      ],
      correct: 2,
      explanation: '"Noite na Taverna" contém contos macabros que exploram o lado sombrio e transgressor da alma humana.',
    },
    {
      question: 'De que doença Casimiro de Abreu morreu?',
      options: ['Malária', 'Tuberculose', 'Febre amarela', 'Cólera'],
      correct: 1,
      explanation: 'Casimiro de Abreu morreu de tuberculose aos 21 anos, em 1860.',
    },
    {
      question: 'Onde Lord Byron morreu?',
      options: ['Inglaterra', 'Itália', 'Grécia', 'França'],
      correct: 2,
      explanation: 'Lord Byron morreu na Grécia em 1824, lutando pela independência grega do Império Otomano.',
    },
    {
      question: 'Qual característica NÃO pertence ao Ultrarromantismo?',
      options: [
        'Idealização do amor',
        'Otimismo e nacionalismo',
        'Obsessão pela morte',
        'Mal do século',
      ],
      correct: 1,
      explanation: 'Otimismo e nacionalismo caracterizam a Primeira Geração Romântica, não a Segunda (Ultrarromantismo).',
    },
  ];

  const handleAnswer = (index: number) => {
    if (showExplanation) return;

    setSelectedAnswer(index);
    setShowExplanation(true);

    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizFinished(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return 'Perfeito! Você é um mestre do Ultrarromantismo!';
    if (percentage >= 80) return 'Excelente! Você conhece muito bem o movimento!';
    if (percentage >= 60) return 'Muito bom! Você tem bom conhecimento sobre o tema!';
    if (percentage >= 40) return 'Razoável. Continue estudando!';
    return 'Você precisa mergulhar mais na melancolia ultrarromântica!';
  };

  if (quizFinished) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Trophy className="w-20 h-20 mx-auto mb-6 text-blood-red" />
            <h1 className="text-5xl font-title text-ghost-white mb-6">
              Quiz <span className="text-blood-red">Concluído!</span>
            </h1>

            <div className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-8 mb-8">
              <p className="text-6xl font-title text-crimson-red mb-4">
                {score} / {questions.length}
              </p>
              <p className="text-2xl text-mist-gray font-quote italic">
                {getScoreMessage()}
              </p>
            </div>

            <GothicButton onClick={handleRestart}>
              <RotateCcw className="inline w-5 h-5 mr-2" />
              Refazer Quiz
            </GothicButton>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-red/20 to-black-absolute" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-title text-ghost-white mb-4">
              Quiz <span className="text-blood-red">Ultrarromântico</span>
            </h1>
            <p className="text-lg text-mist-gray">
              Questão {currentQuestion + 1} de {questions.length}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-4 bg-dark-gray">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="w-full h-2 bg-mist-gray/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-blood-red"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Question */}
      <section className="py-12 bg-gradient-to-b from-dark-gray to-black-absolute">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto"
            >
              {/* Question Card */}
              <div className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-8 mb-8">
                <h2 className="text-2xl md:text-3xl font-title text-ghost-white mb-8">
                  {questions[currentQuestion].question}
                </h2>

                {/* Options */}
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => {
                    const isCorrect = index === questions[currentQuestion].correct;
                    const isSelected = index === selectedAnswer;
                    const showResult = showExplanation;

                    return (
                      <motion.button
                        key={index}
                        whileHover={!showResult ? { scale: 1.02, x: 10 } : {}}
                        whileTap={!showResult ? { scale: 0.98 } : {}}
                        onClick={() => handleAnswer(index)}
                        disabled={showResult}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          showResult
                            ? isCorrect
                              ? 'border-green-500 bg-green-500/10'
                              : isSelected
                              ? 'border-red-500 bg-red-500/10'
                              : 'border-blood-red/20 bg-dark-gray/50'
                            : 'border-blood-red/30 hover:border-crimson-red/50 hover:bg-blood-red/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg text-ghost-white">{option}</span>
                          {showResult && (
                            <div>
                              {isCorrect ? (
                                <CheckCircle className="w-6 h-6 text-green-500" />
                              ) : (
                                isSelected && <XCircle className="w-6 h-6 text-red-500" />
                              )}
                            </div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-dark-gray border-2 border-blood-red/30 rounded-lg p-6 mb-8"
                  >
                    <h3 className="text-xl font-title text-crimson-red mb-3">Explicação:</h3>
                    <p className="text-mist-gray leading-relaxed">
                      {questions[currentQuestion].explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button */}
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <GothicButton onClick={handleNext}>
                    {currentQuestion < questions.length - 1 ? 'Próxima Questão' : 'Ver Resultado'}
                  </GothicButton>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
