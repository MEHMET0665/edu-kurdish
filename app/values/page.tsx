
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ValuesPage() {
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
      title: "Değerlerimizi Öğrenelim",
      subtitle: "Her değer, güzel bir karakterin anahtarıdır",
      backToHome: "Ana Sayfa'ya Dön",
      valuesTitle: "6 Temel Değer",
      valuesSubtitle: "Bu değerler seni daha iyi bir insan yapar",
      values: [
        {
          name: "Saygı",
          description: "Kendine ve başkalarına saygı göster",
          path: "/values/saygi",
          icon: "ri-heart-fill",
          color: "from-purple-500 to-purple-700",
          emoji: "💜"
        },
        {
          name: "Sevgi",
          description: "Sevgi dolu ve şefkatli ol",
          path: "/values/sevgi", 
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700", 
          emoji: "💖"
        },
        {
          name: "Adalet",
          description: "Adaletli ve dürüst davran",
          path: "/values/adalet",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "⚖️"
        },
        {
          name: "Sorumluluk",
          description: "Sorumluluklarını yerine getir",
          path: "/values/sorumluluk",
          icon: "ri-hand-heart-fill",
          color: "from-red-500 to-red-700",
          emoji: "❤️"
        },
        {
          name: "Güven",
          description: "Güvenilir ve dürüst ol",
          path: "/values/guvenilir",
          icon: "ri-shield-check-fill",
          color: "from-teal-500 to-teal-700",
          emoji: "🤝"
        },
        {
          name: "Vatandaşlık",
          description: "İyi bir vatandaş ol",
          path: "/values/vatandaslik",
          icon: "ri-community-fill", 
          color: "from-blue-500 to-blue-700",
          emoji: "🏛️"
        }
      ]
    },
    ku: {
      title: "Erdeman Fêr Bibin",
      subtitle: "Her erdem, karakterekî xweş vekirina",
      backToHome: "Vegere Malperê",
      valuesTitle: "6 Erdemên Bingehîn",
      valuesSubtitle: "Van erdeman tu dikin mirovekî çêtir",
      values: [
        {
          name: "Rêz",
          description: "Ji xwe û kesên din re rêz nîşan bide",
          path: "/values/saygi",
          icon: "ri-heart-fill", 
          color: "from-purple-500 to-purple-700",
          emoji: "💜"
        },
        {
          name: "Evîn",
          description: "Tije evîn û dilsoz be",
          path: "/values/sevgi",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700", 
          emoji: "💖"
        },
        {
          name: "Dadwerî",
          description: "Dadperver û rast be",
          path: "/values/adalet",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "⚖️"
        },
        {
          name: "Berpirsiyarî", 
          description: "Berpirsiyariyên xwe bîne cî",
          path: "/values/sorumluluk",
          icon: "ri-hand-heart-fill",
          color: "from-red-500 to-red-700",
          emoji: "❤️"
        },
        {
          name: "Bawer",
          description: "Pêbawer û rast be",
          path: "/values/guvenilir",
          icon: "ri-shield-check-fill",
          color: "from-teal-500 to-teal-700",
          emoji: "🤝"
        },
        {
          name: "Welatîtî",
          description: "Welatiyekî baş be",
          path: "/values/vatandaslik",
          icon: "ri-community-fill", 
          color: "from-blue-500 to-blue-700",
          emoji: "🏛️"
        }
      ]
    },
    ckb: {
      title: "خەسڵەتەکان فێربین",
      subtitle: "هەر خەسڵەتێک، کلیلی کارەکتەرێکی جوانە",
      backToHome: "گەڕانەوە بۆ سەرەتا", 
      valuesTitle: "٦ خەسڵەتی بنەڕەتی",
      valuesSubtitle: "ئەم خەسڵەتانە تۆ دەکەن بە کەسێکی باشتر",
      values: [
        {
          name: "ڕێز",
          description: "ڕێز بۆ خۆت و کەسانی تر بگرە",
          path: "/values/saygi",
          icon: "ri-heart-fill",
          color: "from-purple-500 to-purple-700",
          emoji: "💜"
        },
        {
          name: "خۆشەویستی", 
          description: "پڕ لە خۆشەویستی و بەزەیی بە",
          path: "/values/sevgi",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700",
          emoji: "💖"
        },
        {
          name: "دادپەروەری",
          description: "دادپەروەر و ڕاست بە", 
          path: "/values/adalet",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "⚖️"
        },
        {
          name: "بەرپرسیارێتی",
          description: "بەرپرسیارێتییەکانت جێبەجێ بکە",
          path: "/values/sorumluluk", 
          icon: "ri-hand-heart-fill",
          color: "from-red-500 to-red-700",
          emoji: "❤️"
        },
        {
          name: "متمانە",
          description: "متمانەپێکراو و ڕاست بە",
          path: "/values/guvenilir",
          icon: "ri-shield-check-fill",
          color: "from-teal-500 to-teal-700", 
          emoji: "🤝"
        },
        {
          name: "هاوڵاتیایەتی",
          description: "هاوڵاتییەکی باش بە",
          path: "/values/vatandaslik",
          icon: "ri-community-fill",
          color: "from-blue-500 to-blue-700",
          emoji: "🏛️"
        }
      ]
    },
    en: {
      title: "Let's Learn Values",
      subtitle: "Every value is the key to a beautiful character",
      backToHome: "Back to Home",
      valuesTitle: "6 Fundamental Values", 
      valuesSubtitle: "These values make you a better person",
      values: [
        {
          name: "Respect",
          description: "Show respect to yourself and others",
          path: "/values/saygi",
          icon: "ri-heart-fill",
          color: "from-purple-500 to-purple-700",
          emoji: "💜"
        },
        {
          name: "Love", 
          description: "Be loving and compassionate",
          path: "/values/sevgi",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700",
          emoji: "💖"
        },
        {
          name: "Justice",
          description: "Be just and honest",
          path: "/values/adalet", 
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700",
          emoji: "⚖️"
        },
        {
          name: "Responsibility",
          description: "Fulfill your responsibilities",
          path: "/values/sorumluluk",
          icon: "ri-hand-heart-fill",
          color: "from-red-500 to-red-700",
          emoji: "❤️"
        },
        {
          name: "Trust",
          description: "Be trustworthy and honest",
          path: "/values/guvenilir",
          icon: "ri-shield-check-fill", 
          color: "from-teal-500 to-teal-700",
          emoji: "🤝"
        },
        {
          name: "Citizenship",
          description: "Be a good citizen",
          path: "/values/vatandaslik",
          icon: "ri-community-fill",
          color: "from-blue-500 to-blue-700",
          emoji: "🏛️"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Language Selector - Mobile responsive */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-purple-700 font-medium cursor-pointer text-sm pr-6"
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
            <div className="flex items-center space-x-2 text-purple-700">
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
          <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-2xl animate-bounce">
            <i className="ri-star-fill text-3xl sm:text-5xl text-white"></i>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-purple-800 mb-4 sm:mb-6 font-pacifico leading-tight">
            {content[currentLang].title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-purple-600 font-medium max-w-3xl mx-auto px-4">
            {content[currentLang].subtitle}
          </p>
        </div>

        {/* Values Section Title - Responsive */}
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 font-pacifico">
            {content[currentLang].valuesTitle}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            {content[currentLang].valuesSubtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Values Grid - Mobile first responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {content[currentLang].values.map((value, index) => (
            <Link key={value.name} href={`${value.path}?lang=${currentLang}`}>
              <div 
                className={`group bg-gradient-to-br ${value.color} rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl transform hover:scale-105 hover:-translate-y-3 hover:rotate-1 transition-all duration-700 cursor-pointer min-h-[280px] sm:min-h-[320px] relative overflow-hidden`}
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
                      <i className={`${value.icon} text-3xl sm:text-4xl group-hover:animate-pulse`}></i>
                    </div>
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:animate-bounce">
                      {value.emoji}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 font-pacifico group-hover:text-yellow-100 transition-colors duration-300">
                      {value.name}
                    </h3>
                    <p className="text-white/90 text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-300 px-2">
                      {value.description}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="mt-4 sm:mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-center">
                      <span className="text-sm font-semibold mr-2">
                        {currentLang === 'tr' ? 'Keşfet' :
                         currentLang === 'ku' ? 'Bibîne' :
                         currentLang === 'ckb' ? 'بگەڕێ' :
                         'Explore'}
                      </span>
                      <i className="ri-arrow-right-circle-fill text-xl group-hover:translate-x-1 transition-transform duration-300"></i>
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
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 font-pacifico">
              {currentLang === 'tr' ? 'Oyunlarla Pekiştir!' :
               currentLang === 'ku' ? 'Bi Lîstikan Xurt bike!' :
               currentLang === 'ckb' ? 'بە یارییەکان بەهێز بکە!' :
               'Reinforce with Games!'}
            </h3>
            <p className="text-white/90 text-base sm:text-lg mb-6 sm:mb-8 px-4">
              {currentLang === 'tr' ? 'Bu değerleri eğlenceli oyunlarla pekiştir ve öğrendiklerini test et!' :
               currentLang === 'ku' ? 'Van erdeman bi lîstikên kêfxweş xurt bike û fêrbûnên xwe test bike!' :
               currentLang === 'ckb' ? 'ئەم خەسڵەتانە بە یارییە خۆشەکان بەهێز بکە و فێربوونەکانت تاقی بکەوە!' :
               'Reinforce these values with fun games and test what you learned!'}
            </p>
            <Link href={`/oyunlar?lang=${currentLang}`}>
              <div className="group relative inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
                <div className="relative bg-white text-purple-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-xl transform group-hover:scale-105 transition-all duration-300">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <i className="ri-gamepad-fill text-lg sm:text-xl group-hover:animate-bounce"></i>
                    <span className="whitespace-nowrap">
                      {currentLang === 'tr' ? 'Oyunları Oyna' :
                       currentLang === 'ku' ? 'Lîstikan Bilîze' :
                       currentLang === 'ckb' ? 'یارییەکان بکە' :
                       'Play Games'}
                    </span>
                    <i className="ri-play-fill text-base sm:text-lg group-hover:scale-125 transition-transform duration-300"></i>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Decorative Elements - Hidden on mobile */}
        <div className="relative mt-12 hidden md:block">
          <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-purple-200 opacity-30">
            <i className="ri-star-line text-4xl animate-pulse"></i>
          </div>
          <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-pink-200 opacity-30">
            <i className="ri-heart-3-fill text-3xl animate-bounce"></i>
          </div>
          <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-blue-300 opacity-30">
            <div style={{animationName: 'pulse', animationDuration: '2s', animationIterationCount: 'infinite', animationDelay: '1s'}}>
              <i className="ri-community-fill text-3xl"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
