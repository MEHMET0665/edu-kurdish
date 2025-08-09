
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HafizaPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [cards, setCards] = useState<{id: number, value: string, icon: string, color: string, isFlipped: boolean, isMatched: boolean}[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);

  const gameData = {
    tr: {
      title: '🧠 Hafıza Oyunu',
      subtitle: 'Değer kartlarını hafızanda tut ve eşleştir!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeniden Başla',
      nextLevelButton: '⬆️ Sonraki Seviye',
      startButton: '🎯 Oyunu Başlat',
      score: 'Puan',
      level: 'Seviye',
      moves: 'Hamle',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Bu seviyeyi tamamladın!',
      finalScore: 'Final Puanın',
      instruction: 'Kartları çevir ve aynı değerleri eşleştir!',
      matchedCards: 'kart eşleştirildi',
      completedInMoves: 'hamlede tamamlandı',
      allLevels: [
        {
          count: 3,
          values: [
            { value: 'saygi', name: 'Saygı', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Sevgi', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Adalet', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' }
          ]
        },
        {
          count: 4,
          values: [
            { value: 'saygi', name: 'Saygı', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Sevgi', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Adalet', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'guven', name: 'Güven', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' }
          ]
        },
        {
          count: 6,
          values: [
            { value: 'saygi', name: 'Saygı', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Sevgi', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Adalet', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'sorumluluk', name: 'Sorumluluk', icon: 'ri-hand-heart-fill', color: 'from-green-500 to-green-700' },
            { value: 'guven', name: 'Güven', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' },
            { value: 'vatandaslik', name: 'Vatandaşlık', icon: 'ri-community-fill', color: 'from-blue-500 to-blue-700' }
          ]
        },
        {
          count: 8,
          values: [
            { value: 'saygi', name: 'Saygı', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Sevgi', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Adalet', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'sorumluluk', name: 'Sorumluluk', icon: 'ri-hand-heart-fill', color: 'from-green-500 to-green-700' },
            { value: 'guven', name: 'Güven', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' },
            { value: 'vatandaslik', name: 'Vatandaşlık', icon: 'ri-community-fill', color: 'from-blue-500 to-blue-700' },
            { value: 'dürustluk', name: 'Dürüstlük', icon: 'ri-eye-fill', color: 'from-indigo-500 to-indigo-700' },
            { value: 'sabir', name: 'Sabır', icon: 'ri-time-fill', color: 'from-yellow-500 to-yellow-700' }
          ]
        }
      ]
    },
    en: {
      title: '🧠 Memory Game',
      subtitle: 'Keep value cards in memory and match them!',
      backButton: 'Back to Games',
      resetButton: '🔄 Start Again',
      nextLevelButton: '⬆️ Next Level',
      startButton: '🎯 Start Game',
      score: 'Score',
      level: 'Level',
      moves: 'Moves',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You completed this level!',
      finalScore: 'Your Final Score',
      instruction: 'Flip cards and match the same values!',
      matchedCards: 'cards matched',
      completedInMoves: 'completed in moves',
      allLevels: [
        {
          count: 3,
          values: [
            { value: 'saygi', name: 'Respect', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Love', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Justice', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' }
          ]
        },
        {
          count: 4,
          values: [
            { value: 'saygi', name: 'Respect', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Love', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Justice', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'guven', name: 'Trust', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' }
          ]
        },
        {
          count: 6,
          values: [
            { value: 'saygi', name: 'Respect', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Love', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Justice', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'sorumluluk', name: 'Responsibility', icon: 'ri-hand-heart-fill', color: 'from-green-500 to-green-700' },
            { value: 'guven', name: 'Trust', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' },
            { value: 'vatandaslik', name: 'Citizenship', icon: 'ri-community-fill', color: 'from-blue-500 to-blue-700' }
          ]
        },
        {
          count: 8,
          values: [
            { value: 'saygi', name: 'Respect', icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700' },
            { value: 'sevgi', name: 'Love', icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700' },
            { value: 'adalet', name: 'Justice', icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700' },
            { value: 'sorumluluk', name: 'Responsibility', icon: 'ri-hand-heart-fill', color: 'from-green-500 to-green-700' },
            { value: 'guven', name: 'Trust', icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700' },
            { value: 'vatandaslik', name: 'Citizenship', icon: 'ri-community-fill', color: 'from-blue-500 to-blue-700' },
            { value: 'dürustluk', name: 'Honesty', icon: 'ri-eye-fill', color: 'from-indigo-500 to-indigo-700' },
            { value: 'sabir', name: 'Patience', icon: 'ri-time-fill', color: 'from-yellow-500 to-yellow-700' }
          ]
        }
      ]
    }
  } as const;

  useEffect(() => {
    setIsClient(true);
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
    initializeGame();
  }, []);

  const getCurrentLangData = () => {
    return gameData[currentLang as keyof typeof gameData] || gameData.tr;
  };

  const initializeGame = () => {
    const langData = getCurrentLangData();
    const levelData = langData.allLevels[currentLevel - 1];
    const values = levelData.values.slice(0, levelData.count);
    const cardPairs: {id: number, value: string, icon: string, color: string, isFlipped: boolean, isMatched: boolean}[] = [];

    values.forEach((value, index) => {
      cardPairs.push({
        id: cardPairs.length,
        value: value.value,
        icon: value.icon,
        color: value.color,
        isFlipped: false,
        isMatched: false
      });
      cardPairs.push({
        id: cardPairs.length,
        value: value.value,
        icon: value.icon,
        color: value.color,
        isFlipped: false,
        isMatched: false
      });
    });

    const shuffledCards = cardPairs.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setGameComplete(false);
    setGameStarted(false);
  };

  const handleCardClick = (cardIndex: number) => {
    if (!gameStarted) return;
    if (flippedCards.length >= 2) return;
    if (flippedCards.includes(cardIndex)) return;
    if (cards[cardIndex]?.isMatched) return;

    const newFlippedCards = [...flippedCards, cardIndex];
    setFlippedCards(newFlippedCards);

    const newCards = [...cards];
    newCards[cardIndex] = { ...newCards[cardIndex], isFlipped: true };
    setCards(newCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstIndex, secondIndex] = newFlippedCards;
      const firstCard = newCards[firstIndex];
      const secondCard = newCards[secondIndex];

      if (firstCard?.value === secondCard?.value) {
        setScore(score + 100 * currentLevel);
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map((card, index) =>
              index === firstIndex || index === secondIndex
                ? { ...card, isMatched: true }
                : card
            )
          );
          setFlippedCards([]);
          const updatedCards = [...newCards];
          updatedCards[firstIndex] = { ...updatedCards[firstIndex], isMatched: true };
          updatedCards[secondIndex] = { ...updatedCards[secondIndex], isMatched: true };

          const matchedCount = updatedCards.filter(card => card.isMatched).length;

          if (matchedCount === updatedCards.length) {
            setTimeout(() => setGameComplete(true), 500);
          }
        }, 1000);
      } else {
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map((card, index) =>
              index === firstIndex || index === secondIndex
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const startGame = () => {
    setGameStarted(true);
  };

  const resetGame = () => {
    setScore(0);
    setCurrentLevel(1);
    initializeGame();
  };

  const nextLevel = () => {
    const langData = getCurrentLangData();
    if (currentLevel < langData.allLevels.length) {
      setCurrentLevel(currentLevel + 1);
      initializeGame();
    } else {
      resetGame();
    }
  };

  const getValueName = (value: string) => {
    const langData = getCurrentLangData();
    const levelData = langData.allLevels[currentLevel - 1];
    return levelData.values.find(v => v.value === value)?.name || value;
  };

  if (!isClient) {
    return null;
  }

  const langData = getCurrentLangData();
  const levelData = langData.allLevels[currentLevel - 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`brain-${index}`}
            className={`absolute animate-float-memory-${(index % 4) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-brain-fill text-6xl text-teal-400"></i>
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-gradient-to-r from-teal-600 to-blue-600 text-white p-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link href={`/oyunlar?lang=${currentLang}`}>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full px-6 py-3 font-bold transition-all duration-300 whitespace-nowrap">
              <i className="ri-arrow-left-fill mr-2"></i>
              {langData.backButton}
            </button>
          </Link>

          <div className="text-center">
            <h1 className="text-3xl font-bold font-pacifico">{langData.title}</h1>
            <p className="text-white/90 mt-2">{langData.subtitle}</p>
            <p className="text-white/80 mt-1">{langData.level}: {currentLevel}/{langData.allLevels.length}</p>
          </div>

          <div className="text-right">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-2">
              <span className="font-bold">{langData.score}: {score}</span>
              <span className="ml-4 font-bold">{langData.moves}: {moves}</span>
            </div>
            <button 
              onClick={resetGame}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full px-4 py-2 font-bold transition-all duration-300 whitespace-nowrap text-sm"
            >
              {langData.resetButton}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {!gameStarted && !gameComplete && (
          <div className="text-center mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-md mx-auto">
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{langData.instruction}</h2>
              <p className="text-gray-600 mb-4">{levelData.count} farklı değer kartını eşleştirin!</p>
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap shadow-lg"
              >
                {langData.startButton}
              </button>
            </div>
          </div>
        )}

        {gameStarted && !gameComplete && (
          <div className="max-w-4xl mx-auto">
            <div 
              className="grid gap-4 mb-8 justify-center"
              style={{
                gridTemplateColumns: `repeat(${Math.min(6, Math.ceil(Math.sqrt(cards.length)))}, minmax(0, 1fr))`
              }}
            >
              {cards.map((card, index) => (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(index)}
                  className="aspect-square cursor-pointer perspective-1000 w-20 h-20 md:w-24 md:h-24"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-700
                    ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}
                    ${card.isMatched ? 'animate-pulse' : ''}
                  `}>
                    <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-gray-400 to-gray-600 rounded-2xl shadow-lg flex items-center justify-center">
                      <i className="ri-question-mark text-2xl md:text-4xl text-white"></i>
                    </div>

                    <div className={`absolute inset-0 backface-hidden rotate-y-180 
                      bg-gradient-to-br ${card.color} rounded-2xl shadow-lg 
                      flex flex-col items-center justify-center text-white p-2
                      ${card.isMatched ? 'ring-4 ring-yellow-400' : ''}
                    `}>
                      <i className={`${card.icon} text-xl md:text-3xl mb-1`}></i>
                      <span className="text-xs md:text-sm font-bold text-center leading-tight">
                        {getValueName(card.value)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(cards.filter(card => card.isMatched).length / cards.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-center mt-2 text-gray-600 font-medium">
                {cards.filter(card => card.isMatched).length} / {cards.length} {langData.matchedCards}
              </p>
            </div>
          </div>
        )}

        {gameComplete && (
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl animate-bounce">
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-3xl font-bold text-teal-800 mb-4 font-pacifico">
                {langData.congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {langData.completionMessage}
              </p>
              <div className="bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-2xl p-4 mb-6">
                <p className="text-xl font-bold">
                  {langData.finalScore}: {score}
                </p>
                <p className="text-sm mt-1">
                  {langData.level}: {currentLevel} | {moves} {langData.completedInMoves}
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                {currentLevel < langData.allLevels.length && (
                  <button
                    onClick={nextLevel}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
                  >
                    {langData.nextLevelButton}
                  </button>
                )}
                <button 
                  onClick={resetGame}
                  className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-6 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
                >
                  {langData.resetButton}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-memory-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-memory-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-memory-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-memory-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }

        .animate-float-memory-1 { animation: float-memory-1 4s ease-in-out infinite; }
        .animate-float-memory-2 { animation: float-memory-2 5s ease-in-out infinite; }
        .animate-float-memory-3 { animation: float-memory-3 3.5s ease-in-out infinite; }
        .animate-float-memory-4 { animation: float-memory-4 4.5s ease-in-out infinite; }
        
        .perspective-1000 { perspective: 1000px; }
        .transform-style-preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
}
