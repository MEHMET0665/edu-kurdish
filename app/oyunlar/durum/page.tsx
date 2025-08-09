
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DurumPage() {
  const [currentLang, setCurrentLang] = useState('tr');
  const [currentSituation, setCurrentSituation] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && ['tr', 'ku', 'ckb', 'en'].includes(savedLang)) {
      setCurrentLang(savedLang);
    }
  }, []);

  const gameData = {
    tr: {
      title: '🎭 Durum Analizi',
      subtitle: 'Günlük durumları değerler açısından değerlendir!',
      backButton: 'Oyunlara Dön',
      resetButton: '🔄 Yeniden Başla',
      nextButton: 'Sonraki Durum',
      score: 'Puan',
      situation: 'Durum',
      of: '/',
      congratulations: '🎉 Tebrikler!',
      completionMessage: 'Tüm durumları başarıyla değerlendirdin!',
      finalScore: 'Final Puanın',
      correctAnswer: 'Doğru Analiz!',
      wrongAnswer: 'Bu analizi tekrar düşünebilirsin',
      situations: [
        {
          situation: 'Okul koridorunda bir arkadaşının düşürdüğü kitapları toplamak için duruyorsun.',
          question: 'Bu davranış hangi değeri en çok yansıtır?',
          options: [
            'Yardımseverlik ve empati',
            'Sadece kibarlık',
            'Zaman kaybı',
            'Gösteriş yapmak'
          ],
          correct: 0,
          explanation: 'Başkalarının zor durumunda yardım etmek, empati ve yardımseverlik değerlerini gösterir.'
        },
        {
          situation: 'Sınıf başkanlığı seçimlerinde rakibinin hakkında kötü şeyler söylemen isteniyor.',
          question: 'Değerli bir insan olarak nasıl davranmalısın?',
          options: [
            'Rakibim hakkında kötü şeyler söylerim',
            'Sadece kendi iyi özelliklerimi anlatırım',
            'Hiçbir şey söylemem',
            'Başkalarını da kötü konuşmaya teşvik ederim'
          ],
          correct: 1,
          explanation: 'Adil olmak, başkalarını karalamadan kendi değerlerini göstermek dürüstlük gerektirir.'
        },
        {
          situation: 'Grup ödevi için verilen görevini yapmadığın halde arkadaşların senin için yaptı.',
          question: 'Sorumluluk sahibi bir davranış nasıl olmalı?',
          options: [
            'Ses çıkarmam, öğretmen anlamazsa sorun yok',
            'Durumu öğretmene açıklarım ve özür dilerim',
            'Arkadaşlarıma teşekkür edip geçerim',
            'Bir dahakine yaparım diye düşünürüm'
          ],
          correct: 1,
          explanation: 'Sorumluluk, hatalarımızı kabul etmek ve telafi etmeye çalışmak demektir.'
        },
        {
          situation: 'Büyükannene söz verdiğin halde onu ziyaret etmeyi unutuyorsun.',
          question: 'Güvenilir olmak için ne yapmalısın?',
          options: [
            'Unuttuğumu söyler, özür dilerim',
            'Bahane uydururum',
            'Bir dahaki sefere giderim der geçerim',
            'Ziyaret etmeyip de söz vermeseydim'
          ],
          correct: 0,
          explanation: 'Güvenilirlik, hatalarımızı kabul etmek ve bunları telafi etmeye çalışmakla başlar.'
        },
        {
          situation: 'Parkta çöpünü yere atan birini görüyorsun.',
          question: 'İyi bir vatandaş olarak ne yaparsın?',
          options: [
            'Karışmam, beni ilgilendirmez',
            'Kibarca uyarır, çöpü çöp kutusuna atmasını isterim',
            'Kızar, bağırırım',
            'Ben de çöpümü yere atarım'
          ],
          correct: 1,
          explanation: 'Vatandaşlık bilinci, çevremize ve topluma karşı sorumlu davranmayı gerektirir.'
        },
        {
          situation: 'Farklı bir kültürden gelen yeni öğrenci sınıfınızda dışlanıyor.',
          question: 'Saygı değerini göstermek için ne yaparsın?',
          options: [
            'Ona yaklaşır, arkadaşlık kurarım',
            'Diğerleri gibi ondan uzak dururum',
            'Onunla dalga geçerim',
            'Fark etmez, ilgilenmem'
          ],
          correct: 0,
          explanation: 'Saygı, farklılıkları kabul etmek ve herkesi eşit değerde görmektir.'
        }
      ]
    },
    ku: {
      title: '🎭 Rewş Analîz',
      subtitle: 'Rewşên rojane ji aliyê erdeman ve binirxînin!',
      backButton: 'Vegere Lîstikan',
      resetButton: '🔄 Ji Nû ve Dest Pê Bike',
      nextButton: 'Rewşa Piştre',
      score: 'Puan',
      situation: 'Rewş',
      of: 'ji',
      congratulations: '🎉 Pîrozbahî!',
      completionMessage: 'Te hemû rewş bi serkeftin nirxand!',
      finalScore: 'Puana Te ya Dawî',
      correctAnswer: 'Analîza Rast!',
      wrongAnswer: 'Tu dikarî cardin li ser vê analîzê bifikiri',
      situations: [
        {
          situation: 'Di koridora dibistanê de tu radiwestî da ku pirtûkên hevalê xwe yên ketiye binî berhev bikî.',
          question: 'Ev tevger kîjan erdem herî zêde nîşan dide?',
          options: [
            'Alîkarî û hestkirî',
            'Tenê nezakî',
            'Windabûna demê',
            'Xwe nîşandan'
          ],
          correct: 0,
          explanation: 'Di rewşên zehmet de alîkariya kesên din kirin, nirxê hestkirî û alîkariyê nîşan dide.'
        },
        {
          situation: 'Di hilbijartina serokatiya polê de ji te tê xwestin ku tu li ser herikîna xwe tiştên xirab bibêjî.',
          question: 'Wekî mirovekî hêja çawa divê tu tevbigeri?',
          options: [
            'Ez ê li ser herikî tiştên xirab bibêjim',
            'Ez ê tenê taybetmendiyên xwe yên baş bibêjim',
            'Ez ê tiştek nebêjim',
            'Ez ê kesên din jî teşwîq bikim ku xirab biaxivin'
          ],
          correct: 1,
          explanation: 'Adil bûn, bê ku kesên din reş bikin, nirxên xwe nîşandan rastgoyî hewce dike.'
        },
        {
          situation: 'Li ser xebata komê erkê ku hatiye dayîn te tu nekiriye lê hevalên te ji bo te kirine.',
          question: 'Tevgerek berpirsiyar çawa divê be?',
          options: [
            'Ez nabêjim, eger mamoste fehm neke pirsgirêk tune',
            'Ez ê rewşê ji mamoste re rave bikim û lêborînê bixwazim',
            'Ez ê spas ji hevalên xwe bikim û derbas bikim',
            'Ez dibêjim cara din ez ê bikim'
          ],
          correct: 1,
          explanation: 'Berpirsiyarî, pejirandina şaşiyên xwe û hewildana ji bo qereq kirine ye.'
        },
        {
          situation: 'Tu soza daya diya bavê mezin lê tu jê re bîr kir ku here serdana wê bike.',
          question: 'Ji bo mutmane bûn çi divê tu bikî?',
          options: [
            'Ez dibêjim ku ji min bîr kiriye û lêborînê dixwazim',
            'Ez ê bahane çêbikim',
            'Ez dibêjim cara din ez ê herim û derbas bikim',
            'Divbû ez soz nedam eger ez nehavim'
          ],
          correct: 0,
          explanation: 'Mutmane bûn, bi pejirandina şaşiyên xwe dest pê dike û hewldana ji bo qereqkirinê.'
        },
        {
          situation: 'Tu di parkê de dibînî kesek zibil davêje erdê.',
          question: 'Wekî welatiyekî baş tu çi dikî?',
          options: [
            'Ez têkiliyan nakim, ne karê min e',
            'Ez bi kubarî hişyar dikim û dixwazim zibil bixe nav qutiya zibil',
            'Ez hêrs dibim û qîrîn dikim',
            'Ez jî zibila xwe davêjim erdê'
          ],
          correct: 1,
          explanation: 'Hişyariya welatiyê, berpirsiyar li hember jînge û civakê tevgerin hewce dike.'
        },
        {
          situation: 'Xwendevanekî nû yê ji çandekî cuda hatiye polê we tê veqetandin.',
          question: 'Ji bo nîşandana nirxa rêzdariyê tu çi dikî?',
          options: [
            'Ez berdikevim wî û hevalayetiyê dikim',
            'Ez mîna yên din ji wî dûr dimînim',
            'Ez bi wî re tînaz dikim',
            'Ferg nake, ez bala xwe nadim'
          ],
          correct: 0,
          explanation: 'Rêzdarî, pejirandina cûdahiyan û dîtina hemû kesî bi heman nirx e.'
        }
      ]
    },
    ckb: {
      title: '🎭 شیکردنەوەی دۆخ',
      subtitle: 'دۆخەکانی ڕۆژانە لە ڕووی خەسڵەتەکانەوە هەڵسەنگێنە!',
      backButton: 'گەڕانەوە بۆ یارییەکان',
      resetButton: '🔄 لەسەرەتاوە دەست پێبکەوە',
      nextButton: 'دۆخی داهاتوو',
      score: 'نمرە',
      situation: 'دۆخ',
      of: 'لە',
      congratulations: '🎉 پیرۆزبایی!',
      completionMessage: 'هەموو دۆخەکانت بە سەرکەوتوویی هەڵسەنگاند!',
      finalScore: 'نمرەی کۆتایی',
      correctAnswer: 'شیکردنەوەی دروست!',
      wrongAnswer: 'دەتوانیت دووبارە بیری لەم شیکردنەوەیە بکەیتەوە',
      situations: [
        {
          situation: 'لە کۆڕیدۆری قوتابخانەکەدا ڕادەوەستیت بۆ کۆکردنەوەی کتێبەکانی هاوڕێکەت کە کەوتوونە.',
          question: 'ئەم ڕەفتارە کام خەسڵەت زیاتر ڕەنگ دەداتەوە?',
          options: [
            'یارمەتیدان و هاوسۆزی',
            'تەنها ڕێکوپێکی',
            'فیڕۆدانی کات',
            'خۆنواندن'
          ],
          correct: 0,
          explanation: 'یارمەتیدان لە دۆخی سەخت، خەسڵەتی هاوسۆزی و یارمەتیدان نیشان دەدات.'
        },
        {
          situation: 'لە هەڵبژاردنی سەرۆکایەتی پۆل دادوات لێدەکرێت قسەی خراپ لەسەر بەرانبەرەکەت بکەیت.',
          question: 'وەک کەسێکی بەنرخ چۆن دەبێت هەڵسوکەوت بکەیت؟',
          options: [
            'قسەی خراپ لەسەر بەرانبەرەکەم دەکەم',
            'تەنها تایبەتمەندی باشەکانی خۆم دەڵێم',
            'هیچ شتێک ناڵێم',
            'کەسانی تریش هان دەدەم قسەی خراپ بکەن'
          ],
          correct: 1,
          explanation: 'دادپەروەر بوون، پێویستی بە نیشاندانی خەسڵەتەکانی خۆت هەیە بەبێ ئەوەی کەسانی تر قەڵەم بکەیت.'
        },
        {
          situation: 'لە کاری گروپی ئەرکەکەت نەتکردووە بەڵام هاوڕێکانت بۆ تۆیان کردووە.',
          question: 'ڕەفتاری بەرپرسیارانە چۆن دەبێت؟',
          options: [
            'بێدەنگ دەمێنمەوە، ئەگەر مامۆستا تێنەگات کێشە نییە',
            'دۆخەکە بۆ مامۆستا ڕوون دەکەمەوە و لێبوردن دەپاڕێم',
            'سوپاسی هاوڕێکانم دەکەم و تێدەپەڕم',
            'بیر لەوە دەکەمەوە جاری داهاتوو دەیکەم'
          ],
          correct: 1,
          explanation: 'بەرپرسیارێتی، دانپیانانی هەڵەکانمان و هەوڵدان بۆ قەرەبووکردنەوەیان.'
        },
        {
          situation: 'بەڵێنت بە دایکی گەورەت داوە بەڵام لە سەردانکردنی بیرت کردووەتەوە.',
          question: 'بۆ ئەوەی متمانەپێکراو بیت چی دەکەیت؟',
          options: [
            'دەڵێم لە بیرم کردووەتەوە و لێبوردن دەپاڕێم',
            'بیانووی ساختە دروست دەکەم',
            'دەڵێم جاری داهاتوو دەچم و تێدەپەڕم',
            'باشتر بوو بەڵێنم نەدابا ئەگەر نەمدەچوو'
          ],
          correct: 0,
          explanation: 'متمانەپێکراوی لە دانپیانانی هەڵەکانماندا دەست پێدەکات و هەوڵدان بۆ چارەسەرکردنیان.'
        },
        {
          situation: 'لە پارکدا کەسێک دەبینیت زبڵ فڕێدەداتە سەر زەوی.',
          question: 'وەک هاوڵاتییەکی باش چی دەکەیت؟',
          options: [
            'تێکەڵ نابم، کاری من نییە',
            'بە نەرمی ئاگادار دەکەمەوە و داوای لێدەکەم زبڵەکە بخاتە ناو سەتڵی زبڵەوە',
            'تووڕە دەبم و هاوار دەکەم',
            'منیش زبڵەکەم فڕێدەدەمە سەر زەوی'
          ],
          correct: 1,
          explanation: 'هۆشیاری هاوڵاتیایەتی پێویستی بە هەڵسوکەوتی بەرپرسیارانە لە بەرامبەر ژینگە و کۆمەڵگادا هەیە.'
        },
        {
          situation: 'خوێندکارێکی نوێ لە کولتوورێکی جیاوازەوە لە پۆلەکەتاندا ڕاو دەکرێت.',
          question: 'بۆ نیشاندانی خەسڵەتی ڕێز چی دەکەیت؟',
          options: [
            'لێی نزیک دەبمەوە و هاوڕێیەتی دەکەم',
            'وەک ئەوانی تر لێی دوور دەکەومەوە',
            'گاڵتەی پێدەکەم',
            'فەرقی ناکات، گرنگی پێنادەم'
          ],
          correct: 0,
          explanation: 'ڕێز، واتە وەرگرتنی جیاوازی و بینینی هەموو کەس بە هەمان نرخ.'
        }
      ]
    },
    en: {
      title: '🎭 Situation Analysis',
      subtitle: 'Evaluate daily situations in terms of values!',
      backButton: 'Back to Games',
      resetButton: '🔄 Start Again',
      nextButton: 'Next Situation',
      score: 'Score',
      situation: 'Situation',
      of: 'of',
      congratulations: '🎉 Congratulations!',
      completionMessage: 'You successfully evaluated all situations!',
      finalScore: 'Your Final Score',
      correctAnswer: 'Correct Analysis!',
      wrongAnswer: 'You can reconsider this analysis',
      situations: [
        {
          situation: 'You stop to help pick up books that your friend dropped in the school hallway.',
          question: 'Which value does this behavior reflect most?',
          options: [
            'Helpfulness and empathy',
            'Just politeness',
            'Waste of time',
            'Showing off'
          ],
          correct: 0,
          explanation: 'Helping others in difficult situations shows empathy and helpfulness values.'
        },
        {
          situation: 'During class presidency elections, you are asked to say bad things about your opponent.',
          question: 'How should you behave as a valuable person?',
          options: [
            'I would say bad things about my opponent',
            'I would only talk about my good qualities',
            'I would say nothing',
            'I would encourage others to speak badly too'
          ],
          correct: 1,
          explanation: 'Being fair requires showing your own values without slandering others, which requires honesty.'
        },
        {
          situation: 'Your friends did your part of the group assignment even though you didnt do your assigned task.',
          question: 'How should responsible behavior be?',
          options: [
            'I stay quiet, if teacher doesnt notice its fine',
            'I explain the situation to teacher and apologize',
            'I thank my friends and move on',
            'I think I will do it next time'
          ],
          correct: 1,
          explanation: 'Responsibility means acknowledging our mistakes and trying to make amends.'
        },
        {
          situation: 'You forget to visit your grandmother even though you promised her.',
          question: 'What should you do to be trustworthy?',
          options: [
            'I tell her I forgot and apologize',
            'I make up an excuse',
            'I say I will go next time and let it pass',
            'I shouldnt have promised if I wasnt going to visit'
          ],
          correct: 0,
          explanation: 'Trustworthiness starts with acknowledging our mistakes and trying to make up for them.'
        },
        {
          situation: 'You see someone throwing trash on the ground in the park.',
          question: 'What do you do as a good citizen?',
          options: [
            'I dont interfere, its none of my business',
            'I politely warn them and ask them to put trash in trash bin',
            'I get angry and yell',
            'I also throw my trash on ground'
          ],
          correct: 1,
          explanation: 'Citizenship awareness requires acting responsibly towards our environment and society.'
        },
        {
          situation: 'A new student from a different culture is being excluded in your class.',
          question: 'What do you do to show the value of respect?',
          options: [
            'I approach them and make friends',
            'I stay away from them like others',
            'I make fun of them',
            'It doesnt matter, I dont care'
          ],
          correct: 0,
          explanation: 'Respect means accepting differences and seeing everyone as equally valuable.'
        }
      ]
    }
  } as const;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextSituation = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === gameData[currentLang].situations[currentSituation].correct;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (isCorrect) {
      setScore(score + 150);
    } else {
      setScore(score + 50); 
    }

    setShowResult(true);

    setTimeout(() => {
      if (currentSituation < gameData[currentLang].situations.length - 1) {
        setCurrentSituation(currentSituation + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
      }
    }, 3000);
  };

  const resetGame = () => {
    setCurrentSituation(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
    setAnswers([]);
  };

  const currentS = gameData[currentLang].situations[currentSituation];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={`drama-${index}`}
            className={`absolute animate-float-drama-${(index % 4) + 1} opacity-10`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <i className="ri-emotion-happy-fill text-6xl text-pink-400"></i>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-r from-pink-600 to-purple-600 text-white p-6">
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
        {!gameComplete ? (
          <>
            {/* Progress */}
            <div className="text-center mb-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg inline-block">
                <p className="text-gray-700 font-bold text-lg">
                  {gameData[currentLang].situation} {currentSituation + 1} {gameData[currentLang].of} {gameData[currentLang].situations.length}
                </p>
              </div>
            </div>

            {/* Situation */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-3xl p-8 mb-8 shadow-2xl">
                <div className="text-6xl text-center mb-6">🎭</div>
                <h2 className="text-xl font-bold text-center leading-relaxed mb-6">
                  {currentS.situation}
                </h2>
                <h3 className="text-lg font-medium text-center text-white/90">
                  {currentS.question}
                </h3>
              </div>

              {/* Answer Options */}
              <div className="grid gap-4 mb-8">
                {currentS.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`
                      p-6 rounded-2xl text-lg font-medium transition-all duration-300 text-left
                      ${selectedAnswer === index
                        ? showResult
                          ? index === currentS.correct
                            ? 'bg-green-500 text-white transform scale-105'
                            : 'bg-red-500 text-white transform scale-105'
                          : 'bg-pink-500 text-white transform scale-105 shadow-lg'
                        : showResult && index === currentS.correct
                          ? 'bg-green-500 text-white transform scale-105'
                          : 'bg-white/80 backdrop-blur-sm text-gray-800 hover:bg-pink-100 hover:scale-102'
                      }
                      ${showResult ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}
                    `}
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center mr-4 font-bold">
                        {String.fromCharCode(65 + index)}
                      </div>
                      {option}
                    </div>
                  </button>
                ))}
              </div>

              {/* Next Button */}
              {selectedAnswer !== null && !showResult && (
                <div className="text-center">
                  <button
                    onClick={handleNextSituation}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap shadow-lg"
                  >
                    {currentSituation === gameData[currentLang].situations.length - 1 ? 'Bitir' : gameData[currentLang].nextButton}
                    <i className="ri-arrow-right-fill ml-2"></i>
                  </button>
                </div>
              )}

              {/* Result Feedback */}
              {showResult && (
                <div className="text-center">
                  <div className={`inline-block p-6 rounded-2xl font-bold text-xl mb-4 ${selectedAnswer === currentS.correct ? 'bg-green-500 text-white animate-bounce' : 'bg-orange-500 text-white animate-bounce'}`}>
                    {selectedAnswer === currentS.correct ? gameData[currentLang].correctAnswer : gameData[currentLang].wrongAnswer}
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
                    <h4 className="font-bold text-gray-800 mb-2">Açıklama:</h4>
                    <p className="text-gray-700 leading-relaxed">{currentS.explanation}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-12 max-w-2xl mx-auto">
              <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-500 to-purple-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${((currentSituation + 1) / gameData[currentLang].situations.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-center mt-2 text-gray-600 font-medium">
                {currentSituation + 1} / {gameData[currentLang].situations.length} tamamlandı
              </p>
            </div>
          </>
        ) : (
          /* Game Complete */
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <div className="text-6xl mb-4">🎭</div>
              <h2 className="text-3xl font-bold text-pink-800 mb-4 font-pacifico">
                {gameData[currentLang].congratulations}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                {gameData[currentLang].completionMessage}
              </p>
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl p-4 mb-6">
                <p className="text-xl font-bold">
                  {gameData[currentLang].finalScore}: {score}
                </p>
                <p className="text-sm mt-1">
                  {answers.filter((answer, index) => answer === gameData[currentLang].situations[index].correct).length} / {gameData[currentLang].situations.length} doğru analiz
                </p>
              </div>
              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 whitespace-nowrap"
              >
                {gameData[currentLang].resetButton}
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-drama-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-drama-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-drama-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }
        @keyframes float-drama-4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-6deg); }
        }

        .animate-float-drama-1 { animation: float-drama-1 4s ease-in-out infinite; }
        .animate-float-drama-2 { animation: float-drama-2 5s ease-in-out infinite; }
        .animate-float-drama-3 { animation: float-drama-3 3.5s ease-in-out infinite; }
        .animate-float-drama-4 { animation: float-drama-4 4.5s ease-in-out infinite; }

        .hover\\:scale-102:hover { transform: scale(1.02); }
      `}</style>
    </div>
  );
}
