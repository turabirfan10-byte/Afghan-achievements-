const ADMIN_EMAILS = [
  "turabirfan9@gmail.com",
  "turabirfan10@gmail.com",
  "turabirfan3@gmail.com",
  "turabirfan5@gmail.com"
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      await ensureTables(env.DB);
    } catch (e) {
      return json({ error: "Database error: " + e.message }, 500);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204 });
    }

    // 1. Google Login & Token Verification
    if (path === "/api/auth/google" && request.method === "POST") {
      const { credential } = await request.json();
      if (!credential) return json({ error: "Google credential missing" }, 400);

      const verifyRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
      );
      if (!verifyRes.ok) {
        return json({ error: "د ګوګل حساب تایید نشو" }, 401);
      }

      const payload = await verifyRes.json();
      if (payload.aud !== env.GOOGLE_CLIENT_ID) {
        return json({ error: "Client ID سمون نه خوري" }, 401);
      }

      const email = String(payload.email || "").toLowerCase().trim();
      const googleSub = String(payload.sub || "");
      const defaultName = String(payload.name || email.split("@")[0]);
      const avatar = String(payload.picture || "");

      let user = await env.DB.prepare("SELECT * FROM users WHERE email = ?")
        .bind(email)
        .first();

      const sessionToken = crypto.randomUUID() + "-" + crypto.randomUUID();
      const now = new Date().toISOString();

      if (!user) {
        const res = await env.DB.prepare(
          "INSERT INTO users (google_sub, email, display_name, avatar, session_token, created_at) VALUES (?, ?, ?, ?, ?, ?)"
        )
          .bind(googleSub, email, defaultName, avatar, sessionToken, now)
          .run();

        user = {
          id: res.meta.last_row_id,
          email,
          display_name: defaultName,
          avatar,
          needs_name: true
        };
      } else {
        await env.DB.prepare(
          "UPDATE users SET session_token = ?, avatar = ? WHERE id = ?"
        )
          .bind(sessionToken, avatar, user.id)
          .run();
        user.needs_name = false;
      }

      return json({
        token: sessionToken,
        user: {
          id: user.id,
          email: user.email,
          display_name: user.display_name,
          avatar: user.avatar,
          is_admin: ADMIN_EMAILS.includes(email),
          needs_name: user.needs_name
        }
      });
    }

    // 2. Get Current Session User
    if (path === "/api/me" && request.method === "GET") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      return json({
        user: {
          id: user.id,
          email: user.email,
          display_name: user.display_name,
          avatar: user.avatar,
          is_admin: ADMIN_EMAILS.includes(user.email.toLowerCase())
        }
      });
    }

    // 3. Update Display Name
    if (path === "/api/profile" && request.method === "POST") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      const { display_name } = await request.json();
      const cleanName = String(display_name || "").trim();
      if (cleanName.length < 2 || cleanName.length > 40) {
        return json({ error: "نوم باید له ۲ تر ۴۰ تورو پورې وي" }, 400);
      }

      await env.DB.prepare("UPDATE users SET display_name = ? WHERE id = ?")
        .bind(cleanName, user.id)
        .run();

      return json({
        ok: true,
        display_name: cleanName
      });
    }

    // 4. Search Users by Display Name
    if (path === "/api/users/search" && request.method === "GET") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      const q = String(url.searchParams.get("q") || "").trim();
      let rows;
      if (q) {
        rows = await env.DB.prepare(
          "SELECT id, display_name, avatar FROM users WHERE id != ? AND display_name LIKE ? ORDER BY display_name ASC LIMIT 30"
        )
          .bind(user.id, `%${q}%`)
          .all();
      } else {
        rows = await env.DB.prepare(
          "SELECT id, display_name, avatar FROM users WHERE id != ? ORDER BY id DESC LIMIT 30"
        )
          .bind(user.id)
          .all();
      }

      return json({ users: rows.results || [] });
    }

    // 5. Get Conversations List
    if (path === "/api/conversations" && request.method === "GET") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      const rows = await env.DB.prepare(`
        SELECT 
          u.id,
          u.display_name,
          u.avatar,
          (
            SELECT content FROM messages 
            WHERE (sender_id = ? AND receiver_id = u.id) 
               OR (sender_id = u.id AND receiver_id = ?)
            ORDER BY id DESC LIMIT 1
          ) AS last_message,
          (
            SELECT created_at FROM messages 
            WHERE (sender_id = ? AND receiver_id = u.id) 
               OR (sender_id = u.id AND receiver_id = ?)
            ORDER BY id DESC LIMIT 1
          ) AS last_time
        FROM users u
        WHERE u.id != ?
          AND EXISTS (
            SELECT 1 FROM messages m
            WHERE (m.sender_id = ? AND m.receiver_id = u.id)
               OR (m.sender_id = u.id AND m.receiver_id = ?)
          )
        ORDER BY last_time DESC
      `)
        .bind(user.id, user.id, user.id, user.id, user.id, user.id, user.id)
        .all();

      return json({ conversations: rows.results || [] });
    }

    // 6. Get Private Messages with a Specific User
    if (path === "/api/messages" && request.method === "GET") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      const peerId = Number(url.searchParams.get("user_id") || 0);
      if (!peerId) return json({ error: "Invalid user_id" }, 400);

      const rows = await env.DB.prepare(`
        SELECT id, sender_id, receiver_id, content, created_at
        FROM messages
        WHERE (sender_id = ? AND receiver_id = ?)
           OR (sender_id = ? AND receiver_id = ?)
        ORDER BY id ASC
        LIMIT 200
      `)
        .bind(user.id, peerId, peerId, user.id)
        .all();

      return json({ messages: rows.results || [] });
    }

    // 7. Send Private Message
    if (path === "/api/messages" && request.method === "POST") {
      const user = await getAuthUser(request, env.DB);
      if (!user) return json({ error: "Unauthorized" }, 401);

      const { receiver_id, content } = await request.json();
      const receiverId = Number(receiver_id || 0);
      const text = String(content || "").trim();

      if (!receiverId || receiverId === user.id) {
        return json({ error: "سم ترلاسه کوونکی وټاکئ" }, 400);
      }
      if (!text || text.length > 2000) {
        return json({ error: "پیغام نشي خالي کېدای" }, 400);
      }

      const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?")
        .bind(receiverId)
        .first();
      if (!target) return json({ error: "کاروونکی ونه موندل شو" }, 404);

      const now = new Date().toISOString();
      const res = await env.DB.prepare(
        "INSERT INTO messages (sender_id, receiver_id, content, created_at) VALUES (?, ?, ?, ?)"
      )
        .bind(user.id, receiverId, text, now)
        .run();

      return json({
        ok: true,
        message: {
          id: res.meta.last_row_id,
          sender_id: user.id,
          receiver_id: receiverId,
          content: text,
          created_at: now
        }
      });
    }

    // 8. Admin Only: View All Messages Across All Users
    if (path === "/api/admin/messages" && request.method === "GET") {
      const user = await getAuthUser(request, env.DB);
      if (!user || !ADMIN_EMAILS.includes(user.email.toLowerCase())) {
        return json({ error: "يوازې ادمین ته اجازه شته" }, 403);
      }

      const rows = await env.DB.prepare(`
        SELECT 
          m.id,
          m.content,
          m.created_at,
          s.display_name AS sender_name,
          s.email AS sender_email,
          r.display_name AS receiver_name,
          r.email AS receiver_email
        FROM messages m
        JOIN users s ON m.sender_id = s.id
        JOIN users r ON m.receiver_id = r.id
        ORDER BY m.id DESC
        LIMIT 300
      `).all();

      return json({ messages: rows.results || [] });
    }

    // Serve Frontend App
    return new Response(renderHTML(env.GOOGLE_CLIENT_ID || ""), {
      headers: {
        "Content-Type": "text/html; charset=utf-8"
      }
    });
  }
};

async function ensureTables(db) {
  await db.batch([
    db.prepare(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        google_sub TEXT,
        email TEXT UNIQUE NOT NULL,
        display_name TEXT NOT NULL,
        avatar TEXT,
        session_token TEXT,
        created_at TEXT
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sender_id INTEGER NOT NULL,
        receiver_id INTEGER NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL
      )
    `)
  ]);
}

async function getAuthUser(request, db) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  return await db.prepare("SELECT * FROM users WHERE session_token = ?")
    .bind(token)
    .first();
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}

function renderHTML(googleClientId) {
  return `<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>د افغانستان لاسته راوړنې - خصوصي مسینجر</title>
  <script src="https://accounts.google.com/gsi/client" async defer></script>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: #0f172a; color: #f8fafc; }
    .container { max-width: 680px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; background: #1e293b; }
    header { background: #0f172a; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; }
    header h1 { margin: 0; font-size: 17px; color: #38bdf8; }
    .btn { background: #0284c7; color: #fff; border: none; padding: 8px 13px; border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: 600; }
    .btn.secondary { background: #334155; }
    .btn.admin { background: #d97706; }
    .btn.danger { background: #dc2626; }
    .card { padding: 24px 18px; text-align: center; margin: auto 16px; background: #0f172a; border-radius: 14px; border: 1px solid #334155; }
    .tabs { display: flex; background: #0f172a; border-bottom: 1px solid #334155; }
    .tab { flex: 1; padding: 12px; text-align: center; cursor: pointer; font-size: 14px; color: #94a3b8; border-bottom: 2px solid transparent; }
    .tab.active { color: #38bdf8; border-bottom-color: #38bdf8; font-weight: 700; }
    .section { padding: 14px; flex: 1; display: flex; flex-direction: column; }
    input[type="text"] { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid #475569; background: #0f172a; color: #fff; font-size: 14px; outline: none; }
    .user-item { display: flex; align-items: center; justify-content: space-between; padding: 11px 12px; background: #0f172a; border-radius: 10px; margin-top: 9px; cursor: pointer; border: 1px solid #334155; }
    .user-item:hover { border-color: #38bdf8; }
    .user-info { display: flex; align-items: center; gap: 10px; }
    .avatar { width: 38px; height: 38px; border-radius: 50%; background: #334155; object-fit: cover; }
    .muted { color: #94a3b8; font-size: 12px; }
    .chat-box { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding: 10px 0; max-height: 60vh; }
    .msg { max-width: 78%; padding: 9px 13px; border-radius: 12px; font-size: 14px; line-height: 1.5; word-wrap: break-word; }
    .msg.mine { align-self: flex-start; background: #0284c7; color: #fff; }
    .msg.theirs { align-self: flex-end; background: #334155; color: #f8fafc; }
    .msg-time { display: block; font-size: 10px; opacity: 0.75; margin-top: 4px; }
    .chat-form { display: flex; gap: 8px; margin-top: auto; padding-top: 10px; border-top: 1px solid #334155; }
    .admin-card { background: #0f172a; border: 1px solid #475569; border-radius: 10px; padding: 11px; margin-top: 9px; font-size: 13px; }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>د افغانستان لاسته راوړنې</h1>
      <div id="headerActions" class="hidden" style="display:flex; gap:6px; align-items:center;">
        <button class="btn secondary" onclick="openProfileModal()">نوم بدلول</button>
        <button class="btn danger" onclick="logout()">وتل</button>
      </div>
    </header>

    <!-- Login Screen -->
    <div id="loginView" class="card">
      <h2 style="margin-top:0;">په جیمیل حساب ننوځئ</h2>
      <p class="muted" style="margin-bottom:20px;">د خصوصي پیغامونو استولو او نورو کاروونکو موندلو لپاره خپل جیمیل حساب وصل کړئ.</p>
      <div style="display:flex; justify-content:center;">
        <div id="g_id_onload"
             data-client_id="${googleClientId}"
             data-callback="handleGoogleCredential"
             data-auto_prompt="false">
        </div>
        <div class="g_id_signin"
             data-type="standard"
             data-size="large"
             data-theme="outline"
             data-text="sign_in_with"
             data-shape="rectangular"
             data-logo_alignment="left">
        </div>
      </div>
      <p id="loginError" style="color:#f87171; font-size:13px; margin-top:14px;"></p>
    </div>

    <!-- Name Setup Screen -->
    <div id="nameView" class="card hidden">
      <h2 style="margin-top:0;">خپل نوم ثبت کړئ</h2>
      <p class="muted">نور کاروونکي به تاسو په همدې نوم پېژني او لټوي.</p>
      <input type="text" id="displayNameInput" placeholder="خپل بشپړ نوم دلته ولیکئ..." />
      <button class="btn" style="width:100%; margin-top:12px; padding:11px;" onclick="saveDisplayName()">نوم خوندي کړئ</button>
      <p id="nameError" style="color:#f87171; font-size:13px; margin-top:10px;"></p>
    </div>

    <!-- Main Messenger View -->
    <div id="appView" class="hidden" style="display:flex; flex-direction:column; flex:1;">
      <div class="tabs">
        <div class="tab active" id="tabChats" onclick="switchTab('chats')">خبرې</div>
        <div class="tab" id="tabSearch" onclick="switchTab('search')">د نوم لټون</div>
        <div class="tab hidden" id="tabAdmin" onclick="switchTab('admin')">ادمین (ټول پیغامونه)</div>
      </div>

      <!-- Conversations Tab -->
      <div id="viewChats" class="section">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="muted">ستاسو وروستۍ خبرې:</span>
          <button class="btn secondary" onclick="loadConversations()">تازه کول</button>
        </div>
        <div id="conversationsList"></div>
      </div>

      <!-- Search Users Tab -->
      <div id="viewSearch" class="section hidden">
        <input type="text" id="searchInput" placeholder="د کاروونکي نوم ولیکئ..." oninput="searchUsers()" />
        <div id="searchResults"></div>
      </div>

      <!-- Private Chat Room -->
      <div id="viewChatRoom" class="section hidden">
        <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; border-bottom:1px solid #334155;">
          <strong id="chatPeerName"></strong>
          <button class="btn secondary" onclick="closeChatRoom()">شاته</button>
        </div>
        <div id="chatMessages" class="chat-box"></div>
        <div class="chat-form">
          <input type="text" id="messageInput" placeholder="خپل خصوصي پیغام ولیکئ..." onkeydown="if(event.key==='Enter') sendMessage()" />
          <button class="btn" onclick="sendMessage()">لېږل</button>
        </div>
      </div>

      <!-- Admin Tab -->
      <div id="viewAdmin" class="section hidden">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="color:#fbbf24;">د ټولو کاروونکو پیغامونه (ادمین)</strong>
          <button class="btn admin" onclick="loadAdminMessages()">تازه کول</button>
        </div>
        <div id="adminMessagesList"></div>
      </div>
    </div>
  </div>

  <script>
    let token = localStorage.getItem("session_token") || "";
    let currentUser = null;
    let activePeer = null;
    let pollTimer = null;

    window.addEventListener("DOMContentLoaded", async () => {
      if (token) {
        await fetchMe();
      }
    });

    async function handleGoogleCredential(response) {
      document.getElementById("loginError").textContent = "د تایید په حال کې...";
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential })
      });
      const data = await res.json();
      if (!res.ok) {
        document.getElementById("loginError").textContent = data.error || "ننوتل ناکام شول";
        return;
      }
      token = data.token;
      localStorage.setItem("session_token", token);
      currentUser = data.user;
      document.getElementById("loginError").textContent = "";

      if (currentUser.needs_name) {
        showNameSetup(currentUser.display_name);
      } else {
        enterApp();
      }
    }

    async function fetchMe() {
      const res = await fetch("/api/me", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (!res.ok) {
        logout();
        return;
      }
      const data = await res.json();
      currentUser = data.user;
      enterApp();
    }

    function showNameSetup(prefill = "") {
      document.getElementById("loginView").classList.add("hidden");
      document.getElementById("appView").classList.add("hidden");
      document.getElementById("nameView").classList.remove("hidden");
      document.getElementById("displayNameInput").value = prefill;
    }

    function openProfileModal() {
      showNameSetup(currentUser ? currentUser.display_name : "");
    }

    async function saveDisplayName() {
      const name = document.getElementById("displayNameInput").value.trim();
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ display_name: name })
      });
      const data = await res.json();
      if (!res.ok) {
        document.getElementById("nameError").textContent = data.error || "تېروتنه وشوه";
        return;
      }
      currentUser.display_name = data.display_name;
      document.getElementById("nameError").textContent = "";
      enterApp();
    }

    function enterApp() {
      document.getElementById("loginView").classList.add("hidden");
      document.getElementById("nameView").classList.add("hidden");
      document.getElementById("appView").classList.remove("hidden");
      document.getElementById("headerActions").classList.remove("hidden");

      if (currentUser && currentUser.is_admin) {
        document.getElementById("tabAdmin").classList.remove("hidden");
      } else {
        document.getElementById("tabAdmin").classList.add("hidden");
      }
      switchTab("chats");
    }

    function switchTab(tab) {
      if (pollTimer) clearInterval(pollTimer);
      activePeer = null;

      ["tabChats", "tabSearch", "tabAdmin"].forEach(id => {
        document.getElementById(id).classList.remove("active");
      });
      ["viewChats", "viewSearch", "viewChatRoom", "viewAdmin"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
      });

      if (tab === "chats") {
        document.getElementById("tabChats").classList.add("active");
        document.getElementById("viewChats").classList.remove("hidden");
        loadConversations();
      } else if (tab === "search") {
        document.getElementById("tabSearch").classList.add("active");
        document.getElementById("viewSearch").classList.remove("hidden");
        searchUsers();
      } else if (tab === "admin") {
        document.getElementById("tabAdmin").classList.add("active");
        document.getElementById("viewAdmin").classList.remove("hidden");
        loadAdminMessages();
      }
    }

    async function loadConversations() {
      const res = await fetch("/api/conversations", {
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await res.json();
      const box = document.getElementById("conversationsList");
      const list = data.conversations || [];

      if (!list.length) {
        box.innerHTML = '<p class="muted" style="margin-top:16px;">تر اوسه مو له چا سره خبرې نه دي کړې. د "د نوم لټون" برخې ته لاړ شئ.</p>';
        return;
      }

      box.innerHTML = list.map(u => \`
        <div class="user-item" onclick="openChat(\${u.id}, '\${escapeHtml(u.display_name)}')">
          <div class="user-info">
            <img class="avatar" src="\${u.avatar || ''}" onerror="this.style.display='none'" />
            <div>
              <strong>\${escapeHtml(u.display_name)}</strong>
              <div class="muted">\${escapeHtml(u.last_message || '')}</div>
            </div>
          </div>
          <span class="muted">خلاصول</span>
        </div>
      \`).join("");
    }

    async function searchUsers() {
      const q = document.getElementById("searchInput").value.trim();
      const res = await fetch("/api/users/search?q=" + encodeURIComponent(q), {
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await res.json();
      const box = document.getElementById("searchResults");
      const list = data.users || [];

      if (!list.length) {
        box.innerHTML = '<p class="muted" style="margin-top:16px;">په دې نوم کوم کاروونکی ونه موندل شو.</p>';
        return;
      }

      box.innerHTML = list.map(u => \`
        <div class="user-item" onclick="openChat(\${u.id}, '\${escapeHtml(u.display_name)}')">
          <div class="user-info">
            <img class="avatar" src="\${u.avatar || ''}" onerror="this.style.display='none'" />
            <strong>\${escapeHtml(u.display_name)}</strong>
          </div>
          <button class="btn">پیغام</button>
        </div>
      \`).join("");
    }

    async function openChat(peerId, peerName) {
      activePeer = { id: peerId, name: peerName };
      ["viewChats", "viewSearch", "viewAdmin"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
      });
      document.getElementById("viewChatRoom").classList.remove("hidden");
      document.getElementById("chatPeerName").textContent = peerName;

      await loadChatMessages();
      if (pollTimer) clearInterval(pollTimer);
      pollTimer = setInterval(loadChatMessages, 4000);
    }

    function closeChatRoom() {
      if (pollTimer) clearInterval(pollTimer);
      activePeer = null;
      switchTab("chats");
    }

    async function loadChatMessages() {
      if (!activePeer) return;
      const res = await fetch("/api/messages?user_id=" + activePeer.id, {
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await res.json();
      const box = document.getElementById("chatMessages");
      const list = data.messages || [];

      box.innerHTML = list.map(m => {
        const mine = m.sender_id === currentUser.id;
        return \`
          <div class="msg \${mine ? 'mine' : 'theirs'}">
            \${escapeHtml(m.content)}
            <span class="msg-time">\${new Date(m.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
          </div>
        \`;
      }).join("");
      box.scrollTop = box.scrollHeight;
    }

    async function sendMessage() {
      if (!activePeer) return;
      const input = document.getElementById("messageInput");
      const content = input.value.trim();
      if (!content) return;

      input.value = "";
      await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          receiver_id: activePeer.id,
          content
        })
      });
      await loadChatMessages();
    }

    async function loadAdminMessages() {
      const res = await fetch("/api/admin/messages", {
        headers: { "Authorization": "Bearer " + token }
      });
      const data = await res.json();
      const box = document.getElementById("adminMessagesList");
      const list = data.messages || [];

      if (!list.length) {
        box.innerHTML = '<p class="muted" style="margin-top:16px;">تر اوسه هېڅ پیغام نه دی لېږل شوی.</p>';
        return;
      }

      box.innerHTML = list.map(m => \`
        <div class="admin-card">
          <div style="color:#38bdf8; font-weight:600;">
            له: \${escapeHtml(m.sender_name)} (\${escapeHtml(m.sender_email)}) 
            ← ته: \${escapeHtml(m.receiver_name)} (\${escapeHtml(m.receiver_email)})
          </div>
          <div style="margin-top:6px;">\${escapeHtml(m.content)}</div>
          <div class="muted" style="margin-top:4px;">\${new Date(m.created_at).toLocaleString()}</div>
        </div>
      \`).join("");
    }

    function logout() {
      localStorage.removeItem("session_token");
      token = "";
      currentUser = null;
      if (pollTimer) clearInterval(pollTimer);
      document.getElementById("headerActions").classList.add("hidden");
      document.getElementById("appView").classList.add("hidden");
      document.getElementById("nameView").classList.add("hidden");
      document.getElementById("loginView").classList.remove("hidden");
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
  </script>
</body>
</html>`;
} 
