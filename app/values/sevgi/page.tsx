
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SevgiPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [isDiagramHovered, setIsDiagramHovered] = useState(false);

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
      title: "Mirovên xemgîr",
      subtitle: "Sevgi dolu ve şefkatli insanlar oluyoruz",
      backToValues: "Erdemlere Dön",
      mainRules: [
        "Ne ezperest (xwedbîn) in û qedrê kesên din digirin.",
        "Kubar û nazik in û kesên din difikirin",
        "Encamên tevgerên xwe û bandora wan a li ser mirovên din her tim li ber çavên xwe digirin",
        "Mirovên xemgîr empathyê dikin û giringiyê didin hestên kesên din",
        "Xêrxwaz û efûker in",
        "Karên baş û xêrxwaziyê dikin lê li hêviya berdêleke, xeleteke yan ji gotinên xweş namînin."
      ],
      characterInfo: {
        name: "Sevgi Karakteri",
        description: "Bu karakter herkesi sever, şefkat gösterir ve her zaman iyilik yapar."
      },
      values: [
        {
          title: "Alçakgönüllü Ol",
          description: "Kendini beğenmez ve başkalarının değerini bilirsin",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Kibar ve Nazik Ol",
          description: "Her zaman nazik davran ve başkalarını düşün",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Sonuçları Düşün",
          description: "Davranışlarının başkaları üzerindeki etkisini her zaman düşün",
          icon: "ri-lightbulb-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Empati Yap",
          description: "Başkalarının duygularını anla ve önemse",
          icon: "ri-hearts-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "İyiliksever Ol",
          description: "Her zaman iyilik yap ve bağışla",
          icon: "ri-gift-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "Karşılık Bekleme",
          description: "İyilik yap ama karşılık, övgü veya güzel sözler bekleme",
          icon: "ri-shield-heart-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      loveSection: {
        title: "Sevginin Gücü",
        subtitle: "Mirovên xemgîr",
        description: "Sevgi dolu insanlar empati yapar, iyilik eder ve karşılık beklemez"
      }
    },
    ku: {
      title: "Mirovên xemgîr",
      subtitle: "Mirovên tije evîn û dilsoz dibin",
      backToValues: "Vegere Erdeman",
      mainRules: [
        "Ne ezperest (xwedbîn) in û qedrê kesên din digirin.",
        "Kubar û nazik in û kesên din difikirin",
        "Encamên tevgerên xwe û bandora wan a li ser mirovên din her tim li ber çavên xwe digirin",
        "Mirovên xemgîr empathyê dikin û giringiyê didin hestên kesên din",
        "Xêrxwaz û efûker in",
        "Karên baş û xêrxwaziyê dikin lê li hêviya berdêleke, xeleteke yan ji gotinên xweş namînin."
      ],
      characterInfo: {
        name: "Karaktera Evînê",
        description: "Ev karakter hemû kes hez dike, dilsozî nîşan dide û her tim çakî dike."
      },
      values: [
        {
          title: "Dizûk Be",
          description: "Xwe nebîne û nirxa yên din bizane",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Kubar û Nazik Be",
          description: "Her tim nazik tevbigere û yên din bifikire",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Encaman Bifikire",
          description: "Bandora tevgerên xwe ya li ser yên din her tim bifikire",
          icon: "ri-lightbulb-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Empathî Bike",
          description: "Hestên yên din fam bike û girîng bibîne",
          icon: "ri-hearts-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "Xêrxwaz Be",
          description: "Her tim çakî bike û bexşî",
          icon: "ri-gift-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "Berdêl Negere",
          description: "Çakî bike lê berdêl, pesn an gotinên xweş negere",
          icon: "ri-shield-heart-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      loveSection: {
        title: "Hêza Evînê",
        subtitle: "Mirovên xemgîr",
        description: "Mirovên tije evîn empathî dikin, çakî dikin û berdêl nageirin"
      }
    },
    ckb: {
      title: "کەسانی بەزەیی",
      subtitle: "کەسانی پڕ لە خۆشەویستی و بەزەیی دەبین",
      backToValues: "گەڕانەوە بۆ خەسڵەتەکان",
      mainRules: [
        "خۆپەرست نین و قەدری کەسانی تر دەگرن.",
        "ڕێکوپێک و نازدارن و کەسانی تر بیردەکەنەوە",
        "ئەنجامەکانی کردەوەکانیان و کاریگەرییان لەسەر کەسانی تر هەمیشە لەبەرچاویان دەگرن",
        "کەسانی بەزەیی هاوسۆزی دەکەن و گرنگی بە هەستەکانی کەسانی تر دەدەن",
        "چاکەخوازن و بەخشندەن",
        "کاری باش و چاکەخوازی دەکەن بەڵام چاوەڕوانی بەرامبەر، ستایش یان قسەی جوان ناکەن."
      ],
      characterInfo: {
        name: "کارەکتەری خۆشەویستی",
        description: "ئەم کارەکتەرە هەموو کەس خۆشدەوێت، بەزەیی نیشاندەدات و هەمیشە چاکە دەکات."
      },
      values: [
        {
          title: "بێفیز بە",
          description: "خۆت بە گەورە نەبینە و نرخی کەسانی تر بزانە",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "ڕێکوپێک و نازدار بە",
          description: "هەمیشە بە نازداری هەڵسوکەوت بکە و کەسانی تر بیربکەوە",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "ئەنجامەکان بیربکەوە",
          description: "کاریگەری کردەوەکانت لەسەر کەسانی تر هەمیشە بیربکەوە",
          icon: "ri-lightbulb-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "هاوسۆزی بکە",
          description: "هەستەکانی کەسانی تر تێبگە و گرنگیان پێ بدە",
          icon: "ri-hearts-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "چاکەخواز بە",
          description: "هەمیشە چاکە بکە و بەخشندە بە",
          icon: "ri-gift-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "بەرامبەر چاوەڕوان مەبە",
          description: "چاکە بکە بەڵام چاوەڕوانی بەرامبەر، ستایش یان قسەی جوان مەبە",
          icon: "ri-shield-heart-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      loveSection: {
        title: "هێزی خۆشەویستی",
        subtitle: "کەسانی بەزەیی",
        description: "کەسانی پڕ لە خۆشەویستی هاوسۆزی دەکەن، چاکە دەکەن و چاوەڕوانی بەرامبەر ناکەن"
      }
    },
    en: {
      title: "Loving People",
      subtitle: "Becoming loving and compassionate people",
      backToValues: "Back to Values",
      mainRules: [
        "They are not selfish and appreciate the value of others.",
        "They are polite and kind and think of others",
        "They always keep in mind the consequences of their actions and their impact on other people",
        "Loving people empathize and care about the feelings of others",
        "They are benevolent and forgiving",
        "They do good deeds and kindness but do not expect reward, praise or kind words in return."
      ],
      characterInfo: {
        name: "Love Character",
        description: "This character loves everyone, shows compassion and always does good."
      },
      values: [
        {
          title: "Be Humble",
          description: "Don't be conceited and know the value of others",
          icon: "ri-heart-3-fill",
          color: "from-pink-500 to-pink-700"
        },
        {
          title: "Be Polite and Kind",
          description: "Always behave kindly and think of others",
          icon: "ri-hand-heart-fill",
          color: "from-purple-500 to-purple-700"
        },
        {
          title: "Think About Consequences",
          description: "Always consider the impact of your actions on others",
          icon: "ri-lightbulb-fill",
          color: "from-blue-500 to-blue-700"
        },
        {
          title: "Empathize",
          description: "Understand and care about others' feelings",
          icon: "ri-hearts-fill",
          color: "from-green-500 to-green-700"
        },
        {
          title: "Be Benevolent",
          description: "Always do good and be forgiving",
          icon: "ri-gift-fill",
          color: "from-orange-500 to-orange-700"
        },
        {
          title: "Don't Expect Reward",
          description: "Do good but don't expect reward, praise or kind words",
          icon: "ri-shield-heart-fill",
          color: "from-red-500 to-red-700"
        }
      ],
      loveSection: {
        title: "The Power of Love",
        subtitle: "Loving People",
        description: "Loving people empathize, do good and don't expect anything in return"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-100">
      {/* Custom CSS for animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes orbit-love-1 {
            0% { transform: translate(-50%, -100%) rotate(0deg) translateY(-60px) rotate(0deg); }
            100% { transform: translate(-50%, -100%) rotate(360deg) translateY(-60px) rotate(-360deg); }
          }
          @keyframes orbit-love-2 {
            0% { transform: translateX(50px) rotate(0deg) translateY(-80px) rotate(0deg); }
            100% { transform: translateX(50px) rotate(360deg) translateY(-80px) rotate(-360deg); }
          }
          @keyframes orbit-love-3 {
            0% { transform: translateX(40px) rotate(0deg) translateY(80px) rotate(0deg); }
            100% { transform: translateX(40px) rotate(360deg) translateY(80px) rotate(-360deg); }
          }
          @keyframes orbit-love-4 {
            0% { transform: translate(-50%, 50px) rotate(0deg) translateY(70px) rotate(0deg); }
            100% { transform: translate(-50%, 50px) rotate(360deg) translateY(70px) rotate(-360deg); }
          }
          @keyframes orbit-love-5 {
            0% { transform: translateX(-40px) rotate(0deg) translateY(80px) rotate(0deg); }
            100% { transform: translateX(-40px) rotate(360deg) translateY(80px) rotate(-360deg); }
          }
          @keyframes orbit-love-6 {
            0% { transform: translateX(-50px) rotate(0deg) translateY(-80px) rotate(0deg); }
            100% { transform: translateX(-50px) rotate(360deg) translateY(-80px) rotate(-360deg); }
          }
          @keyframes pulse-love {
            0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(239, 68, 68, 0.3); }
            50% { transform: scale(1.2); box-shadow: 0 0 30px rgba(239, 68, 68, 0.6); }
          }
          @keyframes beat-heart {
            0%, 100% { transform: scale(1); }
            15% { transform: scale(1.3); }
            30% { transform: scale(1); }
            45% { transform: scale(1.2); }
            60% { transform: scale(1); }
          }
          @keyframes expand-love-wave-1 {
            0% { transform: scale(0.8); opacity: 0.8; }
            100% { transform: scale(1.5); opacity: 0; }
          }
          @keyframes expand-love-wave-2 {
            0% { transform: scale(0.6); opacity: 0.6; }
            100% { transform: scale(1.3); opacity: 0; }
          }
          @keyframes expand-love-wave-3 {
            0% { transform: scale(1); opacity: 0.4; }
            100% { transform: scale(1.8); opacity: 0; }
          }
          @keyframes dance-heart-1 {
            0% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-10px) rotate(5deg); }
            50% { transform: translateY(-5px) rotate(-3deg); }
            75% { transform: translateY(-15px) rotate(7deg); }
            100% { transform: translateY(0) rotate(0deg); }
          }
          @keyframes dance-heart-2 {
            0% { transform: translateX(0) scale(1); }
            25% { transform: translateX(8px) scale(1.2); }
            50% { transform: translateX(-4px) scale(0.9); }
            75% { transform: translateX(12px) scale(1.1); }
            100% { transform: translateX(0) scale(1); }
          }
          @keyframes dance-heart-3 {
            0% { transform: rotate(0deg) scale(1); }
            20% { transform: rotate(15deg) scale(1.1); }
            40% { transform: rotate(-10deg) scale(0.9); }
            60% { transform: rotate(20deg) scale(1.2); }
            80% { transform: rotate(-5deg) scale(0.95); }
            100% { transform: rotate(0deg) scale(1); }
          }
          @keyframes dance-heart-4 {
            0% { transform: translateY(0) translateX(0); }
            33% { transform: translateY(-8px) translateX(6px); }
            66% { transform: translateY(4px) translateX(-8px); }
            100% { transform: translateY(0) translateX(0); }
          }
          @keyframes dance-heart-5 {
            0% { transform: scale(1) rotate(0deg); opacity: 0.6; }
            50% { transform: scale(1.3) rotate(180deg); opacity: 1; }
            100% { transform: scale(1) rotate(360deg); opacity: 0.6; }
          }
          @keyframes dance-heart-6 {
            0% { transform: translateY(0); }
            20% { transform: translateY(-12px); }
            40% { transform: translateY(3px); }
            60% { transform: translateY(-8px); }
            80% { transform: translateY(1px); }
            100% { transform: translateY(0); }
          }
          @keyframes dance-heart-7 {
            0% { transform: translateX(0) rotate(0deg); }
            25% { transform: translateX(-10px) rotate(-10deg); }
            75% { transform: translateX(10px) rotate(10deg); }
            100% { transform: translateX(0) rotate(0deg); }
          }
          @keyframes dance-heart-8 {
            0% { transform: scale(0.8); opacity: 0.4; }
            25% { transform: scale(1.2); opacity: 0.8; }
            50% { transform: scale(0.9); opacity: 0.6; }
            75% { transform: scale(1.1); opacity: 0.9; }
            100% { transform: scale(0.8); opacity: 0.4; }
          }
          @keyframes twinkle-love-1 {
            0%, 100% { opacity: 0.3; transform: scale(0.8); }
            50% { opacity: 1; transform: scale(1.5); }
          }
          @keyframes twinkle-love-2 {
            0%, 100% { opacity: 0.2; transform: scale(1) rotate(0deg); }
            50% { opacity: 0.8; transform: scale(1.3) rotate(180deg); }
          }
          @keyframes twinkle-love-3 {
            0%, 100% { opacity: 0.4; transform: scale(0.7); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          @keyframes twinkle-love-4 {
            0%, 100% { opacity: 0.1; transform: scale(1.1) rotate(0deg); }
            50% { opacity: 0.9; transform: scale(0.8) rotate(360deg); }
          }
          @keyframes twinkle-love-5 {
            0%, 100% { opacity: 0.5; transform: scale(0.9); }
            50% { opacity: 1; transform: scale(1.4); }
          }
          @keyframes twinkle-love-6 {
            0%, 100% { opacity: 0.2; transform: scale(1.2) rotate(0deg); }
            50% { opacity: 0.7; transform: scale(0.9) rotate(180deg); }
          }
          @keyframes float-quote-1 {
            0% { transform: translateY(0) translateX(0); }
            33% { transform: translateY(-15px) translateX(5px); }
            66% { transform: translateY(5px) translateX(-3px); }
            100% { transform: translateY(0) translateX(0); }
          }
          @keyframes float-quote-2 {
            0% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-20px) translateX(-8px); }
            100% { transform: translateY(0) translateX(0); }
          }
          @keyframes float-quote-3 {
            0% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-10px) translateX(10px); }
            75% { transform: translateY(8px) translateX(-5px); }
            100% { transform: translateY(0) translateX(0); }
          }
          @keyframes float-gentle {
            0% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0); }
          }
          @keyframes pulse-aura {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.05); }
          }
          @keyframes emerge-heart-1 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1.2) translateY(-60px); }
            100% { opacity: 0; transform: scale(0.8) translateY(-120px); }
          }
          @keyframes emerge-heart-2 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1) translateY(-70px); }
            100% { opacity: 0; transform: scale(1.1) translateY(-140px); }
          }
          @keyframes emerge-heart-3 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(0.9) translateY(-50px); }
            100% { opacity: 0; transform: scale(1.3) translateY(-100px); }
          }
          @keyframes emerge-heart-4 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1.1) translateY(-80px); }
            100% { opacity: 0; transform: scale(0.7) translateY(-160px); }
          }
          @keyframes emerge-heart-5 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1.3) translateY(-45px); }
            100% { opacity: 0; transform: scale(0.9) translateY(-90px); }
          }
          @keyframes emerge-heart-6 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(0.8) translateY(-65px); }
            100% { opacity: 0; transform: scale(1.2) translateY(-130px); }
          }
          @keyframes emerge-heart-7 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1) translateY(-75px); }
            100% { opacity: 0; transform: scale(0.6) translateY(-150px); }
          }
          @keyframes emerge-heart-8 {
            0% { opacity: 0; transform: scale(0) translateY(0); }
            50% { opacity: 1; transform: scale(1.4) translateY(-40px); }
            100% { opacity: 0; transform: scale(1) translateY(-80px); }
          }
          @keyframes love-pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 15px rgba(239, 68, 68, 0.4); }
            50% { transform: scale(1.5); box-shadow: 0 0 25px rgba(239, 68, 68, 0.8); }
          }
          @keyframes bounce-mini {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          .animate-orbit-love-1 { animation: orbit-love-1 4s linear infinite; }
          .animate-orbit-love-2 { animation: orbit-love-2 3.5s linear infinite; }
          .animate-orbit-love-3 { animation: orbit-love-3 4.2s linear infinite; }
          .animate-orbit-love-4 { animation: orbit-love-4 3.8s linear infinite; }
          .animate-orbit-love-5 { animation: orbit-love-5 4.1s linear infinite; }
          .animate-orbit-love-6 { animation: orbit-love-6 3.6s linear infinite; }
          .animate-pulse-love { animation: pulse-love 2s ease-in-out infinite; }
          .animate-beat-heart { animation: beat-heart 1.5s ease-in-out infinite; }
          .animate-expand-love-wave-1 { animation: expand-love-wave-1 3s ease-out infinite; }
          .animate-expand-love-wave-2 { animation: expand-love-wave-2 3s ease-out infinite 1s; }
          .animate-expand-love-wave-3 { animation: expand-love-wave-3 3s ease-out infinite 2s; }
          .animate-dance-heart-1 { animation: dance-heart-1 3s ease-in-out infinite; }
          .animate-dance-heart-2 { animation: dance-heart-2 2.5s ease-in-out infinite; }
          .animate-dance-heart-3 { animation: dance-heart-3 4s ease-in-out infinite; }
          .animate-dance-heart-4 { animation: dance-heart-4 3.2s ease-in-out infinite; }
          .animate-dance-heart-5 { animation: dance-heart-5 2.8s ease-in-out infinite; }
          .animate-dance-heart-6 { animation: dance-heart-6 3.5s ease-in-out infinite; }
          .animate-dance-heart-7 { animation: dance-heart-7 2.2s ease-in-out infinite; }
          .animate-dance-heart-8 { animation: dance-heart-8 4.2s ease-in-out infinite; }
          .animate-twinkle-love-1 { animation: twinkle-love-1 2s ease-in-out infinite; }
          .animate-twinkle-love-2 { animation: twinkle-love-2 2.5s ease-in-out infinite; }
          .animate-twinkle-love-3 { animation: twinkle-love-3 1.8s ease-in-out infinite; }
          .animate-twinkle-love-4 { animation: twinkle-love-4 2.2s ease-in-out infinite; }
          .animate-twinkle-love-5 { animation: twinkle-love-5 2.8s ease-in-out infinite; }
          .animate-twinkle-love-6 { animation: twinkle-love-6 2.3s ease-in-out infinite; }
          .animate-float-quote-1 { animation: float-quote-1 4s ease-in-out infinite; }
          .animate-float-quote-2 { animation: float-quote-2 3.5s ease-in-out infinite; }
          .animate-float-quote-3 { animation: float-quote-3 4.2s ease-in-out infinite; }
          .animate-float-gentle { animation: float-gentle 6s ease-in-out infinite; }
          .animate-pulse-aura { animation: pulse-aura 3s ease-in-out infinite; }
          .animate-emerge-heart-1 { animation: emerge-heart-1 3s ease-out infinite; }
          .animate-emerge-heart-2 { animation: emerge-heart-2 3.2s ease-out infinite; }
          .animate-emerge-heart-3 { animation: emerge-heart-3 2.8s ease-out infinite; }
          .animate-emerge-heart-4 { animation: emerge-heart-4 3.5s ease-out infinite; }
          .animate-emerge-heart-5 { animation: emerge-heart-5 2.5s ease-out infinite; }
          .animate-emerge-heart-6 { animation: emerge-heart-6 3.8s ease-out infinite; }
          .animate-emerge-heart-7 { animation: emerge-heart-7 3.1s ease-out infinite; }
          .animate-emerge-heart-8 { animation: emerge-heart-8 2.7s ease-out infinite; }
          .animate-love-pulse { animation: love-pulse 2s ease-in-out infinite; }
          .animate-bounce-mini { animation: bounce-mini 1s ease-in-out infinite; }
        `
      }} />

      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <select 
            value={currentLang} 
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-transparent border-none outline-none text-pink-700 font-medium cursor-pointer pr-8"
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
            <div className="flex items-center space-x-2 text-pink-700">
              <i className="ri-arrow-left-circle-fill text-xl"></i>
              <span className="font-medium">{content[currentLang].backToValues}</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with Love Circle Diagram */}
          <div className="bg-gradient-to-r from-pink-400 via-red-400 to-pink-500 rounded-3xl shadow-2xl overflow-hidden mb-12 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center min-h-[700px]">
              {/* Love Circle Diagram - NOW WITH ANIMATIONS! */}
              <div className="flex items-center justify-center p-8 relative">
                {/* Classical column decoration */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-20 h-64 bg-white/10 rounded-lg flex flex-col items-center justify-center relative animate-pulse">
                    <div className="w-12 h-full bg-white/20 rounded flex items-center justify-center">
                      <span className="text-gray-800 font-bold text-lg transform -rotate-90 whitespace-nowrap">Xemgîr</span>
                    </div>
                  </div>
                </div>

                <div 
                  className="relative z-10 group cursor-pointer"
                  onMouseEnter={() => setIsDiagramHovered(true)}
                  onMouseLeave={() => setIsDiagramHovered(false)}
                >
                  {/* Magical Aura around the diagram */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-pink-200/20 via-red-200/20 to-rose-200/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse blur-2xl"></div>

                  {/* Orbital Love Elements */}
                  {isDiagramHovered && (
                    <>
                      {/* Floating Hearts around diagram */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 animate-orbit-love-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-fill text-white text-xl animate-beat-heart"></i>
                        </div>
                      </div>

                      <div className="absolute top-1/4 right-0 transform translate-x-8 animate-orbit-love-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-3-fill text-white text-lg animate-beat-heart"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-1/4 right-0 transform translate-x-6 animate-orbit-love-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-2-fill text-white text-sm animate-beat-heart"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6 animate-orbit-love-4">
                        <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-fill text-white text-lg animate-beat-heart"></i>
                        </div>
                      </div>

                      <div className="absolute bottom-1/4 left-0 transform -translate-x-6 animate-orbit-love-5">
                        <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-3-fill text-white text-base animate-beat-heart"></i>
                        </div>
                      </div>

                      <div className="absolute top-1/4 left-0 transform -translate-x-8 animate-orbit-love-6">
                        <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-red-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                          <i className="ri-heart-2-fill text-white text-lg animate-beat-heart"></i>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Energy waves emanating from diagram */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-red-300/30 rounded-full animate-expand-love-wave-1"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-pink-300/30 rounded-full animate-expand-love-wave-2"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-rose-300/30 rounded-full animate-expand-love-wave-3"></div>
                  </div>

                  {/* Speech bubble */}
                  {isDiagramHovered && (
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 animate-bounce-in">
                      <div className="bg-white rounded-2xl px-4 py-2 shadow-lg relative">
                        <div className="text-pink-700 font-bold text-sm whitespace-nowrap">💖 Sevgi Büyülü!</div>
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
                        className={`absolute animate-twinkle-love-${index % 6 + 1} text-pink-400`}
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      >
                        <i className="ri-star-fill text-lg"></i>
                      </div>
                    ))}
                  </div>

                  {/* Dancing hearts around the diagram */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {Array.from({ length: 20 }).map((_, index) => (
                      <div
                        key={index}
                        className={`absolute animate-dance-heart-${(index % 8) + 1} opacity-60`}
                        style={{
                          left: `${10 + (index * 4) % 80}%`,
                          top: `${15 + (index * 3) % 70}%`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      >
                        <i className={`ri-heart-fill text-${index % 4 === 0 ? 'red' : index % 4 === 1 ? 'pink' : index % 4 === 2 ? 'rose' : 'red'}-400 text-${index % 3 === 0 ? 'lg' : index % 3 === 1 ? 'xl' : 'base'}`}></i>
                      </div>
                    ))}
                  </div>

                  {/* Floating mini hearts emerging from diagram */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={index}
                        className={`absolute animate-emerge-heart-${index + 1}`}
                        style={{
                          transform: `rotate(${index * 45}deg) translateY(-120px) rotate(-${index * 45}deg)`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <i className={`ri-heart-fill text-red-400 text-sm animate-bounce-mini`}></i>
                      </div>
                    ))}
                  </div>

                  {/* Love pulse from center */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-pink-500 rounded-full animate-love-pulse shadow-lg"></div>
                  </div>

                  {/* Main Diagram Image with enhanced hover effects */}
                  <img 
                    src="https://readdy.ai/api/search-image?query=Love%20circle%20diagram%20illustration%20with%20central%20red%20sphere%20labeled%20love%20in%20center%2C%206%20connected%20text%20boxes%20around%20circle%20showing%20love%20rules%2C%20warm%20pink%20red%20background%2C%20educational%20diagram%20style%20for%20children%20values%20teaching%2C%20heart%20symbols%2C%20clean%20minimalist%20design%20with%20connecting%20lines&width=500&height=600&seq=love-circle-diagram&orientation=portrait"
                    alt="Sevgi Daire Diyagramı"
                    className="w-96 h-[500px] object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:brightness-110 animate-float-gentle"
                  />

                  {/* Enhanced Love heart icon */}
                  <div className="absolute -bottom-4 -right-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                    <div className="bg-red-400 rounded-full p-4 shadow-lg relative group-hover:shadow-2xl">
                      {/* Glowing effect */}
                      <div className="absolute -inset-2 bg-red-300 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 animate-pulse"></div>
                      <i className="ri-heart-fill text-3xl text-white relative z-10 group-hover:animate-beat-heart"></i>

                      {/* Orbiting mini stars */}
                      <div className="absolute -top-2 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <i className="ri-star-fill text-xs text-pink-200 animate-spin"></i>
                      </div>
                      <div className="absolute -bottom-1 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <i className="ri-heart-fill text-xs text-red-300 animate-bounce"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-gray-800">
                <div className="bg-pink-200/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block mb-6">
                  <div className="w-8 h-8 inline-flex items-center justify-center mr-3">
                    <i className="ri-heart-fill text-pink-800 text-2xl"></i>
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
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-200/0 via-red-200/30 to-rose-200/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>

                      {/* Floating sparkles that appear on hover */}
                      <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-twinkle-love-1"></div>
                          <div className="w-1 h-1 bg-red-400 rounded-full animate-twinkle-love-2"></div>
                          <div className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-twinkle-love-3"></div>
                        </div>
                      </div>

                      {/* Dancing emoji decorations */}
                      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                        <div className="text-2xl animate-dance-heart-1">
                          {index === 0 ? '💖' : index === 1 ? '🤝' : '🎯'}
                        </div>
                      </div>

                      {/* Main content with enhanced styling */}
                      <div className="flex items-start space-x-3 relative z-10">
                        <div className="w-8 h-8 flex items-center justify-center bg-pink-500 rounded-full flex-shrink-0 mt-1 group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-red-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 group-hover:shadow-lg">
                          <i className="ri-heart-fill text-white text-sm group-hover:animate-beat-heart"></i>
                        </div>
                        <p className="text-gray-800 font-medium leading-relaxed group-hover:text-gray-900 transition-colors duration-300 group-hover:font-semibold">
                          {rule}
                        </p>
                      </div>

                      {/* Floating heart decoration */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-red-400 rounded-full flex items-center justify-center animate-dance-heart-2">
                          <i className="ri-heart-fill text-white text-xs"></i>
                        </div>
                      </div>

                      {/* Rainbow shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      {/* Secondary shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-200/20 to-transparent transform skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-800"></div>

                      {/* Bouncing love symbol at corner */}
                      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-emerge-heart-1">
                        <div className="w-4 h-4 bg-red-400 rounded-full flex items-center justify-center">
                          <i className="ri-heart-fill text-white text-xs animate-pulse"></i>
                        </div>
                      </div>

                      {/* Color-changing border effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-pink-400 group-hover:animate-pulse transition-all duration-500"></div>

                      {/* Floating mini hearts */}
                      <div className="absolute top-3 right-8 opacity-0 group-hover:opacity-100 transition-all duration-600 animate-dance-heart-3">
                        <i className="ri-heart-2-fill text-xs text-rose-500 animate-spin"></i>
                      </div>

                      {/* Bottom left decoration */}
                      <div className="absolute bottom-3 left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-dance-heart-4">
                        <i className="ri-hearts-fill text-xs text-pink-500 animate-pulse"></i>
                      </div>

                      {/* Magical love aura */}
                      <div className="absolute -inset-2 bg-gradient-to-r from-pink-200/0 via-red-200/10 to-rose-200/0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-1000 animate-pulse-aura blur-sm"></div>

                      {/* Rising love bubbles */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="animate-emerge-heart-2">
                          <i className="ri-heart-fill text-pink-300 text-xs"></i>
                        </div>
                      </div>

                      {/* Love pulse from center */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="w-2 h-2 bg-gradient-to-br from-pink-400 to-red-500 rounded-full animate-love-pulse"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Love Rules Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-center text-pink-800 mb-8 font-pacifico">
              {currentLang === 'tr' ? '6 Sevgi Kuralı' : 
               currentLang === 'ku' ? '6 Rêzikên Evînê' :
               currentLang === 'ckb' ? '٦ یاسای خۆشەویستی' : 
               '6 Love Rules'}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {content[currentLang].mainRules.slice(3).map((rule, index) => (
                <div key={index + 3} className="bg-gradient-to-r from-pink-50 to-red-50 rounded-xl p-6 border-l-4 border-pink-500">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-pink-500 rounded-full flex-shrink-0 mt-1">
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

          {/* Love Foundation Section */}
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl shadow-2xl p-8 mb-12 text-white">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white/20 rounded-full">
                <i className="ri-hearts-fill text-4xl"></i>
              </div>
              <h2 className="text-3xl font-bold mb-2 font-pacifico">
                {content[currentLang].loveSection.title}
              </h2>
              <p className="text-xl text-red-100 mb-4">
                {content[currentLang].loveSection.subtitle}
              </p>
              <p className="text-red-200 text-lg">
                {content[currentLang].loveSection.description}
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
          <div className="bg-gradient-to-r from-pink-600 to-red-600 rounded-3xl shadow-2xl p-8 text-white text-center">
            <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-white/20 rounded-full">
              <i className="ri-heart-3-fill text-4xl"></i>
            </div>
            <h2 className="text-3xl font-bold mb-4 font-pacifico">
              {content[currentLang].characterInfo.name}
            </h2>
            <p className="text-xl text-pink-100 max-w-2xl mx-auto leading-relaxed">
              {content[currentLang].characterInfo.description}
            </p>
          </div>

          {/* Sevgi Circle Diagram */}
          <div className="mb-16 relative">
            <div className="max-w-4xl mx-auto text-center relative">
              <h2 className="text-3xl font-bold text-red-600 mb-8 font-pacifico">
                Sevgi Daire Diyagramı
              </h2>
              <div className="relative inline-block group">
                {/* Magical floating hearts around diagram */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Orbital love symbols */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 animate-orbit-love-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-fill text-white text-xl animate-beat-heart"></i>
                    </div>
                  </div>

                  <div className="absolute top-1/4 right-0 transform translate-x-8 animate-orbit-love-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-3-fill text-white text-lg animate-beat-heart"></i>
                    </div>
                  </div>

                  <div className="absolute bottom-1/4 right-0 transform translate-x-6 animate-orbit-love-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-2-fill text-white text-sm animate-beat-heart"></i>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-6 animate-orbit-love-4">
                    <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-fill text-white text-lg animate-beat-heart"></i>
                    </div>
                  </div>

                  <div className="absolute bottom-1/4 left-0 transform -translate-x-6 animate-orbit-love-5">
                    <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-3-fill text-white text-base animate-beat-heart"></i>
                    </div>
                  </div>

                  <div className="absolute top-1/4 left-0 transform -translate-x-8 animate-orbit-love-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-red-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-love">
                      <i className="ri-heart-2-fill text-white text-lg animate-beat-heart"></i>
                    </div>
                  </div>

                  {/* Floating love quotes */}
                  <div className="absolute top-8 left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-float-quote-1">
                    <div className="bg-gradient-to-r from-pink-400 to-red-400 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      💕 Sevgi Güzeldir!
                    </div>
                  </div>

                  <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-float-quote-2">
                    <div className="bg-gradient-to-r from-rose-400 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      ❤️ Sevgi Büyülüdür!
                    </div>
                  </div>

                  <div className="absolute bottom-16 left-16 opacity-0 group-hover:opacity-100 transition-opacity duration-600 animate-float-quote-3">
                    <div className="bg-gradient-to-r from-red-400 to-rose-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      💖 Sevgi Paylaştıkça Çoğalır!
                    </div>
                  </div>
                </div>

                {/* Energy waves emanating from diagram */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-96 h-96 border-4 border-red-300/30 rounded-full animate-expand-love-wave-1"></div>
                    <div className="absolute inset-0 w-96 h-96 border-4 border-pink-300/30 rounded-full animate-expand-love-wave-2"></div>
                    <div className="absolute inset-0 w-96 h-96 border-4 border-rose-300/30 rounded-full animate-expand-love-wave-3"></div>
                  </div>
                </div>

                {/* Dancing hearts around the diagram */}
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 20 }).map((_, index) => (
                    <div
                      key={index}
                      className={`absolute animate-dance-heart-${(index % 8) + 1} opacity-60`}
                      style={{
                        left: `${10 + (index * 4) % 80}%`,
                        top: `${15 + (index * 3) % 70}%`,
                        animationDelay: `${index * 0.2}s`
                      }}
                    >
                      <i className={`ri-heart-fill text-${index % 4 === 0 ? 'red' : index % 4 === 1 ? 'pink' : index % 4 === 2 ? 'rose' : 'red'}-400 text-${index % 3 === 0 ? 'lg' : index % 3 === 1 ? 'xl' : 'base'}`}></i>
                    </div>
                  ))}
                </div>

                {/* Sparkling effect */}
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 15 }).map((_, index) => (
                    <div
                      key={index}
                      className={`absolute animate-twinkle-love-${(index % 6) + 1} opacity-70`}
                      style={{
                        left: `${20 + (index * 5) % 60}%`,
                        top: `${25 + (index * 4) % 50}%`,
                        animationDelay: `${index * 0.3}s`
                      }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-br from-yellow-300 to-pink-400 rounded-full shadow-lg`}></div>
                    </div>
                  ))}
                </div>

                {/* Main diagram with enhanced hover effects */}
                <div className="relative transform group-hover:scale-105 transition-all duration-700 group-hover:rotate-2">
                  <img
                    src="https://readdy.ai/api/search-image?query=Love%20circle%20diagram%20illustration%20with%20central%20red%20sphere%20labeled%20love%20in%20center%2C%206%20connected%20text%20boxes%20around%20circle%20showing%20love%20rules%2C%20warm%20pink%20red%20background%2C%20educational%20diagram%20style%20for%20children%20values%20teaching%2C%20heart%20symbols%2C%20clean%20minimalist%20design%20with%20connecting%20lines&width=500&height=600&seq=love-circle-diagram&orientation=portrait"
                    alt="Sevgi Daire Diyagramı"
                    className="w-96 h-[500px] object-cover rounded-2xl shadow-xl group-hover:shadow-2xl group-hover:shadow-red-500/30 transition-all duration-500 animate-float-gentle"
                  />

                  {/* Magical aura around the image */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-red-200/20 via-pink-200/20 to-rose-200/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl animate-pulse-aura"></div>

                  {/* Floating mini hearts emerging from diagram */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={index}
                        className={`absolute animate-emerge-heart-${index + 1} opacity-0 group-hover:opacity-100`}
                        style={{
                          transform: `rotate(${index * 45}deg) translateY(-120px) rotate(-${index * 45}deg)`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <i className={`ri-heart-fill text-red-400 text-sm animate-bounce-mini`}></i>
                      </div>
                    ))}
                  </div>

                  {/* Love pulse from center */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-pink-500 rounded-full animate-love-pulse shadow-lg opacity-80"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="relative mt-12">
            <div className="absolute top-10 left-10 w-16 h-16 flex items-center justify-center text-pink-200 opacity-30">
              <i className="ri-heart-line text-4xl animate-pulse"></i>
            </div>
            <div className="absolute top-20 right-20 w-12 h-12 flex items-center justify-center text-red-200 opacity-30">
              <i className="ri-hearts-fill text-3xl animate-bounce"></i>
            </div>
            <div className="absolute bottom-10 left-1/4 w-14 h-14 flex items-center justify-center text-pink-300 opacity-30">
              <div style={{animationName: 'pulse', animationDuration: '2s', animationIterationCount: 'infinite', animationDelay: '1s'}}>
                <i className="ri-hand-heart-fill text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
