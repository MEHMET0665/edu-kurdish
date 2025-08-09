
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BulmacaPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [selectedWord, setSelectedWord] = useState('');
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [selectedCells, setSelectedCells] = useState<{row: number, col: number}[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentGrid, setCurrentGrid] = useState<string[][]>([]);
  const [currentWords, setCurrentWords] = useState<string[]>([]);
  const [currentPositions, setCurrentPositions] = useState<{[key: string]: {row: number, col: number}[]}>({});

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
    generateNewPuzzle();
  }, []);

  const gameData = {
    tr: {
      title: '🔤 Değerler Bulmacası',
      subtitle: 'Harflerden değerleri bul ve oluştur!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeni Bulmaca',
      nextLevelButton: '⬆️ Sonraki Seviye',
      score: 'Puan',
      level: 'Seviye',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Bu seviyeyi tamamladın!',
      finalScore: 'Final Puanın',
      instruction: 'Kelimeleri bulmak için doğru harfleri sırayla tıklayın!',
      wordsToFind: 'Bulunacak Kelimeler:',
      progress: 'İlerleme',
      completed: 'tamamlandı',
      currentSelection: 'Mevcut',
      clearSelection: 'Seçimi Temizle',
      wordsFound: 'kelime bulundu',
      allLevels: [
        {
          words: ['SAYGI', 'SEVGI', 'ADALET'],
          size: 8
        },
        {
          words: ['GÜVEN', 'SORUMLULUK', 'VATANDASLIK'],
          size: 10
        },
        {
          words: ['SAYGI', 'SEVGI', 'ADALET', 'GÜVEN'],
          size: 12
        },
        {
          words: ['DOĞRULUK', 'SABİR', 'MERHAMETLİ'],
          size: 14
        },
        {
          words: ['SAYGI', 'SEVGI', 'ADALET', 'GÜVEN', 'SORUMLULUK', 'VATANDASLIK'],
          size: 16
        }
      ]
    },
    ku: {
      title: '🔤 Erdeman Bulmaca',
      subtitle: 'Ji tîpan erdeman bibîne û çê bike!',
      backButton: 'Vegere Lîstikan',
      resetButton: '🔄 Bulmacaya Nû',
      nextLevelButton: '⬆️ Asta Piştre',
      score: 'Puan',
      level: 'Ast',
      congratulations: '🎉 Pîrozbahî!',
      completionMessage: 'Tu vê astê qedand!',
      finalScore: 'Puana Te ya Dawî',
      instruction: 'Ji bo dîtina peyvên, rast tîpan bi rêz bitikîne!',
      wordsToFind: 'Peyvên ku divê bên dîtin:',
      progress: 'Pêşveçûn',
      completed: 'qediya',
      currentSelection: 'Niha',
      clearSelection: 'Hilbijartin Pak Bike',
      wordsFound: 'peyv hatin dîtin',
      allLevels: [
        {
          words: ['REZ', 'EVIN', 'ADALET'],
          size: 8
        },
        {
          words: ['BAWER', 'BERPIRSIYARI', 'WELATI'],
          size: 10
        },
        {
          words: ['REZ', 'EVIN', 'ADALET', 'BAWER'],
          size: 12
        },
        {
          words: ['RASTGOYÎ', 'SEBIR', 'REHMDIL'],
          size: 14
        },
        {
          words: ['REZ', 'EVIN', 'ADALET', 'BAWER', 'BERPIRSIYARI', 'WELATI'],
          size: 16
        }
      ]
    },
    ckb: {
      title: '🔤 مەتەڵی خەسڵەتەکان',
      subtitle: 'لە پیتەکانەوە خەسڵەتەکان بدۆزەوە!',
      backButton: 'گەڕانەوە بۆ یارییەکان',
      resetButton: '🔄 مەتەڵی نوێ',
      nextLevelButton: '⬆️ ئاستی داهاتوو',
      score: 'نمرە',
      level: 'ئاست',
      congratulations: '🎉 پیرۆزبایی!',
      completionMessage: 'ئەم ئاستەت تەواو کرد!',
      finalScore: 'نمرەی کۆتایی',
      instruction: 'بۆ دۆزینەوەی وشەکان، پیتە دروستەکان بە ڕێز کلیک بکە!',
      wordsToFind: 'وشەکان بۆ دۆزینەوە:',
      progress: 'پێشکەوتن',
      completed: 'تەواو بوو',
      currentSelection: 'ئێستا',
      clearSelection: 'هەڵبژاردەکە پاک بکەوە',
      wordsFound: 'وشە دۆزرایەوە',
      allLevels: [
        {
          words: ['ڕێز', 'خۆشەویستی', 'دادپەروەری'],
          size: 8
        },
        {
          words: ['متمانە', 'بەرپرسیارێتی', 'هاوڵاتیایەتی'],
          size: 10
        },
        {
          words: ['ڕێز', 'خۆشەویستی', 'دادپەروەری', 'متمانە'],
          size: 12
        },
        {
          words: ['ڕاستگۆیی', 'ئارامی', 'بەزەیی'],
          size: 14
        },
        {
          words: ['ڕێز', 'خۆشەویستی', 'دادپەروەری', 'متمانە', 'بەرپرسیارێتی', 'هاوڵاتیایەتی'],
          size: 16
        }
      ]
    },
    en: {
      title: '🔤 Values Puzzle',
      subtitle: 'Find and create values from letters!',
      backButton: 'Back to Games',
      resetButton: '🔄 New Puzzle',
      nextLevelButton: '⬆️ Next Level',
      score: 'Score',
      level: 'Level',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You completed this level!',
      finalScore: 'Your Final Score',
      instruction: 'Click the correct letters in order to find words!',
      wordsToFind: 'Words to Find:',
      progress: 'Progress',
      completed: 'completed',
      currentSelection: 'Current',
      clearSelection: 'Clear Selection',
      wordsFound: 'words found',
      allLevels: [
        {
          words: ['RESPECT', 'LOVE', 'JUSTICE'],
          size: 8
        },
        {
          words: ['TRUST', 'RESPONSIBILITY', 'CITIZENSHIP'],
          size: 10
        },
        {
          words: ['RESPECT', 'LOVE', 'JUSTICE', 'TRUST'],
          size: 12
        },
        {
          words: ['HONESTY', 'PATIENCE', 'COMPASSION'],
          size: 14
        },
        {
          words: ['RESPECT', 'LOVE', 'JUSTICE', 'TRUST', 'RESPONSIBILITY', 'CITIZENSHIP'],
          size: 16
        }
      ]
    }
  };

  const generateRandomGrid = (size: number, words: string[]) => {
    const grid: string[][] = Array(size).fill(null).map(() => Array(size).fill(''));
    const positions: {[key: string]: {row: number, col: number}[]} = {};
    const alphabet = currentLang === 'ckb' ? 'ئابپتجچحخدرڕزژسشصضطعغفڤقکگلڵمنهەوووۆیێء'.split('') : 'ABCDEFGHIJKLMNOPQRSTUVWXYZÇĞIİÖŞÜ'.split('');

    // Fill grid with random letters first
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        grid[i][j] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }

    // Place words randomly
    words.forEach(word => {
      let placed = false;
      let attempts = 0;
      
      while (!placed && attempts < 50) {
        const direction = Math.floor(Math.random() * 3); // 0: horizontal, 1: vertical, 2: diagonal
        const startRow = Math.floor(Math.random() * size);
        const startCol = Math.floor(Math.random() * size);
        
        let canPlace = true;
        const wordPositions: {row: number, col: number}[] = [];
        
        for (let i = 0; i < word.length; i++) {
          let row = startRow;
          let col = startCol;
          
          if (direction === 0) col += i; // horizontal
          else if (direction === 1) row += i; // vertical
          else { row += i; col += i; } // diagonal
          
          if (row >= size || col >= size || row < 0 || col < 0) {
            canPlace = false;
            break;
          }
          
          wordPositions.push({row, col});
        }
        
        if (canPlace) {
          wordPositions.forEach((pos, index) => {
            grid[pos.row][pos.col] = word[index];
          });
          positions[word] = wordPositions;
          placed = true;
        }
        
        attempts++;
      }
    });

    return { grid, positions };
  };

  const generateNewPuzzle = () => {
    const levelData = gameData[currentLang].allLevels[currentLevel - 1];
    const { grid, positions } = generateRandomGrid(levelData.size, levelData.words);
    setCurrentGrid(grid);
    setCurrentWords(levelData.words);
    setCurrentPositions(positions);
    setFoundWords([]);
    setSelectedCells([]);
    setSelectedWord('');
    setGameComplete(false);
  };

  const handleCellClick = (row: number, col: number) => {
    if (gameComplete) return;

    const clickedCell = {row, col};

    if (selectedCells.find(cell => cell.row === row && cell.col === col)) {
      return;
    }

    const newSelectedCells = [...selectedCells, clickedCell];
    setSelectedCells(newSelectedCells);

    const currentLetters = newSelectedCells.map(cell => 
      currentGrid[cell.row][cell.col]
    ).join('');

    setSelectedWord(currentLetters);

    for (let word of currentWords) {
      if (foundWords.includes(word)) continue;

      const wordPositionsForWord = currentPositions[word];
      if (!wordPositionsForWord) continue;

      if (newSelectedCells.length === wordPositionsForWord.length) {
        const isMatch = wordPositionsForWord.every((pos, index) => 
          newSelectedCells[index] && 
          newSelectedCells[index].row === pos.row && 
          newSelectedCells[index].col === pos.col
        );

        if (isMatch) {
          setFoundWords([...foundWords, word]);
          setScore(score + word.length * 10 * currentLevel);
          setSelectedCells([]);
          setSelectedWord('');
          if (foundWords.length + 1 === currentWords.length) {
            setGameComplete(true);
          }
          return;
        }
      } else if (newSelectedCells.length < wordPositionsForWord.length) {
        const isPartialMatch = newSelectedCells.every((cell, index) => 
          wordPositionsForWord[index] && 
          cell.row === wordPositionsForWord[index].row && 
          cell.col === wordPositionsForWord[index].col
        );

        if (isPartialMatch) {
          return;
        }
      }
    }

    if (newSelectedCells.length >= 15 || !currentWords.some(word => 
      !foundWords.includes(word) && word.startsWith(currentLetters)
    )) {
      setTimeout(() => {
        setSelectedCells([]);
        setSelectedWord('');
      }, 1000);
    }
  };

  const resetGame = () => {
    generateNewPuzzle();
    setScore(0);
    setCurrentLevel(1);
  };

  const nextLevel = () => {
    if (currentLevel < gameData[currentLang].allLevels.length) {
      setCurrentLevel(currentLevel + 1);
      generateNewPuzzle();
    } else {
      resetGame();
    }
  };

  const getCellColor = (row: number, col: number) => {
    if (selectedCells.find(cell => cell.row === row && cell.col === col)) {
      return 'bg-blue-300 text-blue-800 scale-110';
    }

    for (let word of foundWords) {
      const positions = currentPositions[word];
      if (positions) {
        for (let pos of positions) {
          if (row === pos.row && col === pos.col) {
            return 'bg-green-300 text-green-800';
          }
        }
      }
    }
    return 'bg-white hover:bg-blue-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`letter-${index}`}
            className={`absolute animate-float-letter-${(index % 4) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-grid-fill text-6xl text-orange-400"></i>
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-gradient-to-r from-orange-600 to-yellow-600 text-white p-6">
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
        <div className="text-center mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
            <p className="text-gray-700 font-medium text-lg">
              {gameData[currentLang].instruction}
            </p>
            {selectedWord && (
              <div className="mt-2 bg-blue-100 rounded-lg px-4 py-2">
                <span className="text-blue-800 font-bold">{gameData[currentLang].currentSelection}: {selectedWord}</span>
              </div>
            )}
          </div>
        </div>

        {gameComplete && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-4 animate-bounce">
              <div className="text-6xl mb-4">🔤</div>
              <h2 className="text-3xl font-bold text-orange-800 mb-4 font-pacifico">
                {gameData[currentLang].congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {gameData[currentLang].completionMessage}
              </p>
              <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-2xl p-4 mb-6">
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
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
                >
                  {gameData[currentLang].resetButton}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
                <div 
                  className="grid gap-1 mx-auto"
                  style={{
                    gridTemplateColumns: `repeat(${currentGrid.length}, minmax(0, 1fr))`,
                    maxWidth: `${currentGrid.length * 3}rem`
                  }}
                >
                  {currentGrid.map((row, rowIndex) =>
                    row.map((letter, colIndex) => (
                      <button
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                        className={`w-8 h-8 md:w-10 md:h-10 text-sm md:text-base font-bold rounded-lg transition-all duration-300 ${getCellColor(rowIndex, colIndex)} hover:scale-110 cursor-pointer shadow-sm`}
                      >
                        {letter}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
                <h3 className="text-2xl font-bold text-orange-800 mb-4 font-pacifico text-center">
                  {gameData[currentLang].wordsToFind}
                </h3>
                <div className="space-y-3">
                  {currentWords.map((word, index) => (
                    <div
                      key={word}
                      className={`p-3 rounded-2xl text-center font-bold text-lg transition-all duration-300 ${foundWords.includes(word) ? 'bg-green-500 text-white scale-105 shadow-lg' : 'bg-orange-100 text-orange-800 hover:bg-orange-200'}`}
                    >
                      <div className="flex items-center justify-center space-x-2">
                        {foundWords.includes(word) && (
                          <i className="ri-check-fill text-xl"></i>
                        )}
                        <span>{word}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
                <h4 className="text-lg font-bold text-gray-800 mb-4 text-center">{gameData[currentLang].progress}</h4>
                <div className="bg-gray-200 rounded-full h-4 overflow-hidden mb-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-yellow-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(foundWords.length / currentWords.length) * 100}%` }}
                  ></div>
                </div>
                <p className="text-center text-gray-600 font-medium">
                  {foundWords.length} / {currentWords.length} {gameData[currentLang].completed}
                </p>
              </div>

              {selectedCells.length > 0 && (
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl text-center">
                  <button 
                    onClick={() => {
                      setSelectedCells([]);
                      setSelectedWord('');
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition-all duration-300 whitespace-nowrap"
                  >
                    {gameData[currentLang].clearSelection}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-letter-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-letter-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-letter-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-letter-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }

        .animate-float-letter-1 { animation: float-letter-1 4s ease-in-out infinite; }
        .animate-float-letter-2 { animation: float-letter-2 5s ease-in-out infinite; }
        .animate-float-letter-3 { animation: float-letter-3 3.5s ease-in-out infinite; }
        .animate-float-letter-4 { animation: float-letter-4 4.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
