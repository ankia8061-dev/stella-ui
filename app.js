const RULES = [
  { id: 1, title: '删掉多余说明', b2b: true, before: '表单顶部写空泛引导语，每个输入框重复标签和提示，按钮下方再附一句提交说明。', after: '控件和默认选项本身已经足够清楚时，直接删掉多余说明。' },
  { id: 2, title: '删掉标题小标签', b2b: true, before: '标题上方硬塞彩色胶囊，下面再凑一行无意义英文副标。', after: '直接上主标题和一句实打实的卖点规格。' },
  { id: 3, title: '让布局表达关系', b2b: true, before: '把淘汰赛 3 场比赛平铺成 3 行一样的比分卡片。', after: '直接画成晋级对阵树，一眼看懂胜负路径。' },
  { id: 4, title: '能用图就别用字', b2b: false, before: '4 步纯文字写找车指引，读完还是晕。', after: '一张极简平面路径图直接标出电梯与目标车位。' },
  { id: 5, title: '选择可视化操作', b2b: false, before: '杯型、糖度、冰度全塞进原生下拉框。', after: '用大小杯图示和分段进度格直接点选。' },
  { id: 6, title: '每屏只突出一个重点', b2b: false, before: '并排 4 个同样醒目的实心按钮，焦点分散。', after: '只留 1 个主按钮，次要操作降级为底部轻文字链。' },
  { id: 7, title: '标签只给特别信息', b2b: true, before: '4 个商品全贴满热卖/新品/推荐，等于都没重点。', after: '只保留真正稀缺的那 1 个角标。' },
  { id: 8, title: '别再框套框', b2b: true, before: '大白卡片里每一行又套一层带边框的小卡片。', after: '只保留一层主容器，内部条目用细分割线排布。' },
  { id: 9, title: '别让卡片一样大', b2b: false, before: '永远 2×2 等宽等高均分，看不出主推项。', after: '主推项放大成通栏首图，其余排成下方小图。' },
  { id: 10, title: '让设计呼应产品', b2b: false, before: '电影票做成通用键值对白卡加按钮。', after: '做成纸质票根：虚线撕口、大号座位与条形码。' },
  { id: 11, title: '去掉没用的阴影', b2b: true, before: '列表每一行都挂悬空阴影，画面显脏。', after: '静态列表用底色差和细线分层，阴影只给浮层。' },
  { id: 12, title: '文案写出用户处境', b2b: true, before: '写“重新定义你的洗护体验”“开启洁净之旅”。', after: '写“今晚送洗，明晚穿走”和“叫人来取衣服”。' },
  { id: 13, title: '去掉渐变和发光', b2b: true, before: '账单卡片套默认紫蓝渐变和外发光。', after: '回归干净底色和大字号纯色排版。' },
  { id: 14, title: '删掉装饰 Emoji', b2b: true, before: '标题、步骤和按钮里塞满装饰表情。', after: '用干净排版、数字序号和统一单色图标替代。' },
  { id: 15, title: '删掉编造的数字', b2b: true, before: '硬编“2,846 人在看”等虚假社会认同角标。', after: '没有真实数据就不放，缺失项标待补充。' },
  { id: 16, title: '圆角别太圆', b2b: true, before: '按钮和选项全设超大胶囊，缺乏几何克制。', after: '收紧并统一圆角层级，内外几何呼应。' },
  { id: 17, title: '别让间距都一样', b2b: true, before: '菜名、配料、下一道菜间距完全一致。', after: '组内收紧、条目间拉开，让视线自然分组。' },
  { id: 18, title: '给 AI 看喜欢的图', b2b: true, before: '只靠文字说“高级温暖”，结果仍是白底黑按钮。', after: '先喂参考图，从图里提取构图、底色与配色。' },
];

const VISUAL_IDS = [1, 3, 6, 8, 9, 10, 13, 17];

async function copySafely(text, fallbackEl) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
  }
  if (fallbackEl && typeof fallbackEl.select === 'function') {
    fallbackEl.focus();
    fallbackEl.select();
  }
  return false;
}

/* Booking Demo (Hero & Rule 6) */
function renderBooking(mode) {
  if (mode === 'before') {
    return `<div class="device-frame">
      <div style="font-size:20px;font-weight:600;margin-bottom:2px;">今晚 19:00</div>
      <div style="font-size:12px;color:#6E6E73;margin-bottom:12px;">小满面馆 · 2 位</div>
      <div style="border-top:1px solid #E5E5EA;padding:8px 0;display:flex;justify-content:space-between;font-size:13px;"><span style="color:#6E6E73">地址</span><span>梧桐路 18 号</span></div>
      <div style="border-top:1px solid #E5E5EA;padding:8px 0;display:flex;justify-content:space-between;font-size:13px;margin-bottom:14px;"><span style="color:#6E6E73">保留到</span><span>19:15</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button style="background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:12.5px;">导航去店里</button>
        <button style="background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:12.5px;">改时间</button>
        <button style="background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:12.5px;">提前点菜</button>
        <button style="background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:12.5px;">取消订位</button>
      </div>
    </div>`;
  }
  return `<div class="device-frame" style="padding:0;overflow:hidden;">
    <div style="height:120px;background:#F2F2F7;border-bottom:1px solid #E5E5EA;">
      <svg viewBox="0 0 420 120" width="100%" height="100%" style="display:block;">
        <path d="M0 32 L420 56 M0 90 L420 70 M130 0 L152 120 M290 0 L268 120" stroke="#FFFFFF" stroke-width="10" fill="none"/>
        <circle cx="206" cy="56" r="14" fill="#0071E3"/><circle cx="206" cy="56" r="5" fill="#FFFFFF"/>
      </svg>
    </div>
    <div style="padding:20px 22px;">
      <div style="font-size:26px;font-weight:600;letter-spacing:-0.02em;line-height:1.1;">今晚 19:00</div>
      <div style="font-size:13.5px;color:#6E6E73;margin:4px 0 18px;">小满面馆 · 梧桐路 18 号（靠窗 2 位）</div>
      <button style="width:100%;background:#0071E3;color:#fff;border:0;padding:11px;border-radius:10px;font-size:14px;font-weight:500;">导航去店里</button>
      <div style="display:flex;justify-content:space-around;margin-top:14px;font-size:12.5px;color:#0066CC;">
        <span>改时间</span><span>提前点菜</span><span>取消订位</span>
      </div>
    </div>
  </div>`;
}

let heroMode = 'after';
function updateHero() { document.getElementById('heroDemoMount').innerHTML = renderBooking(heroMode); }
document.querySelectorAll('#heroSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#heroSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    heroMode = b.dataset.mode;
    updateHero();
  };
});
updateHero();

/* Screen 2: 8 Visual Rule Demos + Full 18 List */
function renderRuleVisual(id, mode) {
  const after = mode === 'after';
  if (id === 6) return renderBooking(mode);
  if (id === 1) {
    return after
      ? `<div class="device-frame"><div style="font-size:18px;font-weight:600;margin-bottom:16px;">寄快递</div><div style="border:1px solid #D2D2D7;border-radius:8px;padding:10px 12px;font-size:13.5px;margin-bottom:10px;display:flex;justify-content:space-between;"><span>寄到妈妈家</span><span style="color:#6E6E73">▾</span></div><div style="border:1px solid #D2D2D7;border-radius:8px;padding:10px 12px;font-size:13.5px;margin-bottom:12px;display:flex;justify-content:space-between;"><span>明天 9:00 来取</span><span style="color:#6E6E73">▾</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;"><div style="border:1.5px solid #0071E3;color:#0071E3;border-radius:8px;padding:9px;text-align:center;font-size:13px;font-weight:500;">上门取件</div><div style="border:1px solid #D2D2D7;border-radius:8px;padding:9px;text-align:center;font-size:13px;color:#6E6E73;">自己送去</div></div><button style="width:100%;background:#1D1D1F;color:#fff;border:0;padding:11px;border-radius:10px;font-size:14px;">下单寄件</button></div>`
      : `<div class="device-frame"><div style="font-size:18px;font-weight:600;">寄快递</div><div style="font-size:11.5px;color:#6E6E73;margin-bottom:12px;">请填写以下收件与取件信息，提交后即可完成寄件</div><div style="font-size:12px;font-weight:600;">寄到</div><div style="font-size:11px;color:#86868B;margin-bottom:4px;">请选择您希望寄送的收件地址</div><div style="border:1px solid #D2D2D7;border-radius:8px;padding:8px 10px;font-size:13px;margin-bottom:10px;">寄到妈妈家</div><div style="font-size:12px;font-weight:600;">取件时间</div><div style="font-size:11px;color:#86868B;margin-bottom:4px;">快递员将在您选择的时间段内上门</div><div style="border:1px solid #D2D2D7;border-radius:8px;padding:8px 10px;font-size:13px;margin-bottom:12px;">明天 9:00 来取</div><button style="width:100%;background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:13px;">下单寄件</button><div style="font-size:11px;color:#86868B;text-align:center;margin-top:6px;">点击按钮后，您的寄件订单将会提交</div></div>`;
  }
  if (id === 3) {
    return after
      ? `<div class="device-frame"><div style="font-size:16px;font-weight:600;margin-bottom:14px;">周末网球赛 · 晋级树</div><div style="text-align:center;margin-bottom:12px;"><span style="display:inline-block;padding:6px 14px;background:#1D1D1F;color:#fff;border-radius:8px;font-size:13px;font-weight:500;">冠军 · 小满</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;border-top:1px solid #D2D2D7;padding-top:12px;margin-bottom:12px;"><div style="text-align:center;font-size:13px;font-weight:600;">小满 6</div><div style="text-align:center;font-size:13px;color:#6E6E73;">大宝 4</div></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;border-top:1px solid #E5E5EA;padding-top:10px;text-align:center;font-size:12px;"><div><strong>小满</strong><div style="color:#6E6E73">6</div></div><div style="color:#6E6E73">阿杰<div>3</div></div><div style="color:#6E6E73">可乐<div>4</div></div><div><strong>大宝</strong><div style="color:#6E6E73">6</div></div></div></div>`
      : `<div class="device-frame"><div style="font-size:16px;font-weight:600;margin-bottom:12px;">周末网球赛</div><div style="border:1px solid #E5E5EA;border-radius:8px;padding:10px 14px;margin-bottom:8px;display:flex;justify-content:space-between;font-size:13px;"><span>小满</span><strong>6 : 3</strong><span>阿杰</span></div><div style="border:1px solid #E5E5EA;border-radius:8px;padding:10px 14px;margin-bottom:8px;display:flex;justify-content:space-between;font-size:13px;"><span>可乐</span><strong>4 : 6</strong><span>大宝</span></div><div style="border:1px solid #E5E5EA;border-radius:8px;padding:10px 14px;display:flex;justify-content:space-between;font-size:13px;"><span>小满</span><strong>6 : 4</strong><span>大宝</span></div></div>`;
  }
  if (id === 8) {
    return after
      ? `<div class="device-frame"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;"><strong style="font-size:16px;">周末开销</strong><span style="font-family:var(--mono);font-size:13px;color:#6E6E73;">共 ¥600</span></div><div style="display:flex;height:20px;border-radius:6px;overflow:hidden;margin-bottom:16px;"><div style="width:60%;background:#1D1D1F;"></div><div style="width:25%;background:#86868B;"></div><div style="width:15%;background:#D2D2D7;"></div></div><div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;"><span>住宿</span><span style="font-family:var(--mono)">¥360</span></div><div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;"><span>餐饮</span><span style="font-family:var(--mono)">¥150</span></div><div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;"><span>车费</span><span style="font-family:var(--mono)">¥90</span></div></div>`
      : `<div class="device-frame"><div style="display:flex;justify-content:space-between;margin-bottom:12px;"><strong style="font-size:16px;">周末开销</strong><span>共 ¥600</span></div><div style="border:1px solid #D2D2D7;border-radius:10px;padding:10px 12px;margin-bottom:8px;display:flex;justify-content:space-between;font-size:13px;background:#F5F5F7;"><span>住宿</span><span>¥360</span></div><div style="border:1px solid #D2D2D7;border-radius:10px;padding:10px 12px;margin-bottom:8px;display:flex;justify-content:space-between;font-size:13px;background:#F5F5F7;"><span>餐饮</span><span>¥150</span></div><div style="border:1px solid #D2D2D7;border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;font-size:13px;background:#F5F5F7;"><span>车费</span><span>¥90</span></div></div>`;
  }
  if (id === 9) {
    return after
      ? `<div class="device-frame"><div style="font-size:16px;font-weight:600;margin-bottom:12px;">去哪看日出</div><div style="height:108px;background:#1D1D1F;color:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;margin-bottom:10px;"><span style="font-size:11px;color:#A1A1A6;">本周推荐</span><strong style="font-size:20px;font-weight:600;">湖边</strong></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;"><div style="height:64px;background:#F5F5F7;border-radius:8px;padding:8px;font-size:12px;display:flex;align-items:flex-end;">山顶</div><div style="height:64px;background:#F5F5F7;border-radius:8px;padding:8px;font-size:12px;display:flex;align-items:flex-end;">海边</div><div style="height:64px;background:#F5F5F7;border-radius:8px;padding:8px;font-size:12px;display:flex;align-items:flex-end;">沙漠</div></div></div>`
      : `<div class="device-frame"><div style="font-size:16px;font-weight:600;margin-bottom:12px;">去哪看日出</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><div style="height:82px;background:#F5F5F7;border-radius:8px;padding:10px;font-size:13px;display:flex;align-items:flex-end;">湖边</div><div style="height:82px;background:#F5F5F7;border-radius:8px;padding:10px;font-size:13px;display:flex;align-items:flex-end;">山顶</div><div style="height:82px;background:#F5F5F7;border-radius:8px;padding:10px;font-size:13px;display:flex;align-items:flex-end;">海边</div><div style="height:82px;background:#F5F5F7;border-radius:8px;padding:10px;font-size:13px;display:flex;align-items:flex-end;">沙漠</div></div></div>`;
  }
  if (id === 10) {
    return after
      ? `<div class="device-frame" style="padding:0;overflow:hidden;"><div style="background:#1D1D1F;color:#F5F5F7;padding:18px 20px;"><div style="font-size:20px;font-weight:600;">雨停以后</div><div style="font-size:12px;color:#A1A1A6;margin-top:4px;display:flex;gap:14px;"><span>12月27日</span><span>19:40</span><span>3号厅</span></div></div><div style="padding:18px 20px;border-bottom:2px dashed #D2D2D7;"><div style="font-size:28px;font-weight:600;letter-spacing:0.03em;">5 排 8 座</div></div><div style="padding:14px 20px;background:#F5F5F7;"><div style="height:30px;background:repeating-linear-gradient(90deg,#1D1D1F 0 2px,transparent 2px 5px,#1D1D1F 5px 8px,transparent 8px 10px);"></div></div></div>`
      : `<div class="device-frame"><div style="font-size:18px;font-weight:600;margin-bottom:12px;">雨停以后</div><div style="border-top:1px solid #E5E5EA;padding:7px 0;display:flex;justify-content:space-between;font-size:13px;"><span style="color:#6E6E73">日期</span><span>12月27日</span></div><div style="border-top:1px solid #E5E5EA;padding:7px 0;display:flex;justify-content:space-between;font-size:13px;"><span style="color:#6E6E73">时间</span><span>19:40</span></div><div style="border-top:1px solid #E5E5EA;padding:7px 0;display:flex;justify-content:space-between;font-size:13px;margin-bottom:14px;"><span style="color:#6E6E73">座位</span><span>5排8座</span></div><button style="width:100%;background:#1D1D1F;color:#fff;border:0;padding:10px;border-radius:8px;font-size:13px;">出示票码</button></div>`;
  }
  if (id === 13) {
    return after
      ? `<div class="device-frame"><div style="font-size:12.5px;color:#6E6E73;">12 月电费</div><div style="font-size:38px;font-family:var(--mono);font-weight:600;letter-spacing:-0.03em;margin:6px 0 2px;">¥126.4</div><div style="font-size:12px;color:#6E6E73;margin-bottom:16px;">1 月 10 日前交</div><div style="border-top:1px solid #E5E5EA;padding:9px 0;display:flex;justify-content:space-between;font-size:13px;"><span style="color:#6E6E73">用了多少</span><span>218 度</span></div><div style="border-top:1px solid #E5E5EA;padding:9px 0;display:flex;justify-content:space-between;font-size:13px;margin-bottom:16px;"><span style="color:#6E6E73">比上个月</span><span>少 12 度</span></div><button style="width:100%;background:#0071E3;color:#fff;border:0;padding:11px;border-radius:10px;font-size:14px;">交电费</button></div>`
      : `<div class="device-frame"><div style="font-size:13px;color:#4F46E5;font-weight:600;margin-bottom:10px;">12 月电费</div><div style="background:#4F46E5;color:#fff;border-radius:16px;padding:18px;margin-bottom:14px;"><div style="font-size:34px;font-weight:700;">¥126.4</div><div style="font-size:12px;opacity:0.85;">1 月 10 日前交</div></div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;"><span style="color:#6E6E73">用了多少</span><span>218 度</span></div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:14px;"><span style="color:#6E6E73">比上个月</span><span>少 12 度</span></div><button style="width:100%;background:#4F46E5;color:#fff;border:0;padding:11px;border-radius:20px;font-size:13.5px;">交电费</button></div>`;
  }
  return after
    ? `<div class="device-frame"><div style="font-size:19px;font-weight:600;margin-bottom:20px;">早茶</div><div style="margin-bottom:22px;"><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:3px;"><span>虾饺皇</span><span style="font-family:var(--mono)">¥32</span></div><div style="font-size:12px;color:#6E6E73;">鲜虾、笋丝</div></div><div style="margin-bottom:22px;"><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:3px;"><span>蜜汁叉烧包</span><span style="font-family:var(--mono)">¥26</span></div><div style="font-size:12px;color:#6E6E73;">梅花肉、蜂蜜</div></div><div><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:3px;"><span>流沙包</span><span style="font-family:var(--mono)">¥24</span></div><div style="font-size:12px;color:#6E6E73;">咸蛋黄、黄油</div></div></div>`
    : `<div class="device-frame"><div style="font-size:19px;font-weight:600;margin-bottom:14px;">早茶</div><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:14px;"><span>虾饺皇</span><span>¥32</span></div><div style="font-size:12px;color:#6E6E73;margin-bottom:14px;">鲜虾、笋丝</div><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:14px;"><span>蜜汁叉烧包</span><span>¥26</span></div><div style="font-size:12px;color:#6E6E73;margin-bottom:14px;">梅花肉、蜂蜜</div><div style="display:flex;justify-content:space-between;font-size:14.5px;font-weight:600;margin-bottom:14px;"><span>流沙包</span><span>¥24</span></div><div style="font-size:12px;color:#6E6E73;">咸蛋黄、黄油</div></div>`;
}

let activeRuleId = 1;
let ruleMode = 'after';
let ruleSquint = false;

function renderRulesSection() {
  const pills = document.getElementById('rulePills');
  pills.innerHTML = '';
  VISUAL_IDS.forEach(id => {
    const r = RULES.find(x => x.id === id);
    const btn = document.createElement('button');
    btn.className = 'rule-pill' + (id === activeRuleId ? ' active' : '');
    btn.textContent = `${String(id).padStart(2, '0')} ${r.title}`;
    btn.onclick = () => { activeRuleId = id; renderRulesSection(); };
    pills.appendChild(btn);
  });

  const cur = RULES.find(x => x.id === activeRuleId);
  document.getElementById('ruleTitle').textContent = `${String(cur.id).padStart(2, '0')} · ${cur.title}`;
  document.getElementById('ruleBefore').textContent = cur.before;
  document.getElementById('ruleAfter').textContent = cur.after;
  const c = document.getElementById('rulesCanvas');
  c.innerHTML = renderRuleVisual(cur.id, ruleMode);
  c.classList.toggle('squint', ruleSquint);
}

document.querySelectorAll('#ruleModeSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#ruleModeSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    ruleMode = b.dataset.mode;
    renderRulesSection();
  };
});
document.getElementById('ruleSquintBtn').onclick = () => {
  ruleSquint = !ruleSquint;
  document.getElementById('ruleSquintBtn').classList.toggle('active', ruleSquint);
  renderRulesSection();
};
document.getElementById('all18Grid').innerHTML = RULES.map(r =>
  `<div class="all-18-cell"><strong>${String(r.id).padStart(2, '0')} · ${r.title}</strong>${r.after}</div>`
).join('');
renderRulesSection();

/* Screen 3: Workbench Preview */
const wbIframe = document.getElementById('wbIframe');
let wbSquint = false;
document.querySelectorAll('#wbVpSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#wbVpSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    wbIframe.classList.toggle('mobile', b.dataset.vp === 'mobile');
  };
});
document.getElementById('wbSquintBtn').onclick = () => {
  wbSquint = !wbSquint;
  wbIframe.classList.toggle('squint', wbSquint);
  document.getElementById('wbSquintBtn').textContent = wbSquint ? '眯眼看块面 · 开' : '眯眼看块面';
};

/* Screen 4: Blind Review 3-Round Demo */
const ROUNDS = {
  1: {
    score: '6.6', title: '第 1 轮 · 框线抢戏，重点全散',
    summary: '四张统计卡、金额与状态胶囊视觉一样重，进来先看到空话横幅。',
    meters: [['构图与留白', 6.1], ['视觉层级', 6.6], ['排版细节', 6.9], ['任务走查', 6.8]],
    html: `<div style="width:100%;">
      <div style="font-size:20px;font-weight:600;margin-bottom:4px;">作者稿酬结算单</div>
      <div style="font-size:12px;color:#6E6E73;margin-bottom:14px;">欢迎使用高效结算工作台，让每一份创作得到及时回报。</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px;">
        <div style="background:#F2F2F7;padding:14px 8px;text-align:center;border-radius:8px;font-size:12.5px;">待付 ¥8,640</div>
        <div style="background:#F2F2F7;padding:14px 8px;text-align:center;border-radius:8px;font-size:12.5px;">作者 3 人</div>
        <div style="background:#F2F2F7;padding:14px 8px;text-align:center;border-radius:8px;font-size:12.5px;">稿件 3 篇</div>
        <div style="background:#F2F2F7;padding:14px 8px;text-align:center;border-radius:8px;font-size:12.5px;">刊期 No.07</div>
      </div>
      <div style="border-top:1px solid #E5E5EA;padding:9px 0;display:flex;justify-content:space-between;font-size:13px;"><span>林遥 · 沿水而行</span><span>3,200.00</span></div>
      <div style="border-top:1px solid #E5E5EA;padding:9px 0;display:flex;justify-content:space-between;font-size:13px;"><span>陈舟 · 器物的另一面</span><span>2,880.00</span></div>
      <div style="border-top:1px solid #E5E5EA;padding:9px 0;display:flex;justify-content:space-between;font-size:13px;"><span>许南 · 庭院写生</span><span>2,560.00</span></div>
    </div>`,
  },
  2: {
    score: '8.1', title: '第 2 轮 · 主角浮出，细节待收口',
    summary: '去掉空话横幅，合并为单一待付总额主块面，但行内数字与状态仍偏挤。',
    meters: [['构图与留白', 8.0], ['视觉层级', 8.3], ['排版细节', 7.9], ['任务走查', 8.2]],
    html: `<div style="width:100%;">
      <div style="background:#F5F5F7;padding:16px 18px;border-radius:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:baseline;">
        <div><div style="font-size:12px;color:#6E6E73;">本期应结总额</div><div style="font-size:32px;font-weight:600;letter-spacing:-0.02em;">¥8,640.00</div></div>
        <span style="font-size:12.5px;color:#6E6E73;">3 位作者 · 3 篇稿件</span>
      </div>
      <div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;"><span>林遥</span><span style="font-family:var(--mono)">3,200.00 · 可结算</span></div>
      <div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;"><span>陈舟</span><span style="font-family:var(--mono)">2,880.00 · 可结算</span></div>
      <div style="border-top:1px solid #E5E5EA;padding:10px 0;display:flex;justify-content:space-between;font-size:13.5px;color:#6E6E73;"><span>许南</span><span style="font-family:var(--mono)">2,560.00 · 待补行号</span></div>
    </div>`,
  },
  3: {
    score: '9.2', title: '第 3 轮 · 主次利落，一眼签发',
    summary: '顶部大号总额建立清晰锚点，行内亲密性分组，底部单主按钮直指可结算的 2 笔。',
    meters: [['构图与留白', 9.2], ['视觉层级', 9.4], ['排版细节', 9.1], ['任务走查', 9.1]],
    html: `<div style="width:100%;">
      <div style="display:flex;justify-content:space-between;align-items:baseline;padding-bottom:16px;margin-bottom:18px;border-bottom:1px solid #1D1D1F;">
        <div><div style="font-size:12px;color:#6E6E73;margin-bottom:4px;">第 07 期稿酬结算单</div><div style="font-size:36px;font-weight:600;letter-spacing:-0.03em;line-height:1;">¥8,640<span style="font-size:18px;color:#6E6E73;">.00</span></div></div>
        <span style="font-size:12px;color:#6E6E73;">2 笔齐备 · 1 笔顺延</span>
      </div>
      <div style="display:grid;gap:12px;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;"><div><div style="font-size:14px;font-weight:600;">林遥</div><div style="font-size:12px;color:#6E6E73;">沿水而行</div></div><div style="text-align:right;"><div style="font-family:var(--mono);font-size:14.5px;">3,200.00</div><div style="font-size:11.5px;color:#0071E3;">可结算</div></div></div>
        <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid #E5E5EA;"><div><div style="font-size:14px;font-weight:600;">陈舟</div><div style="font-size:12px;color:#6E6E73;">器物的另一面</div></div><div style="text-align:right;"><div style="font-family:var(--mono);font-size:14.5px;">2,880.00</div><div style="font-size:11.5px;color:#0071E3;">可结算</div></div></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid #E5E5EA;">
        <span style="font-size:12.5px;color:#6E6E73;">本次实付 ¥6,080.00</span>
        <button class="btn-apple btn-sm">签发齐备的 2 笔</button>
      </div>
    </div>`,
  },
};

let activeRound = 1;
let revSquint = false;
function renderReview() {
  const d = ROUNDS[activeRound];
  const c = document.getElementById('reviewCanvas');
  c.innerHTML = d.html;
  c.classList.toggle('squint', revSquint);
  document.getElementById('reviewScorePanel').innerHTML = `
    <div style="font-size:12px;color:var(--ink-muted);">演示盲审评分</div>
    <div class="score-val">${d.score} <span>/ 10</span></div>
    <div style="font-size:16px;font-weight:600;margin-bottom:6px;">${d.title}</div>
    <p style="margin:0 0 18px;font-size:13.5px;color:var(--ink-secondary);">${d.summary}</p>
    ${d.meters.map(([k, v]) => `<div class="meter-row"><span>${k}</span><div class="meter-bar"><div class="meter-fill" style="width:${v * 10}%"></div></div><span style="font-family:var(--mono);text-align:right;">${v.toFixed(1)}</span></div>`).join('')}
  `;
}
document.querySelectorAll('#roundSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#roundSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    activeRound = Number(b.dataset.round);
    renderReview();
  };
});
document.getElementById('revSquintBtn').onclick = () => {
  revSquint = !revSquint;
  document.getElementById('revSquintBtn').textContent = revSquint ? '遮字看块面 · 开' : '遮字看块面';
  renderReview();
};
renderReview();

/* Screen 5: Legacy Renovation */
const CONTACTS = [
  { id: 'c1', name: '周予 · 小满书店', proj: '秋刊书展导视与会员卡设计', date: '10.06', msg: '初稿方案已发，若本周确认即可按计划推进打样。' },
  { id: 'c2', name: '林禾 · 临水茶室', proj: '秋季茶单与器物册排版', date: '10.08', msg: '两款棉纸实拍对比已发邮箱，挑定纸张后直接出样。' },
  { id: 'c3', name: '陈川 · 禾木建筑', proj: '庭院写生与建筑作品集', date: '10.09', msg: '目录已按顺序调好，下周一前确认英文图注即可进排版。' },
];
const RENO_DATA = {
  0: { clicks: '9 步', jumps: '3 次', note: '每看一位客户都要进详情页再返回列表' },
  1: { clicks: '9 步', jumps: '3 次', note: '已清掉冗余横幅与提示，但仍需跨页' },
  2: { clicks: '6 步', jumps: '3 次', note: '列表更清晰，但缺少同屏上下文' },
  3: { clicks: '2 步', jumps: '0 次', note: '同屏预览上下文，勾选后一步批处理' },
};
let renoStep = 3;
let renoChecked = new Set(['c1', 'c2']);
let renoActive = 'c1';
let renoToast = '';

function renderReno() {
  const m = RENO_DATA[renoStep];
  document.getElementById('renoMetrics').innerHTML = `
    <div><small>完成任务点击步数（演示）</small><strong>${m.clicks}</strong></div>
    <div><small>跨页跳转次数（演示）</small><strong>${m.jumps}</strong></div>
    <div><small>操作体验</small><div style="font-size:14px;color:var(--ink-secondary);margin-top:6px;">${m.note}</div></div>
  `;
  const body = document.getElementById('renoBody');
  if (renoStep < 3) {
    body.innerHTML = `<div class="crm-pane">${CONTACTS.map(c => `<div class="crm-row" style="cursor:default;"><div><strong style="font-size:14px;">${c.name}</strong><div style="font-size:12px;color:var(--ink-muted);">${c.proj}</div></div><span style="font-size:12.5px;color:var(--blue-link);">进入详情页 ›</span></div>`).join('')}</div>`;
    return;
  }
  const cur = CONTACTS.find(x => x.id === renoActive) || CONTACTS[0];
  body.innerHTML = `<div class="crm-grid">
    <div class="crm-pane">
      ${CONTACTS.map(c => `<div class="crm-row ${renoActive === c.id ? 'active' : ''}" data-cid="${c.id}">
        <div style="display:flex;align-items:center;gap:10px;">
          <input type="checkbox" data-chk="${c.id}" ${renoChecked.has(c.id) ? 'checked' : ''} />
          <div><div style="font-size:14px;font-weight:500;">${c.name}</div><div style="font-size:12px;color:var(--ink-muted);">${c.proj}</div></div>
        </div>
        <span style="font-family:var(--mono);font-size:12px;color:var(--ink-muted);">${c.date}</span>
      </div>`).join('')}
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px;">
        <span style="font-size:12.5px;color:var(--ink-muted);">${renoToast || `已勾选 ${renoChecked.size} 位`}</span>
        <button class="btn-apple btn-sm" id="batchBtn">一键标为待跟进 (${renoChecked.size})</button>
      </div>
    </div>
    <div class="crm-pane" style="background:#FFFFFF;border:1px solid var(--line);">
      <div style="font-size:12px;color:var(--ink-muted);margin-bottom:4px;">同屏上下文预览</div>
      <div style="font-size:19px;font-weight:600;margin-bottom:4px;">${cur.name}</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-bottom:14px;">${cur.proj}</div>
      <p style="margin:0;font-size:13.5px;color:var(--ink-secondary);background:var(--bg-gray);padding:12px;border-radius:8px;">${cur.msg}</p>
    </div>
  </div>`;
  body.querySelectorAll('[data-cid]').forEach(el => {
    el.onclick = e => { if (e.target.tagName === 'INPUT') return; renoActive = el.dataset.cid; renderReno(); };
  });
  body.querySelectorAll('[data-chk]').forEach(cb => {
    cb.onchange = () => { renoToast = ''; if (cb.checked) renoChecked.add(cb.dataset.chk); else renoChecked.delete(cb.dataset.chk); renderReno(); };
  });
  const btn = document.getElementById('batchBtn');
  if (btn) btn.onclick = () => { renoToast = `已批量标记 ${renoChecked.size} 位（0 次跨页）`; renderReno(); };
}
document.querySelectorAll('#renoSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#renoSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renoStep = Number(b.dataset.step);
    renderReno();
  };
});
renderReno();

/* Screen 7: Buy Copy + Configurator */
document.getElementById('copyLocalBtn').onclick = async () => {
  const el = document.getElementById('localCmd');
  const ok = await copySafely(el.textContent, null);
  const b = document.getElementById('copyLocalBtn');
  if (ok) { b.textContent = '已复制'; } else {
    const r = document.createRange(); r.selectNodeContents(el);
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    b.textContent = '请按 ⌘C';
  }
  setTimeout(() => { b.textContent = '复制指令'; }, 2000);
};
document.getElementById('proWaitBtn').onclick = () => {
  document.getElementById('proToast').textContent = 'Pro 版价格与支付链接尚未定稿（待补充），目前可先使用左侧免费基础版。';
};

const stState = { checked: new Set(RULES.map(r => r.id)), radius: 8 };
function renderStudio() {
  const grid = document.getElementById('stRuleGrid');
  grid.innerHTML = '';
  RULES.forEach(r => {
    const l = document.createElement('label');
    l.className = 'chk' + (stState.checked.has(r.id) ? ' on' : '');
    l.innerHTML = `<input type="checkbox" ${stState.checked.has(r.id) ? 'checked' : ''} /><span>${String(r.id).padStart(2, '0')} ${r.title}</span>`;
    l.querySelector('input').onchange = e => {
      if (e.target.checked) stState.checked.add(r.id); else stState.checked.delete(r.id);
      renderStudio();
    };
    grid.appendChild(l);
  });

  document.getElementById('stCount').textContent = stState.checked.size;
  const rOn = stState.checked.has(16);
  document.getElementById('radiusSeg').classList.toggle('disabled', !rOn);
  const rad = rOn ? stState.radius : 28;
  const keepTag = !stState.checked.has(2);
  const keepBox = !stState.checked.has(8);
  const keepCliche = !stState.checked.has(12);
  const keepFake = !stState.checked.has(15);

  document.getElementById('stLiveSample').innerHTML = `
    <div style="background:#FFFFFF;border-radius:${rad}px;padding:16px;border:1px solid #E5E5EA;">
      ${keepTag ? `<span style="display:inline-block;font-size:11px;padding:2px 8px;border-radius:12px;background:#0071E3;color:#fff;margin-bottom:8px;">FRESH DAILY</span>` : ''}
      <div style="font-size:18px;font-weight:600;margin-bottom:4px;">${keepCliche ? '重新定义你的晨间烘焙体验' : '明早 7 点，第一炉刚出'}</div>
      <div style="font-size:12.5px;color:#6E6E73;margin-bottom:12px;">${keepFake ? '2,846 人在看 · ' : ''}天然酵种乡村欧包 · 420g</div>
      <div style="${keepBox ? 'border:1px solid #D2D2D7;padding:8px 10px;border-radius:8px;margin-bottom:12px;background:#F5F5F7;' : 'border-top:1px solid #E5E5EA;padding:8px 0;margin-bottom:12px;'}display:flex;justify-content:space-between;font-size:13px;">
        <span>预约取货</span><span style="font-family:var(--mono)">¥38</span>
      </div>
      <button style="width:100%;background:#0071E3;color:#fff;border:0;padding:10px;border-radius:${rad}px;font-size:13.5px;font-weight:500;">${keepCliche ? '开启美味之旅' : '给我留一个'}</button>
    </div>`;

  const goal = document.getElementById('stGoal').value.trim() || '产品官网首页';
  const picked = RULES.filter(r => stState.checked.has(r.id));
  document.getElementById('stPromptOut').value = [
    `请使用 ~/.agents/skills/stella-ui（StellaUI v3）设计「${goal}」：`,
    ...(rOn ? [`- 圆角上限：${stState.radius}px`] : []),
    `- 执行以下 ${picked.length} 条去 AI 味规则：`,
    ...picked.map(r => `  ${String(r.id).padStart(2, '0')}. ${r.title}`),
    '- 完成后运行 ~/.agents/skills/stella-ui/scripts/audit_html.py 静态体检并汇报结果。',
  ].join('\n');
}

document.querySelectorAll('#radiusSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#radiusSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    stState.radius = Number(b.dataset.r);
    renderStudio();
  };
});
document.getElementById('stPresetAll').onclick = () => { stState.checked = new Set(RULES.map(r => r.id)); renderStudio(); };
document.getElementById('stPresetB2B').onclick = () => { stState.checked = new Set(RULES.filter(r => r.b2b).map(r => r.id)); renderStudio(); };
document.getElementById('stGoal').addEventListener('input', renderStudio);

document.getElementById('stCopyBtn').onclick = async () => {
  const ta = document.getElementById('stPromptOut');
  const ok = await copySafely(ta.value, ta);
  const t = document.getElementById('stToast');
  t.textContent = ok ? '已复制指令' : '已选中文本，请按 ⌘C / Ctrl+C 复制';
  setTimeout(() => { t.textContent = ''; }, 2400);
};
document.getElementById('stDownloadBtn').onclick = () => {
  const blob = new Blob([document.getElementById('stPromptOut').value], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'stella-ui-config.md';
  a.click();
  URL.revokeObjectURL(a.href);
};
renderStudio();

/* Modal */
const modal = document.getElementById('previewModal');
const modalIframe = document.getElementById('modalIframe');
const modalSquintBtn = document.getElementById('modalSquintBtn');
let mSquint = false;

function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modalIframe.src = 'about:blank';
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.onclick = () => {
    document.getElementById('modalTitle').textContent = btn.dataset.title;
    document.getElementById('modalDimTag').textContent = '1280 px 实寸';
    modalIframe.src = btn.dataset.openModal;
    modalIframe.classList.remove('mobile', 'squint');
    mSquint = false;
    modalSquintBtn.textContent = '眯眼看块面';
    document.querySelectorAll('#modalVpSeg button').forEach(x => x.classList.toggle('active', x.dataset.vp === 'desktop'));
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
});
document.getElementById('closeModalBtn').onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.querySelectorAll('#modalVpSeg button').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('#modalVpSeg button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const isMob = b.dataset.vp === 'mobile';
    modalIframe.classList.toggle('mobile', isMob);
    document.getElementById('modalDimTag').textContent = isMob ? '390 px 实寸' : '1280 px 实寸';
  };
});
modalSquintBtn.onclick = () => {
  mSquint = !mSquint;
  modalIframe.classList.toggle('squint', mSquint);
  modalSquintBtn.textContent = mSquint ? '眯眼看块面 · 开' : '眯眼看块面';
};
