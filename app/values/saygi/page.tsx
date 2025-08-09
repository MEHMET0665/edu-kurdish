
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SaygiPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [isCharacterHovered, setIsCharacterHovered] = useState(false);

  const content = {
    tr: {
      title: "Saygılı Ol",
      subtitle: "Saygılı ve değerli insanlar olalım",
      backToValues: "Erdemlere Dön",
      mainRules: [
        "Kendine, çevren ve tüm varlıklara saygı göster.",
        "Kibar ve nazik ol. İnsanların değerini ve kıymetini bil.",
        "Kendin için istediğin muameleyi başkalarına da yap.",
        "Başkalarına kötü sözler söyleme.",
        "Onları küçük görme ve aşağılama.",
        "Irk, dil, din ve fiziksel engellerine göre alay etme ve dalga geçme",
        "Sert ve kötü dille konuşma",
        "Asla şiddete boyun eğme.",
        "Şiddet sadece fiziksel değil; kötü dil, kötü bakışlar ve kötü davranışlar da şiddettir, kendini bunlardan uzak tut"
      ],
      characterInfo: {
        name: "Saygı Karakteri",
        description: "Bu karakter herkese saygı gösterir, nezaket kurallarını bilir ve her zaman kibar davranır."
      },
      values: [
        {
          title: "Kendine Saygı",
          description: "Önce kendine, sonra çevren ve tüm varlıklara saygı göster",
          icon: "ri-user-heart-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Nezaketli Ol",
          description: "Kibar ol, insanların değerini ve kıymetini bil",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Empati Yap",
          description: "Kendin için istediğin muameleyi başkalarına da yap",
          icon: "ri-hearts-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Güzel Konuş",
          description: "Başkalarına kötü sözler söyleme",
          icon: "ri-chat-smile-3-fill",
          color: "from-green-500 to-green-700"
        }
      ],
      antiViolence: {
        title: "Şiddete Hayır",
        subtitle: "Asla şiddete boyun eğme",
        points: [
          "Şiddet sadece fiziksel değil",
          "Kötü dil, kötü bakışlar ve kötü davranışlar da şiddet",
          "Kendini bu şeylerden uzak tut"
        ]
      },
      additionalRulesTitle: "Saygı Kuralları Devamı",
      characterSectionTitle: "Saygı Karakteri Hakkında"
    },
    ku: {
      title: "Rêzgir be",
      subtitle: "Mirovên rêzdar û hêja dibin",
      backToValues: "Vegere Erdeman",
      mainRules: [
        "Rêze bide xwe, jingeha xwe û hemû mexluqatan.",
        "Kubar û nazik be. Qedir û qiymet bide mirovan.",
        "Miamela ku ji xwe ra tu dixwazi, bide kesên din jî.",
        "Ji kesên din ra gotinên nexweş nebêje.",
        "Wan piçûk nebîne û wan piçûk neêxe.",
        "Henek û tînazên xwe bi nijad, ziman, dîn û astengiyên fikî yên kesên din re neke",
        "Bi zimanekî hişk û nexweş neaxive",
        "Tu car serî li tundiyê nede.",
        "Tundî ne tenê fizikî ye; zimanek nexweş, awirên nexweş û şikna nexweş jî tundî ye û xwe ji van tiştan dûr bigire"
      ],
      characterInfo: {
        name: "Karaktera Rêzdariyê",
        description: "Ev karakter ji hemû kesî re rêz nîşan dide, rêzikên civakî dizane û her tim bi kubarî tevdigere."
      },
      values: [
        {
          title: "Rêza Xwe",
          description: "Pêşî ji xwe re, paşê ji derdora xwe û hemû mexluqatan re rêz nîşan bide",
          icon: "ri-user-heart-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Kubar Be",
          description: "Nazik be, nirxa mirovan û qedra wan bizane",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Hest bike",
          description: "Miamela ku ji xwe ra dixwazî, ji yên din re jî bike",
          icon: "ri-hearts-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Xweş Axive",
          description: "Ji yên din re gotinên xirab nebêje",
          icon: "ri-chat-smile-3-fill",
          color: "from-green-500 to-green-700"
        }
      ],
      antiViolence: {
        title: "Na ji Tundiyê",
        subtitle: "Tu car serî li tundiyê nede",
        points: [
          "Tundî ne tenê fizikî ye",
          "Zimanê xirab, awirên xirab û tevgerên xirab jî tundî ne",
          "Xwe ji van tiştan dûr bigire"
        ]
      },
      additionalRulesTitle: "Rêzikên Rêzdariyê Berdewam",
      characterSectionTitle: "Derbarê Karaktera Rêzdariyê"
    },
    ckb: {
      title: "ڕێزدار بە",
      subtitle: "کەسانی ڕێزدار و بەنرخ دەبین",
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان",
      mainRules: [
        "ڕێز بگرە بۆ خۆت، ژینگەکەت و هەموو بوونەوەرەکان.",
        "ڕێکوپێک و نازدار بە. نرخ و قەدری مرۆڤ بزانە.",
        "ئەو مامەڵەیەی بۆ خۆت دەتەوێت، لەگەڵ کەسانی ترەوە بیکە.",
        "قسەی خراپ بۆ کەسانی تر نەکە.",
        "بە بچووکیان نەبینە و بە بچووکیان نەزانە.",
        "گاڵتە و تانە بە نەتەوە، زمان، ئایین و ئاستەنگە جەستەییەکانی کەسانی تر نەکە",
        "بە زمانی تووڕە و خراپ قسە نەکە",
        "هەرگیز ملکەچ بۆ توندوتیژی نەبە.",
        "توندوتیژی تەنها جەستەیی نییە؛ زیادی خراپ، تەماشای خراپ و ڕەفتاری خراپیش توندوتیژییە و خۆت لەم شتانە دوور بگرەوە"
      ],
      characterInfo: {
        name: "کارەکتەری ڕێز",
        description: "ئەم کارەکتەرە ڕێز بۆ هەموو کەس دەگرێت، ڕێسای کۆمەڵایەتی دەزانێت و هەمیشە بە ڕێکوپێکی هەڵسوکەوت دەکات."
      },
      values: [
        {
          title: "ڕێزی خۆت بگرە",
          description: "یەکەم جار بۆ خۆت، دواتر بۆ دەوروبەرت و هەموو بوونەوەرەکان ڕێز بگرە",
          icon: "ri-user-heart-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "ڕێکوپێک بە",
          description: "نازدار بە، نرخ و قەدری مرۆڤەکان بزانە",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "هاوسۆزی بکە",
          description: "ئەو مامەڵەیەی بۆ خۆت دەتەوێت بۆ کەسانی ترەوە بیکە",
          icon: "ri-hearts-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "جوان قسە بکە",
          description: "قسەی خراپ بۆ کەسانی تر نەکە",
          icon: "ri-chat-smile-3-fill",
          color: "from-green-500 to-green-700"
        }
      ],
      antiViolence: {
        title: "نا بۆ توندوتیژی",
        subtitle: "هەرگیز ملکەچ بۆ توندوتیژی نەبە",
        points: [
          "توندوتیژی تەنها جەستەیی نییە",
          "زمانی خراپ، تەماشای خراپ و ڕەفتاری خراپیش توندوتیژییە",
          "خۆت لەم شتانە دوور بگرەوە"
        ]
      },
      additionalRulesTitle: "بەردەوامی یاساکانی ڕێز",
      characterSectionTitle: "دەربارەی کارەکتەری ڕێز"
    },
    en: {
      title: "Be Respectful",
      subtitle: "Let us be respectful and valuable people",
      backToValues: "Back to Values",
      mainRules: [
        "Show respect to yourself, your environment and all creatures.",
        "Be dignified and kind. Know the value and worth of people.",
        "Treat others the way you want to be treated.",
        "Don't say bad things to others.",
        "Don't belittle or look down on them.",
        "Don't mock or tease others about their race, language, religion or physical disabilities",
        "Don't speak with harsh and bad language",
        "Never submit to violence.",
        "Violence is not only physical; bad language, bad looks and bad behavior are also violence, keep yourself away from these things"
      ],
      characterInfo: {
        name: "Respect Character",
        description: "This character shows respect to everyone, knows social etiquette and always behaves politely."
      },
      values: [
        {
          title: "Self Respect",
          description: "First show respect to yourself, then to your surroundings and all beings",
          icon: "ri-user-heart-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Be Polite",
          description: "Be kind, know the value and worth of people",
          icon: "ri-hand-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Empathize",
          description: "Treat others the way you want to be treated",
          icon: "ri-hearts-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Speak Nicely",
          description: "Don't say bad words to others",
          icon: "ri-chat-smile-3-fill",
          color: "from-green-500 to-green-700"
        }
      ],
      antiViolence: {
        title: "No to Violence",
        subtitle: "Never submit to violence",
        points: [
          "Violence is not only physical",
          "Bad language, bad looks and bad behavior are also violence",
          "Keep yourself away from these things"
        ]
      },
      additionalRulesTitle: "Respect Rules Continued",
      characterSectionTitle: "About Respect Character"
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
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-yellow-700 font-medium cursor-pointer pr-8"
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
            <div className="flex items-center space-x-2 text-yellow-700">
              <i className="ri-arrow-left-circle-fill text-xl"></i>
              <span className="font-medium">{content[currentLang].backToValues}</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with Animated Character */}
          <div className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 rounded-3xl shadow-2xl overflow-hidden mb-12 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[600px]">
              {/* Animated Character Image */}
              <div className="flex items-center justify-center p-8 relative">
                {/* Classical column decoration */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-16 h-48 bg-white/10 rounded-lg flex items-center justify-center">
                  <div className="w-8 h-full bg-white/20 rounded animate-pulse"></div>
                </div>

                {/* Character Container with Enhanced Animations */}
                <div
                  className="relative z-10 group cursor-pointer"
                  onMouseEnter={() => setIsCharacterHovered(true)}
                  onMouseLeave={() => setIsCharacterHovered(false)}
                >
                  {/* Magical Aura Background */}
                  <div className="absolute -inset-12 bg-gradient-to-r from-pink-200/20 via-purple-200/20 to-blue-200/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-2xl"></div>

                  {/* Orbiting Elements Around Character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {/* Orbiting Hearts */}
                    <div className="absolute top-1/4 left-1/4 animate-orbit-heart-1">
                      <i className="ri-heart-fill text-2xl text-pink-400 animate-pulse"></i>
                    </div>
                    <div className="absolute top-3/4 right-1/4 animate-orbit-heart-2">
                      <i className="ri-hearts-fill text-xl text-red-400 animate-bounce"></i>
                    </div>
                    <div className="absolute top-1/2 left-0 animate-orbit-heart-3">
                      <i className="ri-heart-3-fill text-lg text-purple-400 animate-spin"></i>
                    </div>
                    <div className="absolute top-1/2 right-0 animate-orbit-heart-4">
                      <i className="ri-heart-2-fill text-2xl text-pink-500 animate-ping"></i>
                    </div>

                    {/* Orbiting Respect Symbols */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 animate-orbit-respect-1">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-spin">
                        <i className="ri-hand-heart-fill text-white text-sm"></i>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 animate-orbit-respect-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <i className="ri-user-heart-fill text-white text-xs"></i>
                      </div>
                    </div>
                    <div className="absolute top-1/3 left-10 animate-orbit-respect-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-teal-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <i className="ri-hearts-fill text-white text-lg"></i>
                      </div>
                    </div>
                    <div className="absolute top-2/3 right-10 animate-orbit-respect-4">
                      <div className="w-7 h-7 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center shadow-lg animate-spin">
                        <i className="ri-chat-smile-3-fill text-white text-sm"></i>
                      </div>
                    </div>
                  </div>

                  {/* Light Rays from Character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-700">
                    <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-1 h-20 bg-gradient-to-t from-transparent via-yellow-300/50 to-transparent animate-light-ray-1"></div>
                    <div className="absolute top-1/2 right-0 w-20 h-1 bg-gradient-to-r from-transparent via-pink-300/50 to-transparent animate-light-ray-2"></div>
                    <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-blue-300/50 to-transparent animate-light-ray-3"></div>
                    <div className="absolute top-1/2 left-0 w-20 h-1 bg-gradient-to-l from-transparent via-purple-300/50 to-transparent animate-light-ray-4"></div>

                    {/* Diagonal Light Rays */}
                    <div className="absolute top-1/4 right-1/4 w-1 h-16 bg-gradient-to-t from-transparent via-green-300/50 to-transparent transform rotate-45 animate-light-ray-5"></div>
                    <div className="absolute bottom-1/4 left-1/4 w-1 h-16 bg-gradient-to-b from-transparent via-orange-300/50 to-transparent transform -rotate-45 animate-light-ray-6"></div>
                  </div>

                  {/* Energy Waves */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-1000">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-yellow-400/30 rounded-full animate-energy-wave-1"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-pink-400/20 rounded-full animate-energy-wave-2"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-purple-400/10 rounded-full animate-energy-wave-3"></div>
                  </div>

                  {/* Floating Speech Bubble */}
                  <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${isCharacterHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-xl relative animate-float-gentle">
                      <div className="text-yellow-800 font-bold text-lg whitespace-nowrap">
                        {currentLang === 'tr' ? 'Saygılı!' : currentLang === 'ku' ? 'Rêzdar!' : currentLang === 'ckb' ? 'ڕێزدار!' : 'Respectful!'}
                      </div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-white/95"></div>

                      {/* Sparkles around bubble */}
                      <div className="absolute -top-2 -left-2 w-2 h-2 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                      <div className="absolute -top-1 -right-3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-twinkle-2"></div>
                      <div className="absolute -bottom-1 -left-3 w-1 h-1 bg-blue-400 rounded-full animate-twinkle-3"></div>
                    </div>
                  </div>

                  {/* Sparkling Effects */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute top-8 right-8 animate-sparkle-dance-1">
                      <i className="ri-sparkling-2-fill text-yellow-400 text-2xl"></i>
                    </div>
                    <div className="absolute top-16 left-12 animate-sparkle-dance-2">
                      <i className="ri-star-smile-fill text-pink-400 text-xl"></i>
                    </div>
                    <div className="absolute bottom-12 right-16 animate-sparkle-dance-3">
                      <i className="ri-heart-add-fill text-purple-400 text-lg"></i>
                    </div>
                    <div className="absolute bottom-20 left-8 animate-sparkle-dance-4">
                      <i className="ri-emotion-happy-fill text-green-400 text-2xl"></i>
                    </div>

                    {/* Small twinkling stars */}
                    <div className="absolute top-4 left-4 w-3 h-3 bg-yellow-300 rounded-full animate-twinkle-star-1 opacity-70"></div>
                    <div className="absolute top-12 right-4 w-2 h-2 bg-pink-300 rounded-full animate-twinkle-star-2 opacity-60"></div>
                    <div className="absolute bottom-8 left-20 w-2.5 h-2.5 bg-blue-300 rounded-full animate-twinkle-star-3 opacity-80"></div>
                    <div className="absolute bottom-16 right-12 w-2 h-2 bg-purple-300 rounded-full animate-twinkle-star-4 opacity-50"></div>
                  </div>

                  {/* Main Character Image with Enhanced Animations */}
                  <img
                    src="https://readdy.ai/api/search-image?query=Friendly%20female%20character%20with%20hijab%20in%20light%20blue%20dress%20and%20headscarf%2C%20standing%20with%20welcoming%20gesture%2C%20warm%20smile%2C%20educational%20cartoon%20style%20for%20children%20values%20teaching%2C%20respectful%20and%20kind%20appearance%2C%20yellow%20bright%20background%2C%20diverse%20Muslim%20character%20representation&width=400&height=500&seq=respect-hijab-character&orientation=portrait"
                    alt={content[currentLang].characterInfo.name}
                    className="w-80 h-96 object-top rounded-2xl shadow-xl transform group-hover:scale-110 transition-all duration-700 group-hover:rotate-2 animate-float-character"
                  />

                  {/* Enhanced Character Badge */}
                  <div className="absolute -bottom-4 -right-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-full p-4 shadow-2xl animate-pulse-badge">
                      <i className="ri-heart-3-fill text-3xl text-white animate-heartbeat"></i>
                    </div>
                    {/* Badge Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-full opacity-30 group-hover:opacity-60 animate-ping transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-gray-800">
                <div className="bg-yellow-200/60 backdrop-blur-sm rounded-full px-4 py-2 inline-block mb-4">
                  <div className="w-6 h-6 inline-flex items-center justify-center mr-2">
                    <i className="ri-circle-fill text-gray-800 text-lg"></i>
                  </div>
                  <span className="font-bold text-2xl">{content[currentLang].title}</span>
                </div>

                <p className="text-xl mb-8 text-gray-700 font-medium">
                  {content[currentLang].subtitle}
                </p>

                {/* Enhanced Animated Rules Section */}
                <div className="space-y-3">
                  {content[currentLang].mainRules.slice(0, 4).map((rule, index) => (
                    <div
                      key={index}
                      className="group bg-white/70 backdrop-blur-sm rounded-xl p-4 hover:bg-white/90 hover:shadow-2xl transition-all duration-700 cursor-pointer transform hover:scale-105 hover:-rotate-1 hover:translate-y-1 relative overflow-hidden"
                      style={{
                        animationDelay: `${index * 200}ms`,
                        animation: `ruleSlideIn 0.8s ease-out forwards`
                      }}
                    >
                      {/* Magical hover background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-200/0 via-pink-200/30 to-purple-200/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>

                      {/* Floating sparkles that appear on hover */}
                      <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                          <div className="w-1 h-1 bg-pink-400 rounded-full animate-twinkle-2"></div>
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-twinkle-3"></div>
                        </div>
                      </div>

                      {/* Dancing emoji decorations */}
                      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="text-2xl animate-spin-slow">
                          {index === 0 ? '🌟' : index === 1 ? '💝' : index === 2 ? '🤝' : '💬'}
                        </div>
                      </div>

                      {/* Main content with enhanced styling */}
                      <div className="flex items-start space-x-3 relative z-10">
                        <div className="w-8 h-8 flex items-center justify-center bg-yellow-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-orange-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 group-hover:shadow-lg">
                          <i className="ri-heart-3-fill text-white text-sm group-hover:animate-pulse"></i>
                        </div>
                        <p className="text-gray-800 font-medium leading-relaxed group-hover:text-gray-900 transition-colors duration-300 group-hover:font-semibold">
                          {rule}
                        </p>
                      </div>

                      {/* Floating star decoration */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-pink-400 rounded-full flex items-center justify-center animate-spin-slow">
                          <i className="ri-star-fill text-white text-xs"></i>
                        </div>
                      </div>

                      {/* Rainbow shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Secondary shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-200/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-800"></div>

                      {/* Bouncing heart at corner */}
                      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="w-4 h-4 bg-red-400 rounded-full flex items-center justify-center">
                          <i className="ri-heart-fill text-white text-xs animate-pulse"></i>
                        </div>
                      </div>

                      {/* Color-changing border effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-yellow-400 group-hover:animate-pulse transition-all duration-500"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Rules Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-center text-yellow-800 mb-8 font-pacifico">
              {content[currentLang].additionalRulesTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content[currentLang].mainRules.slice(4, 8).map((rule, index) => (
                <div key={index + 4} className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-l-4 border-yellow-500">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-yellow-500 rounded-full flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">{index + 5}</span>
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed">
                      {rule}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Anti-Violence Section */}
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl shadow-2xl p-8 mb-12 text-white">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-hand-heart-fill text-4xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2 font-pacifico">
                {content[currentLang].antiViolence.title}
              </h2>
              <p className="text-xl text-white/90">
                {content[currentLang].antiViolence.subtitle}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <p className="text-lg font-semibold mb-4">
                {content[currentLang].mainRules[8]}
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {content[currentLang].antiViolence.points.map((point, index) => (
                  <div key={index} className="bg-white/20 rounded-xl p-4 text-center">
                    <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center bg-white/30 rounded-full">
                      <i className="ri-close-circle-fill text-sm"></i>
                    </div>
                    <p className="text-sm font-medium">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Value Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {content[currentLang].values.map((value, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${value.color} rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer`}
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
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl shadow-2xl p-8 text-white text-center">
            <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full">
              <i className="ri-user-star-fill text-4xl"></i>
            </div>
            <h2 className="text-3xl font-bold mb-4 font-pacifico">
              {content[currentLang].characterInfo.name}
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              {content[currentLang].characterInfo.description}
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Animation Styles */}
      <style jsx>{`
        /* Character Floating Animation */
        @keyframes float-character {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }

        .animate-float-character {
          animation: float-character 4s ease-in-out infinite;
        }

        /* Orbiting Hearts */
        @keyframes orbit-heart-1 {
          0% { transform: rotate(0deg) translateX(60px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
        }

        @keyframes orbit-heart-2 {
          0% { transform: rotate(90deg) translateX(50px) rotate(-90deg); }
          100% { transform: rotate(450deg) translateX(50px) rotate(-450deg); }
        }

        @keyframes orbit-heart-3 {
          0% { transform: rotate(180deg) translateX(70px) rotate(-180deg); }
          100% { transform: rotate(540deg) translateX(70px) rotate(-540deg); }
        }

        @keyframes orbit-heart-4 {
          0% { transform: rotate(270deg) translateX(55px) rotate(-270deg); }
          100% { transform: rotate(630deg) translateX(55px) rotate(-630deg); }
        }

        .animate-orbit-heart-1 { animation: orbit-heart-1 8s linear infinite; }
        .animate-orbit-heart-2 { animation: orbit-heart-2 10s linear infinite; }
        .animate-orbit-heart-3 { animation: orbit-heart-3 12s linear infinite; }
        .animate-orbit-heart-4 { animation: orbit-heart-4 9s linear infinite; }

        /* Orbiting Respect Symbols */
        @keyframes orbit-respect-1 {
          0% { transform: translateX(-50%) rotate(0deg) translateX(80px) rotate(0deg); }
          100% { transform: translateX(-50%) rotate(360deg) translateX(80px) rotate(-360deg); }
        }

        @keyframes orbit-respect-2 {
          0% { transform: translateX(-50%) rotate(180deg) translateX(75px) rotate(-180deg); }
          100% { transform: translateX(-50%) rotate(540deg) translateX(75px) rotate(-540deg); }
        }

        @keyframes orbit-respect-3 {
          0% { transform: rotate(45deg) translateX(85px) rotate(-45deg); }
          100% { transform: rotate(405deg) translateX(85px) rotate(-405deg); }
        }

        @keyframes orbit-respect-4 {
          0% { transform: rotate(225deg) translateX(90px) rotate(-225deg); }
          100% { transform: rotate(585deg) translateX(90px) rotate(-585deg); }
        }

        .animate-orbit-respect-1 { animation: orbit-respect-1 15s linear infinite; }
        .animate-orbit-respect-2 { animation: orbit-respect-2 18s linear infinite; }
        .animate-orbit-respect-3 { animation: orbit-respect-3 14s linear infinite; }
        .animate-orbit-respect-4 { animation: orbit-respect-4 16s linear infinite; }

        /* Light Rays */
        @keyframes light-ray-1 {
          0%, 100% { opacity: 0; transform: translateX(-50%) scaleY(0); }
          50% { opacity: 1; transform: translateX(-50%) scaleY(1); }
        }

        @keyframes light-ray-2 {
          0%, 100% { opacity: 0; transform: scaleX(0); }
          50% { opacity: 1; transform: scaleX(1); }
        }

        @keyframes light-ray-3 {
          0%, 100% { opacity: 0; transform: translateX(-50%) scaleY(0); }
          50% { opacity: 1; transform: translateX(-50%) scaleY(1); }
        }

        @keyframes light-ray-4 {
          0%, 100% { opacity: 0; transform: scaleX(0); }
          50% { opacity: 1; transform: scaleX(1); }
        }

        @keyframes light-ray-5 {
          0%, 100% { opacity: 0; transform: rotate(45deg) scaleY(0); }
          50% { opacity: 1; transform: rotate(45deg) scaleY(1); }
        }

        @keyframes light-ray-6 {
          0%, 100% { opacity: 0; transform: rotate(-45deg) scaleY(0); }
          50% { opacity: 1; transform: rotate(-45deg) scaleY(1); }
        }

        .animate-light-ray-1 { animation: light-ray-1 2s ease-in-out infinite; }
        .animate-light-ray-2 { animation: light-ray-2 2.5s ease-in-out infinite 0.5s; }
        .animate-light-ray-3 { animation: light-ray-3 2.2s ease-in-out infinite 1s; }
        .animate-light-ray-4 { animation: light-ray-4 2.8s ease-in-out infinite 1.5s; }
        .animate-light-ray-5 { animation: light-ray-5 2.3s ease-in-out infinite 0.8s; }
        .animate-light-ray-6 { animation: light-ray-6 2.6s ease-in-out infinite 1.2s; }

        /* Energy Waves */
        @keyframes energy-wave-1 {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.4; }
          100% { transform: translate(-50%, -50%) scale(1.4); opacity: 0; }
        }

        @keyframes energy-wave-2 {
          0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.6; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.3; }
          100% { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
        }

        @keyframes energy-wave-3 {
          0% { transform: translate(-50%, -50%) scale(1.0); opacity: 0.4; }
          50% { transform: translate(-50%, -50%) scale(1.3); opacity: 0.2; }
          100% { transform: translate(-50%, -50%) scale(1.8); opacity: 0; }
        }

        .animate-energy-wave-1 { animation: energy-wave-1 3s ease-out infinite; }
        .animate-energy-wave-2 { animation: energy-wave-2 4s ease-out infinite 1s; }
        .animate-energy-wave-3 { animation: energy-wave-3 5s ease-out infinite 2s; }

        /* Sparkle Dance */
        @keyframes sparkle-dance-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          25% { transform: translateY(-8px) rotate(90deg) scale(1.2); }
          50% { transform: translateY(-4px) rotate(180deg) scale(0.8); }
          75% { transform: translateY(-12px) rotate(270deg) scale(1.1); }
        }

        @keyframes sparkle-dance-2 {
          0%, 100% { transform: translateX(0px) rotate(0deg) scale(1); }
          25% { transform: translateX(-6px) rotate(-90deg) scale(1.3); }
          50% { transform: translateX(8px) rotate(-180deg) scale(0.9); }
          75% { transform: translateX(-10px) rotate(-270deg) scale(1.2); }
        }

        @keyframes sparkle-dance-3 {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
          33% { transform: translate(6px, -8px) rotate(120deg) scale(1.4); }
          66% { transform: translate(-8px, -4px) rotate(240deg) scale(0.7); }
        }

        @keyframes sparkle-dance-4 {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
          50% { transform: translate(10px, -10px) rotate(180deg) scale(1.5); }
        }

        .animate-sparkle-dance-1 { animation: sparkle-dance-1 3s ease-in-out infinite; }
        .animate-sparkle-dance-2 { animation: sparkle-dance-2 4s ease-in-out infinite 0.5s; }
        .animate-sparkle-dance-3 { animation: sparkle-dance-3 3.5s ease-in-out infinite 1s; }
        .animate-sparkle-dance-4 { animation: sparkle-dance-4 2.8s ease-in-out infinite 1.5s; }

        /* Twinkling Stars */
        @keyframes twinkle-star-1 {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.3); }
        }

        @keyframes twinkle-star-2 {
          0%, 100% { opacity: 0.6; transform: scale(0.8); }
          50% { opacity: 0.9; transform: scale(1.2); }
        }

        @keyframes twinkle-star-3 {
          0%, 100% { opacity: 0.8; transform: scale(1.1); }
          50% { opacity: 0.4; transform: scale(0.9); }
        }

        @keyframes twinkle-star-4 {
          0%, 100% { opacity: 0.5; transform: scale(0.9); }
          50% { opacity: 0.8; transform: scale(1.4); }
        }

        .animate-twinkle-star-1 { animation: twinkle-star-1 2s ease-in-out infinite; }
        .animate-twinkle-star-2 { animation: twinkle-star-2 2.5s ease-in-out infinite 0.5s; }
        .animate-twinkle-star-3 { animation: twinkle-star-3 2.2s ease-in-out infinite 1s; }
        .animate-twinkle-star-4 { animation: twinkle-star-4 2.8s ease-in-out infinite 1.5s; }

        /* Gentle Float for Speech Bubble */
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }

        .animate-float-gentle { animation: float-gentle 2s ease-in-out infinite; }

        /* Enhanced Badge Pulse */
        @keyframes pulse-badge {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-pulse-badge { animation: pulse-badge 2s ease-in-out infinite; }

        /* Heartbeat Effect */
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.05); }
        }

        .animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }

        /* Twinkle Effects */
        @keyframes twinkle-1 {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes twinkle-2 {
          0%, 100% { opacity: 0.6; transform: scale(0.8); }
          50% { opacity: 0.9; transform: scale(1.1); }
        }

        @keyframes twinkle-3 {
          0%, 100% { opacity: 0.3; transform: scale(1.1); }
          50% { opacity: 0.8; transform: scale(0.9); }
        }

        .animate-twinkle-1 { animation: twinkle-1 1.5s ease-in-out infinite; }
        .animate-twinkle-2 { animation: twinkle-2 2s ease-in-out infinite 0.5s; }
        .animate-twinkle-3 { animation: twinkle-3 1.8s ease-in-out infinite 1s; }
      `}</style>
    </div>
  );
}
