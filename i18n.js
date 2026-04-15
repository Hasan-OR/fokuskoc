(function () {
  'use strict';

  const dict = {
    tr: {
      'nav.home': 'Ana Panel',
      'nav.goals': 'Hedefler',
      'nav.focus': 'Odak',
      'nav.checkin': 'Check-in',
      'nav.coach': 'Koç',
      'nav.stats': 'İstatistik',
      'footer.tag': 'Küçük adımlar, büyük değişim. 🌱',

      'home.greetMorning': 'Günaydın!',
      'home.greetDay': 'İyi günler!',
      'home.greetEvening': 'İyi akşamlar!',
      'home.subtitle': 'Bugün küçük bir adım at, yeter.',
      'home.streak': 'günlük seri',
      'home.todayTasks': 'Bugünün Görevleri',
      'home.noTasks': 'Henüz görev yok. Bir hedef ekleyerek başla.',
      'home.activeGoals': 'Aktif Hedefler',
      'home.quickStart': 'Hemen Odaklan',
      'home.coachWhisper': 'Koçun diyor ki',

      'goals.title': 'Hedeflerim',
      'goals.lead': 'Büyük hedefleri küçük, yönetilebilir adımlara bölelim.',
      'goals.addBtn': 'Yeni Hedef Ekle',
      'goals.modalTitle': 'Yeni Hedef',
      'goals.modalDesc': 'Ne başarmak istiyorsun? Koç onu adımlara bölecek.',
      'goals.placeholder': 'Örn: Haftada 3 gün spor yapmak',
      'goals.create': 'Parçala ve Ekle',
      'goals.cancel': 'İptal',
      'goals.empty': 'Henüz hedef yok. İlk hedefini ekle!',
      'goals.subtasks': 'Alt adımlar',
      'goals.delete': 'Sil',
      'goals.deleteConfirm': 'Bu hedef ve tüm adımları silinecek. Emin misin?',

      'focus.title': 'Odak Zamanı',
      'focus.lead': 'Bir görev seç, 25 dakikalığına başla. Sadece başlamak yeterli.',
      'focus.selectTask': 'Hangi görev üzerinde çalışıyorsun?',
      'focus.noTask': 'Görev seçilmedi',
      'focus.start': 'Başlat',
      'focus.pause': 'Duraklat',
      'focus.resume': 'Devam Et',
      'focus.reset': 'Sıfırla',
      'focus.focusLabel': 'Odak',
      'focus.breakLabel': 'Mola',
      'focus.done': 'Seans tamamlandı! Harika iş. 🎉',
      'focus.breakDone': 'Mola bitti. Hazır mısın?',
      'focus.settings': 'Süre Ayarları',
      'focus.focusMin': 'Odak (dk)',
      'focus.breakMin': 'Mola (dk)',
      'focus.logTitle': 'Bugünkü Seanslar',
      'focus.logEmpty': 'Henüz seans yok.',

      'checkin.title': 'Günlük Check-in',
      'checkin.lead': 'Sabah niyet et, akşam şefkatle değerlendir.',
      'checkin.morning': 'Sabah Check-in',
      'checkin.evening': 'Akşam Check-in',
      'checkin.energy': 'Enerji seviyen?',
      'checkin.intent': 'Bugün için bir niyet',
      'checkin.intentPh': 'Örn: Sadece 10 dk yazacağım',
      'checkin.wins': 'Bugün neye değer verdin?',
      'checkin.winsPh': 'En küçük şey bile sayılır',
      'checkin.blocks': 'Seni ne zorladı?',
      'checkin.blocksPh': 'Yargısızca yaz',
      'checkin.save': 'Kaydet',
      'checkin.saved': 'Kaydedildi ✨',
      'checkin.recent': 'Son Girdiler',
      'checkin.low': 'Düşük',
      'checkin.mid': 'Orta',
      'checkin.high': 'Yüksek',

      'coach.title': 'Koçla Sohbet',
      'coach.lead': 'Yargısız bir alan. Aklından geçeni yaz, sana eşlik edeyim.',
      'coach.placeholder': 'Ne hissediyorsun? Neyde takıldın?',
      'coach.send': 'Gönder',
      'coach.clear': 'Sohbeti Temizle',
      'coach.welcome': 'Merhaba! Bugün seninle birlikteyim. Aklından geçen ne?',

      'stats.title': 'İlerlemen',
      'stats.lead': 'Mükemmel değil, süreklilik önemli.',
      'stats.tasksDone': 'Tamamlanan Görev',
      'stats.focusMin': 'Odak Dakikası',
      'stats.streak': 'Günlük Seri',
      'stats.chartTasks': 'Son 7 Gün — Tamamlanan Görevler',
      'stats.chartFocus': 'Son 7 Gün — Odak Dakikası',
      'stats.heatmap': 'Son 8 Hafta — Aktivite',
      'stats.empty': 'Veri toplanınca burada grafikler olacak. Birkaç görev tamamla!',

      'toast.added': 'Eklendi',
      'toast.deleted': 'Silindi',
      'toast.allDone': 'Tüm görevler tamamlandı! 🎉',
    },
    en: {
      'nav.home': 'Home',
      'nav.goals': 'Goals',
      'nav.focus': 'Focus',
      'nav.checkin': 'Check-in',
      'nav.coach': 'Coach',
      'nav.stats': 'Stats',
      'footer.tag': 'Small steps, big change. 🌱',

      'home.greetMorning': 'Good morning!',
      'home.greetDay': 'Good afternoon!',
      'home.greetEvening': 'Good evening!',
      'home.subtitle': 'Just one small step today is enough.',
      'home.streak': 'day streak',
      'home.todayTasks': "Today's Tasks",
      'home.noTasks': 'No tasks yet. Add a goal to get started.',
      'home.activeGoals': 'Active Goals',
      'home.quickStart': 'Start Focus',
      'home.coachWhisper': 'Your coach says',

      'goals.title': 'My Goals',
      'goals.lead': "Let's break big goals into small, doable steps.",
      'goals.addBtn': 'Add New Goal',
      'goals.modalTitle': 'New Goal',
      'goals.modalDesc': 'What do you want to achieve? Your coach will split it into steps.',
      'goals.placeholder': 'e.g. Exercise 3x a week',
      'goals.create': 'Split & Add',
      'goals.cancel': 'Cancel',
      'goals.empty': 'No goals yet. Add your first one!',
      'goals.subtasks': 'Substeps',
      'goals.delete': 'Delete',
      'goals.deleteConfirm': 'This goal and all its steps will be deleted. Sure?',

      'focus.title': 'Focus Time',
      'focus.lead': 'Pick a task, go for 25 minutes. Just starting is enough.',
      'focus.selectTask': 'What are you working on?',
      'focus.noTask': 'No task selected',
      'focus.start': 'Start',
      'focus.pause': 'Pause',
      'focus.resume': 'Resume',
      'focus.reset': 'Reset',
      'focus.focusLabel': 'Focus',
      'focus.breakLabel': 'Break',
      'focus.done': 'Session done! Great work. 🎉',
      'focus.breakDone': 'Break over. Ready?',
      'focus.settings': 'Timer Settings',
      'focus.focusMin': 'Focus (min)',
      'focus.breakMin': 'Break (min)',
      'focus.logTitle': "Today's Sessions",
      'focus.logEmpty': 'No sessions yet.',

      'checkin.title': 'Daily Check-in',
      'checkin.lead': 'Set intention in the morning, reflect kindly in the evening.',
      'checkin.morning': 'Morning Check-in',
      'checkin.evening': 'Evening Check-in',
      'checkin.energy': 'Your energy level?',
      'checkin.intent': 'One intention for today',
      'checkin.intentPh': 'e.g. I will just write for 10 min',
      'checkin.wins': 'What did you value today?',
      'checkin.winsPh': 'Even the tiniest thing counts',
      'checkin.blocks': 'What was hard?',
      'checkin.blocksPh': 'No judgment here',
      'checkin.save': 'Save',
      'checkin.saved': 'Saved ✨',
      'checkin.recent': 'Recent Entries',
      'checkin.low': 'Low',
      'checkin.mid': 'Mid',
      'checkin.high': 'High',

      'coach.title': 'Chat with Coach',
      'coach.lead': 'A judgment-free space. Write what is on your mind.',
      'coach.placeholder': 'How do you feel? Where are you stuck?',
      'coach.send': 'Send',
      'coach.clear': 'Clear Chat',
      'coach.welcome': "Hi! I'm here with you today. What's on your mind?",

      'stats.title': 'Your Progress',
      'stats.lead': 'Not perfect, consistency matters.',
      'stats.tasksDone': 'Tasks Done',
      'stats.focusMin': 'Focus Minutes',
      'stats.streak': 'Day Streak',
      'stats.chartTasks': 'Last 7 Days — Completed Tasks',
      'stats.chartFocus': 'Last 7 Days — Focus Minutes',
      'stats.heatmap': 'Last 8 Weeks — Activity',
      'stats.empty': 'Charts will appear here once you have data. Complete some tasks!',

      'toast.added': 'Added',
      'toast.deleted': 'Deleted',
      'toast.allDone': 'All tasks done! 🎉',
    },
  };

  const i18n = {
    lang: 'tr',
    init() {
      const s = window.db.get('settings');
      this.lang = s.lang || 'tr';
      document.documentElement.lang = this.lang;
    },
    t(key) {
      return (dict[this.lang] && dict[this.lang][key]) || dict.tr[key] || key;
    },
    set(lang) {
      this.lang = lang;
      document.documentElement.lang = lang;
      const settings = window.db.get('settings');
      settings.lang = lang;
      window.db.set('settings', settings);
      this.apply();
    },
    toggle() {
      this.set(this.lang === 'tr' ? 'en' : 'tr');
      if (window.app && window.app.render) window.app.render();
    },
    apply() {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = this.t(el.getAttribute('data-i18n'));
      });
      document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        el.placeholder = this.t(el.getAttribute('data-i18n-ph'));
      });
    },
  };

  window.i18n = i18n;
})();
