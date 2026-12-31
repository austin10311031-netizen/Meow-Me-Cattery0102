(() => {
  const root = document.querySelector('.care-notebook');
  if (!root) return;

  const copy = {
    zh: {
      dashboard: '預覽登入後畫面',
      title: '貓咪健康手帳', intro: '由每一餐到每一次健康檢查，輕鬆記錄毛孩嘅成長點滴，將重要照顧資料放喺同一個地方。',
      login: '登入', create: '免費建立手帳 →', preview: '健康概覽', features: '一冊照顧每個日常',
      weight: '體重變化', weightDesc: '記錄每次量重，觀察成長趨勢，方便與獸醫分享。',
      food: '日常飲食與飲水', foodDesc: '整理餐點、份量及飲水記錄，留意日常習慣。',
      vaccine: '疫苗與驅蟲提醒', vaccineDesc: '記低接種及驅蟲日期，方便安排下次獸醫建議嘅護理。',
      journal: '健康日記', journalDesc: '記錄精神、行為同身體變化，睇診時更容易回顧。',
      faq: '常見問題', q1: 'Meow Me Care 係咪免費？', a1: '係。核心照護、多貓同共同照顧功能都免費。',
      q2: '唔係 Meow Me Cattery 客人可唔可以用？', a2: '可以，登入後自行建立第一隻貓咪檔案。',
      q3: 'Meow Me Cattery 客戶應該用邊個帳戶？', a3: '用留位時登記嘅 Google 帳戶或 Email。',
      q4: '點解未見到我隻貓？', a4: '先確認登入 Email；仍然未見到可直接 WhatsApp 聯絡我哋。',
      q5: '換手機後資料仲會唔會保留？', a5: '會。用同一帳戶登入就會重新同步。',
      q6: 'Meow Me Care 可唔可以代替獸醫？', a6: '唔可以。本系統只協助整理資料及提醒，如有健康問題請即時諮詢註冊獸醫。',
      ctaTitle: '陪佢健康長大，記低每一個重要日子。', ctaDesc: '免費建立貓咪健康手帳，由今日開始整理每一份重要紀錄。', dialogTitle: '登入或建立手帳', dialogIntro: '選擇登入方式以繼續。',
      google: '使用 Google 繼續', or: '或使用 Email', email: 'Email 地址', send: '寄出登入碼',
      pending: '未能寄出登入碼，請 WhatsApp 聯絡我哋。', googlePending: '未能使用 Google 登入，請 WhatsApp 聯絡我哋。', close: '關閉',
    },
    en: {
      dashboard: 'Preview dashboard',
      title: 'Cat Health Notebook', intro: 'Keep meals, checkups and everyday milestones together in one simple care notebook.',
      login: 'Log in', create: 'Create a free notebook →', preview: 'Health overview', features: 'Care for every day in one notebook',
      weight: 'Weight changes', weightDesc: 'Record weigh-ins, follow growth trends and share them with your vet.',
      food: 'Food and water', foodDesc: 'Track meals, portions and water intake to understand daily habits.',
      vaccine: 'Vaccines and deworming', vaccineDesc: 'Log dates and plan the next care visit with your vet.',
      journal: 'Health journal', journalDesc: 'Note changes in energy, behaviour and health for easier review.',
      faq: 'Frequently asked questions', q1: 'Is Meow Me Care free?', a1: 'Yes. Core care, multi-cat and shared care features are all free.',
      q2: 'Can I use it if I am not a Meow Me Cattery customer?', a2: 'Yes. Log in and create your first cat profile.',
      q3: 'Which account should Meow Me Cattery customers use?', a3: 'Use the Google account or email registered when you reserved your cat.',
      q4: 'Why can I not see my cat?', a4: 'First check the email you used to log in. If your cat is still missing, contact us on WhatsApp.',
      q5: 'Will my records remain if I change phones?', a5: 'Yes. Log in with the same account to sync your records again.',
      q6: 'Can Meow Me Care replace a veterinarian?', a6: 'No. It only helps organize records and reminders. Please consult a registered veterinarian promptly for health concerns.',
      ctaTitle: 'Help them grow healthy, one important day at a time.', ctaDesc: 'Create a free cat health notebook and start organizing every important record today.', dialogTitle: 'Log in or create a notebook', dialogIntro: 'Choose a way to continue.',
      google: 'Continue with Google', or: 'or use email', email: 'Email address', send: 'Send login code',
      pending: 'We could not send a login code. Please contact us on WhatsApp.', googlePending: 'Google login is unavailable. Please contact us on WhatsApp.', close: 'Close',
    },
  };

  const dialog = root.querySelector('.care-dialog');
  const status = root.querySelector('.care-status');
  let language = 'zh';
  let opener;

  function setLanguage(next) {
    language = next;
    root.querySelector('[data-care-dashboard]').href = `care-onboarding.html?lang=${language}`;
    const strings = copy[language];
    root.lang = language === 'zh' ? 'zh-Hant-HK' : 'en';
    root.querySelectorAll('[data-care-text]').forEach((node) => {
      node.textContent = strings[node.dataset.careText];
    });
    root.querySelectorAll('[data-care-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.careLang === language));
    });
    root.querySelector('[data-care-close]').setAttribute('aria-label', strings.close);
    if (!status.hidden) status.textContent = strings[status.dataset.message];
  }

  function showStatus(key) {
    status.dataset.message = key;
    status.textContent = copy[language][key];
    status.hidden = false;
  }

  root.addEventListener('click', (event) => {
    const lang = event.target.closest('[data-care-lang]');
    if (lang) setLanguage(lang.dataset.careLang);
    const login = event.target.closest('[data-care-login]');
    if (login) {
      opener = login;
      status.hidden = true;
      dialog.showModal();
    }
    if (event.target.closest('[data-care-close]')) dialog.close();
    if (event.target.closest('[data-care-google]')) showStatus('googlePending');
    if (event.target === dialog) dialog.close();
  });
  root.querySelector('.care-email-form').addEventListener('submit', (event) => {
    event.preventDefault();
    // Connect the email code endpoint here when a backend is available.
    showStatus('pending');
  });
  dialog.addEventListener('close', () => opener?.focus());
  setLanguage('zh');
})();
