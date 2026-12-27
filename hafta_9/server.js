const http = require("http");
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const klasorYolu = __dirname;
const dbYolu = path.join(klasorYolu, "database.db");
const db = new DatabaseSync(dbYolu);

db.exec(`
  CREATE TABLE IF NOT EXISTS Users (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Name TEXT,
    Surname TEXT,
    Email TEXT,
    Username TEXT UNIQUE,
    Password TEXT
  )
`);

const insertStmt = db.prepare(`
  INSERT INTO Users (Name, Surname, Email, Username, Password)
  VALUES (?, ?, ?, ?, ?)
`);

const selectLoginStmt = db.prepare(`
  SELECT ID, Username FROM Users WHERE Username = ? AND Password = ?
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS Posts (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Username TEXT,
    Context TEXT
  )
`);

const insertPostStmt = db.prepare(
  "INSERT INTO Posts (Username, Context) VALUES (?, ?)"
);

const selectPostsStmt = db.prepare(
  "SELECT ID, Username, Context FROM Posts ORDER BY ID DESC"
);

db.exec(`
  CREATE TABLE IF NOT EXISTS Comments (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    PostID INTEGER,
    Username TEXT,
    Context TEXT
  )
`);

const insertCommentStmt = db.prepare(
  "INSERT INTO Comments (PostID, Username, Context) VALUES (?, ?, ?)"
);

const selectCommentsByPostStmt = db.prepare(
  "SELECT ID, PostID, Username, Context FROM Comments WHERE PostID = ? ORDER BY ID ASC"
);

const mimeTipleri = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  const urlYolu = req.url.split("?")[0];

  if (req.method === "POST" && urlYolu === "/api/kayit") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { Name, Surname, Email, Username, Password } = JSON.parse(body || "{}");

        const nameTemiz = (Name || "").trim();
        const surnameTemiz = (Surname || "").trim();
        const emailTemiz = (Email || "").trim();
        const usernameTemiz = (Username || "").trim();
        const passwordTemiz = Password || "";

        if (!nameTemiz || !surnameTemiz || !emailTemiz || !usernameTemiz || !passwordTemiz) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "Tüm alanlar zorunludur." }));
        }

        insertStmt.run(nameTemiz, surnameTemiz, emailTemiz, usernameTemiz, passwordTemiz);

        res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Kullanıcı başarıyla kaydedildi." }));
      } catch (err) {
        if (err && (err.code === "SQLITE_CONSTRAINT_UNIQUE" || String(err.message).includes("UNIQUE"))) {
          res.writeHead(409, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "Bu kullanıcı adı zaten alınmış." }));
        }

        console.error("Veritabanı hatası:", err);
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Veritabanına kaydedilirken hata oluştu." }));
      }
    });
    return;
  }

  if (req.method === "POST" && urlYolu === "/api/giris") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { Username, Password } = JSON.parse(body || "{}");
        const usernameTemiz = (Username || "").trim();
        const passwordTemiz = Password || "";

        if (!usernameTemiz || !passwordTemiz) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "hata" }));
        }

        const kayit = selectLoginStmt.get(usernameTemiz, passwordTemiz);

        if (!kayit) {
          res.writeHead(401, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "hata" }));
        }

        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "başarılı", username: kayit.Username || usernameTemiz }));
      } catch (err) {
        console.error("Giriş hatası:", err);
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "hata" }));
      }
    });
    return;
  }

  if (req.method === "POST" && urlYolu === "/add-post") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { username, context } = JSON.parse(body || "{}");
        const usernameTemiz = (username || "anonim").trim();
        const contextTemiz = (context || "").trim();

        if (!contextTemiz) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "İçerik boş olamaz." }));
        }

        insertPostStmt.run(usernameTemiz, contextTemiz);

        res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Post başarıyla kaydedildi." }));
      } catch (err) {
        console.error("Kaydetme hatası:", err);
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Veritabanına kaydedilirken hata oluştu." }));
      }
    });
    return;
  }

  if (req.method === "GET" && urlYolu === "/api/posts") {
    try {
      const posts = selectPostsStmt.all();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify(posts));
    } catch (err) {
      console.error("Gönderi okuma hatası:", err);
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ mesaj: "Gönderiler alınamadı." }));
    }
  }


  if (req.method === "POST" && urlYolu === "/api/comments") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const postIdSayi = Number(data.postId ?? data.PostID);
        const usernameTemiz = String(data.Username ?? data.username ?? "anonim").trim();
        const contextTemiz = String(data.Context ?? data.comment ?? data.context ?? "").trim();

        if (!postIdSayi || !contextTemiz) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify({ mesaj: "Yorum boş olamaz!" }));
        }

        insertCommentStmt.run(postIdSayi, usernameTemiz || "anonim", contextTemiz);

        res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Yorum başarıyla kaydedildi." }));
      } catch (err) {
        console.error("Yorum kaydetme hatası:", err);
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ mesaj: "Veritabanına kaydedilirken hata oluştu." }));
      }
    });
    return;
  }


  if (req.method === "GET" && urlYolu === "/api/comments") {
    try {
      const params = new URL(req.url, "http://127.0.0.1").searchParams;
      const postIdSayi = Number(params.get("postId"));
      if (!postIdSayi) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({ mesaj: "Geçersiz postId." }));
      }

      const comments = selectCommentsByPostStmt.all(postIdSayi);
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify(comments));
    } catch (err) {
      console.error("Yorum okuma hatası:", err);
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ mesaj: "Yorumlar alınamadı." }));
    }
  }

  const hedefDosya = urlYolu === "/" ? "sign_up.html" : urlYolu.replace(/^\/+/, "");
  const tamYol = path.resolve(klasorYolu, hedefDosya);

  if (!tamYol.startsWith(klasorYolu)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Erişim engellendi.");
  }

  fs.readFile(tamYol, (err, icerik) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Dosya bulunamadı.");
    }

    const uzanti = path.extname(tamYol).toLowerCase();
    const contentType = mimeTipleri[uzanti] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    res.end(icerik);
  });
});


server.listen(3000, "127.0.0.1", () => {
  console.log("Sunucu çalışıyor: http://127.0.0.1:3000/sign_up.html");
});