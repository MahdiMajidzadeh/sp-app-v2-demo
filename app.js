/* Snapp Pay – high-fidelity mobile demo. Hash router, no dependencies. */
const P = {
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  wallet:'<path d="M20 12V8a2 2 0 0 0-2-2H5a2 2 0 0 1 0-4h13"/><path d="M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 12h-4a2 2 0 0 0 0 4h4z"/>',
  receipt:'<path d="M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2l-3 2-2.5-2-2.5 2-2.5-2L7 4z"/><path d="M8 9h8M8 13h8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  left:'<path d="m15 18-6-6 6-6"/>', check:'<path d="M20 6 9 17l-5-5"/>', down:'<path d="m6 9 6 6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>',
  barcode:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M17 8v8"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>',
  store:'<path d="M3 9 5 3h14l2 6"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  percent:'<path d="m19 5-14 14"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M17 4.5a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  food:'<path d="M3 2v7a3 3 0 0 0 3 3v10M9 2v7a3 3 0 0 1-3 3M19 22V2c-3 2-4 6-4 9s2 3 4 3"/>',
  shirt:'<path d="M20.4 6.6 16 3a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.3 1.3l1.6 2.9a1 1 0 0 0 1.3.4L8 10.5V21h8V10.5l1.1.7a1 1 0 0 0 1.3-.4l1.6-2.9a1 1 0 0 0-.3-1.3"/>',
  home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  car:'<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
  plane:'<path d="m22 2-9 20-3-9-8-3z"/><path d="M22 2 10 13"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  heartpulse:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3 12h4l2-3 3 6 2-3h3"/>',
  sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11a2 2 0 0 1 4 0v3h12v-3a2 2 0 0 1 4 0v6H2z"/><path d="M5 20v-3M19 20v-3"/>',
  laptop:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M2 20h20"/>',
  sparkle:'<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
  baby:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9 15c1.5 1.5 4.5 1.5 6 0"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
};
const ic = (n, s) => `<svg aria-hidden="true" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''}>${P[n]||''}</svg>`;

/* Persian digits & money */
const fa = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const money = n => fa(Number(n).toLocaleString('en-US').replace(/,/g,'٬'));

/* Data */
const TABS = [
  {id:'home', label:'خرید', icon:'bag'},
  {id:'categories', label:'دسته‌بندی', icon:'grid'},
  {id:'credit', label:'اعتبار', icon:'wallet'},
  {id:'orders', label:'سفارش‌ها', icon:'receipt'},
  {id:'profile', label:'پروفایل', icon:'user'},
];
const STORES = [
  {n:'دیجی‌کالا',c:'#ef394e',l:'د',d:'تا ۱۲ قسط'},
  {n:'اسنپ‌فود',c:'#ff00a6',l:'ا',d:'تا ۴ قسط'},
  {n:'علی‌بابا',c:'#f5a300',l:'ع',d:'تا ۶ قسط'},
  {n:'دیوار',c:'#a62626',l:'د',d:'تا ۱۲ قسط'},
  {n:'تکنولایف',c:'#2d6cdf',l:'ت',d:'تا ۱۸ قسط'},
];
const CATALOG = [
  {id:'galaxy', n:'گوشی سامسونگ گلکسی A55', p:21900000, d:12, category:'digital', label:'موبایل', store:0},
  {id:'headphones', n:'هدفون بی‌سیم بلوتوثی', p:1890000, d:30, category:'digital', label:'هدفون و هندزفری', store:4},
  {id:'laptop', n:'لپ‌تاپ ایسوس ۱۵ اینچ', p:48500000, d:8, category:'digital', label:'لپ‌تاپ', store:4},
  {id:'sneaker', n:'کفش ورزشی مردانه', p:2150000, d:25, category:'fashion', label:'کفش', store:0},
  {id:'watch', n:'ساعت هوشمند', p:5400000, d:15, category:'digital', label:'ساعت هوشمند', store:4},
  {id:'vacuum', n:'جاروبرقی رباتیک', p:12900000, category:'home', label:'جاروبرقی', store:0},
  {id:'sofa', n:'مبل راحتی سه نفره', p:18700000, d:10, category:'furn', label:'مبل و صندلی', store:3},
  {id:'books', n:'مجموعه کتاب داستان', p:480000, category:'book', label:'کتاب', store:0},
  {id:'bricks', n:'ست لگو کودک', p:1350000, d:20, category:'kids', label:'اسباب‌بازی', store:0},
  {id:'skincare', n:'پک مراقبت پوست', p:2750000, d:18, category:'health', label:'مراقبت پوست', store:0},
  {id:'travel', n:'بلیط تهران–مشهد', p:4800000, category:'travel', label:'بلیط هواپیما', store:2},
];
const DEALS = CATALOG.slice(0, 5);
const SHOP_CATEGORIES = ['digital', 'fashion', 'home', 'travel', 'health', 'kids', 'furn'];

/* Category tree per tab: n=name, i=icon, c=[bg,fg], s=subcategories */
const CD={
  digital:{n:'کالای دیجیتال',i:'laptop',c:['#e6f1ff','#2d6cdf'],s:['موبایل','لپ‌تاپ','تبلت','هدفون و هندزفری','ساعت هوشمند','دوربین','کنسول بازی','لوازم جانبی','شارژر و پاوربانک']},
  fashion:{n:'مد و پوشاک',i:'shirt',c:['#fde8f3','#d6247f'],s:['لباس زنانه','لباس مردانه','کفش','کیف و کوله','اکسسوری','ساعت و عینک','لباس ورزشی','پوشاک بچگانه']},
  home:{n:'لوازم خانگی',i:'home',c:['#e7f8f0','#0b8a50'],s:['یخچال و فریزر','ماشین لباسشویی','جاروبرقی','لوازم آشپزخانه','تهویه و گرمایش','ظروف','لوازم برقی کوچک']},
  furn:{n:'مبلمان و دکور',i:'sofa',c:['#f3efe6','#8a6a2a'],s:['مبل و صندلی','تخت و تشک','میز و کمد','روشنایی','فرش و موکت','پرده','تابلو و دکوراسیون']},
  travel:{n:'سفر و گردشگری',i:'plane',c:['#e6f5fb','#0099d6'],s:['بلیط هواپیما','بلیط قطار','بلیط اتوبوس','هتل و اقامتگاه','تور','ویلا و سوئیت']},
  food:{n:'خوراک و رستوران',i:'food',c:['#fff1e0','#e07b00'],s:['فست‌فود','رستوران ایرانی','کافه','شیرینی و کیک','سوپرمارکت','نان و پیتزا']},
  health:{n:'سلامت و زیبایی',i:'heartpulse',c:['#fdebea','#d63a2e'],s:['آرایش','مراقبت پوست','عطر','داروخانه','سالن زیبایی','باشگاه و ورزش','دندانپزشکی']},
  car:{n:'خودرو',i:'car',c:['#eee9ff','#6a47d6'],s:['لوازم یدکی','لاستیک','خدمات و تعمیرات','لوازم جانبی','کارواش','بیمه']},
  kids:{n:'کودک و نوزاد',i:'baby',c:['#fff5d9','#b58300'],s:['اسباب‌بازی','لباس نوزاد','کالسکه و صندلی','لوازم تغذیه','بازی و سرگرمی']},
  book:{n:'کتاب و آموزش',i:'book',c:['#e8f4ee','#1f7a55'],s:['کتاب','لوازم تحریر','دوره آنلاین','کلاس حضوری','زبان خارجه']},
  gift:{n:'هدیه و مناسبت',i:'gift',c:['#fde8ec','#d6314f'],s:['گل و گیاه','هدیه شرکتی','کارت هدیه','هدیه ولنتاین','پک مهمانی']},
  craft:{n:'صنایع دستی',i:'sparkle',c:['#fff0f5','#c2185b'],s:['جواهرات و بدلیجات','سفال و سرامیک','معرق و خاتم','زیورآلات دست‌ساز']},
};
const pick=(...k)=>k.map(x=>CD[x]);
const CATTREE={
  all:pick('digital','fashion','home','furn','travel','food','health','car','kids','book','gift'),
  online:pick('digital','fashion','home','travel','kids','book','gift'),
  store:pick('food','health','car','fashion','furn','kids'),
  social:pick('fashion','health','craft','kids','gift'),
};
let catTab='all',catMain=0;

/* helpers */
const escapeText = str => String(str).replace(/[&<>"']/g,char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const link = (title) => `#/p/${encodeURIComponent(title)}`;
const appbar = (title, {back=false, actions=''}={}) => `
  <header class="appbar">
    ${back?`<button class="icon-btn" data-back aria-label="بازگشت">${ic('right')}</button>`:''}
    <h1 tabindex="-1">${escapeText(title)}</h1>${actions}
  </header>`;
const item = (icon, title, sub, to, extra='') => `
  <a class="item" href="${to}"><span class="ic">${ic(icon)}</span>
    <span class="t"><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span>${extra}<span class="chev">${ic('left')}</span></a>`;
const logo = (o) => `<div class="logo" style="background:${o.c}">${o.l}</div>`;

const searchForm = (kind = 'search', placeholder = 'جستجوی کالا، دسته یا فروشگاه') => `
  <form class="search-form" role="search" data-search="${kind}">
    <button aria-label="جستجو">${ic('search',20)}</button>
    <input type="search" name="q" aria-label="${placeholder}" placeholder="${placeholder}" autocomplete="off">
  </form>`;

const sectionHead = (title, href, action = 'مشاهده همه') => `
  <div class="sec-h"><h2>${title}</h2>${href ? `<a href="${href}">${action} ${ic('left',16)}</a>` : ''}</div>`;

const productImage = (p, eager = false) => `<img src="assets/${p.id}.webp" alt="" width="360" height="360" ${eager ? '' : 'loading="lazy"'}>`;
const installment = p => money(Math.ceil(p.p / 4));
function productCard(p, eager = false){
  return `<a class="prod" href="#/product/${p.id}">
    <div class="pimg">${productImage(p,eager)}${p.d ? `<span class="disc">${fa(p.d)}٪</span>` : ''}</div>
    <div class="prod-info">
      <small>${STORES[p.store].n}</small>
      <h3>${p.n}</h3>
      <div class="pp"><b>${money(p.p)}</b> <span>تومان</span></div>
      <div class="pi">${ic('card',15)} هر قسط ${installment(p)} تومان</div>
    </div>
  </a>`;
}

function categoryShortcuts(){
  return `<div class="shorts">${SHOP_CATEGORIES.map(key => `
    <a href="#/browse/${key}"><span style="--tile:${CD[key].c[0]};--tile-ink:${CD[key].c[1]}">${ic(CD[key].i,24)}</span>${CD[key].n}</a>
  `).join('')}<a href="#/categories"><span>${ic('grid',24)}</span>همه دسته‌ها</a></div>`;
}

function catalogPage(title, products, showSearch = false){
  return `<div class="page catalog-page">
    ${appbar(title,{back:true})}
    ${showSearch ? searchForm() : ''}
    ${products.length ? `<div class="pgrid">${products.map(p => productCard(p)).join('')}</div>` : `
      <div class="empty"><span class="ic">${ic('search',28)}</span><b>کالایی پیدا نشد</b>
      <a class="text-link" href="#/browse/all">دیدن همه کالاها ${ic('left',16)}</a></div>`}
  </div>`;
}

/* Pages */
const pages = {
  home(){
    return `<div class="page home">
      <header class="shop-head">
        <h1>خرید</h1>
        ${searchForm()}
        <a class="scan-btn" href="#/barcode" aria-label="پرداخت حضوری با بارکد">${ic('barcode',22)}<span>پرداخت حضوری</span></a>
      </header>

      <div class="shop-lead">
        <section class="campaign" aria-labelledby="campaign-title">
          <img src="assets/campaign-snapp-blue.webp" alt="" class="campaign-photo" fetchpriority="high">
          <div class="campaign-copy">
            <h2 id="campaign-title">الان بخر،<br>در ۴ قسط بپرداز</h2>
            <p>از فروشگاه‌های طرف قرارداد</p>
            <a href="#/browse/all">دیدن کالاها ${ic('left',18)}</a>
          </div>
        </section>

        <section class="home-wallet" aria-labelledby="home-wallet-title">
          <div class="wallet-heading"><span class="wallet-icon">${ic('wallet',23)}</span><h2 id="home-wallet-title">اعتبار قابل استفاده</h2></div>
          <div class="wallet-amount">${money(18500000)} <small>تومان</small></div>
          <div class="wallet-actions">
            <a href="#/credit">مدیریت اعتبار ${ic('left',16)}</a>
            <a href="#/orders">اقساط و سفارش‌ها ${ic('left',16)}</a>
          </div>
        </section>
      </div>

      <section class="shop-section shop-categories">
        ${sectionHead('دسته‌بندی‌ها', '#/categories')}
        ${categoryShortcuts()}
      </section>

      <section class="shop-section deals">
        ${sectionHead('پیشنهادهای ویژه', '#/browse/deals')}
        <div class="product-rail">${DEALS.map(p => productCard(p,true)).join('')}</div>
      </section>

      <section class="shop-section">
        ${sectionHead('فروشگاه‌های پرطرفدار', '#/categories', 'دسته‌بندی فروشگاه‌ها')}
        <div class="merchant-rail">${STORES.map((s,i) => `<a class="brand" href="#/merchant/${i}">${logo(s)}<span><b>${s.n}</b><small>${s.d}</small></span>${ic('left',16)}</a>`).join('')}</div>
      </section>

      <section class="shop-section">
        ${sectionHead('پیشنهاد برای شما', '#/browse/all')}
        <div class="pgrid">${CATALOG.slice(DEALS.length).map(p => productCard(p)).join('')}</div>
      </section>
    </div>`;
  },

  product(p){
    return `<div class="page product-page">
      ${appbar('جزئیات کالا',{back:true})}
      <div class="product-detail">
        <div class="pimg">${productImage(p,true)}</div>
        <section>
          <a class="text-link" href="#/merchant/${p.store}">${STORES[p.store].n} ${ic('left',16)}</a>
          <h2>${p.n}</h2>
          <div class="pp"><b>${money(p.p)}</b> <span>تومان</span></div>
          <div class="installment-detail">${ic('card',23)}<div><b>پرداخت در ۴ قسط</b><span>هر قسط ${installment(p)} تومان</span></div></div>
          <a class="btn" href="#/credit">مشاهده اعتبار من</a>
          <p class="muted">کالا، تصویر و قیمت برای نمایش در نسخهٔ دمو هستند.</p>
        </section>
      </div>
    </div>`;
  },

  categories(){
    const tabs=[['all','همه'],['online','آنلاین'],['store','حضوری'],['social','شبکه‌های اجتماعی']];
    const list=CATTREE[catTab]; if(catMain>=list.length) catMain=0;
    const cur=list[catMain];
    const categoryKey = Object.keys(CD).find(key => CD[key] === cur);
    return `<div class="page catpage">
      ${appbar('دسته‌بندی‌ها',{actions:`<a class="icon-btn" href="#/search" aria-label="جستجو">${ic('search')}</a>`})}
      <div class="ctabs">${tabs.map(t=>`<button class="${t[0]===catTab?'on':''}" data-ctab="${t[0]}" aria-pressed="${t[0]===catTab}">${t[1]}</button>`).join('')}</div>
      <div class="split">
        <aside class="mains">${list.map((m,i)=>`
          <button class="${i===catMain?'on':''}" data-cmain="${i}" aria-pressed="${i===catMain}"><span>${ic(m.i)}</span>${m.n}</button>`).join('')}</aside>
        <section class="subs">
          <a class="subs-h" href="#/browse/${categoryKey}"><b>${cur.n}</b><span>مشاهده همه ${ic('left',14)}</span></a>
          <div class="sgrid">${cur.s.map((x,i)=>`
            <a class="sub" href="#/browse/${categoryKey}/${encodeURIComponent(x)}"><span style="background:${cur.c[0]};color:${cur.c[1]}">${ic(cur.i)}</span>${x}</a>`).join('')}</div>
        </section>
      </div></div>`;
  },

  credit(){
    const CR=[
      {k:'monthly',n:'اعتبار ماهانه',ic:'cal',rem:6200000,tot:10000000,c:'#0067b7',sub:'تمدید در ۱۵ آذر',
       m:[['clock','اقساط ماه جاری'],['doc','صورتحساب ماهانه'],['plus','افزایش سقف ماهانه']]},
      {k:'payx',n:'اعتبار پرداخت در ۴ قسط',ic:'percent',rem:8300000,tot:12000000,c:'#6441bf',sub:'بدون کارمزد',
       m:[['clock','اقساط پیش رو'],['store','فروشگاه‌های مجاز'],['doc','تاریخچه خرید']]},
      {k:'wallet',n:'کیف پول',ic:'wallet',rem:4000000,tot:null,c:'#08745e',sub:'موجودی نقدی',
       m:[['plus','افزایش موجودی'],['card','برداشت به حساب'],['doc','تراکنش‌های کیف پول']]},
      {k:'card',n:'کارت اعتباری',ic:'card',rem:2100000,tot:8000000,c:'#a24319',sub:'کارت ‎•••• ۴۲۱۸',
       m:[['shield','رمز و امنیت کارت'],['pin','محل‌های پذیرش'],['doc','صورتحساب کارت']]},
    ];
    return `<div class="page credit-page">${appbar('اعتبار من',{actions:`<a class="icon-btn" href="${link('راهنمای اعتبار')}">${ic('help')}</a>`})}
      <div class="sec" style="margin-top:4px">
        <div class="cwrap-list">${CR.map(c=>`
          <div class="cwrap" style="--cc:${c.c}">
            <button class="ccard" data-toggle aria-expanded="false">
              <span class="cc-top"><span class="cc-ic">${ic(c.ic)}</span><span class="cc-n">${c.n}</span>
                <span class="cc-chev">${ic('left',18)}</span></span>
              <span class="cc-l">${c.tot?'مانده اعتبار':'موجودی'}</span>
              <span class="cc-a">${money(c.rem)}<small>تومان</small></span>
              ${c.tot?`<span class="bar"><i style="width:${Math.round(c.rem/c.tot*100)}%"></i></span>`:''}
              <span class="cc-s">${c.sub}${c.tot?` · از ${money(c.tot)}`:''}</span>
            </button>
            <div class="drawer"><div class="drawer-in"><div class="drawer-pad">
              ${c.m.map(x=>`<a class="d-item" href="${link(x[1])}"><span>${ic(x[0])}</span>${x[1]}<em>${ic('left',16)}</em></a>`).join('')}
            </div></div></div>
          </div>`).join('')}
        </div>
      </div>

      <div class="sec">
        ${item('cal','اقساط و سررسیدها','مشاهده و پرداخت اقساط در بخش سفارش‌ها','#/orders')}
      </div>

      <div class="sec"><div class="sec-h"><h2>مدیریت اعتبار</h2></div>
        <div class="card list">
          ${item('clock','اقساط پیش رو','۴ قسط در ۳۰ روز آینده',link('اقساط پیش رو'))}
          ${item('doc','تاریخچه تراکنش‌ها','',link('تاریخچه تراکنش‌ها'))}
          ${item('percent','کد تخفیف و هدیه','۲ کد فعال',link('کد تخفیف و هدیه'))}
          ${item('shield','بیمه و امنیت اعتبار','',link('امنیت اعتبار'))}
        </div>
      </div>
    </div>`;
  },

  orders(){ return ordersPage(); },

  profile(){
    return `<div class="page profile-page">${appbar('پروفایل')}
      <a class="card pf" href="${link('ویرایش پروفایل')}">
        <span class="avatar">م</span>
        <div class="t"><b>مهدی مجیدزاده</b><br><small>${fa('09123456789')}</small></div>${ic('left',18)}
      </a>
      <div class="sec">${sectionHead('حساب من')}<div class="card list">
        ${item('user','اطلاعات حساب','',link('اطلاعات حساب'))}
        ${item('card','کارت‌های بانکی','۲ کارت',link('کارت‌های بانکی'))}
        ${item('pin','آدرس‌های من','',link('آدرس‌های من'))}
        ${item('heart','علاقه‌مندی‌ها','',link('علاقه‌مندی‌ها'))}
        ${item('users','دعوت از دوستان','هدیه ۵۰ هزار تومانی',link('دعوت از دوستان'))}
      </div></div>
      <div class="sec">${sectionHead('تنظیمات و پشتیبانی')}<div class="card list">
        ${item('bell','اعلان‌ها','',link('اعلان‌ها'))}
        ${item('shield','امنیت و رمز عبور','',link('امنیت و رمز عبور'))}
        ${item('chat','پشتیبانی','',link('پشتیبانی'))}
        ${item('help','سوالات متداول','',link('سوالات متداول'))}
        ${item('info','درباره اسنپ‌پی','',link('درباره اسنپ‌پی'))}
      </div></div>
      <div class="sec"><div class="card list">
        <a class="item" href="${link('خروج از حساب')}"><span class="ic" style="background:#fdebea;color:var(--err)">${ic('logout')}</span><span class="t"><b style="color:var(--err)">خروج از حساب</b></span></a>
      </div></div>
      <div class="ver">اسنپ‌پی · نسخه ${fa('2.0.0')} (دمو)</div>
    </div>`;
  },

  barcode(){
    return `<div class="page bc-page">${appbar('پرداخت حضوری',{back:true})}
      <div class="bc-in">
        <h2>این بارکد را به صندوقدار نشان دهید</h2>
        <p>این نمونه برای نمایش فرایند پرداخت حضوری است و قابلیت اسکن ندارد.</p>
        <div class="bc-warn">${ic('info',22)}<span>توجه داشته باشید بارکد را به جز صندوقدار در اختیار شخص دیگری قرار ندهید.</span></div>
        <div class="bc-code"><svg id="bc-svg" aria-label="بارکد پرداخت"></svg><div class="bc-num" id="bc-num"></div></div>
        <div class="bc-timer"><i id="bc-pie"></i><span><b id="bc-left"></b> تا ایجاد بارکد جدید</span></div>
      </div></div>`;
  },

  empty(title){
    return `<div class="page">${appbar(title,{back:true})}
      <div class="empty"><div class="ic">${ic('sparkle')}</div><b>به‌زودی</b>
      <span>این صفحه در نسخهٔ دمو خالی است و در مراحل بعد تکمیل می‌شود.</span></div></div>`;
  },
};

/* Router */
const screen = document.getElementById('screen');
const tabbar = document.getElementById('tabbar');
const phone = document.getElementById('phone');
tabbar.innerHTML = TABS.map(t=>`<a class="tab" data-tab="${t.id}" href="#/${t.id}">${ic(t.icon)}<span>${t.label}</span></a>`).join('');

const normalizeSearch = (str) => str.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s\u200c\u200d-]+/g,'');
const decodePart = (str = '') => {
  try { return decodeURIComponent(str); }
  catch { return ''; }
};
let bcT;

function render(){
  const [route,part,detail] = (location.hash.replace(/^#\/?/,'') || 'home').split('/');
  const id = decodePart(part);
  const label = decodePart(detail);
  let tab = route;
  let markup;
  closeSheet(true);
  if(route === 'p'){
    markup = pages.empty(id);
  }else if(route === 'order'){
    tab = 'orders';
    markup = orderDetail(id);
  }else if(route === 'product'){
    tab = 'home';
    const product = CATALOG.find(p => p.id === id);
    markup = product ? pages.product(product) : pages.empty('کالا');
  }else if(route === 'browse'){
    tab = 'categories';
    const category = Object.hasOwn(CD,id) ? CD[id] : null;
    const products = id === 'deals' ? DEALS : CATALOG.filter(p => !category || (p.category === id && (!label || p.label === label)));
    const title = category ? (category.s.includes(label) ? label : category.n) : id === 'deals' ? 'پیشنهادهای ویژه' : 'همه کالاها';
    markup = catalogPage(title,products);
  }else if(route === 'merchant'){
    tab = 'home';
    const merchant = STORES[Number(id)];
    markup = merchant ? catalogPage(merchant.n,CATALOG.filter(p => p.store === Number(id))) : pages.empty('فروشگاه');
  }else if(route === 'search'){
    tab = 'home';
    const query = normalizeSearch(id);
    const products = CATALOG.filter(p => normalizeSearch([p.n,p.label,CD[p.category].n,STORES[p.store].n].join(' ')).includes(query));
    markup = catalogPage('جستجو',products,true);
  }else if(route === 'order-search'){
    tab = 'orders';
    const query = normalizeSearch(id);
    const result = ORDERS.filter(o => normalizeSearch(o.m + o.id).includes(query));
    markup = `<div class="page order-search">${appbar('جستجوی سفارش',{back:true})}
      ${searchForm('order-search','نام فروشگاه یا شماره سفارش')}
      <div class="order-grid">${result.map(orderCard).join('') || '<div class="empty"><b>سفارشی پیدا نشد</b></div>'}</div>
    </div>`;
  }else{
    tab = TABS.some(t => t.id === route) || route === 'barcode' ? route : 'home';
    markup = pages[tab]();
  }
  screen.innerHTML = markup;
  const input = screen.querySelector('.catalog-page input, .order-search input');
  if(input) input.value = id;
  tabbar.querySelectorAll('.tab').forEach(t => {
    const active = t.dataset.tab === tab;
    t.classList.toggle('active',active);
    if(active) t.setAttribute('aria-current','page');
    else t.removeAttribute('aria-current');
  });
  screen.scrollTop = 0;
  window.scrollTo(0,0);
  clearInterval(bcT);
  startBarcode();
}

const BC_TTL=180;
function newCode(){ return String(Math.floor(10000000+Math.random()*90000000)); }
/* Draws a Code 128-style pattern from the digits (visual only, not a scannable encoding) */
function drawBarcode(code){
  const W=['212222','222122','222221','121223','121322','131222','122213','122312','132212','221213'];
  let pat='211214';                        // start
  for(const d of code) pat+=W[+d];
  pat+='2331112';                          // stop
  let x=0,bars='';
  [...pat].forEach((w,i)=>{ w=+w; if(i%2===0) bars+=`<rect x="${x}" y="0" width="${w}" height="60"/>`; x+=w; });
  const svg=document.getElementById('bc-svg');
  svg.setAttribute('viewBox',`0 0 ${x} 60`); svg.setAttribute('preserveAspectRatio','none'); svg.innerHTML=bars;
  document.getElementById('bc-num').textContent=fa(code);
}
function startBarcode(){
  if(!document.getElementById('bc-svg')) return;
  let left=BC_TTL; drawBarcode(newCode());
  const tick=()=>{
    if(left<=0){ left=BC_TTL; drawBarcode(newCode()); }
    document.getElementById('bc-left').textContent=fa(`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`);
    document.getElementById('bc-pie').style.setProperty('--p',(left/BC_TTL*100)+'%');
    left--;
  };
  tick(); bcT=setInterval(tick,1000);
}
screen.addEventListener('submit',e=>{
  const form = e.target.closest('[data-search]');
  if(!form) return;
  e.preventDefault();
  const query = new FormData(form).get('q').trim();
  location.hash = `#/${form.dataset.search}/${encodeURIComponent(query)}`;
});
screen.addEventListener('click',e=>{
  if(e.target.closest('[data-back]')){
    if(routeDepth > 0) history.back();
    else location.hash = '#/home';
    return;
  }
  const t=e.target.closest('[data-toggle]');
  if(t){
    const w=t.parentElement, open=!w.classList.contains('open');
    screen.querySelectorAll('.cwrap.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});
    if(open){w.classList.add('open');t.setAttribute('aria-expanded','true')}
    return;
  }
  const ct=e.target.closest('[data-ctab]'), cm=e.target.closest('[data-cmain]');
  if(ct || cm){
    const scrollY = window.scrollY;
    if(ct){catTab=ct.dataset.ctab;catMain=0;}
    else catMain=+cm.dataset.cmain;
    render();
    window.scrollTo(0,scrollY);
    screen.querySelector(ct ? '.ctabs .on' : '.mains .on')?.focus({preventScroll:true});
  }
});
phone.addEventListener('click',ordersClick);
let routeDepth = history.state?.snappDepth ?? 0;
history.replaceState({snappDepth:routeDepth},'');
addEventListener('hashchange',()=>{
  routeDepth = history.state?.snappDepth ?? routeDepth + 1;
  history.replaceState({snappDepth:routeDepth},'');
  render();
});
render();
