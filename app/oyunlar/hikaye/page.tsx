
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HikayePage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [currentStory, setCurrentStory] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<{[key: number]: number}>({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
  }, []);

  const gameData = {
    tr: {
      title: '📚 Hikaye Tamamlama',
      subtitle: 'Değerler hakkında hikayeleri tamamla!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeniden Başla',
      nextButton: 'Sonraki Hikaye',
      completeButton: 'Hikayeyi Tamamla',
      score: 'Puan',
      story: 'Hikaye',
      of: '/',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Tüm hikayeleri tamamladın!',
      finalScore: 'Final Puanın',
      stories: [
        {
          title: 'Saygı Hikaesi',
          text: 'Okul koridorunda yürürken yaşlı bir öğretmen yanından geçti. Ali _____ ve öğretmenine selam verdi. Öğretmen de gülümseyerek cevap verdi.',
          options: [
            'hızla kaçtı',
            'durdu, saygıyla eğildi',
            'görmezden geldi',
            'yüksek sesle bağırdı'
          ],
          correct: 1,
          explanation: 'Saygı, büyüklerimize ve öğretmenlerimize karşı nazik davranmayı gerektirir.'
        },
        {
          title: 'Sevgi Hikaesi',
          text: 'Elif, park oynarken küçük bir kuşun yaralandığını gördü. Sevgi dolu kalbiyle _____ ve kuşu güvenli bir yere götürdü.',
          options: [
            'kuşu görmezden geldi',
            'kuşa taş attı',
            'dikkatli bir şekilde kuşu kucağına aldı',
            'kuşla dalga geçti'
          ],
          correct: 2,
          explanation: 'Sevgi, canlılara karşı şefkatli olmayı ve onlara yardım etmeyi gerektirir.'
        },
        {
          title: 'Adalet Hikaesi',
          text: 'Sınıfta oyuncak dağıtılırken, Mehmet tüm oyuncakları kendine almak istedi. Ancak _____ ve oyuncakları arkadaşlarıyla adil bir şekilde paylaştı.',
          options: [
            'hepsini sakladı',
            'sadece yakın arkadaşlarına verdi',
            'doğru olanın paylaşmak olduğunu düşündü',
            'hiç kimseye vermedi'
          ],
          correct: 2,
          explanation: 'Adalet, paylaşımın herkesi kapsayacak şekilde eşit olmasını gerektirir.'
        },
        {
          title: 'Sorumluluk Hikaesi',
          text: 'Ayşe eve geldiğinde ödevlerini yapmak yerine televizyon izlemek istedi. Ancak _____ çünkü sorumluluklarını biliyordu.',
          options: [
            'televizyon izlemeye devam etti',
            'ödevlerini unuttu',
            'önce ödevlerini yapmaya karar verdi',
            'yarına erteledi'
          ],
          correct: 2,
          explanation: 'Sorumluluk, görevlerimizi aksatmadan yerine getirmemizi gerektirir.'
        }
      ]
    },
    ku: {
      title: '📚 Çîrok Temamkirin',
      subtitle: 'Çîrokên li ser erdeman temam bike!',
      backButton: 'Vegere Lîstikan',
      resetButton: '🔄 Ji Nû ve Dest Pê Bike',
      nextButton: 'Çîroka Piştre',
      completeButton: 'Çîrokê Temam Bike',
      score: 'Puan',
      story: 'Çîrok',
      of: 'ji',
      congratulations: '🎉 Pîrozbahî!',
      completionMessage: 'Te hemû çîrok temam kirin!',
      finalScore: 'Puana Te ya Dawî',
      stories: [
        {
          title: 'Çîroka Rêzdariyê',
          text: 'Dema di koridora dibistanê de digere, mamosteyekî pîr derbas bû. Elî _____ û silavî mamosteyê xwe da. Mamoste jî bi bişirîn bersiv da.',
          options: [
            'bi lez reviya',
            'rawestiya û bi rêzdarî çok da',
            'bê nirx girt',
            'bi dengekî bilind qîrîn kir'
          ],
          correct: 1,
          explanation: 'Rêzdarî, li hember mezin û mamosteyên me bi nezakî tevgerin hewce dike.'
        },
        {
          title: 'Çîroka Evînê',
          text: 'Elif dema di parkê de dilîze, dît ku balindeyekî piçûk birîndar bûye. Bi dilê xwe yê tijî evînê _____ û balindê bir cîhekî ewle.',
          options: [
            'balindê bê nirx girt',
            'ber bi balindê ve kevir avêt',
            'bi baldarî balindê kir nav zeviya xwe',
            'bi balindê re tînaz kir'
          ],
          correct: 2,
          explanation: 'Evîn, li hember canewaran dilsoz bûn û alîkariya wan kirine hewce dike.'
        },
        {
          title: 'Çîroka Adaletê',
          text: 'Dema di polê de dîlok tên belav kirin, Mehmet hemû dîlokan dixwest ji xwe re bigire. Lê _____ û dîlokan bi awayekî adil ligel hevalên xwe parve kir.',
          options: [
            'hemûyan veşart',
            'tenê da hevalên xwe yên nêzîk',
            'bîr kir ku ya rast parvekirine',
            'da tu kesî'
          ],
          correct: 2,
          explanation: 'Adalet, parvekirina ku hemû kes tê de cih digire wekhev be hewce dike.'
        },
        {
          title: 'Çîroka Berpirsiyariyê',
          text: 'Ayşe gava hat malê, li şûna ku xebatên xwe bike, xwest televîzyonê temaşe bike. Lê _____ ji ber ku berpirsiyariyên xwe dizanî.',
          options: [
            'berdewam kir ku televîzyonê temaşe bike',
            'xebatên xwe ji bîr kir',
            'biryar da ku pêşî xebatên xwe bike',
            'da sibê'
          ],
          correct: 2,
          explanation: 'Berpirsiyarî, erkên xwe bê asteng bicîh anîne hewce dike.'
        }
      ]
    },
    ckb: {
      title: '📚 تەواوکردنی چیرۆک',
      subtitle: 'چیرۆکەکان دەربارەی خەسڵەتەکان تەواو بکە!',
      backButton: 'گەڕانەوە بۆ یارییەکان',
      resetButton: '🔄 لەسەرەتاوە دەست پێبکەوە',
      nextButton: 'چیرۆکی داهاتوو',
      completeButton: 'چیرۆکەکە تەواو بکە',
      score: 'نمرە',
      story: 'چیرۆک',
      of: 'لە',
      congratulations: '🎉 پیرۆزبایی!',
      completionMessage: 'هەموو چیرۆکەکانت تەواوکرد!',
      finalScore: 'نمرەی کۆتایی',
      stories: [
        {
          title: 'چیرۆکی ڕێز',
          text: 'لە کاتی ڕۆیشتن لە کۆڕیدۆری قوتابخانە، مامۆستایەکی پیر بەلایدا تێپەڕی. عەلی _____ و سڵاوی لە مامۆستاکەی کرد. مامۆستاکەش بە پێکەنینەوە وەڵامی دایەوە.',
          options: [
            'بە خێرایی هەڵات',
            'وەستا و بە ڕێزەوە کڕنۆشی برد',
            'گرنگی پێنەدا',
            'بە دەنگی بەرز هاواری کرد'
          ],
          correct: 1,
          explanation: 'ڕێز، لەگەڵ گەورەکان و مامۆستاکانماندا هەڵسوکەوتی نازداری دەوێت.'
        },
        {
          title: 'چیرۆکی خۆشەویستی',
          text: 'ئەلیف لە کاتی یاری لە پارکدا بینی کە باڵندەیەکی بچووک بریندار بووە. بە دڵی پڕ لە خۆشەویستی _____ و باڵندەکەی بردە شوێنێکی سەلامەت.',
          options: [
            'باڵندەکەی پشتگوێ خست',
            'بەردی هاویشتە باڵندەکە',
            'بە وریاییەوە باڵندەکەی خستە باوەشی',
            'گاڵتەی بە باڵندەکە کرد'
          ],
          correct: 2,
          explanation: 'خۆشەویستی، دڵسۆزی لەگەڵ گیانلەبەراندا و یارمەتیدانیان دەوێت.'
        },
        {
          title: 'چیرۆکی دادپەروەری',
          text: 'لە کاتی دابەشکردنی یاریکردن لە پۆلدا، مەحمەد ویستی هەموو یارییەکان بۆ خۆی بگرێت. بەڵام _____ و یارییەکانی بە دادپەروەری لەگەڵ هاوڕێکانی دابەش کرد.',
          options: [
            'هەموویی شاردەوە',
            'تەنها دایە هاوڕێ نزیکەکانی',
            'بیری لەوە کردەوە دروستە دابەشیان بکات',
            'نەیدا بە کەس'
          ],
          correct: 2,
          explanation: 'دادپەروەری، دابەشکردن بە شێوەیەک کە هەرکەس بەشی پێ بگات.'
        },
        {
          title: 'چیرۆکی بەرپرسیارێتی',
          text: 'عایشە کاتێک هاتەوە ماڵ، لەبری ئەوەی ئەرکەکانی بکات، ویستی تەلەفیزیۆن تەماشا بکات. بەڵام _____ چونکە بەرپرسیارێتیەکانی دەزانی.',
          options: [
            'بەردەوام بوو لە تەماشاکردنی تەلەفیزیۆن',
            'ئەرکەکانی لەبیر کرد',
            'بڕیاری دا یەکەم جار ئەرکەکانی بکات',
            'دایخستە سبەینێ'
          ],
          correct: 2,
          explanation: 'بەرپرسیارێتی، ئەرکەکانمان بەبێ کێشە ئەنجام بدەین.'
        }
      ]
    },
    en: {
      title: '📚 Story Completion',
      subtitle: 'Complete stories about values!',
      backButton: 'Back to Games',
      resetButton: '🔄 Start Again',
      nextButton: 'Next Story',
      completeButton: 'Complete Story',
      score: 'Score',
      story: 'Story',
      of: 'of',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You completed all stories!',
      finalScore: 'Your Final Score',
      stories: [
        {
          title: 'Respect Story',
          text: 'While walking in the school corridor, an elderly teacher passed by. Ali _____ and greeted his teacher. The teacher also smiled and responded.',
          options: [
            'quickly ran away',
            'stopped and bowed respectfully',
            'ignored completely',
            'shouted loudly'
          ],
          correct: 1,
          explanation: 'Respect requires being polite to our elders and teachers.'
        },
        {
          title: 'Love Story',
          text: 'While playing in the park, Elif saw a small bird was injured. With her loving heart, she _____ and took the bird to a safe place.',
          options: [
            'ignored the bird',
            'threw stones at the bird',
            'carefully took the bird in her arms',
            'made fun of the bird'
          ],
          correct: 2,
          explanation: 'Love requires being compassionate towards living beings and helping them.'
        },
        {
          title: 'Justice Story',
          text: 'When toys were being distributed in class, Mehmet wanted to take all the toys for himself. However, he _____ and shared the toys fairly with his friends.',
          options: [
            'hid them all',
            'only gave to close friends',
            'thought the right thing was to share',
            'gave to no one'
          ],
          correct: 2,
          explanation: 'Justice requires sharing to be equal for everyone.'
        },
        {
          title: 'Responsibility Story',
          text: 'When Ayşe came home, she wanted to watch TV instead of doing her homework. However, she _____ because she knew her responsibilities.',
          options: [
            'continued watching TV',
            'forgot her homework',
            'decided to do her homework first',
            'postponed it until tomorrow'
          ],
          correct: 2,
          explanation: 'Responsibility requires fulfilling our duties without delay.'
        }
      ]
    }
  } as const;

  const handleOptionSelect = (storyIndex: number, optionIndex: number) => {
    setSelectedOptions({
      ...selectedOptions,
      [storyIndex]: optionIndex
    });
  };

  const handleCompleteStory = () => {
    const selectedOption = selectedOptions[currentStory];
    if (selectedOption === undefined) return;

    const isCorrect = selectedOption === gameData[currentLang].stories[currentStory].correct;
    if (isCorrect) {
      setScore(score + 100);
    }

    setShowResult(true);
  };

  const handleNextStory = () => {
    if (currentStory < gameData[currentLang].stories.length - 1) {
      setCurrentStory(currentStory + 1);
      setShowResult(false);
    } else {
      setGameComplete(true);
    }
  };

  const resetGame = () => {
    setCurrentStory(0);
    setSelectedOptions({});
    setShowResult(false);
    setScore(0);
    setGameComplete(false);
  };

  const currentStoryData = gameData[currentLang].stories[currentStory];
  const selectedOption = selectedOptions[currentStory];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={`book-${index}`}
            className={`absolute animate-float-book-${(index % 4) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-book-open-fill text-6xl text-green-400"></i>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-r from-green-600 to-blue-600 text-white p-6">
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
                  {gameData[currentLang].story} {currentStory + 1} {gameData[currentLang].of} {gameData[currentLang].stories.length}
                </p>
              </div>
            </div>

            {/* Story */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-3xl p-8 mb-8 shadow-2xl">
                <h2 className="text-2xl font-bold mb-4 font-pacifico text-center">
                  {currentStoryData.title}
                </h2>
                <p className="text-xl leading-relaxed text-center">
                  {currentStoryData.text}
                </p>
              </div>

              {/* Options */}
              <div className="grid gap-4 mb-8">
                {currentStoryData.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(currentStory, index)}
                    disabled={showResult}
                    className={`
                      p-6 rounded-2xl text-lg font-medium transition-all duration-300 text-left
                      ${selectedOption === index
                        ? showResult
                          ? index === currentStoryData.correct
                            ? 'bg-green-500 text-white transform scale-105'
                            : 'bg-red-500 text-white transform scale-105'
                          : 'bg-green-500 text-white transform scale-105 shadow-lg'
                        : showResult && index === currentStoryData.correct
                          ? 'bg-green-500 text-white transform scale-105'
                          : 'bg-white/80 backdrop-blur-sm text-gray-800 hover:bg-green-100 hover:scale-102'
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

              {/* Complete Button */}
              {selectedOption !== undefined && !showResult && (
                <div className="text-center mb-8">
                  <button
                    onClick={handleCompleteStory}
                    className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap shadow-lg"
                  >
                    {gameData[currentLang].completeButton}
                    <i className="ri-check-fill ml-2"></i>
                  </button>
                </div>
              )}

              {/* Result */}
              {showResult && (
                <div className="text-center mb-8">
                  <div
                    className={`inline-block p-6 rounded-2xl mb-4 ${
                      selectedOption === currentStoryData.correct
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    <div className="text-2xl font-bold mb-2">
                      {selectedOption === currentStoryData.correct
                        ? '✅ Doğru Seçim!'
                        : '❌ Yanlış Seçim'}
                    </div>
                    <p className="text-lg">
                      {currentStoryData.explanation}
                    </p>
                  </div>

                  <button
                    onClick={handleNextStory}
                    className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap"
                  >
                    {currentStory === gameData[currentLang].stories.length - 1
                      ? 'Bitir'
                      : gameData[currentLang].nextButton}
                    <i className="ri-arrow-right-fill ml-2"></i>
                  </button>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `=${((currentStory + (showResult ? 1 : 0)) /
                      gameData[currentLang].stories.length) *
                      100}%`
                  }}
                ></div>
              </div>
              <p className="text-center mt-2 text-gray-600 font-medium">
                {showResult ? currentStory + 1 : currentStory} /{' '}
                {gameData[currentLang].stories.length} tamamlandı
              </p>
            </div>
          </>
        ) : (
          /* Game Complete */
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <div className="text-6xl mb-4">📖</div>
              <h2 className="text-3xl font-bold text-green-800 mb-4 font-pacifico">
                {gameData[currentLang].congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {gameData[currentLang].completionMessage}
              </p>
              <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl p-4 mb-6">
                <p className="text-xl font-bold">
                  {gameData[currentLang].finalScore}: {score}
                </p>
              </div>
              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
              >
                {gameData[currentLang].resetButton}
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-book-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-book-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-book-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-book-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }

        .animate-float-book-1 { animation: float-book-1 4s ease-in-out infinite; }
        .animate-float-book-2 { animation: float-book-2 5s ease-in-out infinite; }
        .animate-float-book-3 { animation: float-book-3 3.5s ease-in-out infinite; }
        .animate-float-book-4 { animation: float-book-4 4.5s ease-in-out infinite; }

        .hover\:scale-102:hover { transform: scale(1.02); }
      `}</style>
    </div>
  );
}
