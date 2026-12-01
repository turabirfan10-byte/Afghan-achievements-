const AI_URL = "https://turab-ai.turabirfan10.workers.dev";
const WA_NUMBER = "93777179674";

const PAGE = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f766e">
<link rel="manifest" href="/manifest.webmanifest">
<title>د افغانستان بیارغونه</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
header img{width:100%;max-width:360px;height:150px;object-fit:cover;border-radius:10px;box-shadow:0 2px 6px #0004}
header span{font-size:20px;font-weight:bold}
#mb{position:absolute;top:10px;right:10px;background:#ffffff33;color:#fff;border:0;border-radius:10px;font-size:24px;padding:4px 12px}
input,textarea{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.card h3{margin:0 0 8px}
.card img.pic{width:100%;border-radius:10px;margin:8px 0;display:block}
.tag{display:inline-block;background:#ccfbf1;color:#0f766e;padding:2px 10px;border-radius:20px;font-size:13px;margin-bottom:8px}
.date{color:#6b7280;font-size:12px}
.wrap{padding:0 12px}
#ov{display:none;position:fixed;inset:0;background:#0007;z-index:10}
#dr{position:fixed;top:0;right:-80%;width:75%;max-width:300px;height:100%;background:#fff;z-index:20;transition:right .25s;padding:16px;box-sizing:border-box;box-shadow:-2px 0 10px #0004}
#dr.open{right:0}
#dr h2{margin:0 0 12px;color:#0f766e}
#dr a,#dr button.it{display:block;width:100%;text-align:right;background:#f1f5f9;color:#111827;border:0;border-radius:10px;padding:14px;margin:8px 0;font-size:16px;text-decoration:none;box-sizing:border-box}
.btn{display:block;background:#0f766e;color:#fff;text-align:center;padding:14px;border-radius:10px;margin:8px 0;text-decoration:none;font-size:16px;border:0;width:100%}
#fr{width:100%;height:75vh;border:0;border-radius:12px;display:none;margin-top:8px}
</style>
</head>
<body>
<header>
  <button id="mb">☰</button>
  <img src="/1796061114585.jpg" alt="د افغانستان بیارغونه">
  <span>افغانستان؛ د پرمختګ او ابادۍ په لور...!</span>
</header>
<div id="ov"></div>
<nav id="dr">
  <h2>مینو</h2>
  <button class="it" data-s="home">🏗️ د بیارغونې نشرات</button>
  <button class="it" data-s="ai">🤖 Turab Erfan AI</button>
  <button class="it" data-s="msg">💬 مسینجر</button>
  <a href="https://wa.me/${"93777179674"}?text=%D8%B3%D9%84%D8%A7%D9%85" target="_blank">📞 د سپورټ ټیم سره رابطه</a>
</nav>

<main id="home">
  <div class="wrap"><input id="q" placeholder="لټون..."></div>
  <div id="offline" style="display:none;background:#fef3c7;color:#92400e;padding:8px;text-align:center;font-size:14px">آفلاین یاست؛ ساتل شوي پوسټونه ښکاري</div>
  <div id="list"></div>
</main>

<main id="ai" style="display:none">
  <div class="card">
    <h3>Turab Erfan AI</h3>
    <p>چټ، ژباړه، لیکنه او پوښتنې.</p>
    <button class="btn" id="openai">Turab Erfan AI خلاص کړه</button>
    <iframe id="fr" title="Turab Erfan AI"></iframe>
    <p style="color:#6b7280;font-size:13px">دا برخه انټرنیټ ته اړتیا لري.</p>
    <a class="btn" style="background:#4285f4" href="https://gemini.google.com" target="_blank">Gemini</a>
    <a class="btn" style="background:#10a37f" href="https://chatgpt.com" target="_blank">ChatGPT</a>
    <a class="btn" style="background:#d97757" href="https://claude.ai" target="_blank">Claude</a>
  </div>
</main>

<main id="msg" style="display:none">
  <div class="card"><h3>مسینجر</h3><p>دا برخه ژر راځي. خلک به وکولای شي یو بل ته متن او عکسونه ولیږي.</p></div>
</main>

<script>
var AI_URL='${AI_URL}';
var all=[];
if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js');}
var dr=document.getElementById('dr'),ov=document.getElementById('ov');
function openM(){dr.classList.add('open');ov.style.display='block';}
function closeM(){dr.classList.remove('open');ov.style.display='none';}
document.getElementById('mb').onclick=openM;
ov.onclick=closeM;
function go(s){
  ['home','ai','msg'].forEach(function(x){document.getElementById(x).style.display=(x===s)?'block':'none';});
  closeM();window.scrollTo(0,0);
}
Array.prototype.forEach.call(document.querySelectorAll('#dr button.it'),function(b){
  b.onclick=function(){go(b.getAttribute('data-s'));};
});
document.getElementById('openai').onclick=function(){
  var f=document.getElementById('fr');
  f.src=AI_URL;f.style.display='block';this.style.display='none';
};
function show(items){
  var list=document.getElementById('list');
  list.innerHTML='';
  if(!items.length){list.innerHTML='<div class="card">پوسټ نشته.</div>';return;}
  items.forEach(function(p){
    var d=document.createElement('div');d.className='card';
    if(p.category){var s=document.createElement('span');s.className='tag';s.textContent=p.category;d.appendChild(s);}
    var h=document.createElement('h3');h.textContent=p.title;
    d.appendChild(h);
    if(p.image_id){
      var a=document.createElement('a');a.href='/img/'+p.image_id;a.target='_blank';
      var im=document.createElement('img');im.className='pic';im.loading='lazy';im.src='/img/'+p.image_id;
      a.appendChild(im);d.appendChild(a);
    }
    var t=document.createElement('p');t.textContent=p.body;t.style.whiteSpace='pre-wrap';
    var m=document.createElement('div');m.className='date';m.textContent=(p.created_at||'').slice(0,10);
    d.appendChild(t);d.appendChild(m);
    list.appendChild(d);
  });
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
  fetch('/api/posts').then(function(r){
    if(!r.ok) throw new Error('bad');
    return r.json();
  }).then(function(x){
    all=x;
    try{localStorage.setItem('posts_cache',JSON.stringify(x));}catch(e){}
    document.getElementById('offline').style.display='none';
    show(all);
    prefetchImages(x);
  }).catch(function(){
    var saved=null;
    try{saved=JSON.parse(localStorage.getItem('posts_cache')||'null');}catch(e){}
    if(saved&&saved.length){
      all=saved;
      show(all);
      document.getElementById('offline').style.display='block';
    }else{
      document.getElementById('list').innerHTML='<div class="card">انټرنیټ نشته. لومړی یو ځل د انټرنیټ سره اپ خلاص کړئ.</div>';
    }
  });
}
loadPosts();
window.addEventListener('online',loadPosts);
document.getElementById('q').addEventListener('input',function(e){
  var v=e.target.value.toLowerCase();
  show(all.filter(function(p){return (p.title+' '+p.body).toLowerCase().indexOf(v)>-1;}));
});
</script>
</body>
</html>`;

const ADMIN = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادمین</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:20px;text-align:center;font-size:20px}
input,textarea{width:100%;box-sizing:border-box;padding:12px;margin:6px 0;border:1px solid #d1d5db;border-radius:10px;font-size:16px}
textarea{height:140px}
button{background:#0f766e;color:#fff;border:0;padding:12px 18px;border-radius:10px;font-size:16px}
button.del{background:#b91c1c;padding:6px 12px;font-size:14px}
button.gray{background:#6b7280;padding:8px 14px;font-size:14px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
#prev{display:none;width:100%;border-radius:10px;margin:8px 0}
.thumb{width:100%;max-height:160px;object-fit:cover;border-radius:8px;margin:6px 0;display:block}
</style>
</head>
<body>
<header>د ادمین پاڼه</header>
<div class="card">
<input id="key" type="password" placeholder="پټنوم">
<input id="title" placeholder="سرلیک">
<input id="cat" placeholder="کټګوري (ساینس، سپورټ، هنر...)">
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
      document.getElementById('cat').value='';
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
      !path.startsWith("/api/") && !path.startsWith("/img/")
    ) {
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes.status !== 404) return assetRes;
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

    if (path === "/admin") return html(ADMIN);
    return html(PAGE);
  },
}; 
