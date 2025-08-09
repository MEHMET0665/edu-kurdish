
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function OyunlarPage() {
  const [currentLang, setCurrentLang] = useState('tr');

  const handleLanguageChange = (newLang: string) => {
    setCurrentLang(newLang);
    localStorage.setItem('selectedLanguage', newLang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', newLang);
    window.history.replaceState({}, '', url);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');

    if (urlLang && ['tr', 'ku', 'ckb', 'en'].includes(urlLang)) {
      setCurrentLang(urlLang);
    } else if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
  }, []);

  const content = {
    tr: {
      title: "Eğlenceli Oyunlar",
      subtitle: "Değerleri oyunlarla öğren!",
      backToHome: "Ana Sayfa'ya Dön",
      gamesTitle: "Oyun Kategorileri",
      gamesSubtitle: "Her oyun farklı bir değeri öğretir",
      games: [
        {
          name: "Quiz Oyunu",
          description: "Değerler hakkında sorulara cevap ver",
          path: "/oyunlar/quiz",
          icon: "ri-question-fill",
          color: "from-blue-500 to-blue-700",
          emoji: "🧠"
        },
        {
          name: "Hafıza Oyunu", 
          description: "Eşleştirme yaparak hafızanı güçlendir",
          path: "/oyunlar/hafiza",
          icon: "ri-brain-fill",
          color: "from-green-500 to-green-700",
          emoji: "🧩"
        },
        {
          name: "Eşleştirme Oyunu",
          description: "Doğru değerleri eşleştir",
          path: "/oyunlar/eslestirme",
          icon: "ri-heart-fill",
          color: "from-pink-500 to-pink-700", 
          emoji: "💝"
        },
        {
          name: "Bulmaca Oyunu",
          description: "Harfleri birleştirerek kelimeleri bul",
          path: "/oyunlar/bulmaca",
          icon: "ri-grid-fill",
          color: "from-purple-500 to-purple-700",
          emoji: "🔤"
        },
        {
          name: "Durum Oyunu",
          description: "Durumları değerlendir ve karar ver",
          path: "/oyunlar/durum",
          icon: "ri-lightbulb-fill", 
          color: "from-orange-500 to-orange-700",
          emoji: "💡"
        },
        {
          name: "Hikaye Oyunu",
          description: "Etkileşimli hikayelerle değerleri öğren",
          path: "/oyunlar/hikaye",
          icon: "ri-book-open-fill",
          color: "from-teal-500 to-teal-700",
          emoji: "📚"
        }
      ]
    },
    ku: {
      title: "Lîstikên Kêfxweş",
      subtitle: "Erdeman bi lîstikyê fêr bibin!",
      backToHome: "Vegere Malperê", 
      gamesTitle: "Kategoriyên Lîstikê",
      gamesSubtitle: "Her lîstik erdemekî cuda hîn dike",
      games: [
        {
          name: "Lîstika Pirsan",
          description: "Bersiva pirsên li ser erdeman bide",
          path: "/oyunlar/quiz", 
          icon: "ri-question-fill",
          color: "from-blue-500 to-blue-700",
          emoji: "🧠"
        },
        {
          name: "Lîstika Bîranînê",
          description: "Bi hevgirtinê bîranîna xwe biçûk bike",
          path: "/oyunlar/hafiza",
          icon: "ri-brain-fill", 
          color: "from-green-500 to-green-700",
          emoji: "🧩"
        },
        {
          name: "Lîstika Hevgirtinê",
          description: "Erdemen rast hev bigirin",
          path: "/oyunlar/eslestirme",
          icon: "ri-heart-fill",
          color: "from-pink-500 to-pink-700",
          emoji: "💝"
        },
        {
          name: "Lîstika Bulmaceyê", 
          description: "Herf hev bikin û peyvan bibînin",
          path: "/oyunlar/bulmaca",
          icon: "ri-grid-fill",
          color: "from-purple-500 to-purple-700",
          emoji: "🔤"
        },
        {
          name: "Lîstika Rewşê",
          description: "Rewşan nirxînin û biryar bidin",
          path: "/oyunlar/durum", 
          icon: "ri-lightbulb-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "💡"
        },
        {
          name: "Lîstika Çîrokê",
          description: "Bi çîrokên tevlîhev erdeman fêr bibin",
          path: "/oyunlar/hikaye",
          icon: "ri-book-open-fill",
          color: "from-teal-500 to-teal-700", 
          emoji: "📚"
        }
      ]
    },
    ckb: {
      title: "یارییە خۆشەکان",
      subtitle: "خەسڵەتەکان بە یاری فێربن!",
      backToHome: "گەڕانەوە بۆ سەرەتا",
      gamesTitle: "جۆرەکانی یاری", 
      gamesSubtitle: "هەر یارییەک خەسڵەتێکی جیا فێردەکات",
      games: [
        {
          name: "یاری پرسیار",
          description: "وەڵامی پرسیارەکان لەسەر خەسڵەتەکان بدەوە",
          path: "/oyunlar/quiz",
          icon: "ri-question-fill", 
          color: "from-blue-500 to-blue-700",
          emoji: "🧠"
        },
        {
          name: "یاری یادەوەری",
          description: "بە جووتکردن یادەوەریت بەهێز بکە",
          path: "/oyunlar/hafiza",
          icon: "ri-brain-fill",
          color: "from-green-500 to-green-700", 
          emoji: "🧩"
        },
        {
          name: "یاری جووتکردن",
          description: "خەسڵەتە ڕاستەکان جووت بکە",
          path: "/oyunlar/eslestirme", 
          icon: "ri-heart-fill",
          color: "from-pink-500 to-pink-700",
          emoji: "💝"
        },
        {
          name: "یاری مەتەڵ",
          description: "پیتەکان یەکبخە و وشەکان بدۆزەوە",
          path: "/oyunlar/bulmaca",
          icon: "ri-grid-fill", 
          color: "from-purple-500 to-purple-700",
          emoji: "🔤"
        },
        {
          name: "یاری باروودۆخ",
          description: "باروودۆخەکان هەڵسەنگێنە و بریار بدە",
          path: "/oyunlar/durum",
          icon: "ri-lightbulb-fill",
          color: "from-orange-500 to-orange-700", 
          emoji: "💡"
        },
        {
          name: "یاری چیرۆک",
          description: "بە چیرۆکی کارلێکراو خەسڵەتەکان فێربن",
          path: "/oyunlar/hikaye", 
          icon: "ri-book-open-fill",
          color: "from-teal-500 to-teal-700",
          emoji: "📚"
        }
      ]
    },
    en: {
      title: "Fun Games",
      subtitle: "Learn values through games!",
      backToHome: "Back to Home",
      gamesTitle: "Game Categories", 
      gamesSubtitle: "Each game teaches a different value",
      games: [
        {
          name: "Quiz Game",
          description: "Answer questions about values",
          path: "/oyunlar/quiz",
          icon: "ri-question-fill",
          color: "from-blue-500 to-blue-700", 
          emoji: "🧠"
        },
        {
          name: "Memory Game",
          description: "Strengthen your memory by matching",
          path: "/oyunlar/hafiza", 
          icon: "ri-brain-fill",
          color: "from-green-500 to-green-700",
          emoji: "🧩"
        },
        {
          name: "Matching Game",
          description: "Match the right values",
          path: "/oyunlar/eslestirme",
          icon: "ri-heart-fill", 
          color: "from-pink-500 to-pink-700",
          emoji: "💝"
        },
        {
          name: "Puzzle Game",
          description: "Combine letters to find words",
          path: "/oyunlar/bulmaca",
          icon: "ri-grid-fill",
          color: "from-purple-500 to-purple-700", 
          emoji: "🔤"
        },
        {
          name: "Situation Game", 
          description: "Evaluate situations and make decisions",
          path: "/oyunlar/durum",
          icon: "ri-lightbulb-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "💡"
        },
        {
          name: "Story Game",
          description: "Learn values with interactive stories",
          path: "/oyunlar/hikaye", 
          icon: "ri-book-open-fill",
          color: "from-teal-500 to-teal-700",
          emoji: "📚"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      {/* Language Selector - Mobile responsive */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-orange-700 font-medium cursor-pointer text-sm pr-6"
          >
            <option value="ku">🟡🔴🟢 Kurmancî</option>
            <option value="ckb">🟡🔴🟢 سۆرانی</option>
            <option value="tr">🇹🇷 Türkçe</option>
            <option value="en">🇬🇧 English</option>
          </select>
        </div>
      </div>

      {/* Back Button - Mobile responsive */}
      <div className="absolute top-4 left-4 z-10">
        <Link href={`/?lang=${currentLang}`}>
          <button className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap">
            <div className="flex items-center space-x-2 text-orange-700">
              <i className="ri-arrow-left-circle-fill text-lg sm:text-xl"></i>
              <span className="font-medium text-sm sm:text-base hidden sm:inline">{content[currentLang].backToHome}</span>
              <span className="font-medium text-sm sm:hidden">Geri</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12 pt-20">
        {/* Hero Section - Responsive */}
        <div className="text-center mb-12 sm:mb-20">
          <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-500 rounded-full shadow-2xl animate-bounce">
            <i className="ri-gamepad-fill text-3xl sm:text-5xl text-white"></i>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-orange-800 mb-4 sm:mb-6 font-pacifico leading-tight">
            {content[currentLang].title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-orange-600 font-medium max-w-3xl mx-auto px-4">
            {content[currentLang].subtitle}
          </p>
        </div>

        {/* Games Section Title - Responsive */}
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 font-pacifico">
            {content[currentLang].gamesTitle}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            {content[currentLang].gamesSubtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
        </div>

        {/* Games Grid - Mobile first responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {content[currentLang].games.map((game, index) => (
            <Link key={game.name} href={`${game.path}?lang=${currentLang}`}>
              <div 
                className={`group bg-gradient-to-br ${game.color} rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl transform hover:scale-105 hover:-translate-y-3 hover:rotate-1 transition-all duration-700 cursor-pointer h-[280px] sm:h-[320px] relative overflow-hidden`}
                style={{ 
                  animationDelay: `${index * 0.1}s` 
                }}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-white/10 rounded-full -mr-10 -mt-10 sm:-mr-16 sm:-mt-16"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-white/10 rounded-full -ml-8 -mb-8 sm:-ml-12 sm:-mb-12"></div>
                
                <div className="text-center text-white relative z-10 h-full flex flex-col justify-between">
                  {/* Icon and Emoji */}
                  <div>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 backdrop-blur-sm">
                      <i className={`${game.icon} text-3xl sm:text-4xl group-hover:animate-pulse`}></i>
                    </div>
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:animate-bounce">
                      {game.emoji}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 font-pacifico group-hover:text-yellow-100 transition-colors duration-300">
                      {game.name}
                    </h3>
                    <p className="text-white/90 text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-300 px-2">
                      {game.description}
                    </p>
                  </div>

                  {/* Play Indicator */}
                  <div className="mt-4 sm:mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-center">
                      <span className="text-sm font-semibold mr-2">
                        {currentLang === 'tr' ? 'Oyna' :
                         currentLang === 'ku' ? 'Bilîze' :
                         currentLang === 'ckb' ? 'بیکە' :
                         'Play'}
                      </span>
                      <i className="ri-play-circle-fill text-xl group-hover:scale-125 transition-transform duration-300"></i>
                    </div>
                  </div>
                </div>

                {/* Sparkle Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute top-4 right-4 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
                  <div className="absolute top-8 left-6 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                  <div className="absolute bottom-6 right-8 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-ping delay-300"></div>
                  <div className="absolute bottom-12 left-4 w-1 h-1 bg-white rounded-full animate-pulse delay-500"></div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA - Mobile responsive */}
        <div className="text-center mt-16 sm:mt-24 mb-12">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 font-pacifico">
              {currentLang === 'tr' ? 'Değerleri Keşfet!' :
               currentLang === 'ku' ? 'Erdeman Bibîne!' :
               currentLang === 'ckb' ? 'خەسڵەتەکان بگەڕێ!' :
               'Explore Values!'}
            </h3>
            <p className="text-white/90 text-base sm:text-lg mb-6 sm:mb-8 px-4">
              {currentLang === 'tr' ? 'Oyunları oynamadan önce değerleri öğren ve daha iyi anla!' :
               currentLang === 'ku' ? 'Berî ku lîstikan bilîzin erdeman fêr bibin û çêtir fam bikin!' :
               currentLang === 'ckb' ? 'پێش یارییەکان بکەیت خەسڵەتەکان فێربن و باشتر تێبگەیت!' :
               'Learn and better understand the values before playing games!'}
            </p>
            <Link href={`/values?lang=${currentLang}`}>
              <div className="group relative inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
                <div className="relative bg-white text-orange-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-xl transform group-hover:scale-105 transition-all duration-300">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <i className="ri-star-fill text-lg sm:text-xl group-hover:animate-spin"></i>
                    <span className="whitespace-nowrap">
                      {currentLang === 'tr' ? 'Değerleri Öğren' :
                       currentLang === 'ku' ? 'Erdeman Fêr Bibin' :
                       currentLang === 'ckb' ? 'خەسڵەتەکان فێربن' :
                       'Learn Values'}
                    </span>
                    <i className="ri-arrow-right-fill text-base sm:text-lg group-hover:translate-x-2 transition-transform duration-300"></i>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Decorative Elements - Hidden on mobile */}
        <div className="relative mt-12 hidden md:block">
          <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-orange-200 opacity-30">
            <i className="ri-gamepad-line text-4xl animate-pulse"></i>
          </div>
          <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-red-200 opacity-30">
            <i className="ri-play-fill text-3xl animate-bounce"></i>
          </div>
          <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-yellow-300 opacity-30">
            <div style={{animationName: 'pulse', animationDuration: '2s', animationIterationCount: 'infinite', animationDelay: '1s'}}>
              <i className="ri-trophy-fill text-3xl"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
