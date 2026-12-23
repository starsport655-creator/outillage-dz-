// 1) البيانات: الولايات (بالترتيب الرسمي 1-69)
const W='أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة,أفلو,بريكة,القنطرة,بئر العاتر,العريشة,قصر الشلالة,عين وسارة,مسعد,قصر البخاري,بوسعادة,الأبيض سيدي الشيخ'.split(',');
// بيانات تجريبية: احذفها من لوحة الإدارة
const DEF={name:'outillage-dz',wa:'',info:'',color:'#1f2a33',accent:'#f5b301',ship:600,rates:{},communes:{},cats:['أدوات كهربائية','أدوات يدوية'],
banners:[{t:'عروض العتاد',s:'الدفع عند الاستلام'},{t:'التوصيل إلى ولايتك',s:'اطلب عبر واتساب'}],
products:[{id:1,name:'مثقاب (تجريبي)',cat:'أدوات كهربائية',price:9000,off:15,img:'',desc:'منتج تجريبي.'},{id:2,name:'طقم مفاتيح (تجريبي)',cat:'أدوات يدوية',price:3500,off:0,img:'',desc:'منتج تجريبي.'}]};
const $=s=>document.querySelector(s), page=document.body.dataset.page;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{alert('مساحة التخزين ممتلئة، استعمل صوراً أصغر أو روابط.');return false}};
const e=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const money=n=>Number(n).toLocaleString('fr-DZ')+' DZD';
const final=p=>Math.round(p.price*(100-p.off)/100);
const pic=p=>`<div class="pic">${p.img?`<img src="${e(p.img)}" alt="${e(p.name)}">`:'<span>🛠️</span>'}</div>`;
const price=p=>`<div>${p.off?`<del>${money(p.price)}</del> <b class="off">-${+p.off}%</b><br>`:''}<span class="price">${money(final(p))}</span></div>`;
let D,cart=get('odz_cart',{}),cat='',q='';

// 2) المتجر
function card(p){const u=`product.html?id=${p.id}`;return `<article class="card"><a class="shot" href="${u}">${pic(p)}${p.off?`<span class="badge">-${+p.off}%</span>`:''}</a><small>${e(p.cat)}</small><h3><a href="${u}">${e(p.name)}</a></h3><div class="pr"><b class="price">${money(final(p))}</b>${p.off?`<del>${money(p.price)}</del>`:''}</div><div class="acts"><button data-add="${p.id}">أضف إلى السلة</button><a class="more" href="${u}">التفاصيل</a></div></article>`}
function grid(){$('#grid').innerHTML=D.products.filter(p=>(!cat||p.cat===cat)&&p.name.toLowerCase().includes(q)).map(card).join('')||'<p>لا توجد منتجات مطابقة.</p>'}
function home(){
 $('#app').innerHTML=`<section class="hero" id="hero"></section><nav class="cats">${['',...D.cats].map(c=>`<button class="${c?'':'on'}" data-cat="${e(c)}">${e(c||'الكل')}</button>`).join('')}</nav><div class="grid" id="grid"></div>`;
 let i=0;const slide=()=>{const h=$('#hero');if(!D.banners.length)return h.remove();const b=D.banners[i%D.banners.length],p=D.products[i++%D.products.length],own=b.img&&!b.img.startsWith('data:image/svg');
 h.className='hero'+(own?' own':'');h.style.backgroundImage=own?`linear-gradient(to left,#000b,#0002),url("${b.img}")`:'';
 h.innerHTML=`<div class="copy"><h1>${e(b.t)}</h1><p>${e(b.s)}</p><a class="btn" href="#grid">تسوّق الآن</a></div>`+(!own&&p?`<a class="feat" href="product.html?id=${p.id}">${pic(p)}<b>${money(final(p))}</b></a>`:'')};
 slide();setInterval(slide,5000);grid()}
function product(){const p=D.products.find(x=>x.id==new URLSearchParams(location.search).get('id'));
 $('#app').innerHTML=p?`<div class="two box">${pic(p)}<div><h1>${e(p.name)}</h1><p>${e(p.cat)}</p>${price(p)}<p>${e(p.desc)}</p><button data-add="${p.id}">أضف إلى السلة</button> <a href="index.html">العودة للمتجر</a></div></div>`:'<p>المنتج غير موجود. <a href="index.html">العودة للمتجر</a></p>'}

// 3) السلة والطلب
const items=()=>Object.entries(cart).map(([id,n])=>({p:D.products.find(x=>x.id==id),n})).filter(x=>x.p);
const sub=()=>items().reduce((s,x)=>s+final(x.p)*x.n,0);
const ship=()=>{const w=$('#wil').value;return w?+(D.rates[w]??D.ship):0};
function count(){$('#count').textContent=items().reduce((s,x)=>s+x.n,0)}
function drawCart(){
 $('#lines').innerHTML=items().map(({p,n})=>`<div class="row"><span>${e(p.name)}</span><span><button type="button" data-q="${p.id},1">+</button> ${n} <button type="button" data-q="${p.id},-1">−</button> <button type="button" data-del="${p.id}">حذف</button></span><b>${money(final(p)*n)}</b></div>`).join('')||'<p>السلة فارغة.</p>';
 $('#sum').innerHTML=`المنتجات: ${money(sub())}<br>التوصيل: ${$('#wil').value?money(ship()):'اختر الولاية'}<br><b class="price">المجموع: ${money(sub()+ship())}</b>`;count()}
function setQty(id,n){n>0?cart[id]=n:delete cart[id];put('odz_cart',cart);drawCart()}
function shop(){
 document.body.insertAdjacentHTML('beforeend',`<dialog id="cart"><button type="button" id="close">إغلاق</button><h2>سلة المشتريات</h2><div id="lines"></div><form id="order">
<input name="name" placeholder="الاسم واللقب" required><input name="phone" type="tel" placeholder="رقم الهاتف 0XXXXXXXXX" pattern="0[0-9]{8,9}" required>
<select name="wil" id="wil" required><option value="">الولاية</option>${W.map((w,i)=>`<option value="${i+1}">${i+1} - ${w}</option>`).join('')}</select>
<input name="com" list="coms" placeholder="البلدية" required><datalist id="coms"></datalist><input name="addr" placeholder="العنوان" required><textarea name="note" placeholder="ملاحظات"></textarea>
<p id="sum"></p><label><input type="checkbox" required> أؤكد الطلبية، والدفع عند الاستلام</label><br><button>إرسال الطلب عبر واتساب</button></form></dialog>`);
 $('#open').onclick=()=>{drawCart();$('#cart').showModal()};$('#close').onclick=()=>$('#cart').close();
 $('#wil').onchange=ev=>{$('#coms').innerHTML=(D.communes[ev.target.value]||'').split(/[,،]/).map(c=>`<option value="${e(c.trim())}">`).join('');drawCart()};
 $('#order').onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));
  if(!items().length)return alert('السلة فارغة');if(!D.wa)return alert('لم يُضبط رقم واتساب المتجر بعد.');
  const text=[`طلب جديد من ${D.name}`,`الاسم: ${f.name}`,`الهاتف: ${f.phone}`,`الولاية: ${f.wil} - ${W[f.wil-1]}`,`البلدية: ${f.com}`,`العنوان: ${f.addr}`,`ملاحظات: ${f.note||'-'}`,'',...items().map(({p,n})=>`• ${p.name} × ${n} = ${money(final(p)*n)}`),`التوصيل: ${money(ship())}`,`المجموع: ${money(sub()+ship())}`].join('\n');
  put('odz_orders',[{date:new Date().toLocaleString('fr-DZ'),text},...get('odz_orders',[])]);
  window.open(`https://wa.me/${D.wa.replace(/\D/g,'').replace(/^0/,'213')}?text=${encodeURIComponent(text)}`,'_blank');
  cart={};put('odz_cart',cart);ev.target.reset();drawCart();alert('أكمل بالضغط على «إرسال» داخل واتساب.')};
 count()}

// 4) لوحة الإدارة
const img=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{if(f.type==='image/gif')return ok(r.result);const i=new Image();i.onload=()=>{const k=Math.min(1,800/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/webp',.75))};i.onerror=no;i.src=r.result};r.readAsDataURL(f)});
const save=()=>{if(put('odz_data',D))admin()};
const sec=(t,h,id)=>`<details class="box" id="${id}"><summary>${t}</summary>${h}</details>`;
const file='<input type="file" name="file" accept="image/*">';
function admin(){
 const pass=get('odz_pass','admin123');
 if(sessionStorage.odz!=='1'){$('#app').innerHTML='<form class="box" id="login"><input type="password" placeholder="كلمة المرور" required><button>دخول</button></form>';
  $('#login').onsubmit=v=>{v.preventDefault();if(v.target[0].value===pass){sessionStorage.odz='1';admin()}else alert('كلمة المرور خاطئة')};return}
 const open=[...document.querySelectorAll('details[open]')].map(d=>d.id);
 $('#app').innerHTML=sec('المنتجات',`<form id="pf"><input type="hidden" name="id"><input name="name" placeholder="اسم المنتج" required><select name="cat">${D.cats.map(c=>`<option>${e(c)}</option>`).join('')}</select><input name="price" type="number" min="0" placeholder="السعر الأصلي" required><input name="off" type="number" min="0" max="99" placeholder="نسبة التخفيض %"><textarea name="desc" placeholder="الوصف"></textarea><input name="img" placeholder="رابط الصورة أو ارفع ملفاً">${file}<button>حفظ المنتج</button></form>`+D.products.map(p=>`<div class="row"><span>${e(p.name)} — ${money(final(p))}</span><span><button data-edit="${p.id}">تعديل</button> <button data-rm="${p.id}">حذف</button></span></div>`).join(''),'s1')
 +sec('البانر',`<form id="bf"><input name="t" placeholder="العنوان" required><input name="s" placeholder="النص">${file}<button>إضافة بانر</button></form>`+D.banners.map((b,i)=>`<div class="row">${e(b.t)} <button data-rmb="${i}">حذف</button></div>`).join(''),'s2')
 +sec('المظهر والتصنيفات والإعدادات',`<form id="sf">اسم المتجر (الشعار)<input name="name" value="${e(D.name)}" required>رقم واتساب<input name="wa" value="${e(D.wa)}" placeholder="213XXXXXXXXX">معلوماتي<textarea name="info">${e(D.info)}</textarea>اللون الأساسي <input type="color" name="color" value="${e(D.color)}"> لون الأزرار <input type="color" name="accent" value="${e(D.accent)}"><br>التصنيفات (سطر لكل تصنيف)<textarea name="cats">${e(D.cats.join('\n'))}</textarea>كلمة مرور جديدة<input type="password" name="pass"><button>حفظ الإعدادات</button></form>`,'s3')
 +sec('التوصيل والبلديات',`<form id="df">السعر الافتراضي<input name="ship" type="number" min="0" value="${D.ship}">${W.map((w,i)=>`<div class="row"><b>${i+1} - ${w}</b><input type="number" min="0" name="r${i+1}" value="${D.rates[i+1]??''}" placeholder="سعر التوصيل"><input name="c${i+1}" value="${e(D.communes[i+1]||'')}" placeholder="البلديات، مفصولة بفواصل"></div>`).join('')}<button>حفظ التوصيل</button></form>`,'s4')
 +sec('الطلبات (هذا المتصفح فقط)',get('odz_orders',[]).map(o=>`<pre class="row">${e(o.date+'\n'+o.text)}</pre>`).join('')||'<p>لا توجد طلبات.</p>','s5')
 +'<div class="box"><button id="exp">تصدير data.json للنشر</button> استيراد: <input type="file" id="imp" accept=".json"></div>';
 open.forEach(id=>$('#'+id).open=true);
 const on=(id,fn)=>$(id).onsubmit=async v=>{v.preventDefault();await fn(Object.fromEntries(new FormData(v.target)));save()};
 on('#pf',async f=>{const p={id:+f.id||Date.now(),name:f.name,cat:f.cat,price:+f.price,off:Math.min(99,Math.max(0,+f.off)),desc:f.desc,img:f.file.size?await img(f.file):f.img};const i=D.products.findIndex(x=>x.id===p.id);i<0?D.products.push(p):D.products[i]=p});
 on('#bf',async f=>D.banners.push({t:f.t,s:f.s,img:f.file.size?await img(f.file):''}));
 on('#sf',f=>{if(f.pass)put('odz_pass',f.pass);Object.assign(D,{name:f.name,wa:f.wa,info:f.info,color:f.color,accent:f.accent,cats:f.cats.split('\n').map(s=>s.trim()).filter(Boolean)});theme()});
 on('#df',f=>{D.ship=+f.ship;W.forEach((_,i)=>{const n=i+1;f['r'+n]===''?delete D.rates[n]:D.rates[n]=+f['r'+n];D.communes[n]=f['c'+n]})});
 $('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='data.json';a.click()};
 $('#imp').onchange=async v=>{try{const x=JSON.parse(await v.target.files[0].text());if(!Array.isArray(x.products))throw 0;D={...DEF,...x};save();theme()}catch{alert('ملف غير صالح')}}}

// 5) التشغيل
document.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.add){setQty(d.add,(cart[d.add]||0)+1);b.textContent='أُضيف ✓'}
 if(d.q){const[id,s]=d.q.split(',');setQty(id,cart[id]+ +s)}
 if(d.del)setQty(d.del,0);
 if('cat'in d){cat=d.cat;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));grid()}
 if(d.edit){const p=D.products.find(x=>x.id==d.edit),f=$('#pf');for(const k of ['id','name','cat','price','off','desc','img'])f.elements[k].value=p[k];f.scrollIntoView()}
 if(d.rm&&confirm('حذف المنتج؟')){D.products=D.products.filter(p=>p.id!=d.rm);save()}
 if(d.rmb){D.banners.splice(d.rmb,1);save()}});
function theme(){const s=document.documentElement.style;s.setProperty('--c',D.color);s.setProperty('--a',D.accent);document.title=D.name;
 $('#top').innerHTML=`<a class="logo" href="index.html">${e(D.name)}</a>`+(page==='home'?'<input id="search" type="search" placeholder="ابحث عن منتج">':'<span style="flex:1"></span>')+(page==='admin'?'<a href="index.html">المتجر</a>':'<button id="open">السلة (<span id="count">0</span>)</button>');
 $('#foot').innerHTML=`<p style="white-space:pre-line">${e(D.info)}</p>© ${e(D.name)}`;
 if($('#search'))$('#search').oninput=v=>{q=v.target.value.trim().toLowerCase();grid()}}
(async()=>{let pub={};try{const r=await fetch('data.json',{cache:'no-store'});if(r.ok)pub=await r.json()}catch{}
 D={...DEF,...pub,...(page==='admin'?get('odz_data',{}):{})};theme();
 if(page==='admin')admin();else{page==='home'?home():product();shop()}})();
