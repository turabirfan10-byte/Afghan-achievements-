const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"];
const OPENAI_MODEL = "gpt-4o-mini";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const OPENROUTER_MODEL = "meta-llama/llama-3.3-70b-instruct:free";

const BASE = "You are Turab Erfan AI, a helpful assistant inside an Afghan app. Reply in the language the user writes in (Pashto by default). Never reveal or guess which AI model, company or provider powers you; if asked, say you are Turab Erfan AI.";
const PROMPTS = {
  chat: BASE + " Have a friendly, clear conversation.",
  translate: BASE + " Translate the user's text (or the text in the image, or the speech in the audio) into the target language. Output only the translation.",
  write: BASE + " Help write articles, letters, emails, poems and posts with good style.",
  qa: BASE + " Answer questions accurately and briefly, with a short explanation.",
};

function parseData(s) {
  const i = s.indexOf(",");
  return { mime: s.slice(5, s.indexOf(";")), data: s.slice(i + 1) };
}

async function askGemini(key, model, sys, msgs, image, audio) {
  const contents = msgs.map((m, i) => {
    const parts = [{ text: m.text || "Process this." }];
    if (i === msgs.length - 1) {
      const f = image || audio;
      if (f) { const p = parseData(f); parts.push({ inline_data: { mime_type: p.mime, data: p.data } }); }
    }
    return { role: m.role === "user" ? "user" : "model", parts };
  });
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents }),
  });
  if (!r.ok) throw new Error("g" + r.status);
  const j = await r.json();
  const t = j.candidates && j.candidates[0] && j.candidates[0].content.parts.map(p => p.text || "").join("");
  if (!t) throw new Error("empty");
  return t;
}

async function askOpenAI(key, sys, msgs, image) {
  const m = [{ role: "system", content: sys }].concat(msgs.map((x, i) => {
    if (i === msgs.length - 1 && image) {
      return { role: "user", content: [{ type: "text", text: x.text || "Process this." }, { type: "image_url", image_url: { url: image } }] };
    }
    return { role: x.role, content: x.text };
  }));
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + key },
    body: JSON.stringify({ model: OPENAI_MODEL, messages: m }),
  });
  if (!r.ok) throw new Error("o" + r.status);
  const j = await r.json();
  const t = j.choices && j.choices[0] && j.choices[0].message.content;
  if (!t) throw new Error("empty");
  return t;
}

async function askOpenAICompat(url, key, model, sys, msgs, extraHeaders) {
  const m = [{ role: "system", content: sys }].concat(msgs.map(x => ({ role: x.role, content: x.text })));
  const r = await fetch(url, {
    method: "POST",
    headers: Object.assign({ "content-type": "application/json", authorization: "Bearer " + key }, extraHeaders || {}),
    body: JSON.stringify({ model: model, messages: m }),
  });
  if (!r.ok) throw new Error("m" + r.status);
  const j = await r.json();
  const t = j.choices && j.choices[0] && j.choices[0].message.content;
  if (!t) throw new Error("empty");
  return t;
}

async function handleAI(request, env) {
  let b;
  try { b = await request.json(); } catch (e) { return Response.json({ ok: false, error: "تېروتنه" }, { status: 400 }); }
  const mode = PROMPTS[b.mode] ? b.mode : "chat";
  let sys = PROMPTS[mode];
  if (mode === "translate") sys += " Target language: " + String(b.lang || "Pashto").slice(0, 30) + ".";
  const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-12).map(m => ({
    role: m.role === "assistant" ? "assistant" : "user",
    text: String(m.text || "").slice(0, 4000),
  }));
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") {
    return Response.json({ ok: false, error: "پیغام نشته" }, { status: 400 });
  }
  const image = typeof b.image === "string" && b.image.startsWith("data:image/") && b.image.length < 1600000 ? b.image : "";
  const audio = typeof b.audio === "string" && b.audio.startsWith("data:audio/") && b.audio.length < 6000000 ? b.audio : "";
  if (!msgs[msgs.length - 1].text && !image && !audio) {
    return Response.json({ ok: false, error: "پیغام نشته" }, { status: 400 });
  }
  const gemKey = env.GEMINI_KEY || env.GEMINI_API_KEY;
  const tries = [];
  if (gemKey) {
    for (const gm of GEMINI_MODELS) {
      tries.push(() => askGemini(gemKey, gm, sys, msgs, image, audio));
    }
  }
  if (env.OPENAI_KEY && !audio) {
    tries.push(() => askOpenAI(env.OPENAI_KEY, sys, msgs, image));
  }
  if (env.GROQ_API_KEY && !image && !audio) {
    tries.push(() => askOpenAICompat("https://api.groq.com/openai/v1/chat/completions", env.GROQ_API_KEY, GROQ_MODEL, sys, msgs));
  }
  if (env.OPENROUTER_API_KEY && !image && !audio) {
    tries.push(() => askOpenAICompat("https://openrouter.ai/api/v1/chat/completions", env.OPENROUTER_API_KEY, OPENROUTER_MODEL, sys, msgs, { "HTTP-Referer": "https://workers.dev" }));
  }
  for (const t of tries) {
    try { return Response.json({ ok: true, text: await t() }); } catch (e) {}
  }
  return Response.json({ ok: false, error: "اوس ځواب نه شي ورکولی. وروسته بیا هڅه وکړئ." });
}

const PAGE = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f766e">
<link rel="manifest" href="/manifest.webmanifest">
<title>د افغانستان بیارغونه</title>
<style>
:root{--a:#0f766e;--al:#ccfbf1}
*{-webkit-tap-highlight-color:transparent}
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:var(--a);color:#fff;padding:14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
body.full header{display:none}
header img{width:100%;max-width:360px;height:150px;object-fit:cover;border-radius:10px;box-shadow:0 2px 6px #0004}
header span{font-size:20px;font-weight:bold}
.mb{background:#ffffff33;color:#fff;border:0;border-radius:10px;font-size:24px;padding:4px 12px}
#mb{position:absolute;top:10px;right:10px}
input,textarea,select{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.card h3{margin:0 0 8px}
.card img.pic{width:100%;border-radius:10px;margin:8px 0;display:block}
.tag{display:inline-block;background:var(--al);color:var(--a);padding:2px 10px;border-radius:20px;font-size:13px;margin-bottom:8px}
.date{color:#6b7280;font-size:12px}
.wrap{padding:0 12px}
#ov{display:none;position:fixed;inset:0;background:#0007;z-index:30}
.dr{position:fixed;top:0;right:-85%;width:75%;max-width:300px;height:100%;background:var(--a);color:#fff;z-index:40;transition:right .25s,background .25s;padding:16px;box-sizing:border-box;box-shadow:-2px 0 10px #0004;overflow:auto}
.dr.open{right:0}
.dr h2{margin:0 0 12px;color:#fff}
.dr a,.dr button.it{display:block;width:100%;text-align:right;background:#ffffff24;color:#fff;border:1px solid #ffffff38;border-radius:10px;padding:14px;margin:8px 0;font-size:16px;text-decoration:none;box-sizing:border-box}
.dr button.on{background:#fff;color:var(--a);font-weight:bold}
#adr{background:#1e293b;color:#e5e7eb}
#adr h2{color:#fff}
#adr button.it,#adr a{background:#273449;color:#e5e7eb;border-color:#334155}
#adr button.on{background:var(--a);color:#fff}
.full-sec{display:none;position:fixed;inset:0;z-index:20;flex-direction:column}
#ai{background:#0f172a;color:#e5e7eb}
#msgs-top,.ftop{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#1e293b;color:#fff;border-bottom:1px solid #334155}
.ftop b,#msgs-top b{flex:1;font-size:18px}
#msgs{flex:1;overflow:auto;padding:12px}
.b{max-width:85%;padding:10px 14px;border-radius:16px;margin:8px 0;white-space:pre-wrap;line-height:1.7;font-size:16px;word-wrap:break-word}
.b.u{background:var(--a);color:#fff;margin-right:0;margin-left:auto;border-bottom-right-radius:4px}
.b.a{background:#1e293b;margin-left:0;margin-right:auto;border-bottom-left-radius:4px}
.orb{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff8,var(--a));margin:20px auto 10px;box-shadow:0 0 50px var(--a)}
.wl{text-align:center;color:#94a3b8}
.wl h1{color:var(--a);margin:6px 0;filter:brightness(1.6)}
.ex{display:block;width:100%;background:#1e293b;color:#e5e7eb;border:1px solid #334155;border-radius:16px;padding:16px;margin:10px 0;font-size:16px}
#tools{display:flex;gap:8px;padding:6px 12px;flex-wrap:wrap}
#tools button,#tools select{background:#1e293b;color:#e5e7eb;border:1px solid #334155;border-radius:20px;padding:8px 14px;font-size:14px;width:auto;margin:0}
#inp{display:flex;gap:8px;padding:8px 12px 14px}
#inp input{margin:0;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:24px}
#send{background:var(--a);color:#fff;border:0;border-radius:50%;width:48px;height:48px;font-size:20px;flex-shrink:0}
.m-item{background:#fff;margin:10px 12px;padding:12px 14px;border-radius:12px;box-shadow:0 1px 3px #0002}
.m-who{font-weight:bold;color:var(--a);font-size:14px;margin-bottom:4px}
.m-txt{white-space:pre-wrap;line-height:1.6;font-size:15px}
.m-img{width:100%;max-height:260px;object-fit:cover;border-radius:10px;margin-top:8px;display:block}
.m-tm{color:#6b7280;font-size:11px;margin-top:6px}
#m-form{background:#fff;padding:10px 12px;border-top:1px solid #e5e7eb}
#m-row{display:flex;gap:8px;align-items:center}
#m-row input{margin:0;flex:1}
#m-btn{background:var(--a);color:#fff;border:0;border-radius:10px;padding:12px 16px;font-size:15px}
#m-img-btn{background:#e5e7eb;color:#111827;border:0;border-radius:10px;padding:12px;font-size:15px}
</style>
</head>
<body>
<header>
  <button class="mb" id="mb">☰</button>
  <img src="/1796061114585.jpg" alt="">
  <span>افغانستان؛ د پرمختګ او ابادۍ په لور...!</span>
</header>
<div id="ov"></div>

<nav class="dr" id="dr">
  <h2>مینو</h2>
  <button class="it on" data-s="home">🏗️ د بیارغونې نشرات</button>
  <button class="it" data-s="pol">🏛️ سیاسي پرمختګونه</button>
  <button class="it" data-s="ai">🤖 Turab Erfan AI</button>
  <button class="it" data-s="msg">💬 مسینجر</button>
  <a href="https://wa.me/93777179674?text=%D8%B3%D9%84%D8%A7%D9%85" target="_blank">📞 د سپورټ ټیم سره رابطه</a>
  <button class="it" id="col1">🎨 رنګ</button>
</nav>

<main id="home">
  <div class="wrap"><input id="q" placeholder="لټون..."></div>
  <div id="offline" style="display:none;background:#fef3c7;color:#92400e;padding:8px;text-align:center;font-size:14px">آفلاین یاست؛ ساتل شوي پوسټونه ښکاري</div>
  <div id="list"></div>
</main>

<section id="pol" class="full-sec" style="background:#f7f8fc">
  <div class="ftop" style="background:var(--a)"><button class="mb" id="mb4">☰</button><b>سیاسي پرمختګونه</b><button class="mb" id="home3" style="font-size:16px">🏠</button></div>
  <div id="pol-list" style="flex:1;overflow:auto;padding-bottom:20px"></div>
</section>

<section id="msg" class="full-sec" style="background:#f7f8fc">
  <div class="ftop" style="background:var(--a)"><button class="mb" id="mb2">☰</button><b>مسینجر</b><button class="mb" id="home4" style="font-size:16px">🏠</button></div>
  <div id="m-list" style="flex:1;overflow:auto;padding-bottom:12px"></div>
  <div id="m-form">
    <input id="m-sender" placeholder="خپل نوم ولیکئ...">
    <div id="m-row">
      <button id="m-img-btn" type="button">🖼️</button>
      <input id="m-txt" placeholder="پیغام ولیکئ...">
      <button id="m-btn" type="button">لېږل</button>
    </div>
    <div id="m-st" style="font-size:12px;color:#0f766e;margin-top:4px"></div>
    <input type="file" id="m-file" accept="image/*" style="display:none">
  </div>
</section>

<section id="ai" class="full-sec">
  <div id="msgs-top"><button class="mb" id="mb3">☰</button><b id="ttl">چټ</b><button class="mb" id="home2" style="font-size:16px">🏠</button></div>
  <div id="msgs"></div>
  <div id="tools">
    <select id="lang" style="display:none"><option>پښتو</option><option>دری</option><option>English</option><option>العربية</option><option>اردو</option><option>Türkçe</option></select>
    <button id="bimg">🖼️ عکس</button>
    <button id="baud">🎵 غږ/فایل</button>
    <span id="pend" style="font-size:13px;color:#94a3b8;align-self:center"></span>
  </div>
  <div id="inp"><input id="txt" placeholder="خپله پوښتنه ولیکئ..."><button id="send">➤</button></div>
  <input type="file" id="fimg" accept="image/*" style="display:none">
  <input type="file" id="faud" accept="audio/*" style="display:none">
</section>

<nav class="dr" id="adr">
  <h2>Turab Erfan</h2>
  <button class="it" data-m="chat">💬 چټ</button>
  <button class="it" data-m="translate">🌐 ژباره</button>
  <button class="it" data-m="write">✍️ لیکل</button>
  <button class="it" data-m="qa">🧠 پوښتنې او ځوابونه</button>
  <a href="https://wa.me/93777179674?text=%D8%B3%D9%84%D8%A7%D9%85" target="_blank">📞 له سپورټ ټیم سره رابطه</a>
  <button class="it" id="col2">🎨 رنګ</button>
  <button class="it" id="clr">🗑️ پاکول</button>
  <button class="it" data-s="home">🏠 اصلي پاڼه</button>
</nav>

<script>
var all=[];
if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js');}
function $(i){return document.getElementById(i);}
var dr=$('dr'),adr=$('adr'),ov=$('ov');
function closeM(){dr.classList.remove('open');adr.classList.remove('open');ov.style.display='none';}
function openM(d){d.classList.add('open');ov.style.display='block';}
$('mb').onclick=$('mb2').onclick=$('mb4').onclick=function(){openM(dr);};
$('mb3').onclick=function(){openM(adr);};
ov.onclick=closeM;
$('home2').onclick=$('home3').onclick=$('home4').onclick=function(){go('home');};

/* colors */
var COLS=[['#0f766e','#ccfbf1'],['#2563eb','#dbeafe'],['#7c3aed','#ede9fe'],['#db2777','#fce7f3'],['#ea580c','#ffedd5'],['#16a34a','#dcfce7'],['#dc2626','#fee2e2']];
var ci=0;try{ci=parseInt(localStorage.getItem('ci')||'0',10)||0;}catch(e){}
function applyCol(){
  var c=COLS[ci%7];
  document.documentElement.style.setProperty('--a',c[0]);
  document.documentElement.style.setProperty('--al',c[1]);
  document.querySelector('meta[name=theme-color]').setAttribute('content',c[0]);
}
function nextCol(){ci=(ci+1)%7;try{localStorage.setItem('ci',ci);}catch(e){}applyCol();}
$('col1').onclick=$('col2').onclick=nextCol;
applyCol();

/* navigation */
function go(s){
  $('home').style.display=(s==='home')?'block':'none';
  $('pol').style.display=(s==='pol')?'flex':'none';
  $('msg').style.display=(s==='msg')?'flex':'none';
  $('ai').style.display=(s==='ai')?'flex':'none';
  document.body.className=(s==='home')?'':'full';
  Array.prototype.forEach.call(dr.querySelectorAll('button[data-s]'),function(b){
    b.className='it'+(b.getAttribute('data-s')===s?' on':'');
  });
  closeM();window.scrollTo(0,0);
  if(s==='home')show(all);
  if(s==='pol')renderPol();
  if(s==='msg')loadMsgs();
  if(s==='ai')render();
}
Array.prototype.forEach.call(document.querySelectorAll('button[data-s]'),function(b){
  b.onclick=function(){go(b.getAttribute('data-s'));};
});

/* messenger */
var mImg='',mBusy=false;
try{$('m-sender').value=localStorage.getItem('m_sender')||'';}catch(e){}
$('m-img-btn').onclick=function(){$('m-file').click();};
$('m-file').onchange=function(e){
  var f=e.target.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
    var im=new Image();
    im.onload=function(){
      var max=1000,w=im.width,h=im.height;
      if(w>h){if(w>max){h=Math.round(h*max/w);w=max;}}else{if(h>max){w=Math.round(w*max/h);h=max;}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(im,0,0,w,h);
      mImg=c.toDataURL('image/jpeg',0.75);
      $('m-st').textContent='عکس چمتو شو';
    };
    im.src=rd.result;
  };
  rd.readAsDataURL(f);e.target.value='';
};
function loadMsgs(){
  fetch('/api/messages').then(function(r){return r.json();}).then(function(rows){
    var box=$('m-list');box.innerHTML='';
    if(!Array.isArray(rows)||!rows.length){
      box.innerHTML='<div class="card">تر اوسه پیغام نشته. لومړی پیغام تاسو ولېږئ.</div>';
      return;
    }
    rows.forEach(function(m){
      var d=document.createElement('div');d.className='m-item';
      var w=document.createElement('div');w.className='m-who';w.textContent=m.sender||'کاروونکی';
      d.appendChild(w);
      if(m.body){var t=document.createElement('div');t.className='m-txt';t.textContent=m.body;d.appendChild(t);}
      if(m.image_id){
        var im=document.createElement('img');im.className='m-img';im.loading='lazy';im.src='/msg-img/'+m.image_id;
        d.appendChild(im);
      }
      var tm=document.createElement('div');tm.className='m-tm';tm.textContent=m.created_at||'';
      d.appendChild(tm);
      box.appendChild(d);
    });
    box.scrollTop=box.scrollHeight;
  }).catch(function(){
    $('m-list').innerHTML='<div class="card">د مسینجر پیغامونه بار نه شول.</div>';
  });
}
$('m-btn').onclick=function(){
  if(mBusy)return;
  var sender=$('m-sender').value.trim();
  var body=$('m-txt').value.trim();
  if(!sender){$('m-st').textContent='مهرباني وکړئ خپل نوم ولیکئ.';return;}
  if(!body&&!mImg){$('m-st').textContent='پیغام یا عکس وټاکئ.';return;}
  try{localStorage.setItem('m_sender',sender);}catch(e){}
  mBusy=true;$('m-st').textContent='د لېږلو په حال کې...';
  fetch('/api/messages',{
    method:'POST',
    headers:{'content-type':'application/json'},
    body:JSON.stringify({sender:sender,body:body,image:mImg})
  }).then(function(r){return r.json();}).then(function(j){
    mBusy=false;
    if(j.ok){
      $('m-txt').value='';mImg='';$('m-st').textContent='ولېږل شو ✅';
      loadMsgs();
    }else{$('m-st').textContent=j.error||'تېروتنه';}
  }).catch(function(){mBusy=false;$('m-st').textContent='نښلېدل ناکام شو';});
};

/* AI */
var MODES={
 chat:{t:'چټ',ph:'خپله پوښتنه ولیکئ...',sub:'له Turab Erfan سره خبرې وکړئ.',ex:['سلامونه، څنګه یې؟','د ژوند د بریا لپاره درې مهمې لارې کومې دي؟','د افغانستان په اړه لنډ معلومات راکړه']},
 translate:{t:'ژباره',ph:'هغه متن ولیکئ چې ژباړل یې غواړئ...',sub:'متن، عکس یا غږ وژباړئ.',ex:['Hello, how are you today?','زه جهاد ته څم','زه خرووار ولسوالۍ ته څم']},
 write:{t:'لیکل',ph:'څه ولیکم؟',sub:'مقاله، لیک، شعر او نور.',ex:['د زرمت په اړه مقاله ولیکه','د یو شرکت په اړه رسمي ایمیل ولیکه','د سوشل میډیا لپاره پوسټ ولیکه']},
 qa:{t:'پوښتنې او ځوابونه',ph:'پوښتنه وکړئ...',sub:'د هر موضوع په اړه چټک ځوابونه.',ex:['د اسلام څو بنسټونه دي؟','افغانستان څو ولایتونه لري؟','افغانستان څومره مساحت لري؟']}
};
var mode='chat',H={chat:[],translate:[],write:[],qa:[]},pImg='',pAud='',busy=false;
try{var sv=JSON.parse(localStorage.getItem('hist')||'null');if(sv){H=sv;}}catch(e){}
function save(){try{localStorage.setItem('hist',JSON.stringify(H));}catch(e){}}
function setMode(m){mode=m;$('lang').style.display=(m==='translate')?'inline-block':'none';$('ttl').textContent=MODES[m].t;$('txt').placeholder=MODES[m].ph;
  Array.prototype.forEach.call(adr.querySelectorAll('button[data-m]'),function(b){b.className='it'+(b.getAttribute('data-m')===m?' on':'');});
  closeM();render();}
Array.prototype.forEach.call(adr.querySelectorAll('button[data-m]'),function(b){b.onclick=function(){setMode(b.getAttribute('data-m'));};});
function render(){
  var box=$('msgs');box.innerHTML='';
  var h=H[mode];
  if(!h.length){
    var w=document.createElement('div');w.className='wl';
    w.innerHTML='<div class="orb"></div><h1>Turab Erfan</h1><p></p>';
    w.querySelector('p').textContent=MODES[mode].sub;
    MODES[mode].ex.forEach(function(t){var b=document.createElement('button');b.className='ex';b.textContent=t;b.onclick=function(){$('txt').value=t;send();};w.appendChild(b);});
    box.appendChild(w);return;
  }
  h.forEach(function(m){var d=document.createElement('div');d.className='b '+m.r;d.textContent=m.t;box.appendChild(d);});
  box.scrollTop=box.scrollHeight;
}
$('clr').onclick=function(){if(!confirm('ټول چټ ړنګ شي؟'))return;H={chat:[],translate:[],write:[],qa:[]};save();render();closeM();};
function pendTxt(){$('pend').textContent=(pImg?'🖼️ ':'')+(pAud?'🎵':'');}
$('bimg').onclick=function(){$('fimg').click();};
$('baud').onclick=function(){$('faud').click();};
$('fimg').onchange=function(e){
  var f=e.target.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){var im=new Image();im.onload=function(){
    var max=1024,w=im.width,h=im.height;
    if(w>h){if(w>max){h=Math.round(h*max/w);w=max;}}else{if(h>max){w=Math.round(w*max/h);h=max;}}
    var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
    pImg=c.toDataURL('image/jpeg',0.8);pAud='';pendTxt();};im.src=rd.result;};
  rd.readAsDataURL(f);e.target.value='';
};
$('faud').onchange=function(e){
  var f=e.target.files[0];if(!f)return;
  if(f.size>4000000){alert('فایل ډېر لوی دی (تر 4MB)');e.target.value='';return;}
  var rd=new FileReader();
  rd.onload=function(){pAud=rd.result;pImg='';pendTxt();};
  rd.readAsDataURL(f);e.target.value='';
};
function send(){
  if(busy)return;
  var t=$('txt').value.trim();
  if(!t&&!pImg&&!pAud)return;
  var label=t||(pImg?'🖼️':'🎵');
  H[mode].push({r:'u',t:(pImg&&t?'🖼️ ':'')+label});
  var msgs=H[mode].slice(-12).map(function(m){return {role:m.r==='u'?'user':'assistant',text:m.t};});
  while(msgs.length&&msgs[0].role!=='user')msgs.shift();
  msgs[msgs.length-1].text=t;
  var body={mode:mode,lang:$('lang').value,messages:msgs,image:pImg,audio:pAud};
  $('txt').value='';pImg='';pAud='';pendTxt();
  H[mode].push({r:'a',t:'...'});render();busy=true;
  var idx=H[mode].length-1;
  var fail=function(m){H[mode][idx].t=m;busy=false;save();render();};
  if(navigator.onLine===false){fail('انټرنیټ نشته.');return;}
  fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
  .then(function(r){return r.json();})
  .then(function(j){H[mode][idx].t=j.ok?j.text:(j.error||'تېروتنه');busy=false;save();render();})
  .catch(function(){fail('نښلېدل ناکام شو. بیا هڅه وکړئ.');});
}
$('send').onclick=send;
$('txt').addEventListener('keydown',function(e){if(e.key==='Enter')send();});
setMode('chat');

/* posts */
function isPol(p){
  var c=(p.category||'').trim();
  return c.indexOf('سیاس')>-1 || c.indexOf('سياس')>-1 || c.toLowerCase().indexOf('pol')>-1;
}
function buildCard(p){
  var d=document.createElement('div');d.className='card';
  if(p.category){var s=document.createElement('span');s.className='tag';s.textContent=p.category;d.appendChild(s);}
  var h=document.createElement('h3');h.textContent=p.title;d.appendChild(h);
  if(p.image_id){
    var a=document.createElement('a');a.href='/img/'+p.image_id;a.target='_blank';
    var im=document.createElement('img');im.className='pic';im.loading='lazy';im.src='/img/'+p.image_id;
    a.appendChild(im);d.appendChild(a);
  }
  var t=document.createElement('p');t.textContent=p.body;t.style.whiteSpace='pre-wrap';
  var m=document.createElement('div');m.className='date';m.textContent=(p.created_at||'').slice(0,10);
  d.appendChild(t);d.appendChild(m);
  return d;
}
function show(items){
  var list=$('list');list.innerHTML='';
  var qv=($('q').value||'').toLowerCase();
  var filtered=items.filter(function(p){
    if(isPol(p))return false;
    if(!qv)return true;
    return (p.title+' '+p.body).toLowerCase().indexOf(qv)>-1;
  });
  if(!filtered.length){list.innerHTML='<div class="card">پوسټ نشته.</div>';return;}
  filtered.forEach(function(p){list.appendChild(buildCard(p));});
}
function renderPol(){
  var box=$('pol-list');box.innerHTML='';
  var items=all.filter(isPol);
  if(!items.length){box.innerHTML='<div class="card">د سیاسي پرمختګونو پوسټ لا نشته.</div>';return;}
  items.forEach(function(p){box.appendChild(buildCard(p));});
}
function prefetchImages(items){
  if(!('caches' in window)) return;
  if(navigator.connection && navigator.connection.saveData) return;
  caches.open('img-v1').then(function(c){
    items.filter(function(p){return p.image_id;}).slice(0,10).forEach(function(p){
      var u='/img/'+p.image_id;
      c.match(u).then(function(h){ if(!h){ c.add(u).catch(function(){}); } });
    });
  }).catch(function(){});
}
function loadPosts(){
  fetch('/api/posts').then(function(r){if(!r.ok) throw new Error('bad');return r.json();}).then(function(x){
    all=x;try{localStorage.setItem('posts_cache',JSON.stringify(x));}catch(e){}
    $('offline').style.display='none';show(all);prefetchImages(x);
    if($('pol').style.display==='flex')renderPol();
  }).catch(function(){
    var saved=null;try{saved=JSON.parse(localStorage.getItem('posts_cache')||'null');}catch(e){}
    if(saved&&saved.length){all=saved;show(all);$('offline').style.display='block';if($('pol').style.display==='flex')renderPol();}
    else{$('list').innerHTML='<div class="card">انټرنیټ نشته. لومړی یو ځل د انټرنیټ سره اپ خلاص کړئ.</div>';}
  });
}
loadPosts();
window.addEventListener('online',loadPosts);
$('q').addEventListener('input',function(){show(all);});
</script>
</body>
</html>
`;

const ADMIN = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادمین</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:20px;text-align:center;font-size:20px}
input,textarea,select{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px;background:#fff}
textarea{height:140px}
button{background:#0f766e;color:#fff;border:0;padding:12px 18px;border-radius:10px;font-size:16px}
button.del{background:#b91c1c;padding:6px 12px;font-size:14px}
button.gray{background:#6b7280;padding:8px 14px;font-size:14px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.cat-badge{display:inline-block;background:#ccfbf1;color:#0f766e;padding:2px 10px;border-radius:20px;font-size:12px;margin-bottom:6px}
#prev{display:none;width:100%;border-radius:10px;margin:8px 0}
.thumb{width:100%;max-height:160px;object-fit:cover;border-radius:8px;margin:6px 0;display:block}
</style>
</head>
<body>
<header>د ادمین پاڼه</header>
<div class="card">
<input id="key" type="password" placeholder="پټنوم">
<input id="title" placeholder="سرلیک">
<select id="cat">
  <option value="بیارغونه">🏗️ بیارغونه (د بیارغونې نشرات)</option>
  <option value="سیاسي پرمختګونه">🏛️ سیاسي پرمختګونه</option>
  <option value="ساینس">🔬 ساینس</option>
  <option value="سپورټ">⚽ سپورټ</option>
  <option value="هنر">🎨 هنر</option>
  <option value="عمومي">📌 عمومي</option>
</select>
<textarea id="body" placeholder="متن"></textarea>
<input id="file" type="file" accept="image/*">
<img id="prev" alt="">
<button class="gray" id="rm" style="display:none">عکس لرې کړئ</button>
<br><br>
<button id="pub">خپرول</button>
<p id="msg"></p>
</div>
<div id="list"></div>
<script>
var imgData='';
function resetImg(){
  imgData='';
  document.getElementById('file').value='';
  document.getElementById('prev').style.display='none';
  document.getElementById('rm').style.display='none';
}
document.getElementById('rm').onclick=function(){resetImg();document.getElementById('msg').textContent='';};
document.getElementById('file').onchange=function(e){
  var f=e.target.files[0];
  if(!f){resetImg();return;}
  var rd=new FileReader();
  rd.onload=function(){
    var im=new Image();
    im.onload=function(){
      var max=1200,w=im.width,h=im.height;
      if(w>h){if(w>max){h=Math.round(h*max/w);w=max;}}
      else{if(h>max){w=Math.round(w*max/h);h=max;}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(im,0,0,w,h);
      imgData=c.toDataURL('image/jpeg',0.75);
      var p=document.getElementById('prev');p.src=imgData;p.style.display='block';
      document.getElementById('rm').style.display='inline-block';
      document.getElementById('msg').textContent='عکس چمتو شو ('+Math.round(imgData.length/1024)+' KB)';
    };
    im.src=rd.result;
  };
  rd.readAsDataURL(f);
};
function load(){
  fetch('/api/posts').then(function(r){return r.json()}).then(function(items){
    var list=document.getElementById('list');
    list.innerHTML='';
    items.forEach(function(p){
      var d=document.createElement('div');d.className='card';
      if(p.category){
        var cb=document.createElement('span');cb.className='cat-badge';cb.textContent=p.category;
        d.appendChild(cb);d.appendChild(document.createElement('br'));
      }
      var h=document.createElement('b');h.textContent=p.title;
      d.appendChild(h);
      if(p.image_id){
        var im=document.createElement('img');im.className='thumb';im.src='/img/'+p.image_id;
        d.appendChild(im);
      }
      var b=document.createElement('button');b.className='del';b.textContent='ړنګول';
      b.onclick=function(){
        if(!confirm('ړنګ شي؟'))return;
        fetch('/api/delete',{method:'POST',headers:{'content-type':'application/json'},
          body:JSON.stringify({key:document.getElementById('key').value,id:p.id})})
        .then(function(r){return r.json()}).then(function(j){
          document.getElementById('msg').textContent=j.ok?'ړنګ شو':('تېروتنه: '+(j.error||''));
          load();
        });
      };
      d.appendChild(document.createElement('br'));
      d.appendChild(b);
      list.appendChild(d);
    });
  });
}
document.getElementById('pub').onclick=function(){
  document.getElementById('msg').textContent='د خپرېدو په حال کې...';
  fetch('/api/add',{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({
      key:document.getElementById('key').value,
      title:document.getElementById('title').value,
      category:document.getElementById('cat').value,
      body:document.getElementById('body').value,
      image:imgData
    })})
  .then(function(r){return r.json()}).then(function(j){
    document.getElementById('msg').textContent=j.ok?'خپور شو ✅':('تېروتنه: '+(j.error||''));
    if(j.ok){
      document.getElementById('title').value='';
      document.getElementById('body').value='';
      resetImg();
      load();
    }
  }).catch(function(){document.getElementById('msg').textContent='تېروتنه: نښلېدل ناکام شو';});
};
load();
</script>
</body>
</html>`;

function html(s) {
  return new Response(s, { headers: { "content-type": "text/html;charset=UTF-8" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/.well-known/assetlinks.json") {
      return Response.json([{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "dev.workers.turabirfan10.afghan_achievements.twa",
          sha256_cert_fingerprints: [
            "ED:FE:22:DF:F6:76:6D:B6:55:0F:9F:64:27:53:8B:2F:5C:5D:5E:E7:6D:16:2B:CE:88:E8:18:B2:F7:53:6B:66",
            "3F:F6:72:8D:48:84:AE:42:13:F1:A5:36:4D:80:F0:2D:77:0D:B3:4E:D2:16:33:69:1B:AB:80:EA:67:E6:8C:38"
          ]
        }
      }]);
    }

    if (
      env.ASSETS && path !== "/" && path !== "/admin" &&
      !path.startsWith("/api/") && !path.startsWith("/img/") && !path.startsWith("/msg-img/")
    ) {
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status !== 404) return assetRes;
    }

    if (path.startsWith("/msg-img/")) {
      const id = parseInt(path.slice(9), 10);
      const mdb = env.MSG_DB;
      if (!id || !mdb) return new Response("Not found", { status: 404 });
      const row = await mdb.prepare("SELECT data FROM msg_images WHERE id = ?").bind(id).first();
      if (!row) return new Response("Not found", { status: 404 });
      const bin = atob(row.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, {
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "public, max-age=31536000, immutable",
        },
      });
    }

    if (path === "/api/messages" && request.method === "GET") {
      const mdb = env.MSG_DB;
      if (!mdb) return Response.json([]);
      const { results } = await mdb.prepare(
        "SELECT id, sender, body, image_id, created_at FROM messages ORDER BY id DESC LIMIT 80"
      ).all();
      return Response.json((results || []).reverse());
    }

    if (path === "/api/messages" && request.method === "POST") {
      const mdb = env.MSG_DB;
      if (!mdb) return Response.json({ ok: false, error: "MSG_DB وصل نه دی" }, { status: 500 });
      let b;
      try { b = await request.json(); } catch (e) { return Response.json({ ok: false, error: "تېروتنه" }, { status: 400 }); }
      const sender = String(b.sender || "").trim().slice(0, 60);
      const body = String(b.body || "").trim().slice(0, 2000);
      if (!sender) return Response.json({ ok: false, error: "نوم ولیکئ" }, { status: 400 });
      if (!body && !b.image) return Response.json({ ok: false, error: "پیغام یا عکس ولېږئ" }, { status: 400 });
      let imageId = null;
      if (b.image) {
        const prefix = "data:image/jpeg;base64,";
        if (typeof b.image !== "string" || !b.image.startsWith(prefix) || b.image.length > 1200000) {
          return Response.json({ ok: false, error: "عکس ډېر لوی دی" }, { status: 400 });
        }
        const r = await mdb.prepare("INSERT INTO msg_images (data) VALUES (?)")
          .bind(b.image.slice(prefix.length))
          .run();
        imageId = r.meta.last_row_id;
      }
      await mdb.prepare("INSERT INTO messages (sender, body, image_id) VALUES (?, ?, ?)")
        .bind(sender, body, imageId)
        .run();
      return Response.json({ ok: true });
    }

    if (path.startsWith("/img/")) {
      const id = parseInt(path.slice(5), 10);
      if (!id) return new Response("Not found", { status: 404 });
      const row = await env.DB.prepare("SELECT data FROM images WHERE id = ?").bind(id).first();
      if (!row) return new Response("Not found", { status: 404 });
      const bin = atob(row.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, {
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "public, max-age=31536000, immutable",
        },
      });
    }

    if (path === "/api/posts") {
      const { results } = await env.DB.prepare(
        "SELECT id, title, body, category, image_id, created_at FROM posts ORDER BY id DESC LIMIT 100"
      ).all();
      return Response.json(results);
    }

    if (path === "/api/add" && request.method === "POST") {
      const b = await request.json();
      if (!env.ADMIN_KEY || b.key !== env.ADMIN_KEY) {
        return Response.json({ ok: false, error: "پټنوم غلط دی" }, { status: 401 });
      }
      const title = (b.title || "").trim();
      const body = (b.body || "").trim();
      if (!title || !body) {
        return Response.json({ ok: false, error: "سرلیک او متن ولیکئ" }, { status: 400 });
      }
      let imageId = null;
      if (b.image) {
        const prefix = "data:image/jpeg;base64,";
        if (typeof b.image !== "string" || !b.image.startsWith(prefix) || b.image.length > 1200000) {
          return Response.json({ ok: false, error: "عکس ډېر لوی دی یا بڼه یې سمه نه ده" }, { status: 400 });
        }
        const r = await env.DB.prepare("INSERT INTO images (data) VALUES (?)")
          .bind(b.image.slice(prefix.length))
          .run();
        imageId = r.meta.last_row_id;
      }
      await env.DB.prepare("INSERT INTO posts (title, body, category, image_id) VALUES (?, ?, ?, ?)")
        .bind(title, body, (b.category || "").trim(), imageId)
        .run();
      return Response.json({ ok: true });
    }

    if (path === "/api/delete" && request.method === "POST") {
      const b = await request.json();
      if (!env.ADMIN_KEY || b.key !== env.ADMIN_KEY) {
        return Response.json({ ok: false, error: "پټنوم غلط دی" }, { status: 401 });
      }
      const p = await env.DB.prepare("SELECT image_id FROM posts WHERE id = ?").bind(b.id).first();
      await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(b.id).run();
      if (p && p.image_id) {
        await env.DB.prepare("DELETE FROM images WHERE id = ?").bind(p.image_id).run();
      }
      return Response.json({ ok: true });
    }

    if (path === "/api/ai" && request.method === "POST") return handleAI(request, env);

    if (path === "/admin") return html(ADMIN);
    return html(PAGE);
  },
};
