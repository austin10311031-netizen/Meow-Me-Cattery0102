(() => {
  const copy = {
    zh: {
      emailTitle: '登入健康手帳', emailIntro: '輸入 Email，取得一次性登入碼。', email: 'Email 地址', send: '寄出登入碼 ›',
      codeTitle: '登入碼已寄出', codeIntro: '登入碼已寄到', code: '8 位數驗證碼', verify: '驗證並登入 →', resend: '重新寄送', other: '使用另一個 Email',
      demo: '本地模擬登入碼：12345678', resent: '已重新產生模擬登入碼。', invalid: '驗證碼不正確，請輸入 12345678。', loading: '正在讀取健康檔案…',
      step1: '先認識你隻貓', intro1: '填低名字、品種同相片；唔肯定品種都可以照開始。', name: '貓咪名', breed: '品種', unknown: '唔確定／其他', photo: '貓咪相片（選填）', album: '從相簿選擇', camera: '影相',
      step2: '年齡同基本資料', intro2: '唔知確實生日，可以填大約月齡；所有資料之後都可以修改。', sex: '性別', male: '男仔', female: '女仔', unknownSex: '未確定', coat: '毛長', short: '短毛', long: '長毛', medium: '中長毛', birth: '出生日期（選填）', months: '大約月齡（選填）', home: '接貓／入屋日期（選填）', neuter: '絕育狀態', yes: '已絕育', no: '未絕育', unsure: '未確定',
      step3: '先由一件重要事開始', intro3: '唔使一次過填晒。揀一項最想 Meow Me Care 幫你跟進嘅事。', vaccine: '疫苗', worm: '驅蟲', weight: '記錄體重', skip: '暫時跳過',
      terms: '我已閱讀並同意《使用條款》及《私隱政策》', readTerms: '閱讀完整使用條款及私隱政策', termsTitle: '使用條款', privacyTitle: '私隱政策', version: '更新版本：2026-1-15',
      termsItems: [
        '服務用途：Meow Me Care 用作保存貓咪照顧資料、日常紀錄及提醒，內容僅供參考，不構成獸醫診斷、治療或任何醫療建議。',
        '使用者資料：你應妥善填寫及更新資料，以確保提醒及紀錄準確。',
        '醫療及緊急情況：Meow Me Care 無法取代註冊獸醫。如貓咪出現不適或緊急情況，請立即尋求專業獸醫協助。',
        '提醒及可用性：提醒功能可能受裝置、網路或瀏覽器設定影響，重要疫苗、驅蟲及覆診日期請同時以獸醫紀錄為準。',
        '帳戶與合規使用：請妥善保管你的登入帳戶，不得嘗試未經授權存取他人資料或干擾本服務運作。',
        '變更及終止：我們可能因安全或功能需要更新條款或服務內容。',
      ],
      privacyItems: [
        '收集資料：我們可能收集你的 Email、登入識別資料、貓咪基本及健康照顧資料、飲食紀錄及你主動提交的相片與備註。',
        '使用目的：資料僅用於建立及同步健康檔案、提供紀錄與提醒功能，以及回應你的支援查詢。',
        '資料保護與第三方：我們會採取合理措施保護資料安全；除法律要求、保障安全或提供雲端儲存／登入服務所必須外，不會隨意將資料披露予第三方。',
        '查閱、更正及刪除：如對資料使用、查閱、更正或刪除有任何疑問，可隨時聯絡 Meow Me Cattery。私隱處理會參照香港《個人資料（私隱）條例》（第486章）的相關規定。',
      ],
      next: '下一步', back: '返回上一步', create: '建立健康檔案', done: '檔案已建立', doneIntro: '以下係你剛建立嘅健康檔案摘要。', choice: '優先跟進', restart: '重新試玩', unset: '未填寫',
    },
    en: {
      emailTitle: 'Sign in to your notebook', emailIntro: 'Enter your email to get a one-time login code.', email: 'Email address', send: 'Send login code ›',
      codeTitle: 'Login code sent', codeIntro: 'Your login code was sent to', code: '8-digit verification code', verify: 'Verify and sign in →', resend: 'Resend code', other: 'Use another email',
      demo: 'Local demo code: 12345678', resent: 'A new demo code is ready.', invalid: 'Incorrect code. Enter 12345678.', loading: 'Loading health profiles…',
      step1: 'Meet your cat', intro1: 'Add a name, breed and photo. It is fine if you are unsure of the breed.', name: 'Cat name', breed: 'Breed', unknown: 'Unknown / other', photo: 'Cat photo (optional)', album: 'Choose from photos', camera: 'Take a photo',
      step2: 'Age and basic details', intro2: 'If you do not know the exact birthday, enter an approximate age. You can edit everything later.', sex: 'Sex', male: 'Male', female: 'Female', unknownSex: 'Unknown', coat: 'Coat length', short: 'Short', long: 'Long', medium: 'Medium', birth: 'Birth date (optional)', months: 'Approximate age in months (optional)', home: 'Homecoming date (optional)', neuter: 'Neutering status', yes: 'Neutered', no: 'Not neutered', unsure: 'Unknown',
      step3: 'Start with one important thing', intro3: 'You do not need to fill in everything now. Choose one thing for Meow Me Care to follow up.', vaccine: 'Vaccines', worm: 'Deworming', weight: 'Record weight', skip: 'Skip for now',
      terms: 'I have read and agree to the Terms of Use and Privacy Policy', readTerms: 'Read the full terms and privacy policy', termsTitle: 'Terms of Use', privacyTitle: 'Privacy Policy', version: 'Version updated: 2026-1-15',
      termsItems: [
        'Service purpose: Meow Me Care stores cat care information, daily records and reminders. Its content is for reference only and does not constitute veterinary diagnosis, treatment or medical advice.',
        'User information: You should enter and update your information carefully to keep reminders and records accurate.',
        'Medical and emergency situations: Meow Me Care cannot replace a registered veterinarian. If your cat is unwell or has an emergency, seek professional veterinary assistance immediately.',
        'Reminders and availability: Reminders may be affected by your device, network or browser settings. Refer to your veterinary records as well for important vaccination, deworming and follow-up dates.',
        'Accounts and appropriate use: Keep your login account secure. Do not attempt to access other people’s data without authorization or interfere with the service.',
        'Changes and termination: We may update the terms or service content for security or functional reasons.',
      ],
      privacyItems: [
        'Data collection: We may collect your email, login identifiers, basic and health care information about your cat, dietary records, and photos and notes you choose to submit.',
        'Purpose of use: Data is used only to create and sync health profiles, provide records and reminders, and respond to your support enquiries.',
        'Data protection and third parties: We take reasonable measures to protect data. We do not disclose it to third parties except where required by law, to protect security, or as necessary to provide cloud storage or login services.',
        'Access, correction and deletion: Contact Meow Me Cattery at any time with questions about data use, access, correction or deletion. Privacy handling will refer to the relevant provisions of Hong Kong’s Personal Data (Privacy) Ordinance (Cap. 486).',
      ],
      next: 'Next', back: 'Go back', create: 'Create health profile', done: 'Profile created', doneIntro: 'Here is the health profile you just created.', choice: 'First follow-up', restart: 'Try again', unset: 'Not provided',
    },
  };
  const screen = document.querySelector('#ob-screen');
  let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
  let stage = 'email', timer, message = '', photoUrl = '';
  let data = {};
  const t = (key) => copy[lang][key] || key;
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const field = (label, name, type = 'text', extra = '') => `<label class="ob-field">${t(label)}<input name="${name}" type="${type}" value="${esc(data[name])}" ${extra}></label>`;
  const select = (label, name, options, required = false) => `<label class="ob-field">${t(label)}<select name="${name}" ${required ? 'required' : ''}>${options.map((key) => `<option value="${key}" ${data[name] === key ? 'selected' : ''}>${t(key)}</option>`).join('')}</select></label>`;
  const link = (key, action) => `<button type="button" class="ob-link" data-action="${action}">${t(key)}</button>`;
  const catIcon = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21 8 8l12 8a22 22 0 0 1 8 0l12-8-1 13c4 15-4 21-15 21S5 36 9 21Z"/><path d="M15 26h1m16 0h1m-11 6 2 2 2-2m-2 2v3m-7-4-8-2m22 2 8-2"/></svg>`;

  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant-HK' : 'en';
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    let html = '';
    if (stage === 'email') {
      html = `<h1>${t('emailTitle')}</h1><p>${t('emailIntro')}</p><form class="ob-form">${field('email','email','email','required autocomplete="email" placeholder="you@example.com"')}<button class="ob-primary">${t('send')}</button></form>`;
    } else if (stage === 'code') {
      html = `<h1>${t('codeTitle')}</h1><p>${t('codeIntro')} <strong>${esc(data.email)}</strong></p><form class="ob-form">${field('code','otp','text','required inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{8}" maxlength="8"')}<p class="ob-hint">${t('demo')}</p><button class="ob-primary">${t('verify')}</button><div class="ob-actions">${link('resend','resend')}${link('other','other')}</div></form>`;
    } else if (stage === 'loading') {
      html = `<div class="ob-center"><div class="ob-symbol ob-loading">${catIcon}</div><h1>${t('loading')}</h1></div>`;
    } else if (['step1','step2','step3'].includes(stage)) {
      const step = Number(stage.slice(-1));
      html = `<div class="ob-progress-label">STEP ${step} OF 3</div><div class="ob-progress" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${step}"><span style="width:${step / 3 * 100}%"></span></div><h1>${t(stage)}</h1><p>${t(`intro${step}`)}</p><form class="ob-form">`;
      if (step === 1) html += field('name','name','text','required maxlength="50"') + select('breed','breed',['unknown','siamese','domestic','otherBreed']) + `<div class="ob-field">${t('photo')}<div class="ob-photo"><div class="ob-photo-placeholder">${catIcon}</div><div class="ob-photo-actions"><label>${t('album')}<input type="file" accept="image/*" data-photo></label><label>${t('camera')}<input type="file" accept="image/*" capture="environment" data-photo></label></div></div></div>`;
      if (step === 2) html += select('sex','sex',['unknownSex','male','female']) + select('coat','coat',['short','long','medium']) + field('birth','birth','date',`max="${today}"`) + field('months','months','number','min="0" max="360"') + field('home','home','date',`max="${today}"`) + select('neuter','neuter',['unsure','yes','no']);
      if (step === 3) html += `<div class="ob-choice-list">${['vaccine','worm','weight','skip'].map((key) => `<label class="ob-choice"><input type="radio" name="choice" value="${key}" required ${data.choice === key ? 'checked' : ''}>${t(key)}</label>`).join('')}</div><label class="ob-check"><input type="checkbox" name="agree" required ${data.agree ? 'checked' : ''}>${t('terms')}</label><details class="ob-terms"><summary>${t('readTerms')}</summary><h2>${t('termsTitle')}</h2><ol>${copy[lang].termsItems.map(item => `<li>${item}</li>`).join('')}</ol><h2>${t('privacyTitle')}</h2><ol>${copy[lang].privacyItems.map(item => `<li>${item}</li>`).join('')}</ol><p class="ob-hint">${t('version')}</p></details>`;
      html += `<button class="ob-primary" ${step === 3 && !data.agree ? 'disabled' : ''}>${t(step === 3 ? 'create' : 'next')}</button><div class="ob-actions">${step > 1 ? link('back','back') : ''}${link('other','other')}</div></form>`;
    } else if (stage === 'done') {
      const welcome = lang === 'zh' ? ['開始使用', '你主要記住 3 樣就得', '首頁睇下一個重要日子；飲食記低實際食量；有異常就去健康頁整理紀錄。其他功能需要時先用，唔使一次過學晒。', '開始使用 Meow Me Care'] : ['Getting started', 'Just remember these 3 things', 'Check the next important date on Home, log actual food portions in Food, and use Health to organize any changes. Explore the other features whenever you need them.', 'Start using Meow Me Care'];
      html = `<div class="ob-welcome"><div class="ob-progress"><span style="width:33.33%"></span></div><div class="ob-welcome-label"><strong>01</strong><span>${welcome[0]}</span></div><div class="ob-house" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/></svg></div><h1>${welcome[1]}</h1><p>${welcome[2]}</p><button type="button" class="ob-primary" data-start-home>${welcome[3]}</button></div>`;
    } else if (stage === 'home') {
      html = '<div id="care-home-root"></div>';
    }
    screen.innerHTML = `<div class="ob-content">${html}${message ? `<p class="ob-error" role="status">${esc(message)}</p>` : ''}</div>`;
    if (stage === 'home') window.CareHome.render(screen.querySelector('#care-home-root'), data, lang, photoUrl);
    if (photoUrl && screen.querySelector('.ob-photo-placeholder')) {
      const img = document.createElement('img'); img.src = photoUrl; img.alt = ''; screen.querySelector('.ob-photo-placeholder').replaceWith(img);
    }
    if (photoUrl && screen.querySelector('.ob-summary-photo')) {
      const img = document.createElement('img'); img.src = photoUrl; img.alt = ''; screen.querySelector('.ob-summary-photo').append(img);
    }
  }
  function capture() {
    const form = screen.querySelector('form');
    if (!form) return;
    for (const [key,value] of new FormData(form)) if (typeof value === 'string') data[key] = value;
    if (form.elements.agree) data.agree = form.elements.agree.checked;
  }
  function go(next) { stage = next; message = ''; render(); }
  document.addEventListener('click', (e) => {
    const language = e.target.closest('[data-lang]');
    if (language) { capture(); lang = language.dataset.lang; render(); return; }
    if (e.target.closest('[data-start-home]')) { go('home'); window.scrollTo(0, 0); return; }
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    capture();
    if (action === 'other' || action === 'restart') {
      clearTimeout(timer); if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = ''; data = {}; go('email');
    } else if (action === 'back') go(stage === 'step3' ? 'step2' : 'step1');
    else if (action === 'resend') { message = t('resent'); render(); }
  });
  screen.addEventListener('change', (e) => {
    if (e.target.name === 'birth' || e.target.name === 'months') {
      const other = screen.querySelector(`[name="${e.target.name === 'birth' ? 'months' : 'birth'}"]`);
      if (e.target.value && other) { other.value = ''; data[other.name] = ''; }
    }
    if (e.target.matches('[data-photo]') && e.target.files[0]) {
      capture(); if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = URL.createObjectURL(e.target.files[0]); render();
    }
    if (e.target.name === 'agree') screen.querySelector('.ob-primary').disabled = !e.target.checked;
  });
  screen.addEventListener('submit', (e) => {
    if (stage === 'home') return;
    e.preventDefault(); capture();
    if (stage === 'email') {
      // Replace with Supabase/Firebase email OTP request. No email is sent in this preview.
      go('code');
    } else if (stage === 'code') {
      // Replace with provider verification and a verified user session; never trust client codes.
      if (data.otp !== '12345678') { message = t('invalid'); render(); return; }
      go('loading'); timer = setTimeout(() => go('step1'), 1500);
    } else if (stage === 'step1') go('step2');
    else if (stage === 'step2') go('step3');
    else if (stage === 'step3' && data.agree) {
      // Persist under the authenticated user in Supabase RLS or Firebase Security Rules.
      // Upload photos to private storage only after consent; preview keeps them in memory.
      go('done');
    }
  });
  Object.assign(copy.zh, { siamese: '暹羅貓', domestic: '家貓／混種', otherBreed: '其他品種', choice: '優先跟進' });
  Object.assign(copy.en, { siamese: 'Siamese', domestic: 'Domestic / mixed', otherBreed: 'Other breed', choice: 'First follow-up' });
  // Direct entry for the local health layout preview; normal visits start at sign-in.
  if (['multicat','home'].includes(new URLSearchParams(location.search).get('preview'))) {
    data = { name: '小藍', breed: 'siamese', sex: 'female', months: '8', neuter: 'unsure', home: '2026-08-13' };
    stage = 'home';
  }
  render();
})();
