(function () {
  'use strict';

  const templatesTR = {
    exercise: [
      'Spor kıyafetlerini hazırla ve görünür bir yere koy',
      '5 dakikalık ısınma hareketi yap',
      '15 dakikalık bir yürüyüş planla',
      'Haftalık spor takvimini aç ve bir gün seç',
      'Favori bir antrenman videosu bul',
    ],
    reading: [
      'Kitabı çantana / yanına al',
      'Telefonu başka odaya koy',
      'Sadece 5 sayfa okumayı hedefle',
      'Her gün aynı saatte 10 dk okumayı dene',
    ],
    study: [
      'Çalışma alanını topla ve tek bir defter aç',
      'Konuyu 3 parçaya böl, birini seç',
      '25 dk odak seansı başlat',
      'Öğrendiklerini 3 cümle ile yaz',
      'Zor bir soru ile baş başa 10 dk geçir',
    ],
    writing: [
      'Boş bir belge aç ve başlığı yaz',
      'Ana fikri tek cümleyle not et',
      '10 dk boyunca akıcı yaz, düzeltme yapma',
      'Okumadan bir mola ver, sonra bir kez oku',
    ],
    sleep: [
      'Yatmadan 1 saat önce ekranları bırak',
      'Gece rutinini 3 adıma indirge',
      'Aynı saatte yatağa girmeyi dene',
      'Yatmadan önce 3 nefesle rahatla',
    ],
    tidy: [
      'Tek bir yüzeyi seç (masa, tezgah)',
      '10 dk zaman tut ve sadece o yüzeye odaklan',
      'Çöp, eşyası olan ve kalanlar diye 3 yığın yap',
      'Bittiğinde kendine küçük bir ödül ver',
    ],
    work: [
      'Görevi tek cümleyle yaz: "Bugün şunu bitireceğim"',
      'İlk 5 dakika için ne yapacağını belirle',
      '25 dk odak seansı başlat',
      'Küçük bir ilerlemeyi kutla',
    ],
    language: [
      'Günde 1 yeni kelime öğrenmeyi hedefle',
      '10 dk bir uygulama ile pratik yap',
      'Bir şarkı sözünü anlamaya çalış',
      'Aynayla 2 dk konuş',
    ],
    generic: [
      'Hedefi tek cümle ile netleştir',
      'İlk adım olabilecek en küçük şeyi seç',
      'Bu adımı takvime koy',
      'Başlamak için 5 dk zaman tut',
      'Tamamlandığında not al ve kendine teşekkür et',
    ],
  };

  const templatesEN = {
    exercise: [
      'Lay out workout clothes where you can see them',
      'Do a 5-minute warmup',
      'Plan a 15-minute walk',
      'Open your weekly calendar and pick one day',
      'Find a favorite workout video',
    ],
    reading: [
      'Put the book in your bag / next to you',
      'Move the phone to another room',
      'Aim to read just 5 pages',
      'Try 10 min reading at the same time daily',
    ],
    study: [
      'Clear your desk, open one notebook',
      'Break the topic into 3 parts, pick one',
      'Start a 25-minute focus session',
      'Write 3 sentences about what you learned',
      'Spend 10 min on a hard question alone',
    ],
    writing: [
      'Open a blank doc and type the title',
      'Note the main idea in one sentence',
      'Free-write for 10 min, no editing',
      'Take a break, then read once',
    ],
    sleep: [
      'Put screens away 1 hour before bed',
      'Simplify your night routine to 3 steps',
      'Try going to bed at the same time',
      'Take 3 deep breaths before sleeping',
    ],
    tidy: [
      'Pick one surface (desk, counter)',
      'Set a 10 min timer, focus only on that',
      'Make 3 piles: trash, has-a-home, rest',
      'Reward yourself when done',
    ],
    work: [
      'Write the task in one sentence',
      'Decide what the first 5 minutes look like',
      'Start a 25-minute focus session',
      'Celebrate a small win',
    ],
    language: [
      'Aim for 1 new word a day',
      'Practice 10 min with an app',
      'Try to understand a song lyric',
      'Talk to the mirror for 2 min',
    ],
    generic: [
      'Clarify the goal in one sentence',
      'Pick the smallest possible first step',
      'Put this step on your calendar',
      'Set a 5-minute timer to start',
      'Note what you did and thank yourself',
    ],
  };

  const keywordsTR = {
    exercise: ['spor', 'egzersiz', 'koşu', 'yürüyüş', 'fitness', 'kilo', 'antrenman', 'yoga'],
    reading: ['kitap', 'oku', 'sayfa'],
    study: ['ders', 'çalış', 'sınav', 'konu', 'öğren', 'üniversite', 'okul'],
    writing: ['yaz', 'makale', 'blog', 'tez', 'rapor'],
    sleep: ['uyku', 'uyu', 'erken yat', 'yatma'],
    tidy: ['temiz', 'topla', 'düzen', 'ev işi'],
    work: ['iş', 'proje', 'sunum', 'müşteri', 'görev'],
    language: ['dil', 'ingilizce', 'almanca', 'kelime'],
  };

  const keywordsEN = {
    exercise: ['sport', 'exercise', 'run', 'walk', 'fitness', 'weight', 'workout', 'yoga', 'gym'],
    reading: ['book', 'read', 'page'],
    study: ['study', 'exam', 'learn', 'school', 'university', 'class'],
    writing: ['write', 'blog', 'essay', 'article', 'report', 'thesis'],
    sleep: ['sleep', 'bed', 'rest'],
    tidy: ['clean', 'tidy', 'organize', 'declutter'],
    work: ['work', 'project', 'presentation', 'client', 'task'],
    language: ['language', 'english', 'german', 'word', 'vocab'],
  };

  function classifyGoal(text, lang) {
    const lower = text.toLowerCase();
    const kw = lang === 'en' ? keywordsEN : keywordsTR;
    for (const [cat, list] of Object.entries(kw)) {
      if (list.some((w) => lower.includes(w))) return cat;
    }
    return 'generic';
  }

  function breakDownGoal(goalText, lang = 'tr') {
    const cat = classifyGoal(goalText, lang);
    const templates = lang === 'en' ? templatesEN : templatesTR;
    const steps = (templates[cat] || templates.generic).slice(0, 5);
    return steps;
  }

  // Chat intent detection
  const intentKeywordsTR = {
    stuck: ['yapamıyorum', 'takıldım', 'başlayam', 'erteli', 'zor', 'tıkan', 'istek yok', 'enerjim yok', 'odaklan'],
    anxious: ['kaygı', 'endişe', 'stres', 'panik', 'korku'],
    win: ['yaptım', 'başardım', 'bitirdim', 'harika', 'mutlu'],
    sad: ['üzgün', 'kötü hissed', 'yorgun', 'bitkin', 'moral'],
    plan: ['plan', 'ne yap', 'nasıl başla', 'program'],
    motivation: ['motivasyon', 'ilham', 'isteksiz'],
  };

  const intentKeywordsEN = {
    stuck: ["can't", 'stuck', 'procrast', 'hard to start', 'no energy', 'focus'],
    anxious: ['anxious', 'anxiety', 'stress', 'panic', 'afraid'],
    win: ['did it', 'done', 'finished', 'achieved', 'happy'],
    sad: ['sad', 'tired', 'exhausted', 'down'],
    plan: ['plan', 'how do i', 'where to start', 'schedule'],
    motivation: ['motivation', 'unmotivated', 'inspiration'],
  };

  const repliesTR = {
    stuck: [
      'Duyuyorum seni. Başlamak en zor kısım. Şunu deneyelim: görevi üç kata daha küçült. En küçük, ilk 2 dakikalık hali ne olabilir?',
      'Takılmak utanılacak bir şey değil, DEHB beyninde çok olağan. Sadece 5 dakika çalışıp bırakma iznin var. Ne dersin?',
      'Bazen başlamak için "mükemmel an"ı beklemeyi bırakıp kötü bir başlangıç yapmak gerek. İlk kötü adımın ne olabilir?',
    ],
    anxious: [
      'Kaygıyı fark etmen önemli. 3 derin nefes alalım. Sonra: şu an kontrol edebildiğin tek bir küçük şey ne?',
      'Beden gevşerse zihin de gevşer. 60 saniye omuzlarını salla, sonra tekrar konuşalım.',
    ],
    win: [
      'Bunu kutlamalıyız! 🎉 Başarının küçüğü büyüğü yok. Kendine nasıl teşekkür edeceksin?',
      'Harika iş! Bu başarıyı bir yere not al, zor günlerde hatırlatıcı olsun.',
    ],
    sad: [
      'Zor bir gün olabilir. Kendine biraz şefkat göstermek bugün en büyük üretkenlik olabilir.',
      'Yorgunluk gerçek. Dinlenme zayıflık değildir. Bugün çok az bir şey yapman yeterli.',
    ],
    plan: [
      'Planlamayı sevdim. Önce hedefi tek cümleyle netleştir. Sonra onu 3 parçaya bölelim. Hedefin ne?',
      'Hedefler sayfasından yeni bir hedef eklersen, otomatik alt adımlar öneririm. Ama önce: en büyük engel ne?',
    ],
    motivation: [
      'Motivasyon bir ruh hali, disiplin bir karar. Bugün sadece 5 dk başlamayı seç. Gerisi sonra gelir.',
      'DEHB beyninde motivasyon "yeterince ilginç" olduğunda gelir. Görevin en ilginç parçası ne?',
    ],
    default: [
      'Seni duyuyorum. Biraz daha anlatır mısın, en çok neye ihtiyacın var şu an?',
      'Yargısız bir alan burası. En küçük adımı birlikte bulalım. Ne düşünüyorsun?',
      'Hmm, bunu önemsiyorum. Sence bu duruma bir isim versen, ne derdin?',
    ],
  };

  const repliesEN = {
    stuck: [
      "I hear you. Starting is the hardest part. Let's try this: shrink the task 3x smaller. What would the tiny 2-min version look like?",
      'Being stuck is normal for an ADHD brain. You have permission to work 5 min and stop. What do you say?',
      "Sometimes we have to stop waiting for the perfect moment and make a bad start. What's your bad first step?",
    ],
    anxious: [
      'Noticing anxiety matters. Take 3 deep breaths. Then: what is one tiny thing you can control right now?',
      'If the body relaxes, the mind follows. Shake your shoulders for 60 seconds and come back.',
    ],
    win: [
      'We should celebrate this! 🎉 No win is too small. How will you thank yourself?',
      'Great job! Write this down so it can remind you on hard days.',
    ],
    sad: [
      'Today may be hard. Being kind to yourself might be the biggest productivity today.',
      "Fatigue is real. Rest isn't weakness. Doing very little today is enough.",
    ],
    plan: [
      'I love planning. First, one sentence for the goal. Then 3 chunks. What is the goal?',
      'If you add a goal on the Goals page, I will suggest substeps. But first: what is the biggest blocker?',
    ],
    motivation: [
      'Motivation is a mood, discipline is a choice. Choose to start for just 5 min today. The rest follows.',
      "ADHD brains get motivated by 'interesting enough'. What's the most interesting part of your task?",
    ],
    default: [
      "I'm listening. Can you share a bit more — what do you need most right now?",
      "This is a judgment-free space. Let's find the smallest step together. What are you thinking?",
      "I care about this. If you had to name what's happening, what would you call it?",
    ],
  };

  function classifyIntent(msg, lang) {
    const lower = msg.toLowerCase();
    const kw = lang === 'en' ? intentKeywordsEN : intentKeywordsTR;
    for (const [intent, list] of Object.entries(kw)) {
      if (list.some((w) => lower.includes(w))) return intent;
    }
    return 'default';
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function chatReply(msg, lang = 'tr') {
    const intent = classifyIntent(msg, lang);
    const map = lang === 'en' ? repliesEN : repliesTR;
    return pick(map[intent] || map.default);
  }

  // Home page coach whisper
  function dailyWhisper(ctx, lang = 'tr') {
    const { totalTasks, doneTasks, streak } = ctx;
    const tr = [
      'Bugün mükemmel olmaya gerek yok. Sadece küçük bir şey yap.',
      'Başlamak, bitirmekten daha önemlidir. 5 dakika yeter.',
      'Her seansın kendi değeri vardır. Kendini diğerleriyle kıyaslama.',
      streak > 0 ? `${streak} gündür buradasın. Bu gurur verici. 🌱` : 'Bugün yeni bir başlangıç için harika bir gün.',
      doneTasks > 0 ? 'İlerleme kaydettin, bunu farkına varalım.' : 'İlk görevin, en küçük olanı seçmek olsun.',
      totalTasks === 0 ? 'Bir hedef ekle, sana küçük adımlar önereyim.' : 'Listeden sadece birini seç. Ve başla.',
    ];
    const en = [
      "You don't have to be perfect today. Just do one small thing.",
      'Starting matters more than finishing. 5 minutes is enough.',
      "Each session has its own value. Don't compare yourself to others.",
      streak > 0 ? `You've shown up for ${streak} days. That matters. 🌱` : 'Today is a great day for a fresh start.',
      doneTasks > 0 ? "You've made progress, let's acknowledge it." : 'Your first task: pick the smallest one.',
      totalTasks === 0 ? "Add a goal and I'll suggest tiny steps." : 'Pick just one from the list. And start.',
    ];
    return pick(lang === 'en' ? en : tr);
  }

  window.coach = { breakDownGoal, chatReply, dailyWhisper };
})();
