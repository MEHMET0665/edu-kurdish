
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function QuizPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentQuestions, setCurrentQuestions] = useState<any[]>([]);

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
    generateLevelQuestions();
  }, []);

  const gameData = {
    tr: {
      title: '🧠 Değerler Quiz',
      subtitle: 'Bilgini test et, puanını yükselt!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeniden Başla',
      nextButton: 'Sonraki Soru',
      nextLevelButton: '⬆️ Sonraki Seviye',
      score: 'Puan',
      level: 'Seviye',
      question: 'Soru',
      of: '/',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Bu seviyeyi tamamladın!',
      finalScore: 'Final Puanın',
      correctAnswer: 'Doğru Cevap!',
      wrongAnswer: 'Yanlış Cevap',
      allLevels: [
        // Seviye 1 - Temel Değerler
        [
          {
            question: 'Saygı değerinin en önemli özelliği nedir?',
            options: [
              'Herkesi oldukları gibi kabul etmek',
              'Sadece büyüklere saygı göstermek',
              'Zenginlere daha çok saygı göstermek',
              'Sadece arkadaşlara saygılı olmak'
            ],
            correct: 0
          },
          {
            question: 'Sevgi değerini nasıl gösterebiliriz?',
            options: [
              'Sadece ailemizi severek',
              'Empati kurarak ve şefkat göstererek',
              'Sadece hayvanları severek',
              'Para vererek'
            ],
            correct: 1
          },
          {
            question: 'Adalet değeri ne anlama gelir?',
            options: [
              'Sadece zenginlere yardım etmek',
              'Herkesi eşit görmek ve adil davranmak',
              'Sadece güçlüleri kayırmak',
              'Sadece arkadaşları kayırmak'
            ],
            correct: 1
          }
        ],
        // Seviye 2 - Orta Değerler
        [
          {
            question: 'Sorumluluk sahibi olmak ne demektir?',
            options: [
              'Sadece kolay işleri yapmak',
              'Görevlerimizi yerine getirmek',
              'Başkalarını suçlamak',
              'Hiçbir şey yapmamak'
            ],
            correct: 1
          },
          {
            question: 'Güvenilir bir insan olmak için ne yapmalıyız?',
            options: [
              'Bazen yalan söyleyebiliriz',
              'Sözümüzü tutmalı ve dürüst olmalıyız',
              'Sadece çıkarımız varsa sözümüzü tutarız',
              'Kimseye söz vermemeliyiz'
            ],
            correct: 1
          },
          {
            question: 'İyi bir vatandaş olmak için ne yapmalıyız?',
            options: [
              'Sadece kendimizi düşünmeliyiz',
              'Topluma katkı sağlamalı ve kurallara uymalıyız',
              'Çevreyi kirletmeliyiz',
              'Vergi ödememeye çalışmalıyız'
            ],
            correct: 1
          }
        ],
        // Seviye 3 - İleri Değerler
        [
          {
            question: 'Hoşgörü neden önemlidir?',
            options: [
              'Çünkü herkesin aynı düşünmesi gerekir',
              'Farklı görüşlere saygı göstermek için',
              'Sadece kendi görüşümüzü savunmak için',
              'Tartışmayı önlemek için'
            ],
            correct: 1
          },
          {
            question: 'Empati yapmak ne demektir?',
            options: [
              'Sadece kendimizi düşünmek',
              'Başkalarının yerine kendimizi koymak',
              'Herkesi eleştirmek',
              'Duygularımızı saklamak'
            ],
            correct: 1
          },
          {
            question: 'Dürüstlük değeri nasıl yaşanır?',
            options: [
              'Sadece avantajlı durumlarda doğruyu söyleyerek',
              'Her zaman gerçeği söyleyerek',
              'Bazen yalan söyleyerek',
              'Sessiz kalarak'
            ],
            correct: 1
          }
        ]
      ]
    },
    ku: {
      title: '🧠 Erdeman Quiz',
      subtitle: 'Zanina xwe test bike, pirsgirêka xwe bilind bike!',
      backButton: 'Vegere Lîstikan',
      resetButton: '🔄 Ji Nû ve Dest Pê Bike',
      nextButton: 'Pirsiya Piştre',
      nextLevelButton: '⬆️ Asta Piştre',
      score: 'Puan',
      level: 'Ast',
      question: 'Pirs',
      of: 'ji',
      congratulations: '🎉 Pîrozbahî!',
      completionMessage: 'Tu vê astê qedand!',
      finalScore: 'Puana Te ya Dawî',
      correctAnswer: 'Bersiva Rast!',
      wrongAnswer: 'Bersiva Şaş',
      allLevels: [
        [
          {
            question: 'Taybetmendiya herî girîng a rêzdariyê çi ye?',
            options: [
              'Hemû kes wek ku ne pejirandin',
              'Tenê ji mezin û piran re rêz nîşan dan',
              'Ji dewlemend zêdetir rêz nîşan dan',
              'Tenê ji hevalyanan re rêzdar bûn'
            ],
            correct: 0
          },
          {
            question: 'Em çawa dikarin nirxa evînê nîşan bidin?',
            options: [
              'Tenê malbata xwe bi hêzdar',
              'Hestkirî û bi dilsozî nîşan dan',
              'Tenê heywanyanan bi hêzdar',
              'Bi dayîna pere'
            ],
            correct: 1
          },
          {
            question: 'Nirxa adaletê çi maneye dide?',
            options: [
              'Tenê ji dewlemendan re alîkarî kirin',
              'Hemû kes wekhev dîtin û bi adaletî tevgerin',
              'Tenê ji hêzanyanan re alîkarî kirin',
              'Tenê ji hevalan re alîkarî kirin'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'Berpirsiyar bûn çi mane ye?',
            options: [
              'Tenê karên hêsan kirin',
              'Erkên xwe bicîh anîn',
              'Kesên din suçdar kirin',
              'Tu tişt nekirin'
            ],
            correct: 1
          },
          {
            question: 'Ji bo mirovekî mutmane bûn em çi bikin?',
            options: [
              'Carinan em dikarin derew bibêjin',
              'Em divê peyva xwe bidin û rast bin',
              'Tenê eger berjewendiya me hebe peyva xwe bidin',
              'Em divê tu kesî soz nedin'
            ],
            correct: 1
          },
          {
            question: 'Ji bo welatiyekî baş bûn em çi bikin?',
            options: [
              'Em divê tenê li xwe bifikirin',
              'Em divê beşdarî civakê bibin û li gor rêzikyanan bikin',
              'Em divê jîngeyê pîs bikin',
              'Em divê hewl bidin bacyanan nedin'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'Toleransiya çi girîng e?',
            options: [
              'Ji ber ku hemû kes divê heman bifikire',
              'Ji bo rêzgirtina ji bîr û ramanên cûda',
              'Tenê ji bo parastina ramanên xwe',
              'Ji bo ragirandin'
            ],
            correct: 1
          }
        ]
      ]
    },
    ckb: {
      title: '🧠 تاقیکردنەوەی خەسڵەتەکان',
      subtitle: 'زانیارییەکانت تاقی بکەوە، نمرەکەت بەرز بکەوە!',
      backButton: 'گەڕانەوە بۆ یارییەکان',
      resetButton: '🔄 لەسەرەتاوە دەست پێبکەوە',
      nextButton: 'پرسیاری داهاتوو',
      nextLevelButton: '⬆️ ئاستی داهاتوو',
      score: 'نمرە',
      level: 'ئاست',
      question: 'پرسیار',
      of: 'لە',
      congratulations: '🎉 پیرۆزبایی!',
      completionMessage: 'ئەم ئاستەت تەواو کرد!',
      finalScore: 'نمرەی کۆتایی',
      correctAnswer: 'وەڵامی دروست!',
      wrongAnswer: 'وەڵامی هەڵە',
      allLevels: [
        [
          {
            question: 'گرنگترین تایبەتمەندی خەسڵەتی ڕێز چییە?',
            options: [
              'هەموو کەس وەک خۆیان وەریانگرتن',
              'تەنها بۆ گەورەکان ڕێز نیشاندان',
              'بۆ دەوڵەمەندەکان زیاتر ڕێز نیشاندان',
              'تەنها بۆ هاوڕێکان ڕێزدار بوون'
            ],
            correct: 0
          },
          {
            question: 'چۆن دەتوانین نرخی خۆشەویستی نیشان بدەین?',
            options: [
              'تەنها بە خۆشەویستی خێزانەکەمان',
              'بە هاوسۆزی کردن و دڵسۆزی نیشاندان',
              'تەنها بە خۆشەویستی ئاژەڵەکان',
              'بە پارەدان'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'نرخی دادپەروەری چی مانا دەدات?',
            options: [
              'تەنها یارمەتیدانی دەوڵەمەندەکان',
              'هەموو کەس بە یەکسان بینین و دادپەروەرانە هەڵسوکەوت',
              'تەنها لایەنگری زۆرهێزەکان',
              'تەنها لایەنگری هاوڕێکان'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'خاوەنی بەرپرسیارێتی بوون چی مانایە؟',
            options: [
              'تەنها کارە ئاسانەکان کردن',
              'ئەرکەکانمان جێبەجێ کردن',
              'کەسانی تر تاوانبار کردن',
              'هیچ کارێک نەکردن'
            ],
            correct: 1
          }
        ]
      ]
    },
    en: {
      title: '🧠 Values Quiz',
      subtitle: 'Test your knowledge, increase your score!',
      backButton: 'Back to Games',
      resetButton: '🔄 Start Again',
      nextButton: 'Next Question',
      nextLevelButton: '⬆️ Next Level',
      score: 'Score',
      level: 'Level',
      question: 'Question',
      of: 'of',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You completed this level!',
      finalScore: 'Your Final Score',
      correctAnswer: 'Correct Answer!',
      wrongAnswer: 'Wrong Answer',
      allLevels: [
        [
          {
            question: 'What is the most important feature of respect?',
            options: [
              'Accepting everyone as they are',
              'Only showing respect to elders',
              'Showing more respect to the rich',
              'Being respectful only to friends'
            ],
            correct: 0
          },
          {
            question: 'How can we show the value of love?',
            options: [
              'By only loving our family',
              'By empathizing and showing compassion',
              'By only loving animals',
              'By giving money'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'What does the value of justice mean?',
            options: [
              'Only helping the rich',
              'Seeing everyone equally and acting fairly',
              'Only favoring the powerful',
              'Only favoring friends'
            ],
            correct: 1
          }
        ],
        [
          {
            question: 'What does it mean to be responsible?',
            options: [
              'Only doing easy tasks',
              'Fulfilling our duties',
              'Blaming others',
              'Doing nothing'
            ],
            correct: 1
          }
        ]
      ]
    }
  } as const;

  const generateLevelQuestions = () => {
    const levelQuestions = gameData[currentLang].allLevels[currentLevel - 1] || gameData[currentLang].allLevels[0];
    setCurrentQuestions([...levelQuestions]);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestions[currentQuestion].correct;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (isCorrect) {
      setScore(score + 100 * currentLevel);
    }

    setShowResult(true);

    setTimeout(() => {
      if (currentQuestion < currentQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
      }
    }, 2000);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
    setAnswers([]);
    setCurrentLevel(1);
    generateLevelQuestions();
  };

  const nextLevel = () => {
    if (currentLevel < gameData[currentLang].allLevels.length) {
      setCurrentLevel(currentLevel + 1);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setGameComplete(false);
      setAnswers([]);
      generateLevelQuestions();
    } else {
      resetGame();
    }
  };

  const currentQ = currentQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`brain-${index}`}
            className={`absolute animate-float-brain-${(index % 4) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-brain-fill text-6xl text-blue-400"></i>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/oyunlar">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full px-6 py-3 font-bold transition-all duration-300 whitespace-nowrap">
              <i className="ri-arrow-left-fill mr-2"></i>
              {gameData[currentLang].backButton}
            </button>
          </Link>

          <div className="text-center">
            <h1 className="text-3xl font-bold font-pacifico">{gameData[currentLang].title}</h1>
            <p className="text-white/90 mt-2">{gameData[currentLang].subtitle}</p>
            <p className="text-white/80 mt-1">{gameData[currentLang].level}: {currentLevel}/{gameData[currentLang].allLevels.length}</p>
          </div>

          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-2">
              <span className="font-bold">{gameData[currentLang].score}: {score}</span>
            </div>
            <button
              onClick={resetGame}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full px-4 py-2 font-bold transition-all duration-300 whitespace-nowrap text-sm"
            >
              {gameData[currentLang].resetButton}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {!gameComplete ? (
          <>
            {/* Progress */}
            <div className="text-center mb-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
                <p className="text-gray-700 font-bold text-lg">
                  {gameData[currentLang].question} {currentQuestion + 1} {gameData[currentLang].of} {currentQuestions.length}
                </p>
              </div>
            </div>

            {/* Question */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-3xl p-8 mb-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-center leading-relaxed">
                  {currentQ?.question}
                </h2>
              </div>

              {/* Answer Options */}
              <div className="grid gap-4 mb-8">
                {currentQ?.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`p-6 rounded-2xl text-lg font-medium transition-all duration-300 text-left
                      ${selectedAnswer === index
                        ? showResult
                          ? index === currentQ.correct
                            ? 'bg-green-500 text-white transform scale-105'
                            : 'bg-red-500 text-white transform scale-105'
                          : 'bg-blue-500 text-white transform scale-105 shadow-lg'
                        : showResult && index === currentQ.correct
                          ? 'bg-green-500 text-white transform scale-105'
                          : 'bg-white/80 backdrop-blur-sm text-gray-800 hover:bg-blue-100 hover:scale-102'
                      }
                      ${showResult ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}
                    `}
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center mr-4 font-bold">
                        {String.fromCharCode(65 + index)}
                      </div>
                      {option}
                    </div>
                  </button>
                ))}
              </div>

              {/* Next Button */}
              {selectedAnswer !== null && !showResult && (
                <div className="text-center">
                  <button
                    onClick={handleNextQuestion}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap shadow-lg"
                  >
                    {currentQuestion === currentQuestions.length - 1 ? 'Bitir' : gameData[currentLang].nextButton}
                    <i className="ri-arrow-right-fill ml-2"></i>
                  </button>
                </div>
              )}

              {/* Result Feedback */}
              {showResult && (
                <div className="text-center animate-bounce">
                  <div className={`inline-block p-6 rounded-2xl font-bold text-2xl ${selectedAnswer === currentQ.correct ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                    {selectedAnswer === currentQ.correct ? gameData[currentLang].correctAnswer : gameData[currentLang].wrongAnswer}
                  </div>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-center mt-2 text-gray-600 font-medium">
                {currentQuestion + 1} / {currentQuestions.length} tamamlandı
              </p>
            </div>
          </>
        ) : (
          /* Game Complete */
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-blue-800 mb-4 font-pacifico">
                {gameData[currentLang].congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {gameData[currentLang].completionMessage}
              </p>
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-4 mb-6">
                <p className="text-xl font-bold">
                  {gameData[currentLang].finalScore}: {score}
                </p>
                <p className="text-sm mt-1">
                  {gameData[currentLang].level}: {currentLevel}
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                {currentLevel < gameData[currentLang].allLevels.length && (
                  <button
                    onClick={nextLevel}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
                  >
                    {gameData[currentLang].nextLevelButton}
                  </button>
                )}
                <button
                  onClick={resetGame}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
                >
                  {gameData[currentLang].resetButton}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-brain-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-brain-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-brain-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-brain-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }

        .animate-float-brain-1 { animation: float-brain-1 4s ease-in-out infinite; }
        .animate-float-brain-2 { animation: float-brain-2 5s ease-in-out infinite; }
        .animate-float-brain-3 { animation: float-brain-3 3.5s ease-in-out infinite; }
        .animate-float-brain-4 { animation: float-brain-4 4.5s ease-in-out infinite; }

        .hover\:scale-102:hover { transform: scale(1.02); }
      `}</style>
    </div>
  );
}
