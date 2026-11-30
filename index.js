const HTML = `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>د افغانستان لاسته راوړنې</title>
<style>
body{font-family:sans-serif;background:#f7f8fc;margin:0;color:#111827}
header{background:#0f766e;color:#fff;padding:20px;text-align:center;font-size:20px}
.card{background:#fff;margin:12px;padding:16px;border-radius:12px;box-shadow:0 1px 4px #0002}
.card h3{margin:0 0 8px}
</style>
</head>
<body>
<header>د افغانستان لاسته راوړنې</header>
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
