
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function VatandaslikPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [isCharacterHovered, setIsCharacterHovered] = useState(false);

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
      title: "🏛️ İyi Vatandaş Ol!",
      subtitle: "İyi vatandaşlar ve sorumlu insanlar oluyoruz",
      backToValues: "Erdemlere Dön",
      additionalRulesTitle: "Vatandaşlık Kuralları Devamı",
      characterSectionTitle: "Vatandaşlık Karakteri Hakkında",
      mainRules: [
        "Topluma karşı sorumluluğunu bil",
        "Çevreyi ve doğayı koru",
        "Başkalarının haklarına saygı göster",
        "Kurallara ve yasalara uy",
        "Toplumsal görevlerini yerine getir",
        "İyi bir örnek ol"
      ],
      characterInfo: {
        name: "Vatandaşlık Karakteri",
        description: "Bu karakter topluma karşı sorumludur ve iyi bir vatandaş olarak görevlerini yerine getirir."
      },
      values: [
        {
          title: "🤝 Toplumsal Sorumluluk",
          description: "Topluma karşı sorumluluklarını bil ve yerine getir",
          icon: "ri-group-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "🌿 Çevre Bilinci",
          description: "Doğayı ve çevreyi koru",
          icon: "ri-leaf-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "⚖️ Hak ve Özgürlükler",
          description: "Başkalarının haklarına saygı göster",
          icon: "ri-scales-3-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "📋 Kurallara Uyma",
          description: "Yasalara ve kurallara uy",
          icon: "ri-shield-check-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🎯 Toplumsal Görevler",
          description: "Vatandaşlık görevlerini yerine getir",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "⭐ Örnek Olmak",
          description: "Başkalarına iyi bir örnek ol",
          icon: "ri-star-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      citizenshipSection: {
        title: "Vatandaşlığın Temelleri",
        subtitle: "İyi Vatandaşlar",
        description: "İyi vatandaşlar topluma karşı sorumludur ve görevlerini yerine getirirler"
      }
    },
    ku: {
      title: "🏛️ Welatiyekî Baş Be!",
      subtitle: "Welatiyên baş û mirovên berpirsiyar dibin",
      backToValues: "Vegere Erdeman",
      additionalRulesTitle: "Rêzikên Welatîtiyê Berdewam",
      characterSectionTitle: "Derbarê Karaktera Welatîtiyê",
      mainRules: [
        "Berpirsiyariya xwe ya li hember civakê bizane",
        "Jîngehê û xwezayê biparêze",
        "Rêzê li mafên yên din bigire",
        "Li rêzik û yasayan bigire",
        "Erkên civakî bîne cî",
        "Nimûneyek baş be"
      ],
      characterInfo: {
        name: "Karaktera Welatîtiyê",
        description: "Ev karakter li hember civakê berpirsiyar e û wek welatiyekî baş erkên xwe bîne cî dike."
      },
      values: [
        {
          title: "🤝 Berpirsiyariya Civakî",
          description: "Berpirsiyariyên xwe yên li hember civakê bizane û bîne cî",
          icon: "ri-group-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "🌿 Hişyariya Jîngehê",
          description: "Xweza û jîngehê biparêze",
          icon: "ri-leaf-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "⚖️ Maf û Azadî",
          description: "Rêz li mafên yên din bigire",
          icon: "ri-scales-3-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "📋 Li Rêzikan Girtina",
          description: "Li yasa û rêzikan bigire",
          icon: "ri-shield-check-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🎯 Erkên Civakî",
          description: "Erkên welatîtiyê bîne cî",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "⭐ Nimûne Bûn",
          description: "Ji yên din re nimûneyek baş be",
          icon: "ri-star-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      citizenshipSection: {
        title: "Bingehên Welatîtiyê",
        subtitle: "Welatiyên Baş",
        description: "Welatiyên baş li hember civakê berpirsiyar in û erkên xwe bîne cî dikin"
      }
    },
    ckb: {
      title: "🏛️ هاوڵاتییەکی باش بە!",
      subtitle: "هاوڵاتی باش و کەسانی بەرپرسیار دەبین",
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان",
      additionalRulesTitle: "بەردەوامی یاساکانی هاوڵاتیایەتی",
      characterSectionTitle: "دەربارەی کارەکتەری هاوڵاتیایەتی",
      mainRules: [
        "بەرپرسیاریەتیت بەرانبەر کۆمەڵگا بزانە",
        "ژینگە و سروشت بپارێزە",
        "ڕێز بۆ مافەکانی کەسانی تر بگرە",
        "پەیڕەوی یاسا و ڕێسا بکە",
        "ئەرکە کۆمەڵایەتییەکانت جێبەجێ بکە",
        "نموونەیەکی باش بە"
      ],
      characterInfo: {
        name: "کارەکتەری هاوڵاتیایەتی",
        description: "ئەم کارەکتەرە بەرانبەر کۆمەڵگا بەرپرسیارە و وەک هاوڵاتییەکی باش ئەرکەکانی جێبەجێ دەکات."
      },
      values: [
        {
          title: "🤝 بەرپرسیاریەتی کۆمەڵایەتی",
          description: "بەرپرسیاریەتیت بەرانبەر کۆمەڵگا بزانە و جێبەجێی بکە",
          icon: "ri-group-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "🌿 هۆشیاری ژینگەیی",
          description: "سروشت و ژینگە بپارێزە",
          icon: "ri-leaf-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "⚖️ مافەکان و ئازادییەکان",
          description: "ڕێز بۆ مافەکانی کەسانی تر بگرە",
          icon: "ri-scales-3-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "📋 پەیڕەوی ڕێسا",
          description: "پەیڕەوی یاسا و ڕێساکان بکە",
          icon: "ri-shield-check-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🎯 ئەرکە کۆمەڵایەتییەکان",
          description: "ئەرکەکانی هاوڵاتیایەتی جێبەجێ بکە",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "⭐ نموونە بوون",
          description: "بۆ کەسانی تر نموونەیەکی باش بە",
          icon: "ri-star-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      citizenshipSection: {
        title: "بنەماکانی هاوڵاتیایەتی",
        subtitle: "هاوڵاتی باش",
        description: "هاوڵاتی باش بەرانبەر کۆمەڵگا بەرپرسیارن و ئەرکەکانیان جێبەجێ دەکەن"
      }
    },
    en: {
      title: "🏛️ Be a Good Citizen!",
      subtitle: "Becoming good citizens and responsible people",
      backToValues: "Back to Values",
      additionalRulesTitle: "Citizenship Rules Continued",
      characterSectionTitle: "About Citizenship Character",
      mainRules: [
        "Know your responsibility towards society",
        "Protect the environment and nature",
        "Respect the rights of others",
        "Follow rules and laws",
        "Fulfill your social duties",
        "Be a good example"
      ],
      characterInfo: {
        name: "Citizenship Character",
        description: "This character is responsible towards society and fulfills their duties as a good citizen."
      },
      values: [
        {
          title: "🤝 Social Responsibility",
          description: "Know and fulfill your responsibilities towards society",
          icon: "ri-group-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "🌿 Environmental Awareness",
          description: "Protect nature and the environment",
          icon: "ri-leaf-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "⚖️ Rights and Freedoms",
          description: "Respect the rights of others",
          icon: "ri-scales-3-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "📋 Following Rules",
          description: "Follow laws and rules",
          icon: "ri-shield-check-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🎯 Social Duties",
          description: "Fulfill your citizenship duties",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "⭐ Being an Example",
          description: "Be a good example to others",
          icon: "ri-star-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      citizenshipSection: {
        title: "Foundations of Citizenship",
        subtitle: "Good Citizens",
        description: "Good citizens are responsible towards society and fulfill their duties"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating Government Buildings */}
        {Array.from({ length: 15 }).map((_, index) => (
          <div
            key={`building-${index}`}
            className={`absolute animate-float-building-${(index % 6) + 1} text-blue-300 opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              fontSize: `${1 + Math.random() * 0.5}rem`
            }}
          >
            🏛️
          </div>
        ))}

        {/* Dancing Citizenship Icons */}
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={`citizenship-${index}`}
            className={`absolute animate-dance-citizenship-${(index % 5) + 1} text-blue-400 opacity-35`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-shield-check-fill text-2xl"></i>
          </div>
        ))}

        {/* Bouncing Flag Symbols */}
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`flag-${index}`}
            className={`absolute animate-bounce-flag-${(index % 4) + 1} text-blue-500 opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            <i className="ri-flag-fill text-xl"></i>
          </div>
        ))}

        {/* Swirling Civic Sparkles */}
        {Array.from({ length: 20 }).map((_, index) => (
          <div
            key={`civic-sparkle-${index}`}
            className={`absolute animate-swirl-civic-${(index % 8) + 1} opacity-40`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <div className={`w-2 h-2 ${index % 4 === 0 ? 'bg-blue-400' : index % 4 === 1 ? 'bg-cyan-400' : index % 4 === 2 ? 'bg-indigo-400' : 'bg-teal-400'} rounded-full shadow-lg`}></div>
          </div>
        ))}
      </div>

      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-blue-700 font-medium cursor-pointer pr-8"
          >
            <option value="ku">🟡🔴🟢 Kurmancî</option>
            <option value="ckb">🟡🔴🟢 سۆرانی</option>
            <option value="tr">🇹🇷 Türkçe</option>
            <option value="en">🇬🇧 English</option>
          </select>
        </div>
      </div>

      {/* Back Button */}
      <div className="absolute top-4 left-4 z-10">
        <Link href={`/values?lang=${currentLang}`}>
          <button className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap">
            <div className="flex items-center space-x-2 text-blue-700">
              <i className="ri-arrow-left-circle-fill text-xl"></i>
              <span className="font-medium">{content[currentLang].backToValues}</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-12 pt-20 relative z-10">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with Character */}
          <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-3xl shadow-2xl overflow-hidden mb-12 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[700px]">
              {/* Character Image */}
              <div className="flex items-center justify-center p-8 relative">
                {/* Government column decoration */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-20 h-64 bg-white/10 rounded-lg flex flex-col items-center justify-center relative">
                    <div className="w-12 h-full bg-white/20 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-lg transform -rotate-90 whitespace-nowrap">Vatandaş</span>
                    </div>
                  </div>
                </div>

                <div
                  className="relative z-10 group"
                  onMouseEnter={() => setIsCharacterHovered(true)}
                  onMouseLeave={() => setIsCharacterHovered(false)}
                >
                  {/* Magical Civic Aura */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-blue-400/20 via-cyan-400/20 to-indigo-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-2xl"></div>

                  {/* Enhanced Floating Government Symbols Around Character */}
                  <div className="absolute -top-4 -left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce-slow">
                    <div className="text-blue-200 text-2xl animate-spin-slow animate-pulse">🏛️</div>
                  </div>
                  <div className="absolute -top-2 -right-6 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-bounce-slow">
                    <div className="text-cyan-200 text-xl animate-pulse animate-government-beat">⚖️</div>
                  </div>
                  <div className="absolute -bottom-4 -left-6 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-bounce-slow">
                    <div className="text-blue-300 text-lg animate-spin-slow animate-bounce">🏛️</div>
                  </div>
                  <div className="absolute -bottom-2 -right-4 opacity-0 group-hover:opacity-100 transition-all duration-800 animate-bounce-slow">
                    <div className="text-indigo-300 text-2xl animate-pulse animate-wiggle">📋</div>
                  </div>

                  {/* Enhanced Orbiting Civic Symbols */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-1/2 w-80 h-80 transform -translate-x-1/2 -translate-y-1/2">
                      {[0, 60, 120, 180, 240, 300].map((angle, index) => (
                        <div
                          key={`civic-orbit-${index}`}
                          className="absolute w-12 h-12 flex items-center justify-center text-white bg-blue-500/30 rounded-full backdrop-blur-sm shadow-lg border-2 border-white/30"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`,
                            animation: `orbit-citizenship 4s linear infinite ${index * 0.3}s, pulse-civic 2s ease-in-out infinite ${index * 0.2}s`
                          }}
                        >
                          <i className={`${index % 6 === 0 ? 'ri-government-fill' : index % 6 === 1 ? 'ri-scales-fill' : index % 6 === 2 ? 'ri-flag-fill' : index % 6 === 3 ? 'ri-shield-check-fill' : index % 6 === 4 ? 'ri-group-fill' : 'ri-earth-fill'} text-lg animate-pulse`}></i>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Rising Civic Duty Bubbles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                    {Array.from({ length: 10 }).map((_, index) => (
                      <div
                        key={`civic-bubble-${index}`}
                        className={`absolute animate-rise-civic-${index % 6 + 1} text-white/90`}
                        style={{
                          left: `${20 + (index * 8)}%`,
                          bottom: '10%',
                          animationDelay: `${index * 0.2}s`
                        }}
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30 shadow-lg animate-float-gentle">
                          <i className={`${index % 5 === 0 ? 'ri-government-fill' : index % 5 === 1 ? 'ri-scales-fill' : index % 5 === 2 ? 'ri-shield-check-fill' : index % 5 === 3 ? 'ri-flag-fill' : 'ri-group-fill'} text-sm animate-spin-slow`}></i>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Character Image with Enhanced Civic Animation */}
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20man%20character%20in%20formal%20blue%20suit%20with%20government%20building%20background%20representing%20citizenship%20values%2C%20confident%20pose%20pointing%20upward%2C%203D%20cartoon%20style%20for%20children%20educational%20content%2C%20patriotic%20and%20responsible%20appearance%2C%20blue%20theme%20background&width=400&height=500&seq=citizenship-character-final&orientation=portrait"
                    alt={content[currentLang].characterInfo.name}
                    className="w-80 h-96 object-top rounded-2xl shadow-xl transform group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 cursor-pointer relative z-10 animate-character-breath"
                    style={{
                      filter: isCharacterHovered ? 'brightness(1.15) saturate(1.2) drop-shadow(0 0 25px rgba(59, 130, 246, 0.7))' : 'brightness(1)',
                      animation: isCharacterHovered ? 'character-civic-dance 3s ease-in-out infinite, gentle-bounce 2s ease-in-out infinite' : 'character-breath 4s ease-in-out infinite'
                    }}
                  />

                  {/* Enhanced Civic Icon with Magical Animation */}
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-blue-300 to-cyan-400 rounded-full p-4 shadow-2xl group-hover:bg-gradient-to-br group-hover:from-cyan-300 group-hover:to-blue-400 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 animate-civic-glow">
                    <i className="ri-government-fill text-3xl text-blue-800 group-hover:animate-government-beat group-hover:text-cyan-800 transition-colors duration-500 animate-pulse"></i>

                    {/* Orbiting mini civic symbols around icon */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-orbit-civic-1"></div>
                      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-cyan-300 rounded-full animate-orbit-civic-2"></div>
                      <div className="absolute top-0 -left-2 w-1.5 h-1.5 bg-white rounded-full animate-orbit-civic-3"></div>
                      <div className="absolute -top-2 right-0 w-1.5 h-1.5 bg-indigo-300 rounded-full animate-orbit-civic-4"></div>
                    </div>
                  </div>

                  {/* Enhanced Civic Sparkle Trail Effect */}
                  <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="animate-sparkle-trail">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full absolute top-2 right-8 animate-twinkle-civic-1 shadow-lg"></div>
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full absolute top-8 right-4 animate-twinkle-civic-2 shadow-lg"></div>
                      <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full absolute top-16 right-12 animate-twinkle-civic-3 shadow-lg"></div>
                      <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-24 right-2 animate-twinkle-civic-4 shadow-lg"></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full absolute top-32 right-10 animate-twinkle-civic-1 shadow-lg"></div>
                    </div>
                  </div>

                  {/* Enhanced Civic Duty Wave Effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-700">
                    <div className="w-0 h-0 border-4 border-blue-400/40 rounded-full animate-civic-wave-1 shadow-2xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-4 border-cyan-400/30 rounded-full animate-civic-wave-2 shadow-xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-4 border-indigo-400/20 rounded-full animate-civic-wave-3 shadow-lg"></div>
                  </div>

                  {/* New: Dancing Government Symbols Around Character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={`dancing-civic-${index}`}
                        className={`absolute animate-dance-civic-symbol-${index + 1} text-2xl`}
                        style={{
                          left: `${15 + (index * 10)}%`,
                          top: `${20 + (index * 10)}%`,
                          animationDelay: `${index * 0.3}s`
                        }}
                      >
                        <div className={`${index % 3 === 0 ? 'text-blue-300' : index % 3 === 1 ? 'text-cyan-300' : 'text-indigo-300'} animate-government-beat`}>
                          {index % 4 === 0 ? '🏛️' : index % 4 === 1 ? '⚖️' : index % 4 === 2 ? '📋' : '🎯'}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* New: Floating Speech Bubble with Civic Message */}
                  <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${isCharacterHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-xl relative animate-float-gentle border-2 border-blue-200">
                      <div className="text-blue-800 font-bold text-lg whitespace-nowrap animate-text-glow">
                        {currentLang === 'tr' ? '🏛️ Vatandaş!' :
                          currentLang === 'ku' ? '🏛️ Welatî!' :
                            currentLang === 'ckb' ? '🏛️ هاوڵاتی!' :
                              '🏛️ Citizen!'}
                      </div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-white/95"></div>

                      {/* Sparkles around civic bubble */}
                      <div className="absolute -top-2 -left-2 w-2 h-2 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                      <div className="absolute -top-1 -right-3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-twinkle-2"></div>
                      <div className="absolute -bottom-1 -left-3 w-1 h-1 bg-cyan-400 rounded-full animate-twinkle-3"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-white">
                <div className="bg-blue-200/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block mb-6">
                  <div className="w-8 h-8 inline-flex items-center justify-center mr-3">
                    <i className="ri-government-fill text-blue-800 text-2xl"></i>
                  </div>
                  <span className="font-bold text-2xl text-blue-800">{content[currentLang].title}</span>
                </div>

                <p className="text-xl mb-8 text-white font-medium">
                  {content[currentLang].subtitle}
                </p>

                {/* First three rules with enhanced animations */}
                <div className="space-y-4">
                  {content[currentLang].mainRules.slice(0, 3).map((rule, index) => (
                    <div
                      key={index}
                      className="bg-white/20 backdrop-blur-sm rounded-xl p-4 transform hover:scale-105 hover:shadow-xl transition-all duration-500 hover:border-blue-300 group cursor-pointer relative overflow-hidden animate-rule-entrance"
                      style={{
                        animationDelay: `${index * 0.2}s`,
                        '--rule-index': index
                      }}
                    >
                      {/* Magical civic background shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-cyan-400/20 to-indigo-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-civic-shimmer"></div>

                      {/* Floating civic sparkles that appear on hover */}
                      <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-civic-twinkle-1"></div>
                          <div className="w-1 h-1 bg-blue-400 rounded-full animate-civic-twinkle-2"></div>
                          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-civic-twinkle-3"></div>
                        </div>
                      </div>

                      {/* Dancing civic emoji decorations */}
                      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="text-2xl animate-civic-dance">
                          {index === 0 ? '🏛️' : index === 1 ? '🌿' : '⚖️'}
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 relative z-10">
                        <div className="w-8 h-8 flex items-center justify-center bg-blue-300 rounded-full flex-shrink-0 mt-1 group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-300 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 animate-civic-pulse">
                          <i className="ri-circle-fill text-blue-800 text-sm group-hover:animate-pulse"></i>
                        </div>
                        <p className="text-white font-medium leading-relaxed group-hover:text-blue-100 transition-colors duration-300 group-hover:font-semibold animate-text-glow">
                          {rule}
                        </p>
                      </div>

                      {/* Floating civic symbol decoration */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center animate-civic-orbit">
                          <i className="ri-government-fill text-white text-xs"></i>
                        </div>
                      </div>

                      {/* Rainbow civic shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Secondary civic shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-200/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-800"></div>

                      {/* Bouncing civic badge at corner */}
                      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="w-4 h-4 bg-cyan-400 rounded-full flex items-center justify-center">
                          <i className="ri-shield-check-fill text-white text-xs animate-pulse"></i>
                        </div>
                      </div>

                      {/* Color-changing civic border effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-400 group-hover:animate-pulse transition-all duration-500"></div>

                      {/* Floating mini civic symbols */}
                      <div className="absolute top-3 right-8 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-civic-float">
                        <i className="ri-flag-fill text-xs text-cyan-500 animate-spin-slow"></i>
                      </div>

                      {/* Bottom left civic decoration */}
                      <div className="absolute bottom-3 left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-bounce-slow">
                        <i className="ri-community-fill text-xs text-blue-500 animate-pulse"></i>
                      </div>

                      {/* Magical civic aura */}
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-200/0 via-cyan-200/10 to-indigo-200/0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse-aura blur-sm"></div>

                      {/* Rising civic duty bubbles */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="animate-civic-rise">
                          <i className="ri-government-fill text-blue-300 text-xs"></i>
                        </div>
                      </div>

                      {/* Civic responsibility pulse from center */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="w-2 h-2 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full animate-civic-heart-pulse"></div>
                      </div>

                      {/* Dancing civic sparkles around the rule */}
                      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {Array.from({ length: 6 }).map((_, sparkleIndex) => (
                          <div
                            key={sparkleIndex}
                            className={`absolute animate-civic-sparkle-dance-${sparkleIndex + 1} opacity-70`}
                            style={{
                              left: `${15 + sparkleIndex * 12}%`,
                              top: `${20 + sparkleIndex * 10}%`,
                              animationDelay: `${sparkleIndex * 0.1}s`
                            }}
                          >
                            <div className="w-1 h-1 bg-yellow-400 rounded-full shadow-lg"></div>
                          </div>
                        ))}
                      </div>

                      {/* Orbiting civic duty symbols */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="animate-civic-orbital-1">
                            <div className="w-3 h-3 bg-blue-400 rounded-full absolute" style={{ left: '20px', top: '-1.5px' }}>
                              <i className="ri-scales-fill text-white text-xs transform -translate-x-1 -translate-y-1"></i>
                            </div>
                          </div>
                          <div className="animate-civic-orbital-2">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full absolute" style={{ left: '-10px', top: '10px' }}>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Magical civic energy waves */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-1000">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-blue-400/30 rounded-full animate-civic-energy-wave-1"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-cyan-400/20 rounded-full animate-civic-energy-wave-2"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-indigo-400/10 rounded-full animate-civic-energy-wave-3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Citizenship Rules Section with Enhanced Animations */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-100 to-transparent rounded-full -ml-12 -mb-12 opacity-50"></div>

            <h2 className="text-3xl font-bold text-center text-blue-800 mb-8 font-pacifico relative z-10">
              {content[currentLang].additionalRulesTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content[currentLang].mainRules.slice(3).map((rule, index) => (
                <div
                  key={index + 3}
                  className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-l-4 border-blue-500 transform hover:scale-105 hover:shadow-xl transition-all duration-500 hover:border-cyan-500 group cursor-pointer relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Hover shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-200/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  <div className="flex items-start space-x-3 relative z-10">
                    <div className="w-8 h-8 flex items-center justify-center bg-blue-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-cyan-500 group-hover:scale-125 group-hover:rotate-360 transition-all duration-700">
                      <span className="text-white text-sm font-bold group-hover:animate-pulse">{index + 4}</span>
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                      {rule}
                    </p>
                  </div>

                  {/* Floating mini civic symbols on hover */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="animate-float-mini-civic">
                      <div className="text-blue-400 text-sm">🏛️</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Citizenship Foundation Section */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl shadow-2xl p-8 mb-12 text-white relative overflow-hidden group">
            {/* Animated background civic particles */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={`civic-particle-${index}`}
                  className={`absolute animate-float-civic-particle-${(index % 4) + 1} text-white/20`}
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                >
                  <i className={`${index % 4 === 0 ? 'ri-government-fill' : index % 4 === 1 ? 'ri-scales-fill' : index % 4 === 2 ? 'ri-flag-fill' : 'ri-shield-check-fill'} text-lg`}></i>
                </div>
              ))}
            </div>

            <div className="text-center mb-8 relative z-10">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                <i className="ri-government-fill text-4xl group-hover:animate-pulse"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2 font-pacifico">
                {content[currentLang].citizenshipSection.title}
              </h2>
              <p className="text-xl text-blue-100 mb-4">
                {content[currentLang].citizenshipSection.subtitle}
              </p>
              <p className="text-blue-200 text-lg">
                {content[currentLang].citizenshipSection.description}
              </p>
            </div>
          </div>

          {/* Interactive Value Cards with Enhanced Animations */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {content[currentLang].values.map((value, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${value.color} rounded-2xl p-6 shadow-xl transform hover:scale-110 hover:rotate-1 transition-all duration-500 cursor-pointer group relative overflow-hidden`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Civic sparkle overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute top-2 right-2 w-2 h-2 bg-yellow-300 rounded-full animate-twinkle-1"></div>
                  <div className="absolute top-8 left-4 w-1 h-1 bg-white rounded-full animate-twinkle-2"></div>
                  <div className="absolute bottom-4 right-8 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-twinkle-3"></div>
                  <div className="absolute bottom-8 left-2 w-1 h-1 bg-white rounded-full animate-twinkle-4"></div>
                </div>

                <div className="text-white text-center relative z-10">
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/30 transition-all duration-500">
                    <i className={`${value.icon} text-2xl group-hover:animate-pulse`}></i>
                  </div>
                  <h3 className="text-lg font-bold mb-3 font-pacifico group-hover:text-yellow-100 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Character Info with Enhanced Styling */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl shadow-2xl p-8 text-white text-center relative overflow-hidden group">
            {/* Animated civic background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="relative z-10">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                <i className="ri-government-fill text-4xl group-hover:animate-pulse"></i>
              </div>
              <h2 className="text-3xl font-bold mb-4 font-pacifico">
                {content[currentLang].characterInfo.name}
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                {content[currentLang].characterInfo.description}
              </p>
            </div>
          </div>

          {/* Enhanced Decorative Elements */}
          <div className="relative mt-12">
            <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-blue-200 opacity-30 animate-gentle-float">
              <i className="ri-flag-line text-4xl animate-pulse"></i>
            </div>
            <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-cyan-200 opacity-30 animate-gentle-bounce">
              <i className="ri-community-fill text-3xl"></i>
            </div>
            <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-blue-300 opacity-30">
              <div className="animate-gentle-spin">
                <i className="ri-earth-fill text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Custom Animations */}
      <style jsx>{`
        @keyframes gentle-bounce {
          0%, 100% { transform: scale(1.1) rotate(1deg) translateY(0px); }
          50% { transform: scale(1.15) rotate(-0.5deg) translateY(-5px); }
        }

        @keyframes orbit-citizenship {
          0% { transform: translate(-50%, -50%) rotate(0deg) translateY(-140px) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg) translateY(-140px) rotate(-360deg); }
        }

        @keyframes rise-civic-1 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-100px) scale(1.5); opacity: 0; } }
        @keyframes rise-civic-2 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-120px) scale(1.3); opacity: 0; } }
        @keyframes rise-civic-3 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-80px) scale(1.7); opacity: 0; } }
        @keyframes rise-civic-4 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-110px) scale(1.4); opacity: 0; } }
        @keyframes rise-civic-5 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-90px) scale(1.6); opacity: 0; } }
        @keyframes rise-civic-6 { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-130px) scale(1.2); opacity: 0; } }

        @keyframes civic-wave-1 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 200px; height: 200px; opacity: 0; }
        }
        @keyframes civic-wave-2 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 300px; height: 300px; opacity: 0; }
        }
        @keyframes civic-wave-3 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 400px; height: 400px; opacity: 0; }
        }

        @keyframes float-building-1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(5deg); } }
        @keyframes float-building-2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(-8deg); } }
        @keyframes float-building-3 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-18px) rotate(6deg); } }
        @keyframes float-building-4 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(-4deg); } }
        @keyframes float-building-5 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-22px) rotate(7deg); } }
        @keyframes float-building-6 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-16px) rotate(-6deg); } }

        @keyframes dance-citizenship-1 { 0%, 100% { transform: rotate(0deg) scale(1); } 25% { transform: rotate(8deg) scale(1.1); } 75% { transform: rotate(-8deg) scale(0.9); } }
        @keyframes dance-citizenship-2 { 0%, 100% { transform: rotate(0deg) scale(1); } 33% { transform: rotate(12deg) scale(1.2); } 66% { transform: rotate(-12deg) scale(0.8); } }
        @keyframes dance-citizenship-3 { 0%, 100% { transform: rotate(0deg) scale(1); } 40% { transform: rotate(-10deg) scale(1.15); } 80% { transform: rotate(10deg) scale(0.85); } }
        @keyframes dance-citizenship-4 { 0%, 100% { transform: rotate(0deg) scale(1); } 30% { transform: rotate(15deg) scale(1.3); } 70% { transform: rotate(-15deg) scale(0.7); } }
        @keyframes dance-citizenship-5 { 0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.7; } 50% { transform: scale(1.3) rotate(180deg); opacity: 1; } }

        @keyframes bounce-flag-1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-18px); } }
        @keyframes bounce-flag-2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes bounce-flag-3 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes bounce-flag-4 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-14px); } }

        @keyframes swirl-civic-1 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.4); } }
        @keyframes swirl-civic-2 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.2); } }
        @keyframes swirl-civic-3 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.6); } }
        @keyframes swirl-civic-4 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.1); } }
        @keyframes swirl-civic-5 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.3); } }
        @keyframes swirl-civic-6 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.5); } }
        @keyframes swirl-civic-7 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.1); } }
        @keyframes swirl-civic-8 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.7); } }

        @keyframes twinkle-civic-1 { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes twinkle-civic-2 { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes twinkle-civic-3 { 0%, 100% { opacity: 0.2; transform: scale(1); } 50% { opacity: 1; transform: scale(1.7); } }
        @keyframes twinkle-civic-4 { 0%, 100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }

        @keyframes float-mini-civic { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes gentle-float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(3deg); } }
        @keyframes gentle-bounce { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        @keyframes gentle-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

        @keyframes float-civic-particle-1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(180deg); } }
        @keyframes float-civic-particle-2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-16px) rotate(-180deg); } }
        @keyframes float-civic-particle-3 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(180deg); } }
        @keyframes float-civic-particle-4 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(-180deg); } }

        @keyframes character-breath {
          0%, 100% { transform: scale(1) translateY(0px); }
          50% { transform: scale(1.02) translateY(-2px); }
        }

        @keyframes character-civic-dance {
          0%, 100% { transform: scale(1.1) rotate(1deg) translateY(0px) translateX(0px); }
          25% { transform: scale(1.15) rotate(-0.5deg) translateY(-6px) translateX(2px); }
          50% { transform: scale(1.12) rotate(1deg) translateY(-3px) translateX(-1px); }
          75% { transform: scale(1.18) rotate(-0.3deg) translateY(-8px) translateX(3px); }
        }

        @keyframes government-beat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.2); }
          28% { transform: scale(1); }
          42% { transform: scale(1.15); }
          70% { transform: scale(1); }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(3deg); }
          75% { transform: rotate(-3deg); }
        }

        @keyframes pulse-civic {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
          }
          50% { 
            transform: scale(1.1); 
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.6);
          }
        }

        @keyframes dance-civic-symbol-1 {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          25% { transform: translateY(-12px) rotate(8deg) scale(1.2); }
          50% { transform: translateY(-6px) rotate(-4deg) scale(0.9); }
          75% { transform: translateY(-16px) rotate(12deg) scale(1.1); }
        }

        @keyframes dance-civic-symbol-2 {
          0%, 100% { transform: translateX(0) scale(1); }
          25% { transform: translateX(10px) scale(1.3); }
          50% { transform: translateX(-6px) scale(0.8); }
          75% { transform: translateX(14px) scale(1.2); }
        }

        @keyframes dance-civic-symbol-3 {
          0%, 100% { transform: rotate(0deg) scale(1); }
          33% { transform: rotate(15deg) scale(1.2); }
          66% { transform: rotate(-10deg) scale(0.9); }
        }

        @keyframes dance-civic-symbol-4 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-10px) translateX(6px); }
          66% { transform: translateY(4px) translateX(-8px); }
        }

        @keyframes dance-civic-symbol-5 {
          0%, 100% { transform: scale(0.8) rotate(0deg); opacity: 0.6; }
          50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
        }

        @keyframes dance-civic-symbol-6 {
          0%, 100% { transform: translateY(0px); }
          20% { transform: translateY(-14px); }
          40% { transform: translateY(3px); }
          60% { transform: translateY(-9px); }
          80% { transform: translateY(1px); }
        }

        @keyframes dance-civic-symbol-7 {
          0%, 100% { transform: translateX(0px) rotate(0deg); }
          25% { transform: translateX(-11px) rotate(-12deg); }
          75% { transform: translateX(11px) rotate(12deg); }
        }

        @keyframes dance-civic-symbol-8 {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          25% { transform: scale(1.25); opacity: 0.9; }
          50% { transform: scale(0.9); opacity: 0.7; }
          75% { transform: scale(1.15); opacity: 1; }
        }

        @keyframes orbit-civic-1 {
          0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
        }

        @keyframes orbit-civic-2 {
          0% { transform: rotate(90deg) translateX(20px) rotate(-90deg); }
          100% { transform: rotate(450deg) translateX(20px) rotate(-450deg); }
        }

        @keyframes orbit-civic-3 {
          0% { transform: rotate(180deg) translateX(20px) rotate(-180deg); }
          100% { transform: rotate(540deg) translateX(20px) rotate(-540deg); }
        }

        @keyframes orbit-civic-4 {
          0% { transform: rotate(270deg) translateX(20px) rotate(-270deg); }
          100% { transform: rotate(630deg) translateX(20px) rotate(-630deg); }
        }

        @keyframes civic-glow {
          0%, 100% { 
            box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
          }
          50% { 
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.8), 0 0 40px rgba(6, 182, 212, 0.6);
          }
        }

        @keyframes text-glow {
          0%, 100% { 
            text-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
          }
          50% { 
            text-shadow: 0 0 15px rgba(59, 130, 246, 0.8), 0 0 20px rgba(6, 182, 212, 0.6);
          }
        }

        .animate-float-building-1 { animation: float-building-1 3s ease-in-out infinite; }
        .animate-float-building-2 { animation: float-building-2 3.5s ease-in-out infinite; }
        .animate-float-building-3 { animation: float-building-3 2.8s ease-in-out infinite; }
        .animate-float-building-4 { animation: float-building-4 3.2s ease-in-out infinite; }
        .animate-float-building-5 { animation: float-building-5 2.5s ease-in-out infinite; }
        .animate-float-building-6 { animation: float-building-6 3.8s ease-in-out infinite; }

        .animate-dance-citizenship-1 { animation: dance-citizenship-1 2s ease-in-out infinite; }
        .animate-dance-citizenship-2 { animation: dance-citizenship-2 2.5s ease-in-out infinite; }
        .animate-dance-citizenship-3 { animation: dance-citizenship-3 2.2s ease-in-out infinite; }
        .animate-dance-citizenship-4 { animation: dance-citizenship-4 2.8s ease-in-out infinite; }
        .animate-dance-citizenship-5 { animation: dance-citizenship-5 2.3s ease-in-out infinite; }

        .animate-bounce-flag-1 { animation: bounce-flag-1 2s ease-in-out infinite; }
        .animate-bounce-flag-2 { animation: bounce-flag-2 2.3s ease-in-out infinite; }
        .animate-bounce-flag-3 { animation: bounce-flag-3 2.1s ease-in-out infinite; }
        .animate-bounce-flag-4 { animation: bounce-flag-4 2.4s ease-in-out infinite; }

        .animate-swirl-civic-1 { animation: swirl-civic-1 4s linear infinite; }
        .animate-swirl-civic-2 { animation: swirl-civic-2 3.5s linear infinite; }
        .animate-swirl-civic-3 { animation: swirl-civic-3 4.5s linear infinite; }
        .animate-swirl-civic-4 { animation: swirl-civic-4 3.8s linear infinite; }
        .animate-swirl-civic-5 { animation: swirl-civic-5 4.2s linear infinite; }
        .animate-swirl-civic-6 { animation: swirl-civic-6 3.3s linear infinite; }
        .animate-swirl-civic-7 { animation: swirl-civic-7 4.7s linear infinite; }
        .animate-swirl-civic-8 { animation: swirl-civic-8 3.6s linear infinite; }

        .animate-rise-civic-1 { animation: rise-civic-1 3s ease-out infinite; }
        .animate-rise-civic-2 { animation: rise-civic-2 3.2s ease-out infinite; }
        .animate-rise-civic-3 { animation: rise-civic-3 2.8s ease-out infinite; }
        .animate-rise-civic-4 { animation: rise-civic-4 3.4s ease-out infinite; }
        .animate-rise-civic-5 { animation: rise-civic-5 2.9s ease-out infinite; }
        .animate-rise-civic-6 { animation: rise-civic-6 3.6s ease-out infinite; }

        .animate-civic-wave-1 { animation: civic-wave-1 2s ease-out infinite; }
        .animate-civic-wave-2 { animation: civic-wave-2 2s ease-out infinite 0.3s; }
        .animate-civic-wave-3 { animation: civic-wave-3 2s ease-out infinite 0.6s; }

        .animate-twinkle-civic-1 { animation: twinkle-civic-1 1.5s ease-in-out infinite; }
        .animate-twinkle-civic-2 { animation: twinkle-civic-2 1.8s ease-in-out infinite; }
        .animate-twinkle-civic-3 { animation: twinkle-civic-3 1.3s ease-in-out infinite; }
        .animate-twinkle-civic-4 { animation: twinkle-civic-4 1.6s ease-in-out infinite; }

        .animate-float-mini-civic { animation: float-mini-civic 2s ease-in-out infinite; }
        .animate-gentle-float { animation: gentle-float 4s ease-in-out infinite; }
        .animate-gentle-bounce { animation: gentle-bounce 3s ease-in-out infinite; }
        .animate-gentle-spin { animation: gentle-spin 8s linear infinite; }

        .animate-float-civic-particle-1 { animation: float-civic-particle-1 5s ease-in-out infinite; }
        .animate-float-civic-particle-2 { animation: float-civic-particle-2 4.5s ease-in-out infinite; }
        .animate-float-civic-particle-3 { animation: float-civic-particle-3 5.5s ease-in-out infinite; }
        .animate-float-civic-particle-4 { animation: float-civic-particle-4 4.8s ease-in-out infinite; }

        .animate-bounce-slow { animation: gentle-bounce 4s ease-in-out infinite; }
        .animate-spin-slow { animation: gentle-spin 6s linear infinite; }

        .animate-character-breath { animation: character-breath 4s ease-in-out infinite; }
        .animate-government-beat { animation: government-beat 1.8s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 2s ease-in-out infinite; }
        .animate-civic-glow { animation: civic-glow 3s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 2s ease-in-out infinite; }

        .animate-dance-civic-symbol-1 { animation: dance-civic-symbol-1 3s ease-in-out infinite; }
        .animate-dance-civic-symbol-2 { animation: dance-civic-symbol-2 2.5s ease-in-out infinite; }
        .animate-dance-civic-symbol-3 { animation: dance-civic-symbol-3 4s ease-in-out infinite; }
        .animate-dance-civic-symbol-4 { animation: dance-civic-symbol-4 3.2s ease-in-out infinite; }
        .animate-dance-civic-symbol-5 { animation: dance-civic-symbol-5 2.8s ease-in-out infinite; }
        .animate-dance-civic-symbol-6 { animation: dance-civic-symbol-6 3.5s ease-in-out infinite; }
        .animate-dance-civic-symbol-7 { animation: dance-civic-symbol-7 2.2s ease-in-out infinite; }
        .animate-dance-civic-symbol-8 { animation: dance-civic-symbol-8 4.2s ease-in-out infinite; }

        .animate-orbit-civic-1 { animation: orbit-civic-1 2s linear infinite; }
        .animate-orbit-civic-2 { animation: orbit-civic-2 2.5s linear infinite; }
        .animate-orbit-civic-3 { animation: orbit-civic-3 2.2s linear infinite; }
        .animate-orbit-civic-4 { animation: orbit-civic-4 2.8s linear infinite; }

        /* Rule entrance animation */
        @keyframes rule-entrance {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Civic shimmer animation */
        @keyframes civic-shimmer {
          0%, 100% {
            background-position: -200% 0;
          }
          50% {
            background-position: 200% 0;
          }
        }

        /* Civic twinkle animations */
        @keyframes civic-twinkle-1 {
          0%, 100% { opacity: 0.3; transform: scale(0.8) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.4) rotate(180deg); }
        }

        @keyframes civic-twinkle-2 {
          0%, 100% { opacity: 0.4; transform: scale(1.1) rotate(0deg); }
          33% { opacity: 0.2; transform: scale(0.7) rotate(120deg); }
          66% { opacity: 0.9; transform: scale(1.3) rotate(240deg); }
        }

        @keyframes civic-twinkle-3 {
          0%, 100% { opacity: 0.2; transform: scale(0.9) rotate(0deg); }
          25% { opacity: 0.8; transform: scale(1.5) rotate(90deg); }
          75% { opacity: 0.1; transform: scale(0.6) rotate(270deg); }
        }

        /* Civic dance animation */
        @keyframes civic-dance {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(10deg) scale(1.2); }
          50% { transform: rotate(-5deg) scale(0.9); }
          75% { transform: rotate(15deg) scale(1.1); }
        }

        /* Civic pulse animation */
        @keyframes civic-pulse {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
          }
          50% { 
            transform: scale(1.1); 
            box-shadow: 0 0 0 8px rgba(59, 130, 246, 0);
          }
        }

        /* Civic orbit animation */
        @keyframes civic-orbit {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.2); }
          100% { transform: rotate(360deg) scale(1); }
        }

        /* Civic float animation */
        @keyframes civic-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(180deg); }
        }

        /* Civic rise animation */
        @keyframes civic-rise {
          0% { 
            opacity: 0; 
            transform: translateY(0px) scale(0.5); 
          }
          50% { 
            opacity: 1; 
            transform: translateY(-30px) scale(1.2); 
          }
          100% { 
            opacity: 0; 
            transform: translateY(-60px) scale(0.8); 
          }
        }

        /* Civic heart pulse */
        @keyframes civic-heart-pulse {
          0%, 100% { 
            transform: scale(1); 
            background: linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212));
          }
          50% { 
            transform: scale(2); 
            background: linear-gradient(135deg, rgb(6, 182, 212), rgb(59, 130, 246));
          }
        }

        /* Civic sparkle dance animations */
        @keyframes civic-sparkle-dance-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          33% { transform: translateY(-8px) rotate(120deg) scale(1.3); }
          66% { transform: translateY(4px) rotate(240deg) scale(0.8); }
        }

        @keyframes civic-sparkle-dance-2 {
          0%, 100% { transform: translateX(0px) scale(1); }
          25% { transform: translateX(6px) scale(1.2); }
          75% { transform: translateX(-4px) scale(0.9); }
        }

        @keyframes civic-sparkle-dance-3 {
          0%, 100% { transform: rotate(0deg) scale(1); }
          40% { transform: rotate(144deg) scale(1.4); }
          80% { transform: rotate(288deg) scale(0.7); }
        }

        @keyframes civic-sparkle-dance-4 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-12px) translateX(8px); }
        }

        @keyframes civic-sparkle-dance-5 {
          0%, 100% { transform: scale(0.8) rotate(0deg); opacity: 0.6; }
          50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
        }

        @keyframes civic-sparkle-dance-6 {
          0%, 100% { transform: translateY(0px); opacity: 0.4; }
          33% { transform: translateY(-10px); opacity: 0.9; }
          66% { transform: translateY(5px); opacity: 0.7; }
        }

        /* Civic orbital animations */
        @keyframes civic-orbital-1 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes civic-orbital-2 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }

        /* Civic energy wave animations */
        @keyframes civic-energy-wave-1 {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }

        @keyframes civic-energy-wave-2 {
          0% { transform: translate(-50%, -50%) scale(0.7); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }

        @keyframes civic-energy-wave-3 {
          0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.4; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }

        /* Apply all animations */
        .animate-rule-entrance { animation: rule-entrance 0.8s ease-out forwards; }
        .animate-civic-shimmer { animation: civic-shimmer 3s ease-in-out infinite; }
        .animate-civic-twinkle-1 { animation: civic-twinkle-1 1.5s ease-in-out infinite; }
        .animate-civic-twinkle-2 { animation: civic-twinkle-2 2s ease-in-out infinite; }
        .animate-civic-twinkle-3 { animation: civic-twinkle-3 1.8s ease-in-out infinite; }
        .animate-civic-dance { animation: civic-dance 2s ease-in-out infinite; }
        .animate-civic-pulse { animation: civic-pulse 2s ease-in-out infinite; }
        .animate-civic-orbit { animation: civic-orbit 3s linear infinite; }
        .animate-civic-float { animation: civic-float 2.5s ease-in-out infinite; }
        .animate-civic-rise { animation: civic-rise 2s ease-out infinite; }
        .animate-civic-heart-pulse { animation: civic-heart-pulse 1.5s ease-in-out infinite; }
        .animate-civic-sparkle-dance-1 { animation: civic-sparkle-dance-1 2.5s ease-in-out infinite; }
        .animate-civic-sparkle-dance-2 { animation: civic-sparkle-dance-2 2s ease-in-out infinite; }
        .animate-civic-sparkle-dance-3 { animation: civic-sparkle-dance-3 3s ease-in-out infinite; }
        .animate-civic-sparkle-dance-4 { animation: civic-sparkle-dance-4 2.8s ease-in-out infinite; }
        .animate-civic-sparkle-dance-5 { animation: civic-sparkle-dance-5 2.2s ease-in-out infinite; }
        .animate-civic-sparkle-dance-6 { animation: civic-sparkle-dance-6 2.7s ease-in-out infinite; }
        .animate-civic-orbital-1 { animation: civic-orbital-1 4s linear infinite; }
        .animate-civic-orbital-2 { animation: civic-orbital-2 3s linear infinite; }
        .animate-civic-energy-wave-1 { animation: civic-energy-wave-1 2s ease-out infinite; }
        .animate-civic-energy-wave-2 { animation: civic-energy-wave-2 2s ease-out infinite 0.5s; }
        .animate-civic-energy-wave-3 { animation: civic-energy-wave-3 2s ease-out infinite 1s; }
      `}</style>
    </div>
  );
}
