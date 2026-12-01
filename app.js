/* Dev Environment: i18n + interactions */
const SITE = { freelanceSiteUrl: '' }; // fill after the freelance site is deployed

const SKILLS = [
  { g:{en:'languages',ar:'اللغات'}, items:[['JavaScript (ES6+)','d'],['TypeScript','d'],['HTML5','d'],['CSS3 / SCSS','d'],['C++','w'],['Python','w'],['PHP','w']] },
  { g:{en:'frontend',ar:'الواجهة (Frontend)'}, items:[['React','d'],['Next.js (App Router)','d'],['Tailwind CSS','d'],['shadcn/ui + Radix','d'],['Framer Motion','d'],['TanStack Query','d'],['React Hook Form + Zod','d'],['Redux','w'],['Vite','d'],['Responsive & RTL','d'],['SEO','w'],['Performance','w']] },
  { g:{en:'backend_apis',ar:'الباك إند والـ APIs'}, items:[['Node.js','d'],['Express 5','d'],['NestJS','w'],['REST API design','d'],['GraphQL','n'],['Socket.IO / WebSockets','w'],['JWT authentication','d'],['OAuth (Google)','d'],['NextAuth','d'],['Rate limiting','d'],['Email OTP','d'],['Layered architecture','d'],['Laravel','w']] },
  { g:{en:'databases',ar:'قواعد البيانات'}, items:[['PostgreSQL','n'],['MongoDB + Mongoose','d'],['Redis (ioredis)','w'],['MySQL','w'],['Sequelize','w']] },
  { g:{en:'orm_testing_devops',ar:'ORM واختبارات وDevOps'}, items:[['Prisma','w'],['TypeORM','w'],['Jest','w'],['Docker (basics)','w'],['CI/CD (basics)','w'],['Swagger / OpenAPI','w']] },
  { g:{en:'tools_cloud',ar:'أدوات وخدمات سحابية'}, items:[['Git & GitHub','d'],['Vercel','d'],['AWS (S3)','w'],['Postman','d'],['Chrome DevTools','d'],['Figma','w'],['Stripe','w']] },
  { g:{en:'ai_assisted',ar:'الشغل بأدوات الـ AI'}, items:[['AI coding tools','d'],['Prompting for code','d'],['Reviewing AI output','d']] },
];

const PROJECTS = [
  { file:'freshcart.tsx', img:'img/freshcart.webp', live:'https://e-commerce-jet-phi.vercel.app', code:'https://github.com/Mtwlii/E-Commerce',
    stack:['Next.js 15','TypeScript','Tailwind','NextAuth'],
    en:{ name:'FreshCart', kind:'E-commerce store', problem:'A complete store with products, cart and login, not just a showcase page.', built:'SSR product pages on the Next.js App Router, NextAuth login with protected routes, cart, wishlist and order history.', result:'Live, with the code on GitHub.' },
    ar:{ name:'FreshCart', kind:'متجر إلكتروني', problem:'متجر إلكتروني كامل: منتجات وسلة مشتريات وتسجيل دخول وطلبات.', built:'صفحات المنتجات بتتحمل من السيرفر (SSR) على Next.js، وتسجيل الدخول بـ NextAuth مع صفحات محمية، وفيه سلة ومفضلة وسجل الطلبات.', result:'شغال، والكود على GitHub.' } },
  { file:'socialhub.tsx', img:'img/socialhub.webp', live:'https://socialhub-blond-delta.vercel.app', code:'https://github.com/Mtwlii/social-app',
    stack:['React 19','Vite','TanStack Query','Zod','Framer Motion'],
    en:{ name:'SocialHub', kind:'Social web app', problem:'A real posts app with image upload and interaction, not a static design.', built:'Posts with image upload, follows, bookmarks and profiles. TanStack Query caching, Zod-validated forms, dark mode.', result:'Live, with the code on GitHub.' },
    ar:{ name:'SocialHub', kind:'تطبيق سوشيال', problem:'تطبيق بوستات، المستخدم يرفع فيه صور ويتفاعل مع غيره.', built:'بوستات بصور، ومتابعة، وحفظ للبوستات، وصفحات شخصية. استخدمت TanStack Query للتخزين المؤقت وZod للتحقق من الفورم، وفيه وضع ليلي.', result:'شغال، والكود على GitHub.' } },
  { file:'evo-menu.js', img:'img/evo.webp', live:'https://evo-caffe-menu.vercel.app', code:'https://github.com/Mtwlii/EVO-Caffe-Menu',
    stack:['JavaScript','RTL / Arabic','Bilingual','Vercel'],
    en:{ name:'EVO Café menu', kind:'Client site · own café', problem:'A café in Mit Ghamr needed a fast QR menu in Arabic and English that works well on phones.', built:'A bilingual digital menu with full RTL support and a fast mobile experience.', result:'Live and used by the café’s customers now.' },
    ar:{ name:'منيو EVO Café', kind:'موقع لكافيه حقيقي', problem:'كافيه في ميت غمر كان محتاج منيو يتفتح بسرعة من QR، بالعربي والإنجليزي، ويظبط على الموبايل.', built:'منيو إلكتروني باللغتين، والعربي فيه بيظهر صح من اليمين لليسار، وبيفتح بسرعة على الموبايل.', result:'شغال، وزباين الكافيه بيستخدموه.' } },
  { file:'pharmacy.tsx', img:'img/pharmacy.webp', live:'https://dr-mostafa-matter-pharmacy.vercel.app', code:'',
    stack:['React','Vite','Bilingual AR/EN','WhatsApp ordering'],
    en:{ name:'Dr. Mostafa Matter Pharmacy', kind:'Client site · local pharmacy', problem:'A pharmacy in Mit Ghamr needed a simple site showing its services and letting customers order easily.', built:'A bilingual site: pharmacy sections, a free-services list, prescription-by-WhatsApp flow, FAQ, opening hours and a map.', result:'Live and used by the pharmacy’s customers.' },
    ar:{ name:'صيدلية د/ مصطفى مطر', kind:'موقع لصيدلية حقيقية', problem:'صيدلية في ميت غمر محتاجة موقع بسيط يعرض خدماتها ويسهّل على الزباين الطلب.', built:'موقع بالعربي والإنجليزي فيه أقسام الصيدلية والخدمات المجانية، وإرسال الروشتة على واتساب، وأسئلة شائعة ومواعيد العمل وخريطة.', result:'شغال، وزباين الصيدلية بيستخدموه.' } },
  { file:'ngl-api.ts', img:'', live:'', code:'https://github.com/Mtwlii/ngl-app',
    stack:['Node.js','Express 5','MongoDB','Redis','Zod','JWT'],
    en:{ name:'NGL API', kind:'Backend REST API', problem:'An anonymous-messaging backend that handles real use and stays organized.', built:'Clear layers (routes, controllers, services, repositories), email OTP, Google sign-in, rate limiting, Redis caching.', result:'Code on GitHub with a full README.' },
    ar:{ name:'NGL API', kind:'API للباك إند', problem:'الباك إند لتطبيق رسائل مجهولة.', built:'الكود مقسّم لطبقات (routes وcontrollers وservices وrepositories)، وتفعيل الإيميل بكود OTP، وتسجيل الدخول بجوجل، وحد لعدد الطلبات (rate limiting)، وتخزين مؤقت بـ Redis.', result:'الكود على GitHub ومعاه README بيشرحه.' } },
];

const T = {
en:{
  title:'Metwaly Mohamed | Full-Stack Developer',
  desc:'Full-stack developer with more than 2 years of experience. React, Next.js, Node.js, PostgreSQL, GraphQL. CV and projects.',
  tabs:[['hero.tsx','hero'],['skills.json','skills'],['projects.ts','projects'],['experience.md','experience'],['contact.json','contact']],
  langBtn:'عربي', cvBtn:'Download CV',
  heroComment:'// Full-Stack Developer · Cairo, Egypt · open to remote',
  meLines:[['const',' me = {'],['  role:',' "Full-Stack Developer",'],['  stack:',' ["React", "Next.js", "Node.js", "PostgreSQL", "GraphQL"],'],['  openTo:',' ["remote", "on-site"],'],['};','']],
  h1a:'I build', h1b:'full-stack web apps', h1c:'with React and Node.js.',
  lead:'I have been building front ends and APIs for more than 2 years, with React, Next.js, Node.js, PostgreSQL and GraphQL. I use AI coding tools every day and I review all the code I ship.',
  cta1:'Download CV', cta2:'View projects →',
  tips:['● PostgreSQL · GraphQL: using now','git commit -m "ship it"','Next.js · React · TypeScript'],
  skH:'skills.json', skNote:'how well I know each one',
  lvD:'daily use', lvW:'working knowledge', lvN:'currently using',
  prjH:'projects.ts', prjNote:'5 projects, each with a live link or code',
  lProblem:'problem', lBuilt:'what I built', lResult:'result',
  liveBtn:'live ↗', codeBtn:'code ↗',
  expH:'experience.md', expNote:'rendered from git history',
  eduH:'education.md',
  term1:[['$',' git log --oneline --career'],
        ['a91f2c',' 2026',' Frontend trainee @ Elevate: React & Next.js (about 3 months)'],
        ['7be03d',' 2026',' Online instructor: C++, Python & CS fundamentals'],
        ['c4410a',' 2023',' Started freelancing: sites, stores, APIs']],
  term2:[['$',' cat education.md'],
        ['##',' B.Com, Faculty of Commerce, Mansoura University (2019-2023)'],
        ['##',' Frontend Track (React, Next.js, TypeScript), Route Academy (2023-2024)'],
        ['##',' Backend Track, Route Academy (in progress)']],
  aiH:'working-with-ai.md',
  aiBody:'I use AI coding tools every day for boilerplate, debugging, refactoring, and drafting tests and docs. I read everything before it ships. It saves me time, but I still have to understand the code.',
  aiPoints:['Break a task into prompts that give usable code','Review, test and rewrite what the tool gives me','Learn new tools (GraphQL, PostgreSQL, AWS) while building real projects'],
  cH:'contact.json', cNote:'replies within a day',
  cSideH:'Open to full-time roles and freelance projects.',
  cSideP:'Remote or on-site. WhatsApp or email is fastest, and I reply the same day.',
  cvEn:'CV · English (PDF)', cvAr:'CV · Arabic (PDF)',
  cross:'here for a business website? →', crossA:'freelance version',
  status:['main*','✓ 0 errors','✓ 0 warnings','Prettier ✓','UTF-8'],
},
ar:{
  title:'متولي محمد | مطور فل ستاك',
  desc:'مطور فل ستاك، خبرة أكتر من سنتين. بشتغل بـ React وNext.js وNode.js وPostgreSQL وGraphQL. السيرة الذاتية والمشاريع.',
  tabs:[['hero.tsx','hero'],['skills.json','skills'],['projects.ts','projects'],['experience.md','experience'],['contact.json','contact']],
  langBtn:'EN', cvBtn:'نزّل الـ CV',
  heroComment:'// مطور فل ستاك · القاهرة، مصر · متاح للشغل عن بعد',
  meLines:[['const',' me = {'],['  role:',' "Full-Stack Developer",'],['  stack:',' ["React", "Next.js", "Node.js", "PostgreSQL", "GraphQL"],'],['  openTo:',' ["remote", "on-site"],'],['};','']],
  h1a:'بابني', h1b:'تطبيقات ويب فل ستاك', h1c:'بـ React وNode.js',
  lead:'بابني واجهات وAPIs من أكتر من سنتين، بـ React وNext.js وNode.js وPostgreSQL وGraphQL. بستخدم أدوات الـ AI في الكود كل يوم، وبراجع كل الكود اللي بنزله.',
  cta1:'نزّل السيرة الذاتية', cta2:'شوف المشاريع ←',
  tips:['● PostgreSQL · GraphQL: بستخدمهم حالياً','git commit -m "ship it"','Next.js · React · TypeScript'],
  skH:'skills.json', skNote:'مستوى معرفتي بكل واحدة',
  lvD:'بستخدمه كل يوم', lvW:'معرفة عملية', lvN:'بستخدمه حالياً',
  prjH:'projects.ts', prjNote:'5 مشاريع، كل واحد ليه لينك لايف أو الكود',
  lProblem:'المطلوب', lBuilt:'اللي عملته', lResult:'النتيجة',
  liveBtn:'الموقع ↗', codeBtn:'الكود ↗',
  expH:'experience.md', expNote:'من تاريخ الـ git بتاعي',
  eduH:'education.md',
  term1:[['$',' git log --oneline --career'],
        ['a91f2c',' 2026',' متدرب Frontend في Elevate: React وNext.js (حوالي 3 شهور)'],
        ['7be03d',' 2026',' بشرح أونلاين: C++ وPython وأساسيات علوم الحاسب'],
        ['c4410a',' 2023',' بدأت فريلانس: مواقع ومتاجر وAPIs']],
  term2:[['$',' cat education.md'],
        ['##',' بكالوريوس تجارة، جامعة المنصورة (2019-2023)'],
        ['##',' مسار Frontend (React وNext.js وTypeScript)، Route Academy ‏(2023-2024)'],
        ['##',' مسار Backend، Route Academy (لسه بدرسه)']],
  aiH:'working-with-ai.md',
  aiBody:'بستخدم أدوات الـ AI في الكود كل يوم: للأساسيات والـ debugging والـ refactoring وكتابة الاختبارات والتوثيق. بقرا كل حاجة قبل ما تنزل. بتوفرلي وقت، بس لازم أفهم الكود بنفسي.',
  aiPoints:['بقسّم المهمة لطلبات (prompts) تطلعلي كود أقدر أستخدمه','براجع وأجرّب وأعدّل اللي الأداة بتكتبه','بتعلم بيها أدوات جديدة (GraphQL وPostgreSQL وAWS) وأنا شغال على مشاريع حقيقية'],
  cH:'contact.json', cNote:'برد في نفس اليوم',
  cSideH:'متاح لوظيفة فول تايم أو مشاريع فريلانس.',
  cSideP:'ريموت أو في الموقع. واتساب أو إيميل أسرع، وبرد في نفس اليوم.',
  cvEn:'السيرة الذاتية بالإنجليزي (PDF)', cvAr:'السيرة الذاتية بالعربي (PDF)',
  cross:'جاي عشان موقع لبيزنس؟ ←', crossA:'نسخة الفريلانس',
  status:['main*','✓ 0 errors','✓ 0 warnings','Prettier ✓','UTF-8'],
}};

const LATIN=/[A-Za-z\u00C0-\u017F][A-Za-z0-9+.#\/\-\u00C0-\u017F]*(?: [A-Za-z0-9+.#\u00C0-\u017F]+)*/g;
const iso=s=>s.replace(LATIN,m=>'⁦'+m+'⁩');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang='en';
try{ lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('js-lang') || 'en'; }catch(e){}
if(!T[lang]) lang='en';

const SECTIONS=['hero','skills','projects','experience','contact'];

function apply(){
  const t=T[lang], ar=lang==='ar'; const ME=ar?'متولي':'metwaly';
  document.documentElement.lang=lang; document.documentElement.dir=ar?'rtl':'ltr';
  document.title=t.title;
  $('meta[name=description]').setAttribute('content',t.desc);
  const fix=s=>ar?iso(s):s;
  $('#tabs').innerHTML=t.tabs.map(([f,id],i)=>`<a href="#${id}" data-sec="${id}" class="${i===0?'a':''}">${f}</a>`).join('');
  $$('.me').forEach(e=>e.textContent=ME);
  $$('.mk').forEach(e=>e.textContent=ar?'م':'M');
  { const L=ar?'م':'M'; const f=document.getElementById('fav'); if(f) f.href="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='#2DD4BF'/><text x='50' y='72' font-size='60' font-weight='800' text-anchor='middle' fill='#04201C' font-family='Arial,Tahoma,sans-serif'>${L}</text></svg>`); }
  $('#langbtn').textContent=t.langBtn;
  $('#cvtop').textContent=t.cvBtn;
  $('#side').innerHTML=`<b>EXPLORER</b><br>▾ ${ME}/<br>`+
    t.tabs.map(([f,id])=>`<a href="#${id}" data-sec="${id}" class="ind">${f}</a>`).join('')+
    `<a href="cv/Metwaly-Mohamed-CV-job-EN.pdf" class="ind">resume.pdf</a><a href="img/avatar.png" class="ind" target="_blank" rel="noopener">avatar.png</a>`;
  $('#heroComment').textContent=t.heroComment;
  $('#meBlock').innerHTML=t.meLines.map((l,i)=>{
    const kw=l[0].trim(),rest=l[1]||'';
    let html;
    if(kw==='const'||kw==='};') html=kw==='const'?`<span class=k>const</span> <span class=b>${rest.trim()}</span>`:`<span class=k>};</span>`;
    else html=`<span class=b>${kw}</span> <span class=s>${rest.trim()}</span>`;
    return `<div><span class=ln>${i+2}</span>${html}</div>`;
  }).join('');
  $('#h1').innerHTML=`${fix(t.h1a)}<br><span>${fix(t.h1b)}</span> ${fix(t.h1c)}`;
  $('#lead').textContent=t.lead;
  $('#cta1 .tx').textContent=t.cta1; $('#cta2').textContent=t.cta2;
  ['t1','t2','t3'].forEach((id,i)=>{ $('#'+id).innerHTML=fix(t.tips[i]).replace(/^●/,'<span class=dot>●</span>'); });
  $('#sk-h').innerHTML=`<span class=fh-ic>🗎</span><h2>${ME} / <b>${t.skH}</b> <span class=crumb>// ${fix(t.skNote)}</span></h2>`;
  $('#skgrid').innerHTML=SKILLS.map(g=>`<div class="sk rv"><h3>${ar?fix(g.g.ar):g.g.en}</h3><div class=chips>${g.items.map(([n,l])=>`<span class="chip ${l}" dir=ltr>${n}</span>`).join('')}</div></div>`).join('');
  $('#legend').innerHTML=`<span><i style="background:var(--teal)"></i>${t.lvD}</span><span><i style="background:var(--amber)"></i>${t.lvN}</span><span><i style="border:1px solid var(--line2)"></i>${t.lvW}</span>`;
  $('#prj-h').innerHTML=`<span class=fh-ic>🗎</span><h2>${ME} / <b>${t.prjH}</b> <span class=crumb>// ${fix(t.prjNote)}</span></h2>`;
  $('#prjs').innerHTML=PROJECTS.map(p=>{
    const c=p[lang];
    const img=p.img?`<div class=prj-img><img src="${p.img}" alt="${c.name}" loading=lazy></div>`
      :`<div class="prj-img codeonly" dir=ltr><span class=c>// no live site, REST API</span><br><span class=k>export const</span> <span class=b>api</span> = <span class=n>express</span>()<br>&nbsp;&nbsp;.<span class=n>use</span>(<span class=s>auth</span>, <span class=s>rateLimit</span>)<br>&nbsp;&nbsp;.<span class=n>listen</span>(<span class=y>3000</span>)</div>`;
    const links=`${p.live?`<a class=live href="${p.live}" target=_blank rel=noopener>${t.liveBtn}</a>`:''}${p.code?`<a href="${p.code}" target=_blank rel=noopener>${t.codeBtn}</a>`:''}`;
    return `<article class="prj rv"><div class=prj-tab dir=ltr><span class=y>◆</span> projects / ${p.file} <span class=x>✕</span></div>
      <div class=prj-body><div class=prj-info><h3>${fix(c.name)}</h3><div class=prj-kind dir=ltr>${c.kind}</div>
      <dl><dt>${t.lProblem}</dt><dd>${fix(c.problem)}</dd><dt>${t.lBuilt}</dt><dd>${fix(c.built)}</dd><dt>${t.lResult}</dt><dd>${fix(c.result)}</dd></dl>
      <div class=chips>${p.stack.map(s=>`<span class=chip dir=ltr>${s}</span>`).join('')}</div>
      <div class=prj-links dir=ltr>${links}</div></div>${img}</div></article>`;
  }).join('');
  $('#exp-h').innerHTML=`<span class=fh-ic>🗎</span><h2>${ME} / <b>${t.expH}</b> <span class=crumb>// ${fix(t.expNote)}</span></h2>`;
  renderTerm('#term1',t.term1);
  renderTerm('#term2',t.term2);
  $('#ai-h').innerHTML=`<span class=fh-ic>🗎</span><h2>${ME} / <b>${t.aiH}</b></h2>`;
  $('#aiBody').innerHTML=`<span class=cm>/**</span><br>${fix(t.aiBody)}<ul>${t.aiPoints.map(p=>`<li>${fix(p)}</li>`).join('')}</ul><span class=cm>*/</span>`;
  $('#c-h2').innerHTML=`<span class=fh-ic>🗎</span><h2>${ME} / <b>${t.cH}</b> <span class=crumb>// ${fix(t.cNote)}</span></h2>`;
  $('#cjson').innerHTML=[
    `{`,
    `  <span class=b>"email"</span>: <a href="mailto:metwlii.dev@gmail.com">"metwlii.dev@gmail.com"</a>,`,
    `  <span class=b>"phone"</span>: <a href="tel:+201008533066">"+20 1008533066"</a>,`,
    `  <span class=b>"whatsapp"</span>: <a href="https://wa.me/201008533066" target=_blank rel=noopener>"wa.me/201008533066"</a>,`,
    `  <span class=b>"github"</span>: <a href="https://github.com/Mtwlii" target=_blank rel=noopener>"github.com/Mtwlii"</a>,`,
    `  <span class=b>"linkedin"</span>: <a href="https://linkedin.com/in/mtwlii" target=_blank rel=noopener>"linkedin.com/in/mtwlii"</a>`,
    `}`].join('<br>');
  $('#cside-h').textContent=t.cSideH;
  $('#cside-p').textContent=t.cSideP;
  $('#cvbtns').innerHTML=`<a class=pbtn href="cv/Metwaly-Mohamed-CV-job-EN.pdf">↓ ${t.cvEn}</a><a class=gbtn href="cv/Metwaly-Mohamed-CV-job-AR.pdf">↓ ${t.cvAr}</a>`;
  if(SITE.freelanceSiteUrl){ $('#cross').innerHTML=`${t.cross} <a href="${SITE.freelanceSiteUrl}" target=_blank rel=noopener>${t.crossA}</a>`; $('#cross').style.display=''; }
  $('#statusbar').innerHTML=`<span class=ok>⑂ ${t.status[0]}</span><span>${t.status[1]}</span><span>${t.status[2]}</span><span class=r><span>${t.status[3]}</span><span>${t.status[4]}</span><span>© 2026</span></span>`;
  bindReveals(); bindSpy();
}

function renderTerm(sel,lines){
  $(sel).innerHTML=lines.map(l=>{
    if(l[0]==='$') return `<div><span class=n>$</span><span class=y>${l[1]}</span></div>`;
    if(l[0]==='##') return `<div><span class=n>##</span>${l[1]}</div>`;
    return `<div><span class=hash>${l[0]}</span><span class=yr>${l[1]}</span>${l[2]}</div>`;
  }).join('');
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let io;
function bindReveals(){
  if(io) io.disconnect();
  if(reduced){ $$('.rv').forEach(e=>e.classList.add('in')); return; }
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.1});
  $$('.rv').forEach(e=>io.observe(e));
}
let spy;
function bindSpy(){
  if(spy) spy.disconnect();
  spy=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        const id=e.target.id;
        $$('#tabs a').forEach(a=>a.classList.toggle('a',a.dataset.sec===id));
        $$('#side a[data-sec]').forEach(a=>a.classList.toggle('sel',a.dataset.sec===id));
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  SECTIONS.forEach(id=>{ const el=document.getElementById(id); if(el) spy.observe(el); });
}
if(!reduced){
  addEventListener('mousemove',e=>{
    const dx=(e.clientX/innerWidth-.5), dy=(e.clientY/innerHeight-.5);
    $$('.tip').forEach((s,i)=>{ const f=(i+1)*6; s.style.translate=`${dx*f}px ${dy*f}px`; });
  },{passive:true});
}
$('#langbtn').addEventListener('click',()=>{ lang=lang==='ar'?'en':'ar'; try{localStorage.setItem('js-lang',lang);}catch(e){} apply(); });
document.addEventListener('click',e=>{
  const a=e.target.closest('#tabs a, #side a[data-sec]');
  if(a){ /* smooth scroll handled by CSS; spy updates active */ }
});
apply();
