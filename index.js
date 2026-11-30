const HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f766e">
<link rel="manifest" href="/manifest.webmanifest">
<title>د افغانستان لاسته راوړنې</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:14px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
header img{width:100%;max-width:360px;height:150px;object-fit:cover;border-radius:10px;box-shadow:0 2px 6px #0004}
header span{font-size:20px;font-weight:bold}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.card h3{margin:0 0 8px}
</style>
</head>
<body>
<header>
  <img src="/1796061114585.jpg" alt="د کابل شپنی منظره - د افغانستان لاسته راوړنې">
  <span>د افغانستان لاسته راوړنې</span>
</header>
<div class="card"><h3>لومړۍ پوسټ</h3><p>دا د ازموینې پوسټ دی. ډیر ژر ریښتینې پوسټونه راځي.</p></div>
</body>
</html>`;

export default {
  async fetch() {
    return new Response(HTML, {
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  },
}; 
