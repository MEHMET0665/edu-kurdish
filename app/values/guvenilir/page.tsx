
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GuvenilirPage() {
  const [currentLang, setCurrentLang] = useState('tr');

  const content = {
    tr: {
      title: "🤝 Güvenilir Ol!",
      subtitle: "Güvenilir ve adaletli insanlar oluyoruz",
      backToValues: "Erdemlere Dön",
      additionalRulesTitle: "Güvenilirlik Kuralları Devamı",
      characterSectionTitle: "Güvenilirlik Karakteri Hakkında",
      mainRules: [
        "Davranışlarını kurallara ve ilkelere göre şekillendir. Herkesin hakkını ver.",
        "Kaynakları adaletle paylaştır.",
        "Önceliği hak sahiplerine ver, kendi işlerini ve çıkarlarını öne çıkarma.",
        "Karar vermeden önce herkesi dikkatle dinle.",
        "Kimseyi sebepsiz yere suçlama.",
        "Hiç kimseye adaletsizlik etme."
      ],
      characterInfo: {
        name: "Güvenilirlik Karakteri",
        description: "Bu karakter her zaman sözünde durur, güvenilir davranır ve adaletle hareket eder."
      },
      values: [
        {
          title: "📋 Kurallara Uy",
          description: "Davranışlarını kurallara ve ilkelere göre şekillendir",
          icon: "ri-shield-check-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "⚖️ Eşit Davran",
          description: "Kaynakları adaletle paylaştır",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🤝 Hak Sahiplerini Koru",
          description: "Önceliği hak sahiplerine ver, kendi işlerini öne çıkarma",
          icon: "ri-hand-heart-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "👂 Dinle ve Karar Ver",
          description: "Karar vermeden önce herkesi dikkatle dinle",
          icon: "ri-ear-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "🚫 Suçlama Yapma",
          description: "Kimseyi sebepsiz yere suçlama",
          icon: "ri-user-forbid-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "❌ Haksızlık Yapma",
          description: "Hiç kimseye adaletsizlik etme",
          icon: "ri-close-circle-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      trustSection: {
        title: "Güven ve Adalet",
        subtitle: "Her zaman güvenilir ol",
        description: "Güvenilir insanlar sözlerinde dururlar ve adaletli davranırlar"
      }
    },
    ku: {
      title: "🤝 Pêbawer be!",
      subtitle: "Mirovên pêbawer û edible dibin",
      backToValues: "Vegere Erdeman",
      additionalRulesTitle: "Rêzikên Pêbaweriyê Berdewam",
      characterSectionTitle: "Derbarê Karaktera Pêbaweriyê",
      mainRules: [
        "Tevgerên xwe li gor rêzik û prensîban çê bike. Mafê her kesî bide.",
        "Çavkaniyan bi adaletî parve bike.",
        "Pêşîyê bide kesên xwedî maf û heqkirî, karûbarên û berjewendiyên xwe pêş nexe.",
        "Berî ku biryaran bidî, hemû aliyan bi baldarî guhdar bike.",
        "Kesî belasebeb sûcdar neke.",
        "Li tu kesî adaletsizî neke."
      ],
      characterInfo: {
        name: "Karaktera Pêbaweriyê",
        description: "Ev karakter her tim li ser soza xwe radiweste, pêbawer tevdigere û bi adaletî tevdigere."
      },
      values: [
        {
          title: "📋 Li Rêzikan Bigire",
          description: "Tevgerên xwe li gor rêzik û prensîban çê bike",
          icon: "ri-shield-check-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "⚖️ Wekhev Tevbigere",
          description: "Çavkaniyan bi adaletî parve bike",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🤝 Xwediyên Mafan Biparêze",
          description: "Pêşîneyê bide xwediyên mafan, karên xwe pêş nexe",
          icon: "ri-hand-heart-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "👂 Guhdar Be û Biryar Bide",
          description: "Berî biryardayînê hemû kes bi baldarî bibihîze",
          icon: "ri-ear-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "🚫 Suçkirin Neke",
          description: "Tu kesî bê sedem suçdar neke",
          icon: "ri-user-forbid-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "❌ Adaletsizî Neke",
          description: "Li tu kesî adaletsizî neke",
          icon: "ri-close-circle-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      trustSection: {
        title: "Bawer û Adalet",
        subtitle: "Her tim pêbawer be",
        description: "Mirovên pêbawer li ser soza xwe radiwesten û bi adaletî tevdigerin"
      }
    },
    ckb: {
      title: "🤝 متمانەپێکراو بە!",
      subtitle: "کەسانی متمانەپێکراو و عادڵ دەبین",
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان",
      additionalRulesTitle: "بەردەوامی یاساکانی متمانەپێکراوی",
      characterSectionTitle: "دەربارەی کارەکتەری متمانەپێکراوی",
      mainRules: [
        "هەڵسوکەوتەکانت بە پێی یاسا و بنەماکان بکە. مافی هەمووان بدە.",
        "سەرچاوەکان بە عدالەت دابەش بکە.",
        "پێشینە بدە بە خاوەنانی مافی ڕاست، کارە کەسییەکانت و بەرژەوەندییەکانت پێش نەخە.",
        "پێش بریاردان بە وردی گوێ لە هەموو لایەک بگرە.",
        "کەسی بەبێ هۆکار تاوانبار مەکە.",
        "لە هیچ کەس عدالەتسیزی مەکە."
      ],
      characterInfo: {
        name: "کارەکتەری متمانەپێکراوی",
        description: "ئەم کارەکتەرە هەمیشە لەسەر بەڵێنەکانی دەوەستێت، متمانەپێکراو هەڵسوکەوت دەکات و بە عدالەت کاردەکات."
      },
      values: [
        {
          title: "📋 پەیڕەوی لە یاسا بکە",
          description: "هەڵسوکەوتەکانت بە پێی یاسا و بنەماکان بکە",
          icon: "ri-shield-check-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "⚖️ یەکسان هەڵسوکەوت بکە",
          description: "سەرچاوەکان بە عدالەت دابەش بکە",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🤝 خاوەنانی مافی ڕاست بپارێزە",
          description: "پێشینە بە خاوەنانی مافی ڕاست بدە، کارەکانی خۆت پێش مەخە",
          icon: "ri-hand-heart-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "👂 گوێبگرە و بریار بە",
          description: "پێش بریاردان بە وردی گوێ لە هەموو کەس بگرە",
          icon: "ri-ear-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "🚫 تۆمەتبار مەکە",
          description: "هیچ کەس بەبێ هۆکار تاوانبار مەکە",
          icon: "ri-user-forbid-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "❌ عدالەتسیزی مەکە",
          description: "لە هیچ کەس عدالەتسیزی مەکە",
          icon: "ri-close-circle-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      trustSection: {
        title: "متمانە و عدالەت",
        subtitle: "هەمیشە متمانەپێکراو بە",
        description: "کەسانی متمانەپێکراو لەسەر بەڵێنەکانیان دەوەستن و بە عدالەت هەڵسوکەوت دەکەن"
      }
    },
    en: {
      title: "🤝 Be Trustworthy!",
      subtitle: "Becoming trustworthy and fair people",
      backToValues: "Back to Values",
      additionalRulesTitle: "Trustworthiness Rules Continued",
      characterSectionTitle: "About Trustworthiness Character",
      mainRules: [
        "Shape your behavior according to rules and principles. Give everyone their rights.",
        "Share resources fairly.",
        "Give priority to those who have rights and justice, not to your own affairs and interests.",
        "Before making decisions, listen carefully to all sides.",
        "Don't blame anyone without reason.",
        "Don't do injustice to anyone."
      ],
      characterInfo: {
        name: "Trustworthiness Character",
        description: "This character always keeps promises, behaves trustworthily and acts with justice."
      },
      values: [
        {
          title: "📋 Follow Rules",
          description: "Shape your behavior according to rules and principles",
          icon: "ri-shield-check-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "⚖️ Treat Equally",
          description: "Share resources fairly",
          icon: "ri-scales-3-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "🤝 Protect Right Holders",
          description: "Give priority to rightful owners, don't put your own affairs first",
          icon: "ri-hand-heart-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "👂 Listen and Decide",
          description: "Listen to everyone carefully before making decisions",
          icon: "ri-ear-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "🚫 Don't Blame",
          description: "Don't blame anyone without reason",
          icon: "ri-user-forbid-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "❌ Don't Be Unjust",
          description: "Don't do injustice to anyone",
          icon: "ri-close-circle-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      trustSection: {
        title: "Trust and Justice",
        subtitle: "Always be trustworthy",
        description: "Trustworthy people keep their promises and act fairly"
      }
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-100">
      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-teal-700 font-medium cursor-pointer pr-8"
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
            <div className="flex items-center space-x-2 text-teal-700">
              <i className="ri-arrow-left-circle-fill text-xl"></i>
              <span className="font-medium">{content[currentLang].backToValues}</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with Character */}
          <div className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 rounded-3xl shadow-2xl overflow-hidden mb-12 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[700px]">
              {/* Character Image */}
              <div className="flex items-center justify-center p-8 relative">
                {/* Classical column decoration */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-20 h-64 bg-white/10 rounded-lg flex flex-col items-center justify-center relative">
                    <div className="w-12 h-full bg-white/20 rounded flex items-center justify-center">
                      <span className="text-gray-800 font-bold text-lg transform -rotate-90 whitespace-nowrap">Pêbawer</span>
                    </div>
                  </div>
                </div>

                {/* Animated Character Container */}
                <div className="relative z-10 group">
                  {/* Floating magical aura around character */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-cyan-200/30 via-teal-200/30 to-blue-200/30 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-xl"></div>

                  {/* Moving sparkles around character */}
                  <div className="absolute -top-4 -left-4 w-3 h-3 bg-yellow-400 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute -top-2 right-8 w-2 h-2 bg-pink-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="absolute top-12 -right-6 w-2 h-2 bg-blue-400 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-600"></div>
                  <div className="absolute bottom-16 -left-6 w-3 h-3 bg-green-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-800"></div>
                  <div className="absolute -bottom-4 right-12 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Orbiting elements around character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full animate-orbit-1 flex items-center justify-center">
                      <i className="ri-star-fill text-white text-xs"></i>
                    </div>
                    <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full animate-orbit-2 flex items-center justify-center">
                      <i className="ri-heart-fill text-white text-xs"></i>
                    </div>
                    <div className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-orbit-3 flex items-center justify-center">
                      <i className="ri-shield-check-fill text-white text-xs"></i>
                    </div>
                    <div className="absolute top-3/4 left-3/4 w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-orbit-4 flex items-center justify-center">
                      <i className="ri-magic-fill text-white text-xs"></i>
                    </div>
                  </div>

                  {/* Character image with enhanced animations */}
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20business%20man%20character%20in%20dark%20gray%20suit%20pointing%20finger%20up%20with%20confident%20trustworthy%20expression%2C%203D%20cartoon%20style%20for%20children%20educational%20content%2C%20clean%20background%2C%20reliable%20and%20fair%20appearance%2C%20representing%20trustworthiness%20and%20justice%20values&width=400&height=500&seq=trustworthy-character-final&orientation=portrait"
                    alt={content[currentLang].characterInfo.name}
                    className="w-80 h-96 object-top rounded-2xl shadow-xl transform transition-all duration-700 group-hover:scale-110 group-hover:shadow-2xl group-hover:-rotate-2 animate-gentle-float cursor-pointer"
                  />

                  {/* Badge with rotation animation */}
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full p-4 shadow-lg transform group-hover:rotate-[360deg] group-hover:scale-125 transition-all duration-1000 group-hover:shadow-2xl">
                    <i className="ri-shield-check-fill text-3xl text-white animate-pulse group-hover:animate-spin"></i>
                  </div>

                  {/* Floating trust symbols */}
                  <div className="absolute top-8 -left-8 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce-slow">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <i className="ri-hand-heart-fill text-teal-600 text-xl"></i>
                    </div>
                  </div>

                  <div className="absolute bottom-12 -right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-bounce-slow">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <i className="ri-scales-3-fill text-orange-600 text-xl"></i>
                    </div>
                  </div>

                  <div className="absolute top-1/2 -left-12 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-bounce-slow">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                      <i className="ri-user-star-fill text-purple-600 text-xl"></i>
                    </div>
                  </div>

                  {/* Glowing rays emanating from character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-1000">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-cyan-300/50 to-transparent transform rotate-0 animate-ray-1"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-teal-300/50 to-transparent transform rotate-45 animate-ray-2 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-blue-300/50 to-transparent transform rotate-90 animate-ray-3 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-purple-300/50 to-transparent transform rotate-135 animate-ray-4 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-pink-300/50 to-transparent transform rotate-180 animate-ray-1 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-yellow-300/50 to-transparent transform rotate-225 animate-ray-2 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-green-300/50 to-transparent transform rotate-270 animate-ray-3 absolute top-0 left-0"></div>
                      <div className="w-2 h-32 bg-gradient-to-t from-transparent via-orange-300/50 to-transparent transform rotate-315 animate-ray-4 absolute top-0 left-0"></div>
                    </div>
                  </div>

                  {/* Character's speech bubble */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce-gentle">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg border border-cyan-200 relative">
                      <p className="text-teal-800 font-bold text-sm whitespace-nowrap">
                        {currentLang === 'tr' ? '✨ Güvenilir!' : 
                         currentLang === 'ku' ? '✨ Pêbawer!' :
                         currentLang === 'ckb' ? '✨ متمانەپێکراو!' :
                         '✨ Trustworthy!'}
                      </p>
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-b border-r border-cyan-200"></div>
                    </div>
                  </div>

                  {/* Energy waves */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-cyan-300/30 rounded-full animate-energy-wave-1"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-teal-300/30 rounded-full animate-energy-wave-2"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-blue-300/30 rounded-full animate-energy-wave-3"></div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-gray-800">
                <div className="bg-cyan-200/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block mb-6">
                  <div className="w-8 h-8 inline-flex items-center justify-center mr-3">
                    <i className="ri-shield-check-fill text-teal-800 text-2xl"></i>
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
                      className="group bg-white/70 backdrop-blur-sm rounded-xl p-4 hover:bg-white/90 hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:scale-105 hover:-rotate-1 relative overflow-hidden"
                      style={{
                        animationDelay: `${index * 200}ms`
                      }}
                    >
                      {/* Magical sparkles that appear on hover */}
                      <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1 h-1 bg-teal-400 rounded-full animate-twinkle-1"></div>
                          <div className="w-1 h-1 bg-cyan-400 rounded-full animate-twinkle-2"></div>
                          <div className="w-1 h-1 bg-blue-400 rounded-full animate-twinkle-3"></div>
                        </div>
                      </div>

                      {/* Animated gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-teal-200/0 via-cyan-200/20 to-blue-200/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>

                      <div className="flex items-start space-x-3 relative z-10">
                        <div className="w-8 h-8 flex items-center justify-center bg-teal-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-gradient-to-r group-hover:from-teal-500 group-hover:to-cyan-500 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 group-hover:shadow-lg">
                          <i className="ri-circle-fill text-white text-sm group-hover:animate-pulse"></i>
                        </div>
                        <p className="text-gray-800 font-medium leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                          {rule}
                        </p>
                      </div>

                      {/* Floating emoji on hover */}
                      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="text-lg">
                          {index === 0 ? '⚖️' : index === 1 ? '🤝' : '🎯'}
                        </div>
                      </div>

                      {/* Bottom decoration */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center animate-spin-slow">
                          <i className="ri-star-fill text-white text-xs"></i>
                        </div>
                      </div>

                      {/* Shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Trust Rules Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-center text-teal-800 mb-8 font-pacifico">
              {content[currentLang].additionalRulesTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content[currentLang].mainRules.slice(3).map((rule, index) => (
                <div key={index + 3} className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-l-4 border-teal-500">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-teal-500 rounded-full flex-shrink-0 mt-1">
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

          {/* Trust Foundation Section */}
          <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl shadow-2xl p-8 mb-12 text-white">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-hand-heart-fill text-4xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2 font-pacifico">
                {content[currentLang].trustSection.title}
              </h2>
              <p className="text-xl text-cyan-100 mb-4">
                {content[currentLang].trustSection.subtitle}
              </p>
              <p className="text-cyan-200 text-lg">
                {content[currentLang].trustSection.description}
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
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl shadow-2xl p-8 text-white text-center">
            <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full">
              <i className="ri-user-star-fill text-4xl"></i>
            </div>
            <h2 className="text-3xl font-bold mb-4 font-pacifico">
              {content[currentLang].characterInfo.name}
            </h2>
            <p className="text-xl text-teal-100 max-w-2xl mx-auto leading-relaxed">
              {content[currentLang].characterInfo.description}
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="relative mt-12">
            <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-teal-200 opacity-30">
              <i className="ri-shield-check-line text-4xl animate-pulse"></i>
            </div>
            <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-cyan-200 opacity-30">
              <i className="ri-hand-heart-fill text-3xl animate-bounce"></i>
            </div>
            <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-blue-300 opacity-30">
              <div style={{
                animationName: 'pulse',
                animationDuration: '2s',
                animationIterationCount: 'infinite',
                animationDelay: '1s'
              }}>
                <i className="ri-scales-3-fill text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for Character Animations */}
      <style jsx global>{`
        /* Character gentle floating animation */
        @keyframes gentle-float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-8px) rotate(1deg);
          }
          50% {
            transform: translateY(-4px) rotate(0deg);
          }
          75% {
            transform: translateY(-12px) rotate(-1deg);
          }
        }

        .animate-gentle-float {
          animation: gentle-float 4s ease-in-out infinite;
        }

        /* Orbiting elements */
        @keyframes orbit-1 {
          0% {
            transform: translateX(120px) translateY(0) rotate(0deg);
          }
          100% {
            transform: translateX(120px) translateY(0) rotate(360deg);
          }
        }

        @keyframes orbit-2 {
          0% {
            transform: translateX(80px) translateY(80px) rotate(0deg);
          }
          100% {
            transform: translateX(80px) translateY(80px) rotate(-360deg);
          }
        }

        @keyframes orbit-3 {
          0% {
            transform: translateX(-80px) translateY(-80px) rotate(0deg);
          }
          100% {
            transform: translateX(-80px) translateY(-80px) rotate(360deg);
          }
        }

        @keyframes orbit-4 {
          0% {
            transform: translateX(-120px) translateY(0) rotate(0deg);
          }
          100% {
            transform: translateX(-120px) translateY(0) rotate(-360deg);
          }
        }

        .animate-orbit-1 { animation: orbit-1 6s linear infinite; }
        .animate-orbit-2 { animation: orbit-2 8s linear infinite; }
        .animate-orbit-3 { animation: orbit-3 7s linear infinite; }
        .animate-orbit-4 { animation: orbit-4 9s linear infinite; }

        /* Glowing rays */
        @keyframes ray-1 {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1) rotate(0deg);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.2) rotate(180deg);
          }
        }

        @keyframes ray-2 {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1.1) rotate(45deg);
          }
          50% {
            opacity: 0.7;
            transform: scale(0.9) rotate(225deg);
          }
        }

        @keyframes ray-3 {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.8) rotate(90deg);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.3) rotate(270deg);
          }
        }

        @keyframes ray-4 {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1.2) rotate(135deg);
          }
          50% {
            opacity: 0.6;
            transform: scale(0.7) rotate(315deg);
          }
        }

        .animate-ray-1 { animation: ray-1 3s ease-in-out infinite; }
        .animate-ray-2 { animation: ray-2 3.5s ease-in-out infinite; }
        .animate-ray-3 { animation: ray-3 2.8s ease-in-out infinite; }
        .animate-ray-4 { animation: ray-4 4s ease-in-out infinite; }

        /* Energy waves */
        @keyframes energy-wave-1 {
          0% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes energy-wave-2 {
          0% {
            transform: translate(-50%, -50%) scale(0.6);
            opacity: 0.6;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.3);
            opacity: 0;
          }
        }

        @keyframes energy-wave-3 {
          0% {
            transform: translate(-50%, -50%) scale(0.4);
            opacity: 0.9;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0;
          }
        }

        .animate-energy-wave-1 { animation: energy-wave-1 2s ease-out infinite; }
        .animate-energy-wave-2 { animation: energy-wave-2 2.5s ease-out infinite 0.5s; }
        .animate-energy-wave-3 { animation: energy-wave-3 2.2s ease-out infinite 1s; }

        /* Bounce gentle animation for speech bubble */
        @keyframes bounce-gentle {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-5px);
          }
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }

        /* Slow bounce for floating elements */
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        /* Twinkle effects */
        @keyframes twinkle-1 {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes twinkle-2 {
          0%, 100% { opacity: 0.5; transform: scale(1.1); }
          33% { opacity: 0.2; transform: scale(0.7); }
          66% { opacity: 0.9; transform: scale(1.3); }
        }

        @keyframes twinkle-3 {
          0%, 100% { opacity: 0.4; transform: scale(0.9); }
          25% { opacity: 0.8; transform: scale(1.4); }
          75% { opacity: 0.1; transform: scale(0.6); }
        }

        .animate-twinkle-1 { animation: twinkle-1 1.5s ease-in-out infinite; }
        .animate-twinkle-2 { animation: twinkle-2 2s ease-in-out infinite; }
        .animate-twinkle-3 { animation: twinkle-3 1.8s ease-in-out infinite; }

        /* Slow spin animation */
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
      `}</style>
    </div>
  );
}
