
'use client'; 
import { useState, useEffect } from 'react'; 
import Link from 'next/link'; 

export default function AdaletPage() { 
  const [currentLang, setCurrentLang] = useState('tr');
  const [isTreeHovered, setIsTreeHovered] = useState(false);

  // Language change handler that updates URL and localStorage
  const handleLanguageChange = (newLang: string) => {
    setCurrentLang(newLang);
    localStorage.setItem('selectedLanguage', newLang);
    // Update URL parameter to reflect language change
    const url = new URL(window.location.href);
    url.searchParams.set('lang', newLang);
    window.history.replaceState({}, '', url);
  };

  // Load saved language on component mount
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
      title: "⚖️ Adaletli Ol!", 
      subtitle: "Adil ve dürüst люди menjadi", 
      backToValues: "Erdemlere Dön", 
      additionalRulesTitle: "Adalet Kuralları Devamı",
      characterSectionTitle: "Adalet Karakteri Hakkında",
      mainRules: [ 
        "Başkalarını kötü niyetle kullanma", 
        "Güçlü olduğun yerde kendi işlerini önceleme", 
        "Hak sahiplerine öncelik ver", 
        "Adilane davran", 
        "Karar vermeden önce herkesi dikkatle dinle", 
        "Hiç kimseye haksızlık etme" 
      ], 
      characterInfo: { 
        name: "Adalet Karakteri", 
        description: "Bu karakter her zaman adil davranır, herkesi eşit görür ve hakkaniyetle hareket eder." 
      }, 
      values: [ 
        { 
          title: "🚫 Adil Kullanım", 
          description: "Başkalarını kötü niyetle kullanma", 
          icon: "ri-scales-3-fill", 
          color: "from-orange-500 to-orange-700" 
        }, 
        { 
          title: "🛡️ Güç ve Adalet", 
          description: "Güçlü olduğun yerde kendi işlerini öncelemez", 
          icon: "ri-shield-star-fill", 
          color: "from-yellow-500 to-yellow-700" 
        }, 
        { 
          title: "🤝 Hakları Gözet", 
          description: "Hak sahiplerine öncelik ver", 
          icon: "ri-hand-heart-fill", 
          color: "from-blue-500 to-blue-700" 
        }, 
        { 
          title: "⚖️ Adil Davran", 
          description: "Her durumda adaletli ol", 
          icon: "ri-balance-fill", 
          color: "from-purple-500 to-purple-700" 
        }, 
        { 
          title: "👂 Dinle ve Karar Ver", 
          description: "Karar vermeden önce herkesi dinle", 
          icon: "ri-ear-fill", 
          color: "from-green-500 to-green-700" 
        }, 
        { 
          title: "❌ Haksızlık Yapma", 
          description: "Kimseye zulmetme", 
          icon: "ri-hand-coin-fill", 
          color: "from-red-500 to-red-700" 
        } 
      ], 
      justiceSection: { 
        title: "Adaletin Temelleri", 
        subtitle: "Adil İnsanlar", 
        description: "Adil insanlar herkesi eşit görür ve hakkaniyetle davranır" 
      } 
    }, 
    ku: { 
      title: "⚖️ Edil be!", 
      subtitle: "Mirovênadil û durist dibin", 
      backToValues: "Vegere Erdeman", 
      additionalRulesTitle: "Rêzikên Edalet Berdewam",
      characterSectionTitle: "Derbarê Karaktera Edalet",
      mainRules: [ 
        "Bi awayekî neyinî ji kesên din istifade neke", 
        "Cihên ku tê da bihêz, bibandor û karbidest î pêşiyê nade kesûkarên xwe", 
        "Pêşiyê bide kesên xwedî maf û heqkirî", 
        "Adilane tevbigere", 
        "Berî ku biryaran bidî, hemû aliyan bi baldarî guhdar bike", 
        "Neheqiyê li kesên din neke" 
      ], 
      characterInfo: { 
        name: "Karaktera Adaletê", 
        description: "Ev karakter her tim bi adaletî tevdigere, hemû kes wek hev dibîne û bi heqqaniyetî tevdigere." 
      }, 
      values: [ 
        { 
          title: "🚫 Bikaranîna Edil", 
          description: "Bi neyîniya xirab ji yên din istîfade neke", 
          icon: "ri-scales-3-fill", 
          color: "from-orange-500 to-orange-700" 
        }, 
        { 
          title: "🛡️ Hêz û Edalet", 
          description: "Li cihê ku tu xurt î karûbarên xwe pêşî nakî", 
          icon: "ri-shield-star-fill", 
          color: "from-yellow-500 to-yellow-700" 
        }, 
        { 
          title: "🤝 Mafan Bibîne", 
          description: "Xwediyên mafan pêşî bide", 
          icon: "ri-hand-heart-fill", 
          color: "from-blue-500 to-blue-700" 
        }, 
        { 
          title: "⚖️ Edil Tevbigere", 
          description: "Di hemû rewşan da edil be", 
          icon: "ri-balance-fill", 
          color: "from-purple-500 to-purple-700" 
        }, 
        { 
          title: "👂 Guhdar Be û Biryar Bide", 
          description: "Berî biryardayînê hemû kes bibihîze", 
          icon: "ri-ear-fill", 
          color: "from-green-500 to-green-700" 
        }, 
        { 
          title: "❌ Neheqî Neke", 
          description: "Li tu kesî zulm neke", 
          icon: "ri-hand-coin-fill", 
          color: "from-red-500 to-red-700" 
        } 
      ], 
      justiceSection: { 
        title: "Bingehên Adaletê", 
        subtitle: "Mirovên Edil", 
        description: "Mirovên edil hemû kes wek hev dibînin û bi heqqaniyetî tevdigerin" 
      } 
    }, 
    ckb: { 
      title: "⚖️ عادڵ بە!", 
      subtitle: "کەسانی عادڵ و دروست دەبین", 
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان", 
      additionalRulesTitle: "بەردەوامی یاساکانی عدالەت",
      characterSectionTitle: "دەربارەی کارەکتەری عدالەت",
      mainRules: [ 
        "بە شێوەیەکی خراپ لە کەسانی تر سوود وەرمەگرە", 
        "لە شوێنەکانی کە بەهێز، کاریگەر و دەسەڵاتداری ئەوان پێشینە نادەنە کارەکانی خۆیان", 
        "پێشینە بدە بە کەسانی خاوەنی مافی ڕاست", 
        "بە عدالەت هەڵسوکەوت بکە", 
        "پێش بریاردان بە وردی گوێ لە هەموو لایەک بگرە", 
        "ناحەقی لە کەسانی トمەکە" 
      ], 
      characterInfo: { 
        name: "کارەکتەری عدالەت", 
        description: "ئەم کارەکتەرە هەمیشە بە عدالەت هەڵسوکەوت دەکات، هەموو کەس بە یەکسان دەبینێت و بە ڕاستودروستی کاردەکات." 
      }, 
      values: [ 
        { 
          title: "🚫 بەکارهێنانی عادڵانە", 
          description: "بە نیازی خراپ سوود لە کەسانی تر وەرمەگرە", 
          icon: "ri-scales-3-fill", 
          color: "from-orange-500 to-orange-700" 
        }, 
        { 
          title: "🛡️ هێز و عدالەت", 
          description: "لەشوێنی بەهێزبوون کارەکانی خۆت پێش نەخە", 
          icon: "ri-shield-star-fill", 
          color: "from-yellow-500 to-yellow-700" 
        }, 
        { 
          title: "🤝 مافەکان بپارێزە", 
          description: "خاوەنانی مافی ڕاست پێشینە بدە", 
          icon: "ri-hand-heart-fill", 
          color: "from-blue-500 to-blue-700" 
        }, 
        { 
          title: "⚖️ عادڵانە هەڵسوکەوت بکە", 
          description: "لە هەموو حاڵەتەکاندا عادڵ بە", 
          icon: "ri-balance-fill", 
          color: "from-purple-500 to-purple-700" 
        }, 
        { 
          title: "👂 گوێبگرە و بریاربدە", 
          description: "پێش بریاردان گوێ لە هەموو کەس بگرە", 
          icon: "ri-ear-fill", 
          color: "from-green-500 to-green-700" 
        }, 
        { 
          title: "❌ ناحەقی مەکە", 
          description: "ستەم لە کەسی مەکە", 
          icon: "ri-hand-coin-fill", 
          color: "from-red-500 to-red-700" 
        } 
      ], 
      justiceSection: { 
        title: "بنەماکانی عدالەت", 
        subtitle: "کەسانی عادڵ", 
        description: "کەسانی عادڵ هەموو کەس بە یەکسان دەبینن و بە عدالەت هەڵسوکەوت دەکەن" 
      } 
    }, 
    en: { 
      title: "⚖️ Be Just!", 
      subtitle: "Becoming fair and honest people", 
      backToValues: "Back to Values", 
      additionalRulesTitle: "Justice Rules Continued",
      characterSectionTitle: "About Justice Character",
      mainRules: [ 
        "Do not take advantage of others with bad intentions", 
        "In places where they are powerful, influential and authoritative, they do not prioritize their own affairs", 
        "They give priority to people who have rights and justice", 
        "They act justly", 
        "Before making decisions, they carefully listen to all sides", 
        "They do not commit injustice to others" 
      ], 
      characterInfo: { 
        name: "Justice Character", 
        description: "This character always acts fairly, sees everyone equally and behaves with righteousness." 
      }, 
      values: [ 
        { 
          title: "🚫 Fair Use", 
          description: "Don't take advantage of others with bad intentions", 
          icon: "ri-scales-3-fill", 
          color: "from-orange-500 to-orange-700" 
        }, 
        { 
          title: "🛡️ Power and Justice", 
          description: "Where you are powerful, don't prioritize your own affairs", 
          icon: "ri-shield-star-fill", 
          color: "from-yellow-500 to-yellow-700" 
        }, 
        { 
          title: "🤝 Protect Rights", 
          description: "Give priority to rightful owners", 
          icon: "ri-hand-heart-fill", 
          color: "from-blue-500 to-blue-700" 
        }, 
        { 
          title: "⚖️ Act Fairly", 
          description: "Be just in all situations", 
          icon: "ri-balance-fill", 
          color: "from-purple-500 to-purple-700" 
        }, 
        { 
          title: "👂 Listen and Decide", 
          description: "Listen to everyone before making decisions", 
          icon: "ri-ear-fill", 
          color: "from-green-500 to-green-700" 
        }, 
        { 
          title: "❌ Don't Be Unjust", 
          description: "Don't oppress anyone", 
          icon: "ri-hand-coin-fill", 
          color: "from-red-500 to-red-700" 
        } 
      ], 
      justiceSection: { 
        title: "Foundations of Justice", 
        subtitle: "Just People", 
        description: "Just people see everyone equally and act with fairness" 
      } 
    } 
  };

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-100 relative overflow-hidden"> 
      {/* Animated Background Elements*/}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Floating Justice Scales */}
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={`scale-${index}`}
            className={`absolute animate-float-scale-${index % 4 + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${index * 2}s`
            }}
          >
            <i className="ri-scales-3-fill text-orange-400 text-4xl"></i>
          </div>
        ))

        }

        {/* Floating Gavels */}
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`gavel-${index}`}
            className={`absolute animate-float-gavel-${index % 3 + 1} opacity-15`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${index * 1.5}s`
            }}
          >
            <i className="ri-gavel-fill text-yellow-500 text-3xl"></i>
          </div>
        ))

        }

        {/* Floating Balance Icons */}
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`balance-${index}`}
            className={`absolute animate-float-balance-${index % 5 + 1} opacity-12`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${index * 3}s`
            }}
          >
            <i className="ri-balance-fill text-orange-300 text-2xl"></i>
          </div>
        ))

        }

        {/* Justice Symbol Particles */}
        {Array.from({ length: 15 }).map((_, index) => (
          <div
            key={`particle-${index}`}
            className={`absolute animate-twinkle-${index % 8 + 1} opacity-20`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${index * 0.5}s`
            }}
          >
            <div className={`w-2 h-2 ${index % 3 === 0 ? 'bg-orange-400' : index % 3 === 1 ? 'bg-yellow-400' : 'bg-amber-400'} rounded-full shadow-lg`}></div>
          </div>
        ))

        }

        {/* Golden Light Rays */}
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={`ray-${index}`}
            className={`absolute animate-light-ray-${index % 6 + 1} opacity-8`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              animationDelay: `${index * 0.8}s`
            }}
          >
            <div className="w-1 h-32 bg-gradient-to-t from-transparent via-yellow-400/30 to-transparent rounded-full"></div>
          </div>
        ))
        }
      </div>

      {/* Language Selector */} 
      <div className="absolute top-4 right-4 z-20"> 
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg"> 
          <select 
            value={currentLang} 
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-orange-700 font-medium cursor-pointer pr-8" 
          > 
            <option value="ku">🟡🔴🟢 Kurmancî</option> 
            <option value="ckb">🟡🔴🟢 سۆرانی</option> 
            <option value="tr">🇹🇷 Türkçe</option> 
            <option value="en">🇬🇧 English</option> 
          </select> 
        </div> 
      </div> 

      {/* Back Button */} 
      <div className="absolute top-4 left-4 z-20"> 
        <Link href={`/values?lang=${currentLang}`}> 
          <button className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap"> 
            <div className="flex items-center space-x-2 text-orange-700"> 
              <i className="ri-arrow-left-circle-fill text-xl"></i> 
              <span className="font-medium">{content[currentLang].backToValues}</span> 
            </div> 
          </button> 
        </Link> 
      </div> 

      <div className="container mx-auto px-4 py-12 pt-20 relative z-10"> 
        {/* Main Content */} 
        <div className="max-w-6xl mx-auto"> 
          {/* Hero Section with Justice Tree Diagram */} 
          <div className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 rounded-3xl shadow-2xl overflow-hidden mb-12 relative"> 
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[700px]"> 
              {/* Justice Tree Diagram */} 
              <div className="flex items-center justify-center p-8 relative"> 
                {/* Classical column decoration */} 
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2"> 
                  <div className="w-20 h-64 bg-white/10 rounded-lg flex flex-col items-center justify-center relative animate-pulse"> 
                    <div className="w-12 h-full bg-white/20 rounded flex items-center justify-center"> 
                      <span className="text-gray-800 font-bold text-lg transform -rotate-90 whitespace-nowrap">Dadmendî</span> 
                    </div> 
                  </div> 
                </div>

                {/* Animated Justice Tree Container*/}
                <div 
                  className="relative z-10 group cursor-pointer"
                  onMouseEnter={() => setIsTreeHovered(true)}
                  onMouseLeave={() => setIsTreeHovered(false)}
                > 
                  {/* Magical Aura around the tree */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-yellow-200/20 via-orange-200/20 to-amber-200/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-2xl"></div>

                  {/* Orbital Justice Elements */}
                  {isTreeHovered && (
                    <>
                      {/* Floating Scales around tree */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 animate-orbit-scale-1">
                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                          <i className="ri-scales-3-fill text-orange-800 text-xl"></i>
                        </div>
                      </div>

                      <div className="absolute top-1/4 right-0 transform translate-x-8 animate-orbit-scale-2">
                        <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                          <i className="ri-balance-fill text-white text-lg"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-1/4 right-0 transform translate-x-6 animate-orbit-scale-3">
                        <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center shadow-lg animate-spin">
                          <i className="ri-gavel-fill text-orange-900 text-sm"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6 animate-orbit-scale-4">
                        <div className="w-14 h-14 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                          <i className="ri-judge-fill text-orange-700 text-2xl"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-1/4 left-0 transform -translate-x-6 animate-orbit-scale-5">
                        <div className="w-9 h-9 bg-orange-300 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                          <i className="ri-hand-heart-fill text-white text-base"></i>
                        </div>
                      </div>

                      <div className="absolute top-1/4 left-0 transform -translate-x-8 animate-orbit-scale-6">
                        <div className="w-11 h-11 bg-amber-500 rounded-full flex items-center justify-center shadow-lg animate-spin">
                          <i className="ri-shield-star-fill text-white text-lg"></i>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Light beams radiating from tree */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-1000">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={`beam-${index}`}
                        className={`absolute animate-light-beam-${index + 1}`}
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) rotate(${index * 45}deg)`,
                          transformOrigin: 'center'
                        }}
                      >
                        <div className="w-1 h-40 bg-gradient-to-t from-transparent via-yellow-400/40 to-transparent rounded-full"></div>
                      </div>
                    ))
                    }
                  </div>

                  {/* Energy ripples */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-yellow-400/30 rounded-full animate-ping"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-orange-400/20 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-amber-400/15 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  </div>

                  {/* Speech bubble */}
                  {isTreeHovered && (
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 animate-bounce-in">
                      <div className="bg-white rounded-2xl px-4 py-2 shadow-lg relative">
                        <div className="text-orange-700 font-bold text-sm whitespace-nowrap">⚖️ Adaletli!</div>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                          <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-white"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sparkle effects */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {Array.from({ length: 12 }).map((_, index) => (
                      <div
                        key={`sparkle-${index}`}
                        className={`absolute animate-sparkle-${index % 6 + 1} text-yellow-400`}
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      >
                        <i className="ri-star-fill text-lg"></i>
                      </div>
                    ))
                    }
                  </div>

                  {/* Main Tree Image with enhanced hover effects */}
                  <img 
                    src="https://readdy.ai/api/search-image?query=Justice%20tree%20diagram%20illustration%20with%20golden%20orange%20fruit%20and%20green%20leaves%2C%20showing%206%20branches%20with%20text%20boxes%20connected%20by%20orange%20lines%2C%20central%20golden%20sphere%20labeled%20justice%20in%20center%2C%20educational%20diagram%20style%2C%20warm%20orange%20yellow%20background%2C%20clean%20minimalist%20design%20for%20children%20values%20education&width=500&height=600&seq=justice-tree-diagram&orientation=portrait" 
                    alt="Adalet Ağacı Diyagramı" 
                    className="w-96 h-[500px] object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:brightness-110 animate-gentle-float" 
                  /> 

                  {/* Enhanced Justice scale icon */}
                  <div className="absolute -bottom-4 -right-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                    <div className="bg-yellow-400 rounded-full p-4 shadow-lg relative group-hover:shadow-2xl">
                      {/* Glowing effect */}
                      <div className="absolute -inset-2 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 animate-pulse"></div>
                      <i className="ri-scales-3-fill text-3xl text-orange-800 relative z-10 group-hover:animate-pulse"></i>
                      
                      {/* Orbiting mini stars */}
                      <div className="absolute -top-2 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <i className="ri-star-fill text-xs text-yellow-200 animate-spin"></i>
                      </div>
                      <div className="absolute -bottom-1 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <i className="ri-heart-fill text-xs text-orange-300 animate-bounce"></i>
                      </div>
                    </div>
                  </div>
                </div> 
              </div> 

              {/* Content */} 
              <div className="p-8 text-gray-800"> 
                <div className="bg-orange-200/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block mb-6"> 
                  <div className="w-8 h-8 inline-flex items-center justify-center mr-3"> 
                    <i className="ri-scales-3-fill text-orange-800 text-2xl"></i> 
                  </div> 
                  <span className="font-bold text-2xl">{content[currentLang].title}</span> 
                </div> 

                <p className="text-xl mb-8 text-gray-700 font-medium"> 
                  {content[currentLang].subtitle} 
                </p> 

                {/* First three rules */} 
                <div className="space-y-4">
                  {content[currentLang].mainRules.slice(0, 3).map((rule, index) => (
                    <div
                      key={index}
                      className="group bg-white/70 backdrop-blur-sm rounded-xl p-4 hover:bg-white/90 hover:shadow-2xl transition-all duration-700 cursor-pointer transform hover:scale-105 hover:-rotate-1 hover:translate-y-1 relative overflow-hidden"
                      style={{
                        animationDelay: `${index * 200}ms`,
                        animation: `ruleSlideIn 0.8s ease-out forwards`
                      }}
                    >
                      {/* Magical hover background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-200/0 via-yellow-200/30 to-orange-200/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>

                      {/* Floating sparkles that appear on hover */}
                      <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                          <div className="w-1 h-1 bg-orange-400 rounded-full animate-twinkle-2"></div>
                          <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-twinkle-3"></div>
                        </div>
                      </div>

                      {/* Dancing emoji decorations */}
                      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="text-2xl animate-spin-slow">
                          {index === 0 ? '⚖️' : index === 1 ? '🛡️' : '🤝'}
                        </div>
                      </div>

                      {/* Main content with enhanced styling */}
                      <div className="flex items-start space-x-3 relative z-10">
                        <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-yellow-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 group-hover:shadow-lg">
                          <i className="ri-circle-fill text-white text-sm group-hover:animate-pulse"></i>
                        </div>
                        <p className="text-gray-800 font-medium leading-relaxed group-hover:text-gray-900 transition-colors duration-300 group-hover:font-semibold">
                          {rule}
                        </p>
                      </div>

                      {/* Floating star decoration */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center animate-spin-slow">
                          <i className="ri-star-fill text-white text-xs"></i>
                        </div>
                      </div>

                      {/* Rainbow shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Secondary shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-200/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-800"></div>

                      {/* Bouncing justice scale at corner */}
                      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="w-4 h-4 bg-orange-400 rounded-full flex items-center justify-center">
                          <i className="ri-scales-3-fill text-white text-xs animate-pulse"></i>
                        </div>
                      </div>

                      {/* Color-changing border effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-orange-400 group-hover:animate-pulse transition-all duration-500"></div>

                      {/* Floating mini gavels */}
                      <div className="absolute top-3 right-8 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-float-mini">
                        <i className="ri-gavel-fill text-xs text-yellow-500 animate-spin"></i>
                      </div>

                      {/* Bottom left decoration */}
                      <div className="absolute bottom-3 left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-bounce-slow">
                        <i className="ri-balance-fill text-xs text-orange-500 animate-pulse"></i>
                      </div>
                    </div>
                  ))
                  }
                </div>
              </div> 
            </div> 
          </div> 

          {/* Additional Justice Rules Section */} 
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12"> 
            <h2 className="text-3xl font-bold text-center text-orange-800 mb-8 font-pacifico"> 
              {content[currentLang].additionalRulesTitle}
            </h2> 
            <div className="grid md:grid-cols-2 gap-6"> 
              {content[currentLang].mainRules.slice(3).map((rule, index) => ( 
                <div key={index + 3} className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6 border-l-4 border-orange-500"> 
                  <div className="flex items-start space-x-3"> 
                    <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full flex-shrink-0 mt-1"> 
                      <span className="text-white text-sm font-bold">{index + 4}</span> 
                    </div> 
                    <p className="text-gray-700 font-medium leading-relaxed"> 
                      {rule} 
                    </p> 
                  </div> 
                </div> 
              ))} 
            </div> 
          </div> 

          {/* Justice Foundation Section */} 
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl shadow-2xl p-8 mb-12 text-white"> 
            <div className="text-center mb-8"> 
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full"> 
                <i className="ri-balance-fill text-4xl"></i> 
              </div> 
              <h2 className="text-3xl font-bold mb-2 font-pacifico"> 
                {content[currentLang].justiceSection.title} 
              </h2> 
              <p className="text-xl text-yellow-100 mb-4"> 
                {content[currentLang].justiceSection.subtitle} 
              </p> 
              <p className="text-yellow-200 text-lg"> 
                {content[currentLang].justiceSection.description} 
              </p> 
            </div> 
          </div> 

          {/* Interactive Value Cards */} 
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"> 
            {content[currentLang].values.map((value, index) => ( 
              <div 
                key={index} 
                className={`bg-gradient-to-br ${value.color} rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer`} 
                style={{ 
                  animationDelay: `${index * 0.1}s` 
                }} 
              > 
                <div className="text-white text-center"> 
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full"> 
                    <i className={`${value.icon} text-2xl`}></i> 
                  </div> 
                  <h3 className="text-lg font-bold mb-3 font-pacifico"> 
                    {value.title} 
                  </h3> 
                  <p className="text-white/90 text-sm leading-relaxed"> 
                    {value.description} 
                  </p> 
                </div> 
              </div> 
            ))} 
          </div> 

          {/* Character Info */} 
          <div className="bg-gradient-to-r from-orange-600 to-yellow-600 rounded-3xl shadow-2xl p-8 text-white text-center"> 
            <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full"> 
              <i className="ri-judge-fill text-4xl"></i> 
            </div> 
            <h2 className="text-3xl font-bold mb-4 font-pacifico"> 
              {content[currentLang].characterInfo.name} 
            </h2> 
            <p className="text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed"> 
              {content[currentLang].characterInfo.description} 
            </p> 
          </div> 

          {/* Decorative Elements */} 
          <div className="relative mt-12"> 
            <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-orange-200 opacity-30"> 
              <i className="ri-scales-line text-4xl animate-pulse"></i> 
            </div> 
            <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-yellow-200 opacity-30"> 
              <i className="ri-balance-fill text-3xl animate-bounce"></i> 
            </div> 
            <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-orange-300 opacity-30"> 
              <div style={{animationName: 'pulse', animationDuration: '2s', animationIterationCount: 'infinite', animationDelay: '1s'}}> 
                <i className="ri-gavel-fill text-3xl"></i> 
              </div> 
            </div> 
          </div> 
        </div> 
      </div> 

      {/* Enhanced CSS Animations */} 
      <style jsx>{`
        /* Performance optimized animations */ 
        * { 
          backface-visibility: hidden; 
          -webkit-backface-visibility: hidden; 
        } 

        /* GPU acceleration */ 
        [class*="animate-"] { 
          transform: translateZ(0); 
          will-change: transform, opacity; 
        } 

        /* Gentle floating animation for the tree */ 
        @keyframes gentle-float { 
          0%, 100% { 
            transform: translateY(0px) translateZ(0); 
          } 
          50% { 
            transform: translateY(-8px) translateZ(0); 
          } 
        } 
        .animate-gentle-float { 
          animation: gentle-float 4s ease-in-out infinite; 
        } 

        /* Orbital animations for justice elements */ 
        @keyframes orbit-scale-1 { 
          0% { 
            transform: translate(-50%, -50%) rotate(0deg) translateY(-60px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(-50%, -50%) rotate(360deg) translateY(-60px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        @keyframes orbit-scale-2 { 
          0% { 
            transform: translate(50%, -50%) rotate(0deg) translateY(-50px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(50%, -50%) rotate(360deg) translateY(-50px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        @keyframes orbit-scale-3 { 
          0% { 
            transform: translate(50%, 50%) rotate(0deg) translateY(-40px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(50%, 50%) rotate(360deg) translateY(-40px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        @keyframes orbit-scale-4 { 
          0% { 
            transform: translate(-50%, 50%) rotate(0deg) translateY(-70px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(-50%, 50%) rotate(360deg) translateY(-70px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        @keyframes orbit-scale-5 { 
          0% { 
            transform: translate(-50%, 50%) rotate(0deg) translateY(-45px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(-50%, 50%) rotate(360deg) translateY(-45px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        @keyframes orbit-scale-6 { 
          0% { 
            transform: translate(-50%, -50%) rotate(0deg) translateY(-55px) rotate(0deg) translateZ(0); 
            opacity: 0; 
          } 
          10% { 
            opacity: 1; 
          } 
          90% { 
            opacity: 1; 
          } 
          100% { 
            transform: translate(-50%, -50%) rotate(360deg) translateY(-55px) rotate(-360deg) translateZ(0); 
            opacity: 0; 
          } 
        } 

        /* Apply orbital animations */ 
        .animate-orbit-scale-1 { animation: orbit-scale-1 3s linear infinite; } 
        .animate-orbit-scale-2 { animation: orbit-scale-2 3.5s linear infinite; } 
        .animate-orbit-scale-3 { animation: orbit-scale-3 4s linear infinite; } 
        .animate-orbit-scale-4 { animation: orbit-scale-4 3.2s linear infinite; } 
        .animate-orbit-scale-5 { animation: orbit-scale-5 3.8s linear infinite; } 
        .animate-orbit-scale-6 { animation: orbit-scale-6 4.2s linear infinite; } 

        /* Light beam animations */ 
        @keyframes light-beam-1 { 
          0%, 100% { 
            opacity: 0; 
          } 
          50% { 
            opacity: 0.8; 
          } 
        } 
        @keyframes light-beam-2 { 
          0%, 100% { 
            opacity: 0; 
          } 
          60% { 
            opacity: 0.6; 
          } 
        } 
        @keyframes light-beam-3 { 
          0%, 100% { 
            opacity: 0; 
          } 
          40% { 
            opacity: 0.7; 
          } 
        } 
        @keyframes light-beam-4 { 
          0%, 100% { 
            opacity: 0; 
          } 
          55% { 
            opacity: 0.5; 
          } 
        } 
        @keyframes light-beam-5 { 
          0%, 100% { 
            opacity: 0; 
          } 
          45% { 
            opacity: 0.8; 
          } 
        } 
        @keyframes light-beam-6 { 
          0%, 100% { 
            opacity: 0; 
          } 
          35% { 
            opacity: 0.6; 
          } 
        } 
        @keyframes light-beam-7 { 
          0%, 100% { 
            opacity: 0; 
          } 
          50% { 
            opacity: 0.7; 
          } 
        } 
        @keyframes light-beam-8 { 
          0%, 100% { 
            opacity: 0; 
          } 
          65% { 
            opacity: 0.5; 
          } 
        } 

        .animate-light-beam-1 { animation: light-beam-1 2s ease-in-out infinite; } 
        .animate-light-beam-2 { animation: light-beam-2 2.2s ease-in-out infinite; } 
        .animate-light-beam-3 { animation: light-beam-3 2.4s ease-in-out infinite; } 
        .animate-light-beam-4 { animation: light-beam-4 2.6s ease-in-out infinite; } 
        .animate-light-beam-5 { animation: light-beam-5 2.8s ease-in-out infinite; } 
        .animate-light-beam-6 { animation: light-beam-6 3s ease-in-out infinite; } 
        .animate-light-beam-7 { animation: light-beam-7 3.2s ease-in-out infinite; } 
        .animate-light-beam-8 { animation: light-beam-8 3.4s ease-in-out infinite; } 

        /* Sparkle animations */ 
        @keyframes sparkle-1 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) translateZ(0); 
          } 
          50% { 
            opacity: 1; 
            transform: scale(1) translateZ(0); 
          } 
        } 
        @keyframes sparkle-2 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 1; 
            transform: scale(1.2) rotate(180deg) translateZ(0); 
          } 
        } 
        @keyframes sparkle-3 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) translateZ(0); 
          } 
          30% { 
            opacity: 1; 
            transform: scale(0.8) translateZ(0); 
          } 
          70% { 
            opacity: 1; 
            transform: scale(1.1) translateZ(0); 
          } 
        } 
        @keyframes sparkle-4 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 1; 
            transform: scale(1) rotate(360deg) translateZ(0); 
          } 
        } 
        @keyframes sparkle-5 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) translateZ(0); 
          } 
          25% { 
            opacity: 0.8; 
            transform: scale(1.3) translateZ(0); 
          } 
          75% { 
            opacity: 0.8; 
            transform: scale(0.7) translateZ(0); 
          } 
        } 
        @keyframes sparkle-6 { 
          0%, 100% { 
            opacity: 0; 
            transform: scale(0) rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 1; 
            transform: scale(0.9) rotate(-180deg) translateZ(0); 
          } 
        } 

        .animate-sparkle-1 { animation: sparkle-1 1.5s ease-in-out infinite; } 
        .animate-sparkle-2 { animation: sparkle-2 2s ease-in-out infinite 0.5s; } 
        .animate-sparkle-3 { animation: sparkle-3 1.8s ease-in-out infinite 1s; } 
        .animate-sparkle-4 { animation: sparkle-4 2.2s ease-in-out infinite; } 
        .animate-sparkle-5 { animation: sparkle-5 1.7s ease-in-out infinite; } 
        .animate-sparkle-6 { animation: sparkle-6 2.1s ease-in-out infinite; } 

        /* Bounce in animation */ 
        @keyframes bounce-in { 
          0% { 
            opacity: 0; 
            transform: translate(-50%, -50%) scale(0.3) translateZ(0); 
          } 
          50% { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1.05) translateZ(0); 
          } 
          70% { 
            transform: translate(-50%, -50%) scale(0.9) translateZ(0); 
          } 
          100% { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1) translateZ(0); 
          } 
        } 
        .animate-bounce-in { 
          animation: bounce-in 0.6s ease-out; 
        } 

        /* Background floating elements */ 
        @keyframes float-scale-1 { 
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) translateZ(0); 
          } 
          33% { 
            transform: translateY(-20px) rotate(120deg) translateZ(0); 
          } 
          66% { 
            transform: translateY(10px) rotate(240deg) translateZ(0); 
          } 
        } 
        @keyframes float-scale-2 { 
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) translateZ(0); 
          } 
          50% { 
            transform: translateY(-30px) rotate(180deg) translateZ(0); 
          } 
        } 
        @keyframes float-scale-3 { 
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) translateZ(0); 
          } 
          25% { 
            transform: translateY(-15px) rotate(90deg) translateZ(0); 
          } 
          75% { 
            transform: translateY(25px) rotate(270deg) translateZ(0); 
          } 
        } 
        @keyframes float-scale-4 { 
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) translateZ(0); 
          } 
          40% { 
            transform: translateY(-25px) rotate(144deg) translateZ(0); 
          } 
          80% { 
            transform: translateY(15px) rotate(288deg) translateZ(0); 
          } 
        } 

        .animate-float-scale-1 { animation: float-scale-1 6s ease-in-out infinite; } 
        .animate-float-scale-2 { animation: float-scale-2 8s ease-in-out infinite; } 
        .animate-float-scale-3 { animation: float-scale-3 7s ease-in-out infinite; } 
        .animate-float-scale-4 { animation: float-scale-4 9s ease-in-out infinite; } 

        @keyframes float-gavel-1 { 
          0%, 100% { 
            transform: translateX(0px) translateY(0px) rotate(0deg) translateZ(0); 
          } 
          50% { 
            transform: translateX(20px) translateY(-15px) rotate(180deg) translateZ(0); 
          } 
        } 
        @keyframes float-gavel-2 { 
          0%, 100% { 
            transform: translateX(0px) translateY(0px) rotate(0deg) translateZ(0); 
          } 
          50% { 
            transform: translateX(-25px) translateY(20px) rotate(360deg) translateZ(0); 
          } 
        } 
        @keyframes float-gavel-3 { 
          0%, 100% { 
            transform: translateX(0px) translateY(0px) rotate(0deg) translateZ(0); 
          } 
          33% { 
            transform: translateX(15px) translateY(-10px) rotate(120deg) translateZ(0); 
          } 
          66% { 
            transform: translateX(-10px) translateY(25px) rotate(240deg) translateZ(0); 
          } 
        } 

        .animate-float-gavel-1 { animation: float-gavel-1 10s ease-in-out infinite; } 
        .animate-float-gavel-2 { animation: float-gavel-2 12s ease-in-out infinite; } 
        .animate-float-gavel-3 { animation: float-gavel-3 11s ease-in-out infinite; } 

        @keyframes float-balance-1 { 
          0%, 100% { 
            transform: translateY(0px) scale(1) translateZ(0); 
          } 
          50% { 
            transform: translateY(-18px) scale(1.1) translateZ(0); 
          } 
        } 
        @keyframes float-balance-2 { 
          0%, 100% { 
            transform: translateY(0px) scale(1) translateZ(0); 
          } 
          50% { 
            transform: translateY(22px) scale(0.9) translateZ(0); 
          } 
        } 
        @keyframes float-balance-3 { 
          0%, 100% { 
            transform: translateY(0px) scale(1) translateZ(0); 
          } 
          33% { 
            transform: translateY(-12px) scale(1.05) translateZ(0); 
          } 
          66% { 
            transform: translateY(16px) scale(0.95) translateZ(0); 
          } 
        } 
        @keyframes float-balance-4 { 
          0%, 100% { 
            transform: translateY(0px) scale(1) translateZ(0); 
          } 
          50% { 
            transform: translateY(-28px) scale(1.15) translateZ(0); 
          } 
        } 
        @keyframes float-balance-5 { 
          0%, 100% { 
            transform: translateY(0px) scale(1) translateZ(0); 
          } 
          50% { 
            transform: translateY(14px) scale(0.85) translateZ(0); 
          } 
        } 

        .animate-float-balance-1 { animation: float-balance-1 5s ease-in-out infinite; } 
        .animate-float-balance-2 { animation: float-balance-2 7s ease-in-out infinite; } 
        .animate-float-balance-3 { animation: float-balance-3 6s ease-in-out infinite; } 
        .animate-float-balance-4 { animation: float-balance-4 8s ease-in-out infinite; } 
        .animate-float-balance-5 { animation: float-balance-5 6.5s ease-in-out infinite; } 

        /* Twinkle animations for particles */ 
        @keyframes twinkle-1 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          50% { opacity: 1; transform: scale(1) translateZ(0); } 
        } 
        @keyframes twinkle-2 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          30% { opacity: 1; transform: scale(1.2) translateZ(0); } 
        } 
        @keyframes twinkle-3 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          70% { opacity: 1; transform: scale(0.8) translateZ(0); } 
        } 
        @keyframes twinkle-4 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          40% { opacity: 1; transform: scale(1.1) translateZ(0); } 
        } 
        @keyframes twinkle-5 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          60% { opacity: 1; transform: scale(0.9) translateZ(0); } 
        } 
        @keyframes twinkle-6 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          25% { opacity: 1; transform: scale(1.3) translateZ(0); } 
        } 
        @keyframes twinkle-7 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          55% { opacity: 1; transform: scale(0.7) translateZ(0); } 
        } 
        @keyframes twinkle-8 { 
          0%, 100% { opacity: 0; transform: scale(0) translateZ(0); } 
          45% { opacity: 1; transform: scale(1.4) translateZ(0); } 
        } 

        .animate-twinkle-1 { animation: twinkle-1 2s ease-in-out infinite; } 
        .animate-twinkle-2 { animation: twinkle-2 2.5s ease-in-out infinite; } 
        .animate-twinkle-3 { animation: twinkle-3 3s ease-in-out infinite; } 
        .animate-twinkle-4 { animation: twinkle-4 2.2s ease-in-out infinite; } 
        .animate-twinkle-5 { animation: twinkle-5 2.8s ease-in-out infinite; } 
        .animate-twinkle-6 { animation: twinkle-6 3.2s ease-in-out infinite; } 
        .animate-twinkle-7 { animation: twinkle-7 2.6s ease-in-out infinite; } 
        .animate-twinkle-8 { animation: twinkle-8 3.4s ease-in-out infinite; } 

        /* Light ray animations */ 
        @keyframes light-ray-1 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.6; 
            transform: rotate(180deg) translateZ(0); 
          } 
        } 
        @keyframes light-ray-2 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.4; 
            transform: rotate(360deg) translateZ(0); 
          } 
        } 
        @keyframes light-ray-3 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.5; 
            transform: rotate(-180deg) translateZ(0); 
          } 
        } 
        @keyframes light-ray-4 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.7; 
            transform: rotate(270deg) translateZ(0); 
          } 
        } 
        @keyframes light-ray-5 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.3; 
            transform: rotate(-270deg) translateZ(0); 
          } 
        } 
        @keyframes light-ray-6 { 
          0%, 100% { 
            opacity: 0; 
            transform: rotate(0deg) translateZ(0); 
          } 
          50% { 
            opacity: 0.8; 
            transform: rotate(90deg) translateZ(0); 
          } 
        } 

        .animate-light-ray-1 { animation: light-ray-1 8s linear infinite; } 
        .animate-light-ray-2 { animation: light-ray-2 10s linear infinite; } 
        .animate-light-ray-3 { animation: light-ray-3 12s linear infinite; } 
        .animate-light-ray-4 { animation: light-ray-4 9s linear infinite; } 
        .animate-light-ray-5 { animation: light-ray-5 11s linear infinite; } 
        .animate-light-ray-6 { animation: light-ray-6 13s linear infinite; } 

        /* Reduced motion support */ 
        @media (prefers-reduced-motion: reduce) { 
          * { 
            animation-duration: 0.01ms !important; 
            animation-iteration-count: 1 !important; 
            transition-duration: 0.01ms !important; 
          } 
        } 
      `}</style> 
    </div> 
  ); 
}
