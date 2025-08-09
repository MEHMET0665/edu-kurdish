
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [currentLang, setCurrentLang] = useState('tr');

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

  const floatingElements = [
    { left: '10%', top: '20%', delay: '0s', icon: '', color: 'text-blue-400' },
    { left: '25%', top: '70%', delay: '1s', icon: '', color: 'text-purple-400' },
    { left: '40%', top: '30%', delay: '2s', icon: '', color: 'text-pink-400' },
    { left: '60%', top: '80%', delay: '0.5s', icon: '', color: 'text-green-400' },
    { left: '75%', top: '15%', delay: '1.5s', icon: '', color: 'text-blue-400' },
    { left: '85%', top: '55%', delay: '2.5s', icon: '', color: 'text-purple-400' },
    { left: '15%', top: '45%', delay: '0.8s', icon: '', color: 'text-pink-400' },
    { left: '35%', top: '90%', delay: '1.8s', icon: '', color: 'text-green-400' },
    { left: '50%', top: '5%', delay: '2.8s', icon: '', color: 'text-blue-400' },
    { left: '70%', top: '60%', delay: '0.3s', icon: '', color: 'text-purple-400' },
    { left: '90%', top: '35%', delay: '1.3s', icon: '', color: 'text-pink-400' },
    { left: '5%', top: '85%', delay: '2.3s', icon: '', color: 'text-green-400' }
  ];

  const content = {
    tr: {
      title: "Çocuklar İçin Değerler",
      subtitle: "Oyunlarla öğren, değerlerle büyü!",
      description: "Saygı, sevgi, adalet, sorumluluk, güven ve vatandaşlık değerlerini eğlenceli oyunlarla öğrenin.",
      navigation: {
        home: "Ana Sayfa",
        values: "Değerler",
        games: "Oyunlar"
      },
      cta: {
        exploreValues: "Değerleri Keşfet",
        playGames: "Oyunları Oyna"
      },
      valuesSection: "Öğreneceğin Değerler",
      values: {
        respect: "Saygı",
        love: "Sevgi",
        justice: "Adalet",
        responsibility: "Sorumluluk",
        trust: "Güven",
        citizenship: "Vatandaşlık"
      }
    },
    ku: {
      title: "Erdeman ji bo Zarokan",
      subtitle: "Bi lîstikyê fêr bibe, bi erdeman mezin bibe!",
      description: "Rêz, evîn, adalet, berpirsiyarî, bawer û welatîtiya bi lîstikên kêfxweş fêr bibin.",
      navigation: {
        home: "Malper",
        values: "Erdeman",
        games: "Lîstik"
      },
      cta: {
        exploreValues: "Erdeman Bibîne",
        playGames: "Lîstikan Bilîze"
      },
      valuesSection: "Erdeman ku Tu Dê Fêr Bibî",
      values: {
        respect: "Rêz",
        love: "Evîn",
        justice: "Dadwerî",
        responsibility: "Berpirsiyarî",
        trust: "Bawer",
        citizenship: "Welatîtî"
      }
    },
    ckb: {
      title: "خەسڵەتەکان بۆ منداڵان",
      subtitle: "بە یاری فێربە، بە خەسڵەتەکان گەورە ببە!",
      description: "ڕێز، خۆشەویستی، دادپەروەری، بەرپرسیارێتی، متمانە و هاوڵاتیایەتی بە یارییە خۆشەکان فێربن.",
      navigation: {
        home: "سەرەتا",
        values: "خەسڵەتەکان",
        games: "یارییەکان"
      },
      cta: {
        exploreValues: "خەسڵەتەکان بگەڕێ",
        playGames: "یارییەکان بکە"
      },
      valuesSection: "خەسڵەتەکانی کە فێری دەبیت",
      values: {
        respect: "ڕێز",
        love: "خۆشەویستی",
        justice: "دادپەروەری",
        responsibility: "بەرپرسیارێتی",
        trust: "متمانە",
        citizenship: "هاوڵاتیایەتی"
      }
    },
    en: {
      title: "Values for Children",
      subtitle: "Learn through games, grow with values!",
      description: "Learn respect, love, justice, responsibility, trust and citizenship with fun games.",
      navigation: {
        home: "Home",
        values: "Values",
        games: "Games"
      },
      cta: {
        exploreValues: "Explore Values",
        playGames: "Play Games"
      },
      valuesSection: "Values You'll Learn",
      values: {
        respect: "Respect",
        love: "Love",
        justice: "Justice",
        responsibility: "Responsibility",
        trust: "Trust",
        citizenship: "Citizenship"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background - Hidden on mobile */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 hidden md:block">
        {floatingElements.map((element, index) => (
          <div
            key={`floating-${index}`}
            className={`absolute animate-float-${(index % 6) + 1} opacity-10`}
            style={{
              left: element.left,
              top: element.top,
              animationDelay: element.delay
            }}
          >
            <div className={`text-6xl ${element.color}`}>
              {element.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation - Responsive */}
      <nav className="relative z-10 bg-gradient-to-br from-purple-800 via-purple-900 to-blue-900 backdrop-blur-xl border-b border-purple-700/30 shadow-2xl">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo - Responsive sizing */}
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl shadow-2xl flex items-center justify-center overflow-hidden transform hover:scale-110 transition-all duration-300 relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-xl opacity-70 blur"></div>
                <div className="relative bg-white rounded-xl p-1 shadow-inner">
                  <img 
                    src="https://static.readdy.ai/image/64c507eb3e011bcc4885d4a142b9c4c0/c48b4268b419b45fe9256cd3f171e596.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain filter drop-shadow-lg"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>

            {/* Navigation Links - Mobile responsive */}
            <div className="hidden sm:flex items-center space-x-2 lg:space-x-4">
              <Link href="/" className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
                <div className="relative bg-blue-600/80 backdrop-blur-xl rounded-2xl px-3 lg:px-4 py-2 lg:py-3 shadow-xl border border-blue-500/30 group-hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-center space-x-1 lg:space-x-2">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center">
                      <i className="ri-home-4-fill text-blue-200 group-hover:scale-110 transition-transform duration-200 text-sm lg:text-base"></i>
                    </div>
                    <span className="text-white font-semibold group-hover:text-blue-200 transition-colors duration-200 text-xs lg:text-sm whitespace-nowrap">
                      {content[currentLang].navigation.home}
                    </span>
                  </div>
                </div>
              </Link>

              <Link href={`/values?lang=${currentLang}`} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
                <div className="relative bg-purple-600/80 backdrop-blur-xl rounded-2xl px-3 lg:px-4 py-2 lg:py-3 shadow-xl border border-purple-500/30 group-hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-center space-x-1 lg:space-x-2">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center">
                      <i className="ri-star-fill text-purple-200 group-hover:scale-110 transition-transform duration-200 group-hover:animate-spin text-sm lg:text-base"></i>
                    </div>
                    <span className="text-white font-semibold group-hover:text-purple-200 transition-colors duration-200 text-xs lg:text-sm whitespace-nowrap">
                      {content[currentLang].navigation.values}
                    </span>
                  </div>
                </div>
              </Link>

              <Link href={`/oyunlar?lang=${currentLang}`} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
                <div className="relative bg-orange-600/80 backdrop-blur-xl rounded-2xl px-3 lg:px-4 py-2 lg:py-3 shadow-xl border border-orange-500/30 group-hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-center space-x-1 lg:space-x-2">
                    <div className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center">
                      <i className="ri-gamepad-fill text-orange-200 group-hover:scale-110 transition-transform duration-200 group-hover:animate-bounce text-sm lg:text-base"></i>
                    </div>
                    <span className="text-white font-semibold group-hover:text-orange-200 transition-colors duration-200 text-xs lg:text-sm whitespace-nowrap">
                      {content[currentLang].navigation.games}
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Mobile Navigation Menu */}
            <div className="sm:hidden flex items-center space-x-2">
              <Link href={`/values?lang=${currentLang}`} className="p-2 bg-purple-600/80 rounded-lg">
                <i className="ri-star-fill text-white text-lg"></i>
              </Link>
              <Link href={`/oyunlar?lang=${currentLang}`} className="p-2 bg-orange-600/80 rounded-lg">
                <i className="ri-gamepad-fill text-white text-lg"></i>
              </Link>
            </div>

            {/* Language Selector - Responsive */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-teal-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500"></div>
              <div className="relative bg-green-600/80 backdrop-blur-xl rounded-2xl px-2 sm:px-4 py-2 sm:py-3 shadow-xl border border-green-500/30 group-hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                    <i className="ri-global-line text-green-200 text-sm sm:text-lg group-hover:scale-110 transition-transform duration-200"></i>
                  </div>
                  <div className="relative">
                    <select
                      value={currentLang}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      className="bg-transparent border-none outline-none text-white font-semibold cursor-pointer appearance-none text-xs sm:text-sm pr-1 sm:pr-2"
                    >
                      <option value="ku" className="bg-green-800 text-white">Ku</option>
                      <option value="ckb" className="bg-green-800 text-white">Ckb</option>
                      <option value="tr" className="bg-green-800 text-white">Tr</option>
                      <option value="en" className="bg-green-800 text-white">En</option>
                    </select>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-green-200 text-xs sm:text-sm"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Responsive */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title - Responsive typography */}
          <div className="mb-6 sm:mb-8">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-2xl animate-bounce">
              <i className="ri-heart-3-fill text-2xl sm:text-4xl text-white"></i>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-purple-800 mb-4 sm:mb-6 font-pacifico leading-tight animate-fade-in">
              {content[currentLang].title}
            </h1>
            <p className="text-lg sm:text-3xl text-purple-600 mb-6 sm:mb-8 font-medium bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-fade-in-delay">
              {content[currentLang].subtitle}
            </p>
            <p className="text-base sm:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto animate-fade-in-delay-2 px-4">
              {content[currentLang].description}
            </p>
          </div>

          {/* CTA Buttons - Mobile responsive */}
          <div className="flex flex-col gap-4 sm:gap-6 justify-center items-center px-4">
            <Link href={`/values?lang=${currentLang}`}>
              <div className="group relative w-full sm:w-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500 group-hover:blur-lg"></div>
                <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-2xl font-bold text-lg sm:text-xl shadow-2xl transform group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-500 cursor-pointer w-full sm:w-auto">
                  <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                    <i className="ri-star-fill text-xl sm:text-2xl group-hover:animate-spin"></i>
                    <span className="whitespace-nowrap">{content[currentLang].cta.exploreValues}</span>
                    <i className="ri-arrow-right-fill text-lg sm:text-xl group-hover:translate-x-2 transition-transform duration-300"></i>
                  </div>
                </div>
              </div>
            </Link>

            <Link href={`/oyunlar?lang=${currentLang}`}>
              <div className="group relative w-full sm:w-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 rounded-2xl opacity-70 group-hover:opacity-100 blur transition-all duration-500 group-hover:blur-lg"></div>
                <div className="relative bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-2xl font-bold text-lg sm:text-xl shadow-2xl transform group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-500 cursor-pointer w-full sm:w-auto">
                  <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                    <i className="ri-gamepad-fill text-xl sm:text-2xl group-hover:animate-bounce"></i>
                    <span className="whitespace-nowrap">{content[currentLang].cta.playGames}</span>
                    <i className="ri-play-fill text-lg sm:text-xl group-hover:scale-125 transition-transform duration-300"></i>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Values Preview - Responsive grid */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-4 font-pacifico">
            {content[currentLang].valuesSection}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 max-w-6xl mx-auto">
          {[
            { name: content[currentLang].values.respect, icon: 'ri-heart-fill', color: 'from-purple-500 to-purple-700', path: '/values/saygi' },
            { name: content[currentLang].values.love, icon: 'ri-heart-3-fill', color: 'from-pink-500 to-pink-700', path: '/values/sevgi' },
            { name: content[currentLang].values.justice, icon: 'ri-scales-fill', color: 'from-orange-500 to-orange-700', path: '/values/adalet' },
            { name: content[currentLang].values.responsibility, icon: 'ri-hand-heart-fill', color: 'from-green-500 to-green-700', path: '/values/sorumluluk' },
            { name: content[currentLang].values.trust, icon: 'ri-shield-check-fill', color: 'from-teal-500 to-teal-700', path: '/values/guvenilir' },
            { name: content[currentLang].values.citizenship, icon: 'ri-community-fill', color: 'from-blue-500 to-blue-700', path: '/values/vatandaslik' }
          ].map((value, index) => (
            <Link key={value.name} href={`${value.path}?lang=${currentLang}`}>
              <div className={`group bg-gradient-to-br ${value.color} rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl transform hover:scale-105 hover:-translate-y-2 hover:rotate-1 transition-all duration-700 cursor-pointer`}>
                <div className="text-center text-white">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-white/20 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <i className={`${value.icon} text-2xl sm:text-3xl group-hover:animate-pulse`}></i>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold font-pacifico group-hover:animate-pulse">
                    {value.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>
        {`
          @keyframes float-1 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
          }
          @keyframes float-2 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(-8deg); }
          }
          @keyframes float-3 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-25px) rotate(12deg); }
          }
          @keyframes float-4 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-18px) rotate(-6deg); }
          }
          @keyframes float-5 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-22px) rotate(15deg); }
          }
          @keyframes float-6 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-12px) rotate(-10deg); }
          }

          @keyframes fade-in {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fade-in-delay {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fade-in-delay-2 {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-float-1 { animation: float-1 4s ease-in-out infinite; }
          .animate-float-2 { animation: float-2 5s ease-in-out infinite; }
          .animate-float-3 { animation: float-3 3.5s ease-in-out infinite; }
          .animate-float-4 { animation: float-4 4.5s ease-in-out infinite; }
          .animate-float-5 { animation: float-5 5.5s ease-in-out infinite; }
          .animate-float-6 { animation: float-6 3s ease-in-out infinite; }

          .animate-fade-in { animation: fade-in 1s ease-out; }
          .animate-fade-in-delay { animation: fade-in-delay 1s ease-out 0.3s both; }
          .animate-fade-in-delay-2 { animation: fade-in-delay-2 1s ease-out 0.6s both; }
        `}
      </style>
    </div>
  );
}
