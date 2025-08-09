
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SorumlulukPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [isCharacterHovered, setIsCharacterHovered] = useState(false);

  const content = {
    tr: {
      title: "Xemgîr be",
      subtitle: "Sorumlu ve şefkatli insanlar oluyoruz",
      backToValues: "Erdemlere Dön",
      mainRules: [
        "Merhemetê bike bingeha hereketên xwe. Yekî Alîkar, camêr û merd be.",
        "Tu car ezperest (xwedbîn) nebe, qedir û qîymetê bide kesên din.",
        "Kubar û nazik be.",
        "Empatiyê bike, girîngiyê bide hestên kesên din.",
        "Xêrxwaz û efûker be.",
        "Ji bo karên xwe yên bash û xerxwazî hêviya berdêl, xelat û gotinên xweş neke."
      ],
      characterInfo: {
        name: "Sorumluluk Karakteri",
        description: "Bu karakter her zaman merhametli davranır, empati yapar ve karşılık beklemeden iyilik eder."
      },
      values: [
        {
          title: "Merhamet Temeli",
          description: "Merhemetli ol, yardımsever, cesur ve mert davran",
          icon: "ri-heart-3-fill",
          color: "from-red-500 to-red-700"
        },
        {
          title: "Alçakgönüllü Ol",
          description: "Kendini beğenme, başkalarının değerini bil",
          icon: "ri-user-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Nazik Davran",
          description: "Her zaman kibar ve nazik ol",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Empati Yap",
          description: "Başkalarının duygularını anla ve önemse",
          icon: "ri-hearts-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "İyiliksever Ol",
          description: "Hayırsever ve bağışlayıcı davran",
          icon: "ri-gift-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "Karşılık Bekleme",
          description: "İyiliğin için ödül, övgü veya güzel sözler bekleme",
          icon: "ri-shield-heart-fill",
          color: "from-orange-500 to-orange-700"
        }
      ],
      compassionSection: {
        title: "Merhamet ve Şefkat",
        subtitle: "Xemgîr be - Şefkatli ol",
        description: "Şefkatli insanlar merhamet gösterir, empati yapar ve karşılık beklemez"
      }
    },
    ku: {
      title: "Xemgîr be",
      subtitle: "Mirovên berpirsiyar û xemgîr dibin",
      backToValues: "Vegere Erdeman",
      mainRules: [
        "Merhemetê bike bingeha hereketên xwe. Yekî Alîkar, camêr û merd be.",
        "Tu car ezperest (xwedbîn) nebe, qedir û qîymetê bide kesên din.",
        "Kubar û nazik be.",
        "Empatiyê bike, girîngiyê bide hestên kesên din.",
        "Xêrxwaz û efûker be.",
        "Ji bo karên xwe yên bash û xerxwazî hêviya berdêl, xelat û gotinên xweş neke."
      ],
      characterInfo: {
        name: "Karaktera Berpirsiyariyê",
        description: "Ev karakter her tim bi rehmê tevdigere, empathî dike û bêyî hêviya berdêlê çakî dike."
      },
      values: [
        {
          title: "Bingeha Rehmê",
          description: "Rehmdil be, alîkar, wêrek û mêr tevbigere",
          icon: "ri-heart-3-fill",
          color: "from-red-500 to-red-700"
        },
        {
          title: "Dizûk Be",
          description: "Xwe nebîne, nirxa yên din bizane",
          icon: "ri-user-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Nazik Tevbigere",
          description: "Her tim kubar û nazik be",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Empathî Bike",
          description: "Hestên yên din fam bike û girîng bibîne",
          icon: "ri-hearts-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Xêrxwaz Be",
          description: "Xayirxwaz û efûkar tevbigere",
          icon: "ri-gift-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "Berdêl Negere",
          description: "Ji bo çakiya xwe xelat, pesn an gotinên xweş negere",
          icon: "ri-shield-heart-fill",
          color: "from-orange-500 to-orange-700"
        }
      ],
      compassionSection: {
        title: "Rehm û Xemgînî",
        subtitle: "Xemgîr be - Dilsoz be",
        description: "Mirovên xemgîr rehm dikin, empathî dikin û berdêl nageirin"
      }
    },
    ckb: {
      title: "بەزەیی بە",
      subtitle: "کەسانی بەرپرسیار و بەزەیی دەبین",
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان",
      mainRules: [
        "بەزەیی بکە بە بنەمای هەڵسوکەوتەکانت. یەکێکی یارمەتیدەر، ئازا و پیاو بە.",
        "هەرگیز خۆپەرست مەبە، قەدر و نرخ بە کەسانی تربدە.",
        "ڕێکوپێک و نازدار بە.",
        "هاوسۆزی بکە، گرنگی بە هەستەکانی کەسانی تربدە.",
        "چاکەخواز و بەخشندە بە.",
        "بۆ کارە باشەکانت و چاکەخوازیت چاوەڕوانی بەرامبەر، خەڵات و قسەی جوان مەکە."
      ],
      characterInfo: {
        name: "کارەکتەری بەرپرسیارێتی",
        description: "ئەم کارەکتەرە هەمیشە بە بەزەییەوە هەڵسوکەوت دەکات، هاوسۆزی دەکات و بەبێ چاوەڕوانی بەرامبەر چاکە دەکات."
      },
      values: [
        {
          title: "بنەمای بەزەیی",
          description: "بەزەیی بە، یارمەتیدەر، ئازا و پیاو هەڵسوکەوت بکە",
          icon: "ri-heart-3-fill",
          color: "from-red-500 to-red-700"
        },
        {
          title: "بێفیز بە",
          description: "خۆت بە گەورە نەبینە، نرخی کەسانی تر بزانە",
          icon: "ri-user-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "نازدار هەڵسوکەوت بکە",
          description: "هەمیشە ڕێکوپێک و نازدار بە",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "هاوسۆزی بکە",
          description: "هەستەکانی کەسانی تر تێبگە و گرنگیان پێ بدە",
          icon: "ri-hearts-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "چاکەخواز بە",
          description: "خێرخواز و بەخشندە هەڵسوکەوت بکە",
          icon: "ri-gift-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "بەرامبەر چاوەڕوان مەبە",
          description: "بۆ چاکەکانت خەڵات، ستایش یان قسەی جوان چاوەڕوان مەبە",
          icon: "ri-shield-heart-fill",
          color: "from-orange-500 to-orange-700"
        }
      ],
      compassionSection: {
        title: "بەزەیی و میهرەبانی",
        subtitle: "بەزەیی بە - میهرەبان بە",
        description: "کەسانی بەزەیی میهرەبانی دەکەن، هاوسۆزی دەکەن و چاوەڕوانی بەرامبەر ناکەن"
      }
    },
    en: {
      title: "Be Compassionate",
      subtitle: "Becoming responsible and compassionate people",
      backToValues: "Back to Values",
      mainRules: [
        "Make mercy the foundation of your actions. Be helpful, brave and manly.",
        "Never be selfish, give value and worth to others.",
        "Be dignified and kind.",
        "Empathize, care about the feelings of others.",
        "Be benevolent and forgiving.",
        "For your good deeds and kindness, do not expect reward, praise or kind words."
      ],
      characterInfo: {
        name: "Responsibility Character",
        description: "This character always acts with mercy, empathizes and does good without expecting anything in return."
      },
      values: [
        {
          title: "Foundation of Mercy",
          description: "Be merciful, act helpful, brave and manly",
          icon: "ri-heart-3-fill",
          color: "from-red-500 to-red-700"
        },
        {
          title: "Be Humble",
          description: "Don't be conceited, know the value of others",
          icon: "ri-user-heart-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Act Kindly",
          description: "Always be dignified and kind",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Empathize",
          description: "Understand and care about others' feelings",
          icon: "ri-hearts-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Be Benevolent",
          description: "Act benevolent and forgiving",
          icon: "ri-gift-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "Don't Expect Reward",
          description: "Don't expect reward, praise or kind words for your goodness",
          icon: "ri-shield-heart-fill",
          color: "from-orange-500 to-orange-700"
        }
      ],
      compassionSection: {
        title: "Mercy and Compassion",
        subtitle: "Be compassionate - Be merciful",
        description: "Compassionate people show mercy, empathize and don't expect anything in return"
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
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating Hearts */}
        {Array.from({ length: 20 }).map((_, index) => {
          // 使用固定位置数据替代Math.random()
          const heartPositions = [
            { left: '10%', delay: '0s', size: '1.2rem' },
            { left: '25%', delay: '1s', size: '1.5rem' },
            { left: '40%', delay: '2s', size: '1.3rem' },
            { left: '55%', delay: '0.5s', size: '1.4rem' },
            { left: '70%', delay: '1.5s', size: '1.1rem' },
            { left: '85%', delay: '2.5s', size: '1.6rem' },
            { left: '15%', delay: '3s', size: '1.2rem' },
            { left: '30%', delay: '0.8s', size: '1.7rem' },
            { left: '45%', delay: '1.8s', size: '1.3rem' },
            { left: '60%', delay: '2.8s', size: '1.4rem' },
            { left: '75%', delay: '0.3s', size: '1.5rem' },
            { left: '90%', delay: '1.3s', size: '1.2rem' },
            { left: '20%', delay: '2.3s', size: '1.6rem' },
            { left: '35%', delay: '0.6s', size: '1.1rem' },
            { left: '50%', delay: '1.6s', size: '1.4rem' },
            { left: '65%', delay: '2.6s', size: '1.3rem' },
            { left: '80%', delay: '0.9s', size: '1.5rem' },
            { left: '95%', delay: '1.9s', size: '1.2rem' },
            { left: '12%', delay: '2.9s', size: '1.7rem' },
            { left: '27%', delay: '0.2s', size: '1.1rem' }
          ];

          const position = heartPositions[index] || heartPositions[0];

          return (
            <div
              key={`heart-${index}`}
              className={`absolute animate-float-heart-${(index % 8) + 1} text-red-300 opacity-40`}
              style={{
                left: position.left,
                animationDelay: position.delay,
                fontSize: position.size
              }}
            >
              💖
            </div>
          );
        })}

        {/* Dancing Care Icons */}
        {Array.from({ length: 15 }).map((_, index) => {
          // 使用固定位置数据替代Math.random()
          const carePositions = [
            { left: '8%', top: '15%', delay: '0s' },
            { left: '22%', top: '35%', delay: '1s' },
            { left: '36%', top: '55%', delay: '2s' },
            { left: '50%', top: '25%', delay: '0.5s' },
            { left: '64%', top: '45%', delay: '1.5s' },
            { left: '78%', top: '65%', delay: '2.5s' },
            { left: '92%', top: '85%', delay: '3s' },
            { left: '15%', top: '75%', delay: '0.8s' },
            { left: '29%', top: '95%', delay: '1.8s' },
            { left: '43%', top: '5%', delay: '2.8s' },
            { left: '57%', top: '20%', delay: '0.3s' },
            { left: '71%', top: '40%', delay: '1.3s' },
            { left: '85%', top: '60%', delay: '2.3s' },
            { left: '12%', top: '80%', delay: '0.6s' },
            { left: '26%', top: '10%', delay: '1.6s' }
          ];

          const position = carePositions[index] || carePositions[0];

          return (
            <div
              key={`care-${index}`}
              className={`absolute animate-dance-care-${(index % 6) + 1} text-pink-400 opacity-35`}
              style={{
                left: position.left,
                top: position.top,
                animationDelay: position.delay
              }}
            >
              <i className="ri-hand-heart-fill text-2xl"></i>
            </div>
          );
        })}

        {/* Bouncing Responsibility Symbols */}
        {Array.from({ length: 12 }).map((_, index) => {
          // 使用固定位置数据替代Math.random()
          const responsibilityPositions = [
            { left: '12%', top: '18%', delay: '0s' },
            { left: '28%', top: '38%', delay: '0.5s' },
            { left: '44%', top: '58%', delay: '1s' },
            { left: '60%', top: '78%', delay: '1.5s' },
            { left: '76%', top: '28%', delay: '2s' },
            { left: '92%', top: '48%', delay: '0.8s' },
            { left: '8%', top: '68%', delay: '1.3s' },
            { left: '24%', top: '88%', delay: '1.8s' },
            { left: '40%', top: '8%', delay: '2.3s' },
            { left: '56%', top: '98%', delay: '0.3s' },
            { left: '72%', top: '18%', delay: '1.1s' },
            { left: '88%', top: '38%', delay: '1.6s' }
          ];

          const position = responsibilityPositions[index] || responsibilityPositions[0];

          return (
            <div
              key={`responsibility-${index}`}
              className={`absolute animate-bounce-responsibility-${(index % 4) + 1} text-red-400 opacity-30`}
              style={{
                left: position.left,
                top: position.top,
                animationDelay: position.delay
              }}
            >
              <i className="ri-shield-heart-fill text-xl"></i>
            </div>
          );
        })}

        {/* Twirling Compassion Sparkles */}
        {Array.from({ length: 25 }).map((_, index) => {
          // 使用固定位置数据替代Math.random()
          const sparklePositions = [
            { left: '5%', top: '10%', delay: '0s', color: 'bg-red-400' },
            { left: '15%', top: '20%', delay: '0.2s', color: 'bg-pink-400' },
            { left: '25%', top: '30%', delay: '0.4s', color: 'bg-rose-400' },
            { left: '35%', top: '40%', delay: '0.6s', color: 'bg-purple-400' },
            { left: '45%', top: '50%', delay: '0.8s', color: 'bg-red-400' },
            { left: '55%', top: '60%', delay: '1s', color: 'bg-pink-400' },
            { left: '65%', top: '70%', delay: '1.2s', color: 'bg-rose-400' },
            { left: '75%', top: '80%', delay: '1.4s', color: 'bg-purple-400' },
            { left: '85%', top: '90%', delay: '1.6s', color: 'bg-red-400' },
            { left: '95%', top: '15%', delay: '1.8s', color: 'bg-pink-400' },
            { left: '10%', top: '25%', delay: '2s', color: 'bg-rose-400' },
            { left: '20%', top: '35%', delay: '2.2s', color: 'bg-purple-400' },
            { left: '30%', top: '45%', delay: '2.4s', color: 'bg-red-400' },
            { left: '40%', top: '55%', delay: '2.6s', color: 'bg-pink-400' },
            { left: '50%', top: '65%', delay: '2.8s', color: 'bg-rose-400' },
            { left: '60%', top: '75%', delay: '3s', color: 'bg-purple-400' },
            { left: '70%', top: '85%', delay: '0.3s', color: 'bg-red-400' },
            { left: '80%', top: '95%', delay: '0.7s', color: 'bg-pink-400' },
            { left: '90%', top: '5%', delay: '1.1s', color: 'bg-rose-400' },
            { left: '12%', top: '12%', delay: '1.5s', color: 'bg-purple-400' },
            { left: '22%', top: '22%', delay: '1.9s', color: 'bg-red-400' },
            { left: '32%', top: '32%', delay: '2.3s', color: 'bg-pink-400' },
            { left: '42%', top: '42%', delay: '2.7s', color: 'bg-rose-400' },
            { left: '52%', top: '52%', delay: '0.1s', color: 'bg-purple-400' },
            { left: '62%', top: '62%', delay: '0.9s', color: 'bg-red-400' }
          ];

          const position = sparklePositions[index] || sparklePositions[0];

          return (
            <div
              key={`sparkle-${index}`}
              className={`absolute animate-twirl-sparkle-${(index % 8) + 1} opacity-50`}
              style={{
                left: position.left,
                top: position.top,
                animationDelay: position.delay
              }}
            >
              <div className={`w-2 h-2 ${position.color} rounded-full shadow-lg`}></div>
            </div>
          );
        })}
      </div>

      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select
            value={currentLang}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-red-700 font-medium cursor-pointer pr-8"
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
            <div className="flex items-center space-x-2 text-red-700">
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
          <div className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 rounded-3xl shadow-2xl overflow-hidden mb-12 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[700px]">
              {/* Character Image */}
              <div className="flex items-center justify-center p-8 relative">
                {/* Classical column decoration */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-20 h-64 bg-white/10 rounded-lg flex flex-col items-center justify-center relative">
                    <div className="w-12 h-full bg-white/20 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-lg transform -rotate-90 whitespace-nowrap">Xemgîr</span>
                    </div>
                  </div>
                </div>

                <div
                  className="relative z-10 group"
                  onMouseEnter={() => setIsCharacterHovered(true)}
                  onMouseLeave={() => setIsCharacterHovered(false)}
                >
                  {/* Magical Aura */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-red-400/20 via-pink-400/20 to-purple-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-2xl"></div>

                  {/* Enhanced Floating Hearts Around Character */}
                  <div className="absolute -top-4 -left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce-slow">
                    <div className="text-pink-300 text-2xl animate-spin-slow animate-pulse">💖</div>
                  </div>
                  <div className="absolute -top-2 -right-6 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-bounce-slow">
                    <div className="text-red-300 text-xl animate-pulse animate-heartbeat">❤️</div>
                  </div>
                  <div className="absolute -bottom-4 -left-6 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-bounce-slow">
                    <div className="text-rose-300 text-lg animate-spin-slow animate-bounce">💕</div>
                  </div>
                  <div className="absolute -bottom-2 -right-4 opacity-0 group-hover:opacity-100 transition-all duration-800 animate-bounce-slow">
                    <div className="text-pink-400 text-2xl animate-pulse animate-wiggle">💗</div>
                  </div>

                  {/* Enhanced Orbiting Care Symbols */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-1/2 w-80 h-80 transform -translate-x-1/2 -translate-y-1/2">
                      {[0, 60, 120, 180, 240, 300].map((angle, index) => (
                        <div
                          key={`orbit-${index}`}
                          className="absolute w-10 h-10 flex items-center justify-center text-yellow-300 bg-white/20 rounded-full backdrop-blur-sm shadow-lg"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`,
                            animation: `orbit-character 4s linear infinite ${index * 0.3}s, pulse-glow 2s ease-in-out infinite ${index * 0.2}s`
                          }}
                        >
                          <i className="ri-hand-heart-fill text-xl animate-pulse"></i>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Rising Compassion Bubbles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                    {Array.from({ length: 12 }).map((_, index) => (
                      <div
                        key={`bubble-${index}`}
                        className={`absolute animate-rise-bubble-${index % 8 + 1} text-white/80`}
                        style={{
                          left: `${15 + (index * 6)}%`,
                          bottom: '10%',
                          animationDelay: `${index * 0.2}s`
                        }}
                      >
                        <div className="w-8 h-8 bg-gradient-to-br from-pink-400/30 to-red-400/30 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30 shadow-lg animate-float-gentle">
                          <i className={`${index % 4 === 0 ? 'ri-heart-fill' : index % 4 === 1 ? 'ri-hand-heart-fill' : index % 4 === 2 ? 'ri-hearts-fill' : 'ri-shield-heart-fill'} text-sm animate-spin-slow`}></i>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Character Image with Enhanced Animation */}
                  <img
                    src="https://readdy.ai/api/search-image?query=Caring%20woman%20character%20in%20red%20dress%20with%20welcoming%20gesture%20and%20warm%20compassionate%20expression%2C%203D%20cartoon%20style%20for%20children%20educational%20content%2C%20bright%20red%20background%2C%20representing%20compassion%20mercy%20and%20responsibility%20values&width=400&height=500&seq=compassion-character-final&orientation=portrait"
                    alt={content[currentLang].characterInfo.name}
                    className="w-80 h-96 object-cover rounded-2xl shadow-xl transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 cursor-pointer relative z-10 animate-character-breath"
                    style={{
                      filter: isCharacterHovered ? 'brightness(1.2) saturate(1.3) drop-shadow(0 0 20px rgba(239, 68, 68, 0.6))' : 'brightness(1)',
                      animation: isCharacterHovered ? 'character-dance 3s ease-in-out infinite, gentle-bounce 2s ease-in-out infinite' : 'character-breath 4s ease-in-out infinite'
                    }}
                  />

                  {/* Enhanced Icon with Magical Animation */}
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-red-300 to-pink-400 rounded-full p-4 shadow-2xl group-hover:bg-gradient-to-br group-hover:from-pink-300 group-hover:to-red-400 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 animate-magical-glow">
                    <i className="ri-heart-3-fill text-3xl text-red-800 group-hover:animate-heartbeat group-hover:text-pink-800 transition-colors duration-500 animate-pulse"></i>

                    {/* Orbiting mini sparkles around icon */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-orbit-mini-1"></div>
                      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-pink-400 rounded-full animate-orbit-mini-2"></div>
                      <div className="absolute top-0 -left-2 w-1.5 h-1.5 bg-white rounded-full animate-orbit-mini-3"></div>
                      <div className="absolute -top-2 right-0 w-1.5 h-1.5 bg-purple-400 rounded-full animate-orbit-mini-4"></div>
                    </div>
                  </div>

                  {/* Enhanced Sparkle Trail Effect */}
                  <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="animate-sparkle-trail">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full absolute top-2 right-8 animate-twinkle-star-1 shadow-lg"></div>
                      <div className="w-1.5 h-1.5 bg-pink-400 rounded-full absolute top-8 right-4 animate-twinkle-star-2 shadow-lg"></div>
                      <div className="w-2.5 h-2.5 bg-purple-400 rounded-full absolute top-16 right-12 animate-twinkle-star-3 shadow-lg"></div>
                      <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-24 right-2 animate-twinkle-star-4 shadow-lg"></div>
                      <div className="w-2 h-2 bg-rose-400 rounded-full absolute top-32 right-10 animate-twinkle-star-1 shadow-lg"></div>
                    </div>
                  </div>

                  {/* Enhanced Compassion Wave Effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-700">
                    <div className="w-0 h-0 border-4 border-pink-400/40 rounded-full animate-compassion-wave-1 shadow-2xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-4 border-red-400/30 rounded-full animate-compassion-wave-2 shadow-xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-4 border-purple-400/20 rounded-full animate-compassion-wave-3 shadow-lg"></div>
                  </div>

                  {/* New: Dancing Hearts Around Character */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={`dancing-heart-${index}`}
                        className={`absolute animate-dance-heart-${index + 1} text-2xl`}
                        style={{
                          left: `${20 + (index * 10)}%`,
                          top: `${25 + (index * 8)}%`,
                          animationDelay: `${index * 0.3}s`
                        }}
                      >
                        <div className={`${index % 3 === 0 ? 'text-pink-400' : index % 3 === 1 ? 'text-red-400' : 'text-rose-400'} animate-heartbeat`}>
                          {index % 4 === 0 ? '💖' : index % 4 === 1 ? '❤️' : index % 4 === 2 ? '💕' : '💗'}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* New: Magical Energy Beams */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-60 transition-opacity duration-1000 pointer-events-none">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <div
                        key={`energy-beam-${index}`}
                        className="absolute w-1 h-32 bg-gradient-to-t from-transparent via-pink-400/50 to-transparent rounded-full animate-energy-beam"
                        style={{
                          transform: `rotate(${index * 60}deg)`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      ></div>
                    ))}
                  </div>

                  {/* New: Floating Speech Bubble */}
                  <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${isCharacterHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-xl relative animate-float-gentle border-2 border-pink-200">
                      <div className="text-red-800 font-bold text-lg whitespace-nowrap animate-text-glow">
                        {currentLang === 'tr' ? '💖 Şefkatli!' :
                          currentLang === 'ku' ? '💖 Xemgîr!' :
                            currentLang === 'ckb' ? '💖 بەزەیی!' :
                              '💖 Compassionate!'}
                      </div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-white/95"></div>

                      {/* Sparkles around bubble */}
                      <div className="absolute -top-2 -left-2 w-2 h-2 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                      <div className="absolute -top-1 -right-3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-twinkle-2"></div>
                      <div className="absolute -bottom-1 -left-3 w-1 h-1 bg-purple-400 rounded-full animate-twinkle-3"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-white">
                <div className="bg-red-200/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block mb-6">
                  <div className="w-8 h-8 inline-flex items-center justify-center mr-3">
                    <i className="ri-heart-3-fill text-red-800 text-2xl"></i>
                  </div>
                  <span className="font-bold text-2xl text-red-800">{content[currentLang].title}</span>
                </div>

                <p className="text-xl mb-8 text-white font-medium">
                  {content[currentLang].subtitle}
                </p>

                {/* First three rules with enhanced animations */}
                <div className="space-y-4">
                  {content[currentLang].mainRules.slice(0, 3).map((rule, index) => (
                    <div
                      key={index}
                      className="bg-white/20 backdrop-blur-sm rounded-xl p-4 transform hover:scale-105 hover:shadow-xl transition-all duration-500 hover:border-pink-500 group cursor-pointer relative overflow-hidden"
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-red-300 rounded-full flex-shrink-0 mt-1 group-hover:bg-pink-300 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                          <i className="ri-circle-fill text-red-800 text-sm group-hover:animate-pulse"></i>
                        </div>
                        <p className="text-white font-medium leading-relaxed group-hover:text-pink-100 transition-colors duration-300">
                          {rule}
                        </p>
                      </div>

                      {/* Hover effect sparkles */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1 h-1 bg-yellow-400 rounded-full animate-twinkle-1"></div>
                          <div className="w-1 h-1 bg-pink-400 rounded-full animate-twinkle-2"></div>
                          <div className="w-1 h-1 bg-purple-400 rounded-full animate-twinkle-3"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Compassion Rules Section with Enhanced Animations */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg_gradient_to_bl from-red-100 to-transparent rounded-full -mr-16 -mt-16 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg_gradient_to_tr from-pink-100 to-transparent rounded-full -ml-12 -mb-12 opacity-50"></div>

            <h2 className="text-3xl font-bold text-center text-red-800 mb-8 font-pacifico relative z-10">
              {currentLang === 'tr' ? '6 Şefkat Kuralı' :
                currentLang === 'ku' ? '6 Rêzikên Xemgîniyê' :
                  currentLang === 'ckb' ? '٦ یاسای بەزەیی' :
                    '6 Compassion Rules'}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content[currentLang].mainRules.slice(3).map((rule, index) => (
                <div
                  key={index + 3}
                  className="bg_gradient_to_r from_red_50 to_pink_50 rounded-xl p-6 border_l_4 border_red_500 transform hover:scale-105 hover:shadow-xl transition-all duration-500 hover:border-pink-500 group cursor-pointer relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Hover shimmer effect */}
                  <div className="absolute inset-0 bg_gradient_to_r from-transparent via-pink-200/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  <div className="flex items-start space-x-3 relative z-10">
                    <div className="w-8 h-8 flex items-center justify-center bg-red-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-pink-500 group-hover:scale-125 group-hover:rotate-360 transition-all duration-700">
                      <span className="text-white text-sm font-bold group-hover:animate-pulse">{index + 4}</span>
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                      {rule}
                    </p>
                  </div>

                  {/* Floating mini hearts on hover */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="animate-float-mini-heart">
                      <div className="text-pink-400 text-sm">💕</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compassion Foundation Section */}
          <div className="bg_gradient_to_r from_pink_500 to_red_500 rounded-3xl shadow-2xl p-8 mb-12 text-white relative overflow-hidden group">
            {/* Animated background particles */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
              {Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={`particle-${index}`}
                  className={`absolute animate-float-particle-${(index % 4) + 1} text-white/20`}
                  style={{
                    left: `${10 + (index * 10)}%`,
                    top: `${15 + (index * 5)}%`,
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <i className={`${index % 4 === 0 ? 'ri-government-fill' : index % 4 === 1 ? 'ri-scales-fill' : index % 4 === 2 ? 'ri-flag-fill' : 'ri-shield-check-fill'} text-lg`}></i>
                </div>
              ))}
            </div>

            <div className="text-center mb-8 relative z-10">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                <i className="ri-hearts-fill text-4xl group-hover:animate-pulse"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2 font-pacifico">
                {content[currentLang].compassionSection.title}
              </h2>
              <p className="text-xl text-pink-100 mb-4">
                {content[currentLang].compassionSection.subtitle}
              </p>
              <p className="text-pink-200 text-lg">
                {content[currentLang].compassionSection.description}
              </p>
            </div>
          </div>

          {/* Interactive Value Cards with Enhanced Animations */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {content[currentLang].values.map((value, index) => (
              <div
                key={index}
                className={`bg_gradient_to_br ${value.color} rounded-2xl p-6 shadow-xl transform hover:scale-110 hover:rotate-2 transition-all duration-500 cursor-pointer group relative overflow-hidden`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Sparkle overlay on hover */}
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
          <div className="bg_gradient_to_r from_red_600 to_red_800 rounded-3xl shadow-2xl p-8 text-white text-center relative overflow-hidden group">
            {/* Animated background effect */}
            <div className="absolute inset-0 bg_gradient_to_r from_red_600 via_pink_600 to_red_600 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="relative z-10">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                <i className="ri-heart-pulse-fill text-4xl group-hover:animate-pulse"></i>
              </div>
              <h2 className="text-3xl font-bold mb-4 font-pacifico">
                {content[currentLang].characterInfo.name}
              </h2>
              <p className="text-xl text-red-100 max-w-2xl mx-auto leading-relaxed">
                {content[currentLang].characterInfo.description}
              </p>
            </div>
          </div>

          {/* Enhanced Decorative Elements */}
          <div className="relative mt-12">
            <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-red-200 opacity-30 animate-gentle-float">
              <i className="ri-heart-line text-4xl animate-pulse"></i>
            </div>
            <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-pink-200 opacity-30 animate-gentle-bounce">
              <i className="ri-hand-heart-fill text-3xl"></i>
            </div>
            <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-red-300 opacity-30">
              <div className="animate-gentle-spin">
                <i className="ri-gift-fill text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Custom Animations */}
      <style jsx>{`
        @keyframes gentle-bounce {
          0%, 100% { transform: scale(1.1) rotate(2deg) translateY(0px); }
          50% { transform: scale(1.15) rotate(-1deg) translateY(-5px); }
        }

        @keyframes orbit-character {
          0% { transform: translate(-50%, -50%) rotate(0deg) translateY(-120px) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg) translateY(-120px) rotate(-360deg); }
        }

        @keyframes rise-bubble-1 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-100px) scale(1.5); opacity: 0; } }
        @keyframes rise-bubble-2 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-120px) scale(1.3); opacity: 0; } }
        @keyframes rise-bubble-3 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-80px) scale(1.7); opacity: 0; } }
        @keyframes rise-bubble-4 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-110px) scale(1.4); opacity: 0; } }
        @keyframes rise-bubble-5 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-90px) scale(1.6); opacity: 0; } }
        @keyframes rise-bubble-6 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-130px) scale(1.2); opacity: 0; } }
        @keyframes rise-bubble-7 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-100px) scale(1.8); opacity: 0; } }
        @keyframes rise-bubble-8 { 0%, 100% { transform: translateY(0px) scale(1); opacity: 1; } 100% { transform: translateY(-85px) scale(1.5); opacity: 0; } }

        @keyframes compassion-wave-1 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 200px; height: 200px; opacity: 0; }
        }
        @keyframes compassion-wave-2 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 300px; height: 300px; opacity: 0; }
        }
        @keyframes compassion-wave-3 {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 400px; height: 400px; opacity: 0; }
        }

        @keyframes float-heart-1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(10deg); } }
        @keyframes float-heart-2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-30px) rotate(-15deg); } }
        @keyframes float-heart-3 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-25px) rotate(12deg); } }
        @keyframes float-heart-4 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(-8deg); } }
        @keyframes float-heart-5 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-35px) rotate(18deg); } }
        @keyframes float-heart-6 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-22px) rotate(-12deg); } }
        @keyframes float-heart-7 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-28px) rotate(14deg); } }
        @keyframes float-heart-8 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-18px) rotate(-10deg); } }

        @keyframes dance-care-1 { 0%, 100% { transform: rotate(0deg) scale(1); } 25% { transform: rotate(10deg) scale(1.1); } 75% { transform: rotate(-10deg) scale(0.9); } }
        @keyframes dance-care-2 { 0%, 100% { transform: rotate(0deg) scale(1); } 33% { transform: rotate(15deg) scale(1.2); } 66% { transform: rotate(-15deg) scale(0.8); } }
        @keyframes dance-care-3 { 0%, 100% { transform: rotate(0deg) scale(1); } 40% { transform: rotate(-12deg) scale(1.15); } 80% { transform: rotate(12deg) scale(0.85); } }
        @keyframes dance-care-4 { 0%, 100% { transform: rotate(0deg) scale(1); } 30% { transform: rotate(20deg) scale(1.3); } 70% { transform: rotate(-20deg) scale(0.7); } }
        @keyframes dance-care-5 { 0%, 100% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(-8deg) scale(1.05); } }
        @keyframes dance-care-6 { 0%, 100% { transform: rotate(0deg) scale(1); } 60% { transform: rotate(25deg) scale(1.25); } }

        @keyframes bounce-responsibility-1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes bounce-responsibility-2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        @keyframes bounce-responsibility-3 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-25px); } }
        @keyframes bounce-responsibility-4 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-18px); } }

        @keyframes twirl-sparkle-1 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.5); } }
        @keyframes twirl-sparkle-2 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.3); } }
        @keyframes twirl-sparkle-3 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.7); } }
        @keyframes twirl-sparkle-4 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.2); } }
        @keyframes twirl-sparkle-5 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.4); } }
        @keyframes twirl-sparkle-6 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.6); } }
        @keyframes twirl-sparkle-7 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.1); } }
        @keyframes twirl-sparkle-8 { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(-360deg) scale(1.8); } }

        @keyframes twinkle-1 { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes twinkle-2 { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes twinkle-3 { 0%, 100% { opacity: 0.2; transform: scale(1); } 50% { opacity: 1; transform: scale(1.7); } }
        @keyframes twinkle-4 { 0%, 100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }

        @keyframes float-mini-heart { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes gentle-float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-10px) rotate(5deg); } }
        @keyframes gentle-bounce { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        @keyframes gentle-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

        @keyframes float-particle-1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(180deg); } }
        @keyframes float-particle-2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(-180deg); } }
        @keyframes float-particle-3 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-10px) rotate(180deg); } }
        @keyframes float-particle-4 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-25px) rotate(-180deg); } }

        .animate-float-particle-1 { animation: float-particle-1 5s ease-in-out infinite; }
        .animate-float-particle-2 { animation: float-particle-2 4.5s ease-in-out infinite; }
        .animate-float-particle-3 { animation: float-particle-3 5.5s ease-in-out infinite; }
        .animate-float-particle-4 { animation: float-particle-4 4.8s ease-in-out infinite; }

        .animate-bounce-slow { animation: gentle-bounce 4s ease-in-out infinite; }
        .animate-spin-slow { animation: gentle-spin 6s linear infinite; }

        /* Character breathing animation */
        @keyframes character-breath {
          0%, 100% { transform: scale(1) translateY(0px); }
          50% { transform: scale(1.02) translateY(-3px); }
        }

        /* Character dance animation */
        @keyframes character-dance {
          0%, 100% { transform: scale(1.1) rotate(2deg) translateY(0px) translateX(0px); }
          25% { transform: scale(1.15) rotate(-1deg) translateY(-8px) translateX(3px); }
          50% { transform: scale(1.12) rotate(1.5deg) translateY(-5px) translateX(-2px); }
          75% { transform: scale(1.18) rotate(-0.5deg) translateY(-10px) translateX(4px); }
        }

        /* Heartbeat animation */
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.2); }
          70% { transform: scale(1); }
        }

        /* Wiggle animation */
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }

        /* Pulse glow animation */
        @keyframes pulse-glow {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 10px rgba(239, 68, 68, 0.3);
          }
          50% { 
            transform: scale(1.1); 
            box-shadow: 0 0 20px rgba(239, 68, 68, 0.6);
          }
        }

        /* Dancing hearts */
        @keyframes dance-heart-1 {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          25% { transform: translateY(-15px) rotate(10deg) scale(1.2); }
          50% { transform: translateY(-8px) rotate(-5deg) scale(0.9); }
          75% { transform: translateY(-20px) rotate(15deg) scale(1.1); }
        }

        @keyframes dance-heart-2 {
          0%, 100% { transform: translateX(0) scale(1); }
          25% { transform: translateX(12px) scale(1.3); }
          50% { transform: translateX(-8px) scale(0.8); }
          75% { transform: translateX(16px) scale(1.2); }
        }

        @keyframes dance-heart-3 {
          0%, 100% { transform: rotate(0deg) scale(1); }
          33% { transform: rotate(20deg) scale(1.2); }
          66% { transform: rotate(-15deg) scale(0.9); }
        }

        @keyframes dance-heart-4 {
          0%, 100% { transform: translateY(0) translateX(0); }
          33% { transform: translateY(-12px) translateX(8px); }
          66% { transform: translateY(6px) translateX(-10px); }
        }

        @keyframes dance-heart-5 {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.7; }
          50% { transform: scale(1.4) rotate(180deg); opacity: 1; }
        }

        @keyframes dance-heart-6 {
          0%, 100% { transform: translateY(0); }
          20% { transform: translateY(-18px); }
          40% { transform: translateY(4px); }
          60% { transform: translateY(-12px); }
          80% { transform: translateY(2px); }
        }

        @keyframes dance-heart-7 {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-14px) rotate(-15deg); }
          75% { transform: translateX(14px) rotate(15deg); }
        }

        @keyframes dance-heart-8 {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          25% { transform: scale(1.3); opacity: 0.9; }
          50% { transform: scale(0.9); opacity: 0.7; }
          75% { transform: scale(1.2); opacity: 1; }
        }

        /* Orbiting mini sparkles */
        @keyframes orbit-mini-1 {
          0% { transform: rotate(0deg) translateX(25px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(25px) rotate(-360deg); }
        }

        @keyframes orbit-mini-2 {
          0% { transform: rotate(90deg) translateX(25px) rotate(-90deg); }
          100% { transform: rotate(450deg) translateX(25px) rotate(-450deg); }
        }

        @keyframes orbit-mini-3 {
          0% { transform: rotate(180deg) translateX(25px) rotate(-180deg); }
          100% { transform: rotate(540deg) translateX(25px) rotate(-540deg); }
        }

        @keyframes orbit-mini-4 {
          0% { transform: rotate(270deg) translateX(25px) rotate(-270deg); }
          100% { transform: rotate(630deg) translateX(25px) rotate(-630deg); }
        }

        /* Twinkling stars */
        @keyframes twinkle-star-1 {
          0%, 100% { opacity: 0.3; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.5) rotate(180deg); }
        }

        @keyframes twinkle-star-2 {
          0%, 100% { opacity: 0.4; transform: scale(0.8) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.3) rotate(-180deg); }
        }

        @keyframes twinkle-star-3 {
          0%, 100% { opacity: 0.2; transform: scale(1.2) rotate(0deg); }
          50% { opacity: 0.9; transform: scale(0.7) rotate(180deg); }
        }

        @keyframes twinkle-star-4 {
          0%, 100% { opacity: 0.5; transform: scale(0.9) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.4) rotate(-180deg); }
        }

        /* Energy beam animation */
        @keyframes energy-beam {
          0%, 100% { opacity: 0; transform: scaleY(0); }
          50% { opacity: 1; transform: scaleY(1); }
        }

        /* Magical glow animation */
        @keyframes magical-glow {
          0%, 100% { 
            box-shadow: 0 0 15px rgba(239, 68, 68, 0.4);
          }
          50% { 
            box-shadow: 0 0 30px rgba(239, 68, 68, 0.8), 0 0 40px rgba(236, 72, 153, 0.6);
          }
        }

        /* Text glow animation */
        @keyframes text-glow {
          0%, 100% { 
            text-shadow: 0 0 5px rgba(239, 68, 68, 0.3);
          }
          50% { 
            text-shadow: 0 0 15px rgba(239, 68, 68, 0.8), 0 0 20px rgba(236, 72, 153, 0.6);
          }
        }

        /* Apply animations */
        .animate-character-breath { animation: character-breath 4s ease-in-out infinite; }
        .animate-heartbeat { animation: heartbeat 1.8s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 2s ease-in-out infinite; }
        .animate-magical-glow { animation: magical-glow 3s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 2s ease-in-out infinite; }
        .animate-energy-beam { animation: energy-beam 2s ease-in-out infinite; }

        .animate-dance-heart-1 { animation: dance-heart-1 3s ease-in-out infinite; }
        .animate-dance-heart-2 { animation: dance-heart-2 2.5s ease-in-out infinite; }
        .animate-dance-heart-3 { animation: dance-heart-3 4s ease-in-out infinite; }
        .animate-dance-heart-4 { animation: dance-heart-4 3.2s ease-in-out infinite; }
        .animate-dance-heart-5 { animation: dance-heart-5 2.8s ease-in-out infinite; }
        .animate-dance-heart-6 { animation: dance-heart-6 3.5s ease-in-out infinite; }
        .animate-dance-heart-7 { animation: dance-heart-7 2.2s ease-in-out infinite; }
        .animate-dance-heart-8 { animation: dance-heart-8 4.2s ease-in-out infinite; }

        .animate-orbit-mini-1 { animation: orbit-mini-1 2s linear infinite; }
        .animate-orbit-mini-2 { animation: orbit-mini-2 2.5s linear infinite; }
        .animate-orbit-mini-3 { animation: orbit-mini-3 2.2s linear infinite; }
        .animate-orbit-mini-4 { animation: orbit-mini-4 2.8s linear infinite; }

        .animate-twinkle-star-1 { animation: twinkle-star-1 1.5s ease-in-out infinite; }
        .animate-twinkle-star-2 { animation: twinkle-star-2 1.8s ease-in-out infinite; }
        .animate-twinkle-star-3 { animation: twinkle-star-3 1.3s ease-in-out infinite; }
        .animate-twinkle-star-4 { animation: twinkle-star-4 1.6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
