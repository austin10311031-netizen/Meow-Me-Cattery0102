(() => {
  const paths = {
    cat: '<path d="M4 11 3 3l7 5a15 15 0 0 1 4 0l7-5-1 8c4 9-2 12-8 12S0 20 4 11Z"/><path d="M8 14h1m6 0h1m-5 3 1 1 1-1"/>',
    home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
    heart: '<path d="M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-5 5 2 11 8 16 6-5 13-11 8-16Z"/>',
    weight: '<path d="M4 7h16l1 14H3z"/><path d="M8 7a4 4 0 0 1 8 0m-4 5 2-2"/>',
    vaccine: '<path d="m14 3 7 7m-5-5-9 9 4 4 9-9M5 16l3 3m-1-2-4 4m9-13 4 4"/>',
    shield: '<path d="M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/>',
    activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
    file: '<path d="M5 2h10l5 5v15H5z"/><path d="M14 2v6h6M8 13h9m-9 4h7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    food: '<path d="M3 12h18c0 6-4 9-9 9s-9-3-9-9ZM7 3v5m5-5v5m5-5v5"/>',
    book: '<path d="M4 3h15v18H4zM8 7h7m-7 4h7m-7 4h5"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    check: '<path d="m5 12 5 5L20 6"/>',
    calendar: '<path d="M3 6h18v15H3zM7 3v6m10-6v6M3 11h18"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5 9a8 8 0 0 1 14-2l1 5M4 12l1 5a8 8 0 0 0 14-2"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.cat}</svg>`;
  const words = {
    zh: {
      health: '健康', home: '首頁', food: '飲食', journal: '日記', more: '更多', settings: '貓咪設定', switch: '切換貓咪',
      unknown: '未確定', unknownSex: '未確定', siamese: '暹羅貓', domestic: '家貓／混種', otherBreed: '其他品種', male: '男仔', female: '女仔',
      yes: '已絕育', no: '未絕育', unsure: '未確定', age: '個月大', noAge: '月齡未填寫',
      status: '暫時未記錄待跟進情況', statusText: '記低 {name} 嘅體重、飲食同日常變化，方便之後跟進。',
      latest: '最新體重', vaccine: '最近疫苗', worm: '最近驅蟲', neuter: '絕育狀態', empty: '未有紀錄',
      upcoming: '接下來要做', view: '查看全部', noSchedule: '暫時未有已安排日程。',
      tip: '小貼士', tipText: '定期紀錄體重、食量同排便，有助你更早留意日常變化。',
      tools: '健康工具', weight: '體重趨勢', weightDesc: '記錄及查看體重變化',
      vaccineTool: '疫苗紀錄', vaccineDesc: '查看已接種及下次日期', wormTool: '驅蟲紀錄', wormDesc: '記錄產品及下次日期',
      symptoms: '症狀紀錄', symptomsDesc: '食慾、排便、精神等', attachment: '健康附件', attachmentDesc: '獸醫報告、相片及文件',
      export: '匯出健康摘要', exportDesc: '將內容匯出產生 PDF', recent: '最近健康紀錄',
      noWeight: '記錄體重後，趨勢會顯示喺呢度。', noRecent: '未有健康紀錄，開始記錄後會顯示喺呢度。',
      help: '需要協助？', contact: '聯絡我們', vet: '尋找獸醫', add: '新增紀錄', close: '關閉',
      date: '日期', value: '紀錄內容', kg: '體重（kg）', nextDate: '下次日期（選填）', save: '儲存紀錄',
      noItems: '暫時未有紀錄。', print: '列印／另存 PDF', addCat: '新增貓咪', catName: '貓咪名', breed: '品種',
      sex: '性別', ageField: '大約月齡', birth: '出生日期（選填）', saveCat: '儲存貓咪資料', journalDesc: '記低日常健康變化。', foodDesc: '記錄實際食量同飲水。',
      homeCare: '嘅照顧待辦', ask: '問小管家', calm: '目前冇急需處理嘅事項；健康紀錄已整理好，得閒可以看看。',
      weightHint: '仲未有自己更新嘅體重紀錄，第一次量度之後就可以睇成長變化。',
      logWeight: '記體重', calculator: '計糧工具', records: '健康紀錄', today: '今日要做', complete: '完成',
      todayEmpty: '今日暫時冇待辦事項', todayHelp: '有餵食、到期驅蟲或健康跟進時，會自動排到呢度。',
      important: '下一個重要日子', noDate: '暫時未有已安排日子', dateHelp: '新增疫苗、驅蟲或美容紀錄後，最近日期會顯示喺呢度。',
      stock: '屋企存量同補貨', stockText: '查看實際存量，或者將常用用品直接加入購物車。', stockButton: '查看存量與補貨',
      feedToday: '今日餵食', feedAction: '建立餵食計劃', recentWeight: '最近體重', weightAction: '記錄第一次體重',
      nextDay: '下一個日子', dateAction: '加入疫苗或驅蟲日程', recentHome: '最近紀錄', quick: '快速紀錄',
      trendHint: '再記錄一次就有趨勢圖', organize: '整理健康情況', organizeText: '將食慾、排便、精神同症狀開始時間集中記低，睇獸醫時唔使靠記憶。',
      start: '開始整理', disclaimer: 'Meow Me Care 只協助整理資料，唔提供診斷；情況緊急請立即聯絡獸醫。',
      arrive: '到家第 {n} 日', noArrival: '到家日期未填寫', refresh: '重新整理', dismiss: '關閉提示', quickTitle: '快速紀錄',
      feedPlan: '餵食計劃', grams: '每餐食量（g）', meals: '每日餐數', savePlan: '儲存計劃',
      guide: '照顧指南', guideText: '可以先記錄體重、飲食或症狀。若有不適，請聯絡註冊獸醫。',
      stockEmpty: '未有存量紀錄。', stockShop: '前往家長專區選購', stockAdd: '新增存量', item: '用品名稱', quantity: '數量',
      homeDate: '接貓／入屋日期（選填）', due: '到期跟進', doneTask: '已完成',
      grooming: '美容紀錄', cart: '預覽購物車', addCart: '加入購物車', cartEmpty: '購物車暫時冇貨品。',
      questions: ['下次幾時驅蟲？','下一針幾時打？','幾時做絕育？','一日要食幾多？','想轉糧，點轉？'],
      wormEmpty: '暫時未有驅蟲紀錄，記低最近一次日期及產品後，系統會幫你提醒下次時間。',
      vaccineEmpty: '暫時未有疫苗紀錄，加入已接種針數及日期後，可清楚睇到下一次到期日。',
      logWorm: '去記低驅蟲紀錄', logVaccine: '去記低疫苗紀錄', neuterAdvice: '一般建議由 4 至 6 個月大起與獸醫評估合適嘅絕育時間及術前檢查。',
      foodAdvice: '未有已存餐單或份量。用最新體重同糧袋上「每 100 克幾多 kcal」去計。乾濕混合餵，要先扣濕糧同零食嘅熱量，唔好兩邊都餵足全日份量。',
      calculate: '用呢隻貓資料計份量', example: '睇乾濕糧實例', switchTitle: '想轉糧，照呢個次序做',
      switchSteps: ['啱啱到家先沿用原本主糧，等胃口同便便穩定。','先試舊糧 75% + 新糧 25%。食得正常、便便冇變先轉 50%／50%，再試舊糧 25% + 新糧 75%，最後全新糧。','一加新糧就軟便或者食少咗，先退返上一個食得順嘅比例。持續水瀉、有血、反覆嘔吐或精神差，就聯絡獸醫。'],
      switchGuide: '睇轉糧比例圖同完整指南', pickQuestion: '揀一條問題睇答案。', backHome: '返回首頁',
      dailyKcal: '獸醫建議每日總熱量（kcal）', wetKcal: '濕糧及零食熱量（kcal）', density: '乾糧每 100 克熱量（kcal）',
      portion: '每日乾糧參考份量', calcNote: '熱量需要按年齡、體況及健康狀況調整，請先向獸醫確認每日熱量。', calc: '計算份量',
    },
    en: {
      health: 'Health', home: 'Home', food: 'Food', journal: 'Journal', more: 'More', settings: 'Cat settings', switch: 'Switch cat',
      unknown: 'Unknown', unknownSex: 'Unknown', siamese: 'Siamese', domestic: 'Domestic / mixed', otherBreed: 'Other breed', male: 'Male', female: 'Female',
      yes: 'Neutered', no: 'Not neutered', unsure: 'Unknown', age: 'months old', noAge: 'Age not provided',
      status: 'No follow-ups recorded yet', statusText: 'Log {name}’s weight, food and daily changes to make follow-up easier.',
      latest: 'Latest weight', vaccine: 'Latest vaccine', worm: 'Latest deworming', neuter: 'Neutering status', empty: 'No records',
      upcoming: 'Coming up', view: 'View all', noSchedule: 'Nothing is scheduled yet.',
      tip: 'Tip', tipText: 'Regularly tracking weight, food intake and bowel movements helps you notice changes earlier.',
      tools: 'Health tools', weight: 'Weight trend', weightDesc: 'Log and view weight changes',
      vaccineTool: 'Vaccines', vaccineDesc: 'View past and next dates', wormTool: 'Deworming', wormDesc: 'Log product and next date',
      symptoms: 'Symptoms', symptomsDesc: 'Appetite, stools and energy', attachment: 'Health files', attachmentDesc: 'Vet reports, photos and documents',
      export: 'Export health summary', exportDesc: 'Export your records as PDF', recent: 'Recent health records',
      noWeight: 'Your trend will appear after you log a weight.', noRecent: 'Your health records will appear here.',
      help: 'Need help?', contact: 'Contact us', vet: 'Find a vet', add: 'Add record', close: 'Close',
      date: 'Date', value: 'Record details', kg: 'Weight (kg)', nextDate: 'Next date (optional)', save: 'Save record',
      noItems: 'No records yet.', print: 'Print / save PDF', addCat: 'Add cat', catName: 'Cat name', breed: 'Breed',
      sex: 'Sex', ageField: 'Approximate age in months', birth: 'Birth date (optional)', saveCat: 'Save cat details', journalDesc: 'Log daily health changes.', foodDesc: 'Log actual food and water intake.',
      homeCare: '’s care tasks', ask: 'Ask the care assistant', calm: 'Nothing urgent right now. Health records are organized and ready to review.',
      weightHint: 'No weight has been logged yet. After the first weigh-in, you can track growth.',
      logWeight: 'Log weight', calculator: 'Feeding calculator', records: 'Health records', today: 'Today’s tasks', complete: 'complete',
      todayEmpty: 'No tasks for today yet', todayHelp: 'Feedings, due deworming and health follow-ups will appear here.',
      important: 'Next important date', noDate: 'No dates scheduled yet', dateHelp: 'The nearest date will appear after you add a vaccine, deworming or grooming record.',
      stock: 'Home supplies and restocking', stockText: 'Check your supplies or add everyday items to your cart.', stockButton: 'View supplies',
      feedToday: 'Today’s feeding', feedAction: 'Create a feeding plan', recentWeight: 'Latest weight', weightAction: 'Log the first weight',
      nextDay: 'Next date', dateAction: 'Add a vaccine or deworming schedule', recentHome: 'Recent records', quick: 'Quick record',
      trendHint: 'Log one more weight to see a trend', organize: 'Organize health observations', organizeText: 'Keep appetite, stools, energy and symptom onset together for your vet visit.',
      start: 'Start organizing', disclaimer: 'Meow Me Care helps organize information and does not diagnose. Contact a vet immediately in an emergency.',
      arrive: 'Day {n} at home', noArrival: 'Homecoming date not provided', refresh: 'Refresh', dismiss: 'Dismiss tip', quickTitle: 'Quick record',
      feedPlan: 'Feeding plan', grams: 'Grams per meal', meals: 'Meals per day', savePlan: 'Save plan',
      guide: 'Care guide', guideText: 'Start by recording weight, food or symptoms. Contact a registered vet if your cat is unwell.',
      stockEmpty: 'No supplies recorded yet.', stockShop: 'Visit the parent shop', stockAdd: 'Add supplies', item: 'Item name', quantity: 'Quantity',
      homeDate: 'Homecoming date (optional)', due: 'Due follow-up', doneTask: 'Done',
      grooming: 'Grooming record', cart: 'Preview cart', addCart: 'Add to cart', cartEmpty: 'Your cart is empty.',
      questions: ['When is the next deworming?','When is the next vaccine?','When should my cat be neutered?','How much should my cat eat?','How do I change food?'],
      wormEmpty: 'No deworming records yet. Log the last date and product to help track the next due date.',
      vaccineEmpty: 'No vaccination records yet. Add the number and dates of doses to see the next due date.',
      logWorm: 'Log deworming', logVaccine: 'Log vaccination', neuterAdvice: 'Generally, discuss suitable neutering timing and preoperative checks with your vet from 4 to 6 months of age.',
      foodAdvice: 'No meal plan or portions saved yet. Use the latest weight and the kcal per 100 g on the food label. When mixing dry and wet food, subtract wet food and treats from the daily calories; do not feed a full daily allowance of both.',
      calculate: 'Calculate using this cat’s details', example: 'See a mixed-feeding example', switchTitle: 'Changing food: follow these steps',
      switchSteps: ['Keep the original food when your cat first arrives, until appetite and stools are stable.','Start with 75% old and 25% new food. If appetite and stools are normal, move to 50/50, then 25% old and 75% new, and finally all new food.','If stools soften or appetite drops, return to the previous tolerated ratio. Contact a vet for persistent watery diarrhea, blood, repeated vomiting or low energy.'],
      switchGuide: 'View food transition ratios and guide', pickQuestion: 'Choose a question to see the answer.', backHome: 'Back to home',
      dailyKcal: 'Vet-recommended daily calories (kcal)', wetKcal: 'Wet food and treats (kcal)', density: 'Dry food kcal per 100 g',
      portion: 'Estimated daily dry food', calcNote: 'Calorie needs depend on age, body condition and health. Confirm the daily target with your vet first.', calc: 'Calculate portion',
    },
  };
  let source, cats, selected = 0, tab = 'health', panel = null, question = null, guideDetail = null;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dateNow = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };
  const age = (cat, t) => {
    let months = cat.months;
    if (cat.birth) {
      const b = new Date(cat.birth + 'T00:00:00'), n = new Date();
      months = (n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth()-(n.getDate()<b.getDate()?1:0);
    }
    return months !== '' && months != null && Number(months) >= 0 ? `${months} ${t('age')}` : t('noAge');
  };
  function render(root, data, lang, photoUrl) {
    if (source !== data) {
      source = data; cats = [{...data, photoUrl, records: []}]; selected = 0;
      tab = new URLSearchParams(location.search).get('preview') === 'multicat' ? 'health' : 'home'; panel = null;
    }
    const t = key => words[lang][key] || key;
    const btn = (label, action, extra = '') => `<button type="button" data-home-action="${action}" ${extra}>${label}</button>`;
    const tools = [
      ['weight','weight','weightDesc','weight'], ['vaccineTool','vaccine','vaccineDesc','vaccine'],
      ['wormTool','shield','wormDesc','worm'], ['symptoms','activity','symptomsDesc','symptoms'],
      ['attachment','file','attachmentDesc','attachment'], ['export','download','exportDesc','export'],
    ];
    const toolName = key => ({weight:'weight', vaccine:'vaccineTool', worm:'wormTool'}[key] || key);
    const cat = cats[selected];
    const recordRows = records => records.length ? `<ul class="ch-records">${records.map(r => `<li><strong>${esc(t(toolName(r.type)))}</strong><span>${esc(r.date)} · ${esc(r.value)}</span></li>`).join('')}</ul>` : `<p>${t('noItems')}</p>`;
    const section = (title, action, content) => `<section class="ch-card"><div class="ch-heading"><h2>${t(title)}</h2>${btn(t('view')+' ›', 'view:'+action)}</div>${content}</section>`;
    const weights = cat.records.filter(r => r.type === 'weight');
    const scheduled = cat.records.filter(r => r.next);
    const latestWeight = [...weights].sort((a,b) => b.date.localeCompare(a.date))[0];
    const nextDate = [...scheduled].filter(r => r.next >= dateNow()).sort((a,b) => a.next.localeCompare(b.next))[0];
    const todayTasks = (cat.tasks || []).filter(task => task.date === dateNow());
    scheduled.filter(r => r.next === dateNow()).forEach(r => {
      if (!todayTasks.some(task => task.id === r.id)) todayTasks.push({
        id:r.id, date:dateNow(), label:t(toolName(r.type))+' · '+t('due'), done:!!r.done,
        onChange: checked => { r.done = checked; }
      });
    });
    const arrival = cat.home ? Math.max(1, Math.round((Date.parse(dateNow()) - Date.parse(cat.home))/86400000)+1) : null;
    const weightText = latestWeight ? latestWeight.value+' kg' : t('empty');
    const homeImage = cat.photoUrl || 'assets/siamese/blue-point.jpg';
    let body = '';
    if (tab === 'health') {
      const stat = (key, value) => `<div><span>${t(key)}</span><strong>${esc(value)}</strong></div>`;
      const latest = type => cat.records.find(r => r.type === type);
      body = `<div class="ch-heading ch-title"><h1>${t('health')}</h1></div>
        <section class="ch-card ch-cat"><div class="ch-avatar">${cat.photoUrl ? `<img src="${esc(cat.photoUrl)}" alt="">` : icon('cat')}</div><div><h2>${esc(cat.name)}</h2><p>${esc(t(cat.breed || 'unknown'))} · ${esc(t(cat.sex || 'unknown'))}</p><p>${esc(age(cat,t))}</p></div></section>
        <section class="ch-status"><span class="ch-status-icon">${icon('check')}</span><div><strong>${t('status')}</strong><p>${esc(t('statusText').replace('{name}', cat.name))}</p></div></section>
        <section class="ch-card ch-stats">${stat('latest',latest('weight') ? latest('weight').value+' kg' : t('empty'))}${stat('vaccine',latest('vaccine')?.date || t('empty'))}${stat('worm',latest('worm')?.date || t('empty'))}${stat('neuter',t(cat.neuter || 'unsure'))}</section>
        ${section('upcoming','schedule',scheduled.length ? recordRows(scheduled) : `<p>${t('noSchedule')}</p>`)}
        <aside class="ch-tip"><strong>${t('tip')}</strong><p>${t('tipText')}</p></aside>
        <section><h2 class="ch-section-title">${t('tools')}</h2><div class="ch-tools">${tools.map(([name,ic,desc,key]) => btn(`${icon(ic)}<strong>${t(name)}</strong><small>${t(desc)}</small>`, 'tool:'+key)).join('')}</div></section>
        ${section('weight','weight',weights.length ? recordRows(weights) : `<p>${t('noWeight')}</p>`)}
        ${section('recent','recent',cat.records.length ? recordRows(cat.records.slice(0,3)) : `<p>${t('noRecent')}</p>`)}
        <section class="ch-card"><h2>${t('help')}</h2><div class="ch-help"><a href="https://wa.me/85261575928" target="_blank" rel="noopener">${t('contact')}</a><a href="https://www.google.com/maps/search/veterinary+clinic/" target="_blank" rel="noopener">${t('vet')}</a></div></section>`;
    } else if (tab === 'home') {
      body = `<div class="ch-home-page">
        <section class="ch-home-hero"><img src="${esc(homeImage)}" alt=""><div><h1>${esc(cat.name)}</h1>
          <p>${esc(age(cat,t))} · ${esc(weightText)} · ${esc(arrival ? t('arrive').replace('{n}',arrival) : t('noArrival'))}</p></div></section>
        <section class="ch-card ch-care-card">
          <span class="ch-eyebrow">MEOW ME CARE · CONNECTED CARE</span>
          <div class="ch-heading"><h2>${esc(cat.name)}${t('homeCare')}</h2>${btn(icon('refresh'), 'refresh', `class="ch-icon-btn" aria-label="${t('refresh')}"`)}</div>
          ${btn(t('ask'),'guide','class="ch-pill"')}
          <p>${todayTasks.some(x=>!x.done) ? t('todayHelp') : t('calm')}</p>
          ${!latestWeight && !cat.hideWeightHint ? `<div class="ch-inline-tip"><span>${t('weightHint')}</span>${btn('×','dismiss',`aria-label="${t('dismiss')}"`)}</div>` : ''}
          <div class="ch-quick-actions">${btn('＋ '+t('logWeight'),'tool:weight')}${btn(t('calculator'),'plan')}${btn(t('records'),'nav:health')}</div>
        </section>
        <section class="ch-card ch-today"><div class="ch-heading"><h2>${t('today')}</h2><span>${todayTasks.filter(x=>x.done).length} / ${todayTasks.length} ${t('complete')}</span></div>
          <div class="ch-today-body"><span class="ch-status-icon">${icon('check')}</span><div>
          ${todayTasks.length ? todayTasks.map((task,i) => `<label class="ch-task"><input type="checkbox" data-task="${i}" ${task.done?'checked':''}> ${esc(task.label)}</label>`).join('') : `<strong>${t('todayEmpty')}</strong><p>${t('todayHelp')}</p>`}</div></div></section>
        <section class="ch-card"><h2>${t('important')}</h2><strong class="ch-block">${nextDate ? esc(nextDate.next) : t('noDate')}</strong>
          <p>${t('dateHelp')}</p></section>
        <section class="ch-card ch-stock"><div><h2>${t('stock')}</h2><p>${t('stockText')}</p></div>${btn(t('stockButton'),'stock','class="ch-pill"')}</section>
        <div class="ch-overview">
          ${btn(`${icon('food')}<strong>${t('feedToday')}</strong><small>${cat.plan ? esc(cat.plan) : t('feedAction')}</small>`,'plan')}
          ${btn(`${icon('weight')}<strong>${t('recentWeight')}</strong><small>${latestWeight ? esc(weightText) : t('weightAction')}</small>`,'tool:weight')}
          ${btn(`${icon('calendar')}<strong>${t('nextDay')}</strong><small>${nextDate ? esc(nextDate.next) : t('dateAction')}</small>`,'schedule-add')}
        </div>
        <section><div class="ch-heading ch-home-heading"><h2>${t('recentHome')}</h2>${btn('＋'+t('quick'),'quick')}</div>
          <div class="ch-card ch-recent"><div><strong>${t('recentWeight')}</strong><p>${latestWeight ? esc(latestWeight.value)+' kg' : '-- kg'}</p><small>${latestWeight ? esc(latestWeight.date) : t('empty')}</small></div><small>${weights.length >= 2 ? esc(weights.slice(0,4).map(r=>r.value+' kg').reverse().join(' → ')) : t('trendHint')}</small></div></section>
        <section class="ch-card ch-organize"><div class="ch-heading"><h2>${t('organize')}</h2>${btn(t('start'),'tool:symptoms','class="ch-primary"')}</div>
          <p>${t('organizeText')}</p><p class="ch-disclaimer">${t('disclaimer')}</p></section>
        </div>`;
    } else {
      const type = tab === 'food' ? 'food' : 'journal';
      body = `<div class="ch-heading ch-title"><h1>${t(tab)}</h1></div><section class="ch-card"><p>${t(tab === 'food' ? 'foodDesc' : 'journalDesc')}</p>${btn(t('add'), 'tool:'+type)}${recordRows(cat.records.filter(r => r.type === type))}</section>`;
    }
    if (panel === 'guide') {
      let answer = '';
      const recentRecord = type => [...cat.records].filter(r=>r.type===type).sort((a,b)=>b.date.localeCompare(a.date))[0];
      if (question === 0 || question === 1) {
        const type = question === 0 ? 'worm' : 'vaccine', record = recentRecord(type);
        answer = record ? `<p>${t('date')}：${esc(record.date)} · ${esc(record.value)}</p>
          <p>${t('nextDate')}：${record.next ? esc(record.next) : t('empty')}</p>` :
          `<p>${t(question === 0 ? 'wormEmpty' : 'vaccineEmpty')}</p>`;
        answer += btn(t(question === 0 ? 'logWorm' : 'logVaccine')+' ›','guide-health:'+type,'class="ch-pill"');
      } else if (question === 2) {
        answer = `<p>${t('neuter')}：<strong>${esc(t(cat.neuter || 'unsure'))}</strong></p><p>${t('neuterAdvice')}</p>`;
      } else if (question === 3) {
        answer = `<p>${t('foodAdvice')}</p><div class="ch-menu">${btn(t('calculate')+' ›','guide-calc')}${btn(t('example')+' ›','guide-example')}</div>`;
      } else if (question === 4) {
        answer = `<h3>${t('switchTitle')}</h3><ol>${words[lang].switchSteps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
          ${btn(t('switchGuide')+' ›','guide-transition','class="ch-pill"')}`;
      }
      body = `<div class="ch-guide-page"><header class="ch-guide-header">
        ${btn('‹','guide-back',`class="ch-icon-btn" aria-label="${t('backHome')}"`)}<h1>${t('ask')}</h1><span></span></header>
        <div class="ch-question-grid">${words[lang].questions.map((q,i)=>btn(esc(q),'question:'+i,`aria-pressed="${question===i}"`)).join('')}</div>
        <section class="ch-card ch-answer" aria-live="polite">${question === null ? `<p>${t('pickQuestion')}</p>` :
          `<h2>${esc(words[lang].questions[question])}</h2>${answer}`}</section></div>`;
    }
    const nav = [['home','home'],['health','heart'],['food','food'],['journal','book'],['more','more']];
    root.innerHTML = `<div class="care-home"><header class="ch-header"><strong>Meow Me Care</strong></header>
      <div class="ch-language ob-languages"><button type="button" data-lang="zh" aria-pressed="${lang==='zh'}">中文</button><button type="button" data-lang="en" aria-pressed="${lang==='en'}">English</button></div>
      ${panel !== 'guide' ? `<div class="ch-cat-controls"><div class="ch-cat-control-row">
        <select class="ch-cat-select" aria-label="${t('switch')}">${cats.map((c,i) => `<option value="${i}" ${i===selected?'selected':''}>${esc(c.name)}・${esc(t(c.breed || 'unknown'))}</option>`).join('')}</select>
        ${btn('+ '+t('addCat'), 'add-cat', 'class="ch-add-cat"')}</div>
        <div class="ch-cat-settings-row">${btn(t('settings'), 'settings', 'class="ch-settings-pill"')}</div></div>` : ''}
      <div class="ch-content">${body}</div><nav class="ch-nav" aria-label="${t('home')}">${nav.map(([key,ic]) => btn(`${icon(ic)}<span>${t(key)}</span>`, 'nav:'+key, tab===key ? 'aria-current="page"' : '')).join('')}</nav><dialog class="ch-dialog"></dialog></div>`;
    const dialog = root.querySelector('dialog');
    const rerender = () => render(root,data,lang,photoUrl);
    const show = content => {
      dialog.innerHTML = `<div class="ch-dialog-head">${btn('×','close',`aria-label="${t('close')}"`)}</div>${content}`;
      dialog.showModal();
    };
    const planForm = () => show(`<h2>${t('feedPlan')}</h2><form data-home-form="plan">
      <label>${t('grams')}<input name="grams" type="number" min="1" required></label>
      <label>${t('meals')}<input name="meals" type="number" min="1" max="20" required></label>
      <button class="ch-primary">${t('savePlan')}</button></form>`);
    const calculator = () => show(`<h2>${t('calculate')}</h2><p>${esc(cat.name)} · ${esc(age(cat,t))} · ${esc(weightText)}</p>
      <p>${t('calcNote')}</p><form data-home-form="calculate">
      <label>${t('dailyKcal')}<input name="total" type="number" min="1" required></label>
      <label>${t('wetKcal')}<input name="wet" type="number" min="0" value="0" required></label>
      <label>${t('density')}<input name="density" type="number" min="1" required></label>
      <button class="ch-primary">${t('calc')}</button></form><p class="ch-calc-result" role="status"></p>`);
    const transition = () => show(`<h2>${t('switchTitle')}</h2>
      <div class="ch-ratios">${[0,25,50,75,100].map(n=>`<div><span style="--new:${n}%"></span><small>${100-n}/${n}</small></div>`).join('')}</div>
      <ol>${words[lang].switchSteps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`);
    const supplies = [
      {name:'Brabanconne 幼貓雞肉味 20KG', price:900},
      {name:'Brabanconne 成貓魚肉配方 2.5KG', price:220},
      {name:'Brabanconne 成貓鮮雞肉配方 2.5KG', price:220},
    ];
    const stockPanel = () => show(`<h2>${t('stock')}</h2>
      ${cat.stock?.length ? `<ul class="ch-records">${cat.stock.map(s=>`<li>${esc(s.item)} · ${esc(s.quantity)}</li>`).join('')}</ul>` : `<p>${t('stockEmpty')}</p>`}
      <form data-home-form="stock"><label>${t('item')}<input name="item" required maxlength="80"></label>
      <label>${t('quantity')}<input name="quantity" type="number" min="1" required></label>
      <button class="ch-primary">${t('stockAdd')}</button></form>
      <h2>${t('stockShop')}</h2><div class="ch-menu">${supplies.map((s,i)=>`<div class="ch-supply"><span>${esc(s.name)} · $${s.price}</span>${btn(t('addCart'),'cart-add:'+i,'class="ch-pill"')}</div>`).join('')}
      ${btn(t('cart')+' · '+(cat.cart || []).reduce((n,x)=>n+x.quantity,0),'cart-view')}</div>`);
    const recordForm = type => {
      const label = type === 'food' || type === 'journal' ? t(type) : t(toolName(type));
      const input = type === 'weight' ? `<label>${t('kg')}<input name="value" type="number" min="0.01" step="0.01" required></label>` :
        type === 'attachment' ? `<label>${t('attachment')}<input name="file" type="file" required></label>` :
        `<label>${t('value')}<input name="value" required maxlength="250"></label>`;
      show(`<h2>${esc(label)}</h2><form data-home-form="record" data-type="${type}"><label>${t('date')}<input name="date" type="date" value="${dateNow()}" required></label>${input}
        ${['vaccine','worm','grooming'].includes(type) ? `<label>${t('nextDate')}<input name="next" type="date"></label>` : ''}<button class="ch-primary">${t('save')}</button></form>`);
    };
    const catForm = adding => {
      const c = adding ? {} : cat;
      const opts = (name, keys, labels = {}) => `<select name="${name}">${keys.map(k => `<option value="${k}" ${c[name]===k?'selected':''}>${t(labels[k] || k)}</option>`).join('')}</select>`;
      show(`<h2>${t(adding?'addCat':'settings')}</h2><form data-home-form="cat" data-adding="${adding}">
        <label>${t('catName')}<input name="name" value="${esc(c.name)}" required maxlength="50"></label>
        <label>${t('breed')}${opts('breed',['unknown','siamese','domestic','otherBreed'])}</label>
        <label>${t('sex')}${opts('sex',['unknownSex','male','female'],{unknownSex:'unknown'})}</label>
        <label>${t('birth')}<input name="birth" type="date" max="${dateNow()}" value="${esc(c.birth)}"></label>
        <label>${t('ageField')}<input name="months" type="number" min="0" max="360" value="${esc(c.months)}"></label>
        <label>${t('homeDate')}<input name="home" type="date" max="${dateNow()}" value="${esc(c.home)}"></label>
        <label>${t('neuter')}${opts('neuter',['unsure','yes','no'])}</label><button class="ch-primary">${t('saveCat')}</button></form>`);
    };
    root.onchange = e => {
      if (e.target.matches('.ch-cat-select')) { selected = Number(e.target.value); rerender(); }
      if (e.target.matches('[data-task]')) {
        const task = todayTasks[Number(e.target.dataset.task)];
        task.done = e.target.checked;
        if (task.onChange) task.onChange(e.target.checked);
        rerender();
      }
      if (e.target.name === 'birth' || e.target.name === 'months') {
        const other = e.target.form?.elements[e.target.name === 'birth' ? 'months' : 'birth'];
        if (e.target.value && other) other.value = '';
      }
    };
    root.onclick = e => {
      const action = e.target.closest('[data-home-action]')?.dataset.homeAction;
      if (!action) return;
      const [kind, key] = action.split(':');
      if (kind === 'close') dialog.close();
      else if (kind === 'dismiss') { cat.hideWeightHint = true; rerender(); }
      else if (kind === 'refresh') rerender();
      else if (kind === 'guide') { panel = 'guide'; question = null; rerender(); window.scrollTo({top:0,behavior:'instant'}); }
      else if (kind === 'guide-back') { panel = null; question = null; rerender(); window.scrollTo({top:0,behavior:'instant'}); }
      else if (kind === 'question') { question = Number(key); rerender(); }
      else if (kind === 'guide-health') {
        panel = null; tab = 'health'; rerender(); window.scrollTo({top:0,behavior:'instant'});
        root.querySelector(`[data-home-action="tool:${key}"]`)?.focus();
      }
      else if (kind === 'guide-calc') calculator();
      else if (kind === 'guide-example') show(`<h2>${t('example')}</h2><p>${t('foodAdvice')}</p>
        <p>${lang === 'zh' ? '例：每日 200 kcal，濕糧 80 kcal、零食 20 kcal，剩低 100 kcal。乾糧每 100 g 有 400 kcal，即約 25 g 乾糧。' : 'Example: 200 kcal/day minus 80 kcal wet food and 20 kcal treats leaves 100 kcal. At 400 kcal per 100 g, that is about 25 g of dry food.'}</p>`);
      else if (kind === 'guide-transition') transition();
      else if (kind === 'plan') planForm();
      else if (kind === 'stock') stockPanel();
      else if (kind === 'cart-add') {
        const s = supplies[Number(key)]; if (!s) return;
        const cart = cat.cart ||= [], entry = cart.find(x=>x.name===s.name);
        if (entry) entry.quantity++; else cart.push({...s, quantity:1});
        stockPanel();
      }
      else if (kind === 'cart-view') show(`<h2>${t('cart')}</h2>${cat.cart?.length ? `<ul class="ch-records">${cat.cart.map(s=>`<li>${esc(s.name)} × ${s.quantity} · $${s.price*s.quantity}</li>`).join('')}</ul>` : `<p>${t('cartEmpty')}</p>`}`);
      else if (kind === 'schedule-add') show(`<h2>${t('nextDay')}</h2><div class="ch-menu">${btn(t('vaccineTool'),'tool:vaccine')}${btn(t('wormTool'),'tool:worm')}${btn(t('grooming'),'tool:grooming')}</div>`);
      else if (kind === 'quick') show(`<h2>${t('quickTitle')}</h2><div class="ch-menu">${[['logWeight','weight'],['feedToday','food'],['vaccineTool','vaccine'],['wormTool','worm'],['symptoms','symptoms']].map(([label,type])=>btn(t(label),'tool:'+type)).join('')}</div>`);
      else if (kind === 'nav') {
        if (dialog.open) dialog.close();
        panel = null; question = null;
        if (key === 'more') { show(`<h2>${t('more')}</h2><div class="ch-menu">${btn(t('settings'),'settings')}${btn(t('stockButton'),'stock')}</div>`); return; }
        tab = key; rerender(); window.scrollTo({top:0, behavior:'instant'});
      } else if (kind === 'switch') show(`<h2>${t('switch')}</h2><div class="ch-menu">${cats.map((c,i) => btn(esc(c.name), 'select:'+i)).join('')}${btn(t('addCat'),'add-cat')}</div>`);
      else if (kind === 'select') { selected = Number(key); rerender(); }
      else if (kind === 'add-cat' || kind === 'settings') { if (dialog.open) dialog.close(); catForm(kind === 'add-cat'); }
      else if (kind === 'tool') {
        if (key === 'export') {
          show(`<h2>${t('export')}</h2><div class="ch-print-summary"><p>${esc(cat.name)} · ${esc(t(cat.breed || 'unknown'))}</p>${recordRows(cat.records)}</div>${btn(t('print'),'print','class="ch-primary"')}`);
        } else recordForm(key);
      } else if (kind === 'print') window.print();
      else if (kind === 'view') {
        const type = key === 'schedule' ? 'upcoming' : key === 'recent' ? 'recent' : toolName(key);
        const records = key === 'schedule' ? scheduled : key === 'recent' ? cat.records : cat.records.filter(r => r.type === key);
        show(`<h2>${t(type)}</h2>${recordRows(records)}${!['schedule','recent'].includes(key) ? btn(t('add'),'tool:'+key,'class="ch-primary"') : ''}`);
      }
    };
    root.onsubmit = e => {
      const form = e.target.closest('[data-home-form]');
      if (!form) return;
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (form.dataset.homeForm === 'record') {
        const value = f.file instanceof File ? f.file.name : f.value;
        cat.records.unshift({id:crypto.randomUUID(), type: form.dataset.type, date:f.date, value, next:f.next});
      } else if (form.dataset.homeForm === 'calculate') {
        const remaining = Number(f.total) - Number(f.wet);
        dialog.querySelector('.ch-calc-result').textContent = remaining < 0 ? t('calcNote') :
          `${t('portion')}：${(remaining / Number(f.density) * 100).toFixed(1)} g`;
        return;
      } else if (form.dataset.homeForm === 'plan') {
        cat.plan = `${f.meals} × ${f.grams} g`;
        cat.tasks = (cat.tasks || []).filter(x => !(x.date === dateNow() && x.type === 'feed'));
        cat.tasks.push({date:dateNow(),type:'feed',label:`${t('feedToday')} · ${cat.plan}`,done:false});
      } else if (form.dataset.homeForm === 'stock') { (cat.stock ||= []).push(f); }
      else if (form.dataset.adding === 'true') { cats.push({...f, records:[]}); selected = cats.length - 1; }
      else Object.assign(cat,f);
      rerender();
    };
  }
  // Replace in-memory state with per-user cloud persistence after sign-in is integrated.
  window.CareHome = {render};
})();
