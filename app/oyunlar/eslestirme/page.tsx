
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function EslestirmePage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [selectedDescription, setSelectedDescription] = useState<string | null>(null);
  const [matches, setMatches] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const handleLanguageChange = (newLang: string) => {
    setCurrentLang(newLang);
    localStorage.setItem('selectedLanguage', newLang);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
  }, []);

  const gameData = {
    tr: {
      title: '🧩 Değer Eşleştirme Oyunu',
      subtitle: 'Değerleri doğru açıklamalarıyla eşleştir!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeniden Başla',
      score: 'Puan',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Tüm değerleri doğru eşleştirdin!',
      finalScore: 'Final Puanın',
      wrongMessage: '❌ Yanlış eşleştirme! Tekrar dene.',
      correctMessage: '✅ Doğru! Harika gidiyorsun!',
      instruction: 'Sol taraftan bir değer, sağ taraftan uygun açıklamayı seç',
      values: [
        { id: 'saygi', name: 'Saygı', color: 'from-purple-500 to-purple-700' },
        { id: 'sevgi', name: 'Sevgi', color: 'from-pink-500 to-pink-700' },
        { id: 'adalet', name: 'Adalet', color: 'from-orange-500 to-orange-700' },
        { id: 'sorumluluk', name: 'Sorumluluk', color: 'from-green-500 to-green-700' },
        { id: 'guven', name: 'Güven', color: 'from-teal-500 to-teal-700' },
        { id: 'vatandaslik', name: 'Vatandaşlık', color: 'from-blue-500 to-blue-700' }
      ],
      descriptions: [
        { id: 'adalet', text: 'Herkesi eşit görmek ve adil davranmak', color: 'from-orange-100 to-orange-200' },
        { id: 'vatandaslik', text: 'Topluma katkı sağlamak ve iyi bir vatandaş olmak', color: 'from-blue-100 to-blue-200' },
        { id: 'saygi', text: 'Herkese değer vermek ve onları oldukları gibi kabul etmek', color: 'from-purple-100 to-purple-200' },
        { id: 'guven', text: 'Sözümüzü tutmak ve güvenilir davranmak', color: 'from-teal-100 to-teal-200' },
        { id: 'sorumluluk', text: 'Görevlerimizi yerine getirmek ve sorumluluklarımızı almak', color: 'from-green-100 to-green-200' },
        { id: 'sevgi', text: 'Kalbimizdeki sevgiyi herkesle paylaşmak ve empati yapmak', color: 'from-pink-100 to-pink-200' }
      ]
    },
    ku: {
      title: '🧩 Lîstika Erdeman Hevgirtî',
      subtitle: 'Erdeman bi şîrovekirinên xwe yên rast hev bigirin!',
      backButton: 'Vegere Lîstikan',
      resetButton: '🔄 Ji Nû ve Dest Pê Bike',
      score: 'Puan',
      congratulations: '🎉 Pîrozbahî!',
      completionMessage: 'Te hemû erdeman bi rast hev girt!',
      finalScore: 'Puana Te ya Dawî',
      wrongMessage: '❌ Hevgirtina şaş! Dîsa biceribîne.',
      correctMessage: '✅ Rast! Baş diçî!',
      instruction: 'Ji aliyê çepê erdemek, ji aliyê rastê şîrovekirina guncan hilbijêre',
      values: [
        { id: 'saygi', name: 'Rêz', color: 'from-purple-500 to-purple-700' },
        { id: 'sevgi', name: 'Evîn', color: 'from-pink-500 to-pink-700' },
        { id: 'adalet', name: 'Adalet', color: 'from-orange-500 to-orange-700' },
        { id: 'sorumluluk', name: 'Berpirsiyarî', color: 'from-green-500 to-green-700' },
        { id: 'guven', name: 'Bawer', color: 'from-teal-500 to-teal-700' },
        { id: 'vatandaslik', name: 'Welatî', color: 'from-blue-500 to-blue-700' }
      ],
      descriptions: [
        { id: 'guven', text: 'Peyva xwe paşt kirin û bi bawer tevgerin', color: 'from-teal-100 to-teal-200' },
        { id: 'saygi', text: 'Ji hemû kesî re qîmet dan û wan wek ku ne pejirandin', color: 'from-purple-100 to-purple-200' },
        { id: 'vatandaslik', text: 'Beşdarî civakê kirin û welatiyekî baş bûn', color: 'from-blue-100 to-blue-200' },
        { id: 'sevgi', text: 'Evîna ku di dilê me de ye bi hemû kesî re parve kirin û empathî kirin', color: 'from-pink-100 to-pink-200' },
        { id: 'adalet', text: 'Hemû kes wekhev dîtin û bi adaletî tevgerin', color: 'from-orange-100 to-orange-200' },
        { id: 'sorumluluk', text: 'Erkên xwe bicîh anîn û berpirsiyariyên xwe stendin', color: 'from-green-100 to-green-200' }
      ]
    },
    ckb: {
      title: '🧩 یاریی هاوبەندی خەسڵەتەکان',
      subtitle: 'خەسڵەتەکان بە ڕوونکردنەوە دروستەکانیان بگرە!',
      backButton: 'گەڕانەوە بۆ یارییەکان',
      resetButton: '🔄 لەسەرەتاوە دەست پێبکەوە',
      score: 'نمرە',
      congratulations: '🎉 پیرۆزبایی!',
      completionMessage: 'هەموو خەسڵەتەکانت بە دروستی گرت!',
      finalScore: 'نمرەی کۆتایی',
      wrongMessage: '❌ هاوبەندی هەڵە! دووبارە تاقی بکەوە.',
      correctMessage: '✅ دروستە! زۆر باشی!',
      instruction: 'لە لای چەپەوە خەسڵەتێک، لە لای ڕاستەوە ڕوونکردنەوەی گونجاو هەڵبژێرە',
      values: [
        { id: 'saygi', name: 'ڕێز', color: 'from-purple-500 to-purple-700' },
        { id: 'sevgi', name: 'خۆشەویستی', color: 'from-pink-500 to-pink-700' },
        { id: 'adalet', name: 'دادپەروەری', color: 'from-orange-500 to-orange-700' },
        { id: 'sorumluluk', name: 'بەرپرسیارێتی', color: 'from-green-500 to-green-700' },
        { id: 'guven', name: 'متمانە', color: 'from-teal-500 to-teal-700' },
        { id: 'vatandaslik', name: 'هاوڵاتیایەتی', color: 'from-blue-500 to-blue-700' }
      ],
      descriptions: [
        { id: 'sevgi', text: 'خۆشەویستی دڵمان لەگەڵ هەموان هاوبەش کردن و هاوسۆزی کردن', color: 'from-pink-100 to-pink-200' },
        { id: 'sorumluluk', text: 'ئەرکەکانمان جێبەجێ کردن و بەرپرسیارێتیمان هەڵگرتن', color: 'from-green-100 to-green-200' },
        { id: 'vatandaslik', text: 'بەشداری کۆمەڵگا کردن و هاوڵاتییەکی باش بوون', color: 'from-blue-100 to-blue-200' },
        { id: 'adalet', text: 'هەموو کەس بە یەکسان بینین و بە عدالەت هەڵسوکەوت کردن', color: 'from-orange-100 to-orange-200' },
        { id: 'saygi', text: 'نرخدان بە هەموو کەس و وەک خۆیان وەریانگرتن', color: 'from-purple-100 to-purple-200' },
        { id: 'guven', text: 'بەڵێنەکانمان پاراستن و متمانەپێکراو هەڵسوکەوت کردن', color: 'from-teal-100 to-teal-200' }
      ]
    },
    en: {
      title: '🧩 Value Matching Game',
      subtitle: 'Match values with their correct explanations!',
      backButton: 'Back to Games',
      resetButton: '🔄 Start Again',
      score: 'Score',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You matched all values correctly!',
      finalScore: 'Your Final Score',
      wrongMessage: '❌ Wrong match! Try again.',
      correctMessage: '✅ Correct! Great job!',
      instruction: 'Select a value from the left, then its matching description from the right',
      values: [
        { id: 'saygi', name: 'Respect', color: 'from-purple-500 to-purple-700' },
        { id: 'sevgi', name: 'Love', color: 'from-pink-500 to-pink-700' },
        { id: 'adalet', name: 'Justice', color: 'from-orange-500 to-orange-700' },
        { id: 'sorumluluk', name: 'Responsibility', color: 'from-green-500 to-green-700' },
        { id: 'guven', name: 'Trust', color: 'from-teal-500 to-teal-700' },
        { id: 'vatandaslik', name: 'Citizenship', color: 'from-blue-500 to-blue-700' }
      ],
      descriptions: [
        { id: 'vatandaslik', text: 'Contributing to society and being a good citizen', color: 'from-blue-100 to-blue-200' },
        { id: 'saygi', text: 'Valuing everyone and accepting them as they are', color: 'from-purple-100 to-purple-200' },
        { id: 'guven', text: 'Keeping our word and acting trustworthy', color: 'from-teal-100 to-teal-200' },
        { id: 'adalet', text: 'Seeing everyone equally and acting fairly', color: 'from-orange-100 to-orange-200' },
        { id: 'sevgi', text: 'Sharing the love in our hearts with everyone and empathizing', color: 'from-pink-100 to-pink-200' },
        { id: 'sorumluluk', text: 'Fulfilling our duties and taking our responsibilities', color: 'from-green-100 to-green-200' }
      ]
    }
  };

  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const handleValueClick = (valueId: string) => {
    if (matches.includes(valueId)) return;
    setSelectedValue(valueId);
    setSelectedDescription(null);
  };

  const handleDescriptionClick = (descriptionId: string) => {
    if (matches.includes(descriptionId)) return;
    setSelectedDescription(descriptionId);
  };

  const checkMatch = () => {
    if (!selectedValue || !selectedDescription) return;

    if (selectedValue === selectedDescription) {
      setMatches([...matches, selectedValue]);
      setScore(score + 100);
      setFeedback(gameData[currentLang].correctMessage);
      setShowFeedback(true);
      
      if (matches.length + 1 === gameData[currentLang].values.length) {
        setGameComplete(true);
      }
    } else {
      setWrongAttempts(wrongAttempts + 1);
      setScore(Math.max(0, score - 25));
      setFeedback(gameData[currentLang].wrongMessage);
      setShowFeedback(true);
    }

    setSelectedValue(null);
    setSelectedDescription(null);
    
    setTimeout(() => {
      setShowFeedback(false);
      setFeedback('');
    }, 2000);
  };

  useEffect(() => {
    if (selectedValue && selectedDescription) {
      checkMatch();
    }
  }, [selectedValue, selectedDescription]);

  const resetGame = () => {
    setMatches([]);
    setScore(0);
    setGameComplete(false);
    setWrongAttempts(0);
    setSelectedValue(null);
    setSelectedDescription(null);
    setFeedback('');
    setShowFeedback(false);
  };

  const availableValues = gameData[currentLang].values.filter(v => !matches.includes(v.id));
  const availableDescriptions = gameData[currentLang].descriptions.filter(d => !matches.includes(d.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={`puzzle-piece-${index}`}
            className={`absolute animate-float-puzzle-${(index % 6) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-puzzle-fill text-6xl text-purple-400"></i>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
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
        {/* Instruction */}
        <div className="text-center mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
            <p className="text-gray-700 font-medium text-lg">
              {gameData[currentLang].instruction}
            </p>
          </div>
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-bounce">
            <div className="bg-white rounded-2xl p-6 shadow-2xl border-4 border-purple-200">
              <p className="text-2xl font-bold text-center">{feedback}</p>
            </div>
          </div>
        )}

        {/* Game Complete Modal */}
        {gameComplete && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-4 animate-bounce">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-purple-800 mb-4 font-pacifico">
                {gameData[currentLang].congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {gameData[currentLang].completionMessage}
              </p>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 mb-6">
                <p className="text-xl font-bold">
                  {gameData[currentLang].finalScore}: {score}
                </p>
              </div>
              <button 
                onClick={resetGame}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
              >
                {gameData[currentLang].resetButton}
              </button>
            </div>
          </div>
        )}

        {/* Game Board */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Values Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-purple-800 text-center mb-6 font-pacifico">
              Değerler
            </h3>
            {availableValues.map((value, index) => (
              <div
                key={value.id}
                onClick={() => handleValueClick(value.id)}
                className={`
                  bg-gradient-to-r ${value.color} text-white rounded-2xl p-6 cursor-pointer 
                  transform hover:scale-105 transition-all duration-300 shadow-lg
                  ${selectedValue === value.id ? 'ring-4 ring-yellow-400 scale-105' : ''}
                  ${matches.includes(value.id) ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold font-pacifico">{value.name}</div>
                  {selectedValue === value.id && (
                    <div className="mt-2 animate-bounce">
                      <i className="ri-arrow-right-fill text-2xl"></i>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Descriptions Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-purple-800 text-center mb-6 font-pacifico">
              Açıklamalar
            </h3>
            {availableDescriptions.map((desc, index) => (
              <div
                key={desc.id}
                onClick={() => handleDescriptionClick(desc.id)}
                className={`
                  bg-gradient-to-r ${desc.color} border-2 border-gray-200 rounded-2xl p-6 cursor-pointer 
                  transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl
                  ${selectedDescription === desc.id ? 'ring-4 ring-yellow-400 scale-105' : ''}
                  ${matches.includes(desc.id) ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <p className="text-gray-800 font-medium leading-relaxed">{desc.text}</p>
                  {selectedDescription === desc.id && (
                    <div className="mt-2 animate-bounce">
                      <i className="ri-arrow-left-fill text-2xl text-purple-600"></i>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(matches.length / gameData[currentLang].values.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600 font-medium">
            {matches.length} / {gameData[currentLang].values.length} tamamlandı
          </p>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-puzzle-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-puzzle-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-puzzle-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-puzzle-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }
        @keyframes float-puzzle-5 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-22px) rotate(15deg); }
        }
        @keyframes float-puzzle-6 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-10deg); }
        }

        .animate-float-puzzle-1 { animation: float-puzzle-1 4s ease-in-out infinite; }
        .animate-float-puzzle-2 { animation: float-puzzle-2 5s ease-in-out infinite; }
        .animate-float-puzzle-3 { animation: float-puzzle-3 3.5s ease-in-out infinite; }
        .animate-float-puzzle-4 { animation: float-puzzle-4 4.5s ease-in-out infinite; }
        .animate-float-puzzle-5 { animation: float-puzzle-5 5.5s ease-in-out infinite; }
        .animate-float-puzzle-6 { animation: float-puzzle-6 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
