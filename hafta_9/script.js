function Print(buton_value,box_id){
  const InputBox = document.getElementById(box_id);
  InputBox.textContent += buton_value;
}

function Clean(box_id){
  document.getElementById(box_id).textContent="";
}

function Hide(id){
  document.getElementById(id).classList.add("sakla");
}

function Show(id){
  document.getElementById(id).classList.remove("sakla");
}


/*///////////////////////////////////////////////////////////////////////////*/
/* FOR MODULE 1*/

function Calculate(input_id, result_id) {
  const ifade = document.getElementById(input_id).textContent.trim();
  const ResultBox = document.getElementById(result_id);
  const isaretler = ["+", "-", "x", "÷"];

  if (!ifade){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.textContent = "";
  }

  if (isaretler.includes(ifade[0]) || isaretler.includes(ifade[ifade.length - 1])) {
    alert("Eksik veya hatalı giriş yaptınız!");
    return;
  }

  for (let i = 0; i < ifade.length - 1; i++) {
    if (isaretler.includes(ifade[i]) && isaretler.includes(ifade[i + 1])) {
      alert("İki operatör yan yana gelemez!");
      return;
    }
  }

  const sayilar = ifade.split(/[+\-x÷]/).map(Number);
  const islemler = ifade.match(/[+\-x÷]/g) || [];

  for (let i = 0; i < islemler.length; i++) {
    if (islemler[i] === "x" || islemler[i] === "÷") {
      if (islemler[i] === "÷" && sayilar[i + 1] === 0) {
        alert("Sıfıra bölünemez!");
        return;
      }
      const sonuc = islemler[i] === "x"
        ? sayilar[i] * sayilar[i + 1]
        : sayilar[i] / sayilar[i + 1];
      sayilar.splice(i, 2, sonuc);
      islemler.splice(i, 1);
      i--;
    }
  }

  let toplam = sayilar[0];
  for (let i = 0; i < islemler.length; i++) {
    toplam = islemler[i] === "+" ? toplam + sayilar[i + 1] : toplam - sayilar[i + 1];
  }

  ResultBox.textContent = toplam;
}

/*/////////////////////////////////////////////////////////////*/
/* FOR MODULE 2*/

uzunluk = {"pm (Pikometre)" : 1e-12, "nm (Nanometre)" : 1e-9,  "μm (Mikrometre)" : 1e-6, "mm (Milimetre)" : 1e-3, "cm (Santimetre)" : 1e-2, "dm (Desimetre)" : 1e-1,
          "m (Metre)" : 1, "dam (Dekametre)" : 1e1, "hm (Hektometre)" : 1e2, "km (Kilometre)" : 1e3, "ft (Feet)" : 0.3048, "Mil": 1609.344}

alan = {"pm² (Pikometrekare)" : 1e-24, "nm² (Nanometrekare)" : 1e-18,  "μm² (Mikrometrekare)" : 1e-12, "mm² (Milimetrekare)" : 1e-6, "cm² (Santimetrekare)" : 1e-4, 
        "dm² (Desimetrekare)" : 1e-2, "m² (Metrekare)" : 1, "dam² (Dekametrekare)" : 1e2, "hm² (Hektometrekare)" : 1e4, "km² (Kilometrekare)" : 1e6, 
        "ft² (Feetkare)" : 0.09290304}
            
hacim = {"pm³ (Pikometreküp)" : 1e-36, "nm³ (Nanometreküp)" : 1e-27,  "μm³ (Mikrometreküp)" : 1e-18, "mm³ (Milimetreküp)" : 1e-9, "cm³ (Santimetreküp)" : 1e-6, 
        "dm³ (Desimetreküp)" : 1e-3, "m³ (Metreküp)" : 1, "dam³ (Dekametreküp)" : 1e3, "hm³ (Hektometreküp)" : 1e6, "km³ (Kilometreküp)" : 1e9, "ft³ (Feetküp)" : 0.028316846592}

sicaklik = {"Santigrat (°C)" : 1, "Kelvin (°K)" : 273.15}


function Convert(birim,input_id,output_id,amount_id,result_id){    
    let deger = Number(document.getElementById(amount_id).value.trim());
    let giris = document.getElementById(input_id).value;
    let cikis = document.getElementById(output_id).value;
    let ResultBox = document.getElementById(result_id);
    let result=0;

    if (giris==='Santigrat (°C)' && cikis==='Kelvin (°K)'){
      result = deger+273.15;
    } else if (giris==='Kelvin (°K)' && cikis==='Santigrat (°C)'){
      if (deger<0){
        alert("Mutlak sıcaklık 0 Kelvin'in altına düşemez!")
      }
      else{
        result = deger-273.15;
      }      
    } else{
      result = deger*(birim[giris]/birim[cikis]);
    }

    if (deger>1e20 || result>1e20 ){
      alert("Overflow hatası!");
    } else if (!deger || !giris || !cikis){
      alert("Eksik veya hatalı giriş yaptınız!");
    } else {
      ResultBox.textContent = result;
    }   
}

/*/////////////////////////////////////////////////////////////////////////////////////*/
/* FOR MODULE 3*/

sayi_tabani = {"Decimal":10 , "Binary":2 , "Hexadecimal":16 , "Octal":8}


function NumberConvert(value_id, input_id, output_id,result_id) {
    let deger = document.getElementById(value_id).value;
    let giris = document.getElementById(input_id).value;
    let cikis = document.getElementById(output_id).value;
    let ResultBox = document.getElementById(result_id);
  
    let sayi = parseInt(deger, sayi_tabani[giris]);
    let result = sayi.toString(sayi_tabani[cikis]).toUpperCase();

    if (console.error){
      alert("Hatalı giriş yaptınız!");
    } else {
      ResultBox.textContent = result;
    }
}

/*////////////////////////////////////////////////////////////////////*/
/* FOR MODULE 4*/

function LogicSyntaxController(input) {
    const cleanInput = input.replace(/\s+/g, '');
    const forbiddenParens = ["()", ")("];
    let depth = 0;

    if (cleanInput.length === 0) return false;

    for (const combo of forbiddenParens) {
        if (cleanInput.includes(combo)) return false;
    }
 
    for (const ch of cleanInput) {
        if (ch === "(") depth++;
        if (ch === ")") depth--;
        if (depth < 0) return false;
    }
    if (depth !== 0) return false;

    const isOperand = (ch) => ch === "0" || ch === "1";
    const isBinary = (ch) => ["∧", "∨", "⊕", "⇒", "⇔"].includes(ch);
    const isNot = (ch) => ch === "'";
    const first = cleanInput[0];
    const last = cleanInput[cleanInput.length - 1];

    if (isBinary(first) || isNot(first) || first === ")") return false;
    if (isBinary(last) || last === "(") return false;

    for (let i = 0; i < cleanInput.length - 1; i++) {
        const curr = cleanInput[i];
        const next = cleanInput[i + 1];

        if (isOperand(curr) && (isOperand(next) || next === "(")) return false;
        if (isBinary(curr) && (isBinary(next) || next === ")" || isNot(next))) return false;
        if (curr === "(" && (isBinary(next) || isNot(next))) return false;
        if (curr === ")" && (isOperand(next) || next === "(")) return false;
        if (isNot(curr) && (isOperand(next) || next === "(" || isNot(next))) return false;
    }
    return true;
}


function LogicSolver(box_id, result_id) {
  let input = document.getElementById(box_id).textContent.replace(/\s+/g, "");
  const ResultBox = document.getElementById(result_id);
 
  if (input.length > 0 && LogicSyntaxController(input)) {
    const coz = (t) => {
      while (/([01])'/.test(t)) t = t.replace(/([01])'/g, (_, v) => (v === "1" ? "0" : "1"));
      while (/([01])∧([01])/.test(t)) t = t.replace(/([01])∧([01])/g, (_, a, b) => (a === "1" && b === "1" ? "1" : "0"));
      while (/([01])⊕([01])/.test(t)) t = t.replace(/([01])⊕([01])/g, (_, a, b) => (a !== b ? "1" : "0"));
      while (/([01])(?:∨|v)([01])/.test(t)) t = t.replace(/([01])(?:∨|v)([01])/g, (_, a, b) => (a === "1" || b === "1" ? "1" : "0"));
      while (/([01])(?:→|⇒)([01])/.test(t)) t = t.replace(/([01])(?:→|⇒)([01])/g, (_, a, b) => (a === "1" && b === "0" ? "0" : "1"));
      while (/([01])⇔([01])/.test(t)) t = t.replace(/([01])⇔([01])/g, (_, a, b) => (a === b ? "1" : "0"));
      return t;
    };

    while (input.includes("(")) input = input.replace(/\(([^()]+)\)/g, (_, inner) => coz(inner));
    input = coz(input);

    ResultBox.textContent = input;

  }
  else{
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.textContent = "";
  }
}

/*//////////////////////////////////////////////////////*/
/* FOR MODULE 5*/

let row = 1, column = 1;

function CreateMatrix(id, box_id) {
  const amount = document.getElementById(box_id);
  if (id === 'increase_row') amount.textContent = ++row;
  else if (id === 'decrease_row') row > 1 ? amount.textContent = --row : alert("Satır ve sütun sayısı en az 1 olmalıdır.");
  else if (id === 'increase_column') amount.textContent = ++column;
  else if (id === 'decrease_column') column > 1 ? amount.textContent = --column : alert("Satır ve sütun sayısı en az 1 olmalıdır.");
  PrintMatrix("row", "column", "matrix");
}

function PrintMatrix(row_id, column_id, matrix_id) {
  row = Number(document.getElementById(row_id).textContent);
  column = Number(document.getElementById(column_id).textContent);
  const matrix = document.getElementById(matrix_id);
  matrix.style.display = "grid";
  matrix.style.gridTemplateColumns = `repeat(${column}, 50px)`;
  matrix.replaceChildren(...Array.from({ length: row * column }, () => Object.assign(document.createElement("input"), { type: "text" })));
}

function CalculateMatrix(matrix_id, choice_id, result_id) {
  const inputs = document.getElementById(matrix_id).querySelectorAll("input");
  const js_matrix = [];
  let index = 0;

  for (let i = 0; i < row; i++) {
    const js_row = [];
    for (let j = 0; j < column; j++) {
      const raw = inputs[index++].value.trim().replace(",", ".");
      const js_value = Number(raw);
      if (raw === "" || Number.isNaN(js_value)) return { error: "NaN", row: i, col: j };
      js_row.push(js_value);
    }
    js_matrix.push(js_row);
  }

  const choice = choice_id;
  const ResultBox = document.getElementById(result_id);
  const fmt = x => x?.re !== undefined
    ? `${+x.re.toFixed(3)}${Math.abs(x.im) > 1e-9 ? `${x.im >= 0 ? "+" : ""}${+x.im.toFixed(3)}i` : ""}`
    : String(typeof x === "number" ? +x.toFixed(3) : x);

  if (choice === 'ozvektor') {
    if (row !== column) return alert("Karesel olmayan matrislerin özvektörleri hesaplanamaz!");
    ResultBox.innerHTML = math.eigs(js_matrix).eigenvectors
      .map((e, i) => `λ${i + 1}=${fmt(e.value)} → [${(e.vector.toArray?.() ?? e.vector).map(v => fmt(Array.isArray(v) ? v[0] : v)).join(", ")}]`)
      .join("<br>");
  } else if (choice === 'ters') {
    if (row !== column) return alert("Karesel olmayan matrislerin tersi hesaplanamaz!");
    ResultBox.textContent = math.inv(js_matrix).map(r => r.map(n => (+n).toFixed(2)).join(", ")).join("\n");
  } else if (choice === 'determinant') {
    if (row !== column) return alert("Karesel olmayan matrislerin determinantı hesaplanamaz!");
    ResultBox.textContent = math.det(js_matrix);
  } else if (choice === 'transpoz') {
    ResultBox.textContent = math.transpose(js_matrix);
  } else console.log("seçim yok");

  return js_matrix;
}

/*///////////////////////////////////////////////////////*/
/* FOR MODULE 6*/

function Trigonometry(choice_id,angle_id,box_id){ 
  let angle = Number(document.getElementById(angle_id).value);
  let choice = document.getElementById(choice_id).value;
  let ResultBox = document.getElementById(box_id);

  const degreeToRadian = (angle) => (angle * Math.PI) / 180;

  if (choice=='sin') ResultBox.textContent = Math.sin(degreeToRadian(angle));
  else if (choice=='cos') ResultBox.textContent = Math.cos(degreeToRadian(angle));
  else if (choice=='tan') ResultBox.textContent = Math.tan(degreeToRadian(angle));
  else if (choice=='cot') ResultBox.textContent = 1 / (Math.tan(degreeToRadian(angle)));
  else if (choice=='sec') ResultBox.textContent = 1 / (Math.cos(degreeToRadian(angle)));    
  else if (choice=='cosec') ResultBox.textContent = 1 / (Math.sin(degreeToRadian(angle)));
  else 
    alert("Eksik veya hatalı giriş yaptınız!");
  
  if (!Number.isFinite(angle) || ResultBox.textContent >= 1.63e16){
    alert("Overflow hatası!")
    ResultBox.textContent = "";
  }
}

/*////////////////////////////////////////////////////////*/
/*FOR MODULE 7*/

function Limit(a_id,b_id,x_id,result_id){
  const a = document.getElementById(a_id).value;
  const b = document.getElementById(b_id).value;
  const x = document.getElementById(x_id).value;
  const ResultBox = document.getElementById(result_id);

  if(a==""|| b=="" || x==""){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value=""; 
    return;     
 }
    
  if(Number.isNaN(a)|| Number.isNaN(b) ||Number.isNaN(x)){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value="";
    return;
  }
  else{
    const result = (Number(a)*Number(x))+Number(b);
    ResultBox.textContent=result;
  }
}

function Derivative(a_id,b_id,result_id){
  const a = document.getElementById(a_id).value;
  const b = document.getElementById(b_id).value;
  const ResultBox = document.getElementById(result_id);

   if(a==""|| b==""){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value=""; 
    return;     
 }
  
  if(!Number.isFinite(Number(a))|| !Number.isFinite(Number(b))){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value="";
    return;
  }else{
    const result = Number(a);
    ResultBox.textContent=result;
  }
}

function Integral(a_id,b_id,result_id){
  const a = document.getElementById(a_id).value;
  const b = document.getElementById(b_id).value;
  const ResultBox = document.getElementById(result_id);

   if(a==""|| b==""){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value=""; 
    return;     
  }
  
  if(!Number.isFinite(Number(a))|| !Number.isFinite(Number(b))){
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.value="";
    return;
  }else{
    const result = `${Number(a)/2}x² + ${Number(b)}x + C`;
    ResultBox.textContent=result;
  }
}


/*///////////////////////////////////////////////////////////////////*/
/* FOR DATABASE*/

async function CreateUser(nameId, surnameId, emailId, usernameId, passwordId, messageId) {
  const Name = document.getElementById(nameId).value.trim();
  const Surname = document.getElementById(surnameId).value.trim();
  const Email = document.getElementById(emailId).value.trim();
  const Username = document.getElementById(usernameId).value.trim();
  const Password = document.getElementById(passwordId).value;

  if (!Name || !Surname || !Email || !Username || !Password) {
    alert( "Lütfen tüm alanları doldurun.");
    return;
  }

  try {
    const response = await fetch("/api/kayit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Name,
        Surname,
        Email,
        Username,
        Password,
      }),
    });

    await response.json();

    if (!response.ok) {
      alert("Kayıt sırasında bir hata oluştu.");
      return;
    }

    alert("Kayıt başarıyla eklendi!");

    Clean(nameId);
    Clean(surnameId);
    Clean(emailId);
    Clean(usernameId);
    Clean(passwordId);

  } catch (error) {
    console.error("İstek hatası:", error);
    alert("Sunucuya bağlanılamadı.");
  }
}


async function UserLogIn(usernameId, passwordId, messageId) {
  const Username = document.getElementById(usernameId).value.trim();
  const Password = document.getElementById(passwordId).value;
  const message = document.getElementById(messageId);

  try {
    const response = await fetch("/api/giris", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Username,
        Password,
      }),
    });

    if (!response.ok) {
      alert("Kullanıcı ad veya parolanızı yanlış girdiniz!");
      return false;
    }

    localStorage.setItem("aktifKullanici", Username);
    if (message) message.textContent = "";
    return true;
  } catch (error) {
    console.error("Giriş isteği hatası:", error);
    alert("Bir hata oluştu.");
    console.log("hata");
    return false;
  }
}


async function GirisIslemi() {
  const girisBasarili = await UserLogIn("username", "password", "message");

  if (girisBasarili) {
    window.location.href="forum.html";
  }
}


async function CreatePost(id) {
  const textarea = document.getElementById(id);
  const context = textarea.value.trim();
  const username = localStorage.getItem("aktifKullanici") || "anonim"; 

  try {
    const response = await fetch("/add-post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, context }),
    });

    const data = await response.json();
    alert(data.mesaj);

    if (response.ok) {
      textarea.value = "";
      Hide("new_post");
      await ListPosts("post_area");
    }
  } catch (error) {
    console.error("Hata:", error);
    alert("Sunucuya bağlanılamadı");
  }
}


async function ListPosts(post_area_id) {
  const postArea = document.getElementById(post_area_id);
  if (!postArea) return;

  try {
    const response = await fetch("/api/posts");
    const posts = await response.json();

    postArea.innerHTML = "";

    posts.forEach((post) => {
      const card = document.createElement("div");
      card.style.marginBottom = "16px";
      card.style.padding = "12px 14px";
      card.style.border = "1px solid #ffffff";
      card.style.borderRadius = "10px";

      const kullaniciSatiri = document.createElement("span");
      kullaniciSatiri.style.display = "block";
      kullaniciSatiri.style.fontWeight = "bold";
      kullaniciSatiri.style.marginBottom = "6px";
      kullaniciSatiri.textContent = `@${post.Username || "anonim"}`;

      const icerikSatiri = document.createElement("span");
      icerikSatiri.style.display = "block";
      icerikSatiri.style.whiteSpace = "pre-line";
      icerikSatiri.style.marginBottom = "10px";
      icerikSatiri.textContent = post.Context;

      const actionsRow = document.createElement("div");
      actionsRow.style.display = "flex";
      actionsRow.style.alignItems = "center";
      actionsRow.style.gap = "12px";


      function LikeEvent(img) {
        img.src = img.src.includes("unlike-img.png") ? "images/like-img.png" : "images/unlike-img.png";
      }

      const LikeImg = document.createElement("img");
      LikeImg.src = "images/unlike-img.png";
      LikeImg.title = "Like";

      const LikeButton = document.createElement("a");
      LikeButton.className = "begeni-yorum-butonu";
      LikeButton.href = "#";
      LikeButton.appendChild(LikeImg);
      LikeButton.onclick = (e) => { e.preventDefault(); LikeEvent(LikeImg); };
      LikeButton.appendChild(LikeImg);


      function CommentEvent(post_id) {
        current_post_id = post_id
        Show("new_comment");
      }

      const CommentImg = document.createElement("img");
      CommentImg.src = "images/comment-img.png";
      CommentImg.title = "Comment";

      const CommentButton = document.createElement("a");
      CommentButton.className = "begeni-yorum-butonu";
      CommentButton.href = "#";
      CommentButton.appendChild(CommentImg);
      CommentButton.onclick = (e) => { e.preventDefault(); Hide('post_area'); CommentEvent(post.ID); };
      

      actionsRow.appendChild(LikeButton);
      actionsRow.appendChild(CommentButton);
      card.appendChild(kullaniciSatiri);
      card.appendChild(icerikSatiri);
      card.appendChild(actionsRow);
      postArea.appendChild(card);     
    });

  } catch (error) {
    console.error("Gönderiler yüklenemedi:", error);
  }
}


ListPosts("post_area");

let current_post_id = null;

async function CreateComment(box_id) {
  const box = document.getElementById(box_id);
  const Context = box.value.trim();
  const Username = localStorage.getItem("aktifKullanici") || "anonim";

  if (!Context) {
    alert("Eksik veya hatalı giriş yaptınız!"); 
    return;
  }
  
  try {
    const response = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        PostID: current_post_id,
        Username,
        Context,
      }),
    });

    const data = await response.json();
    alert(data.mesaj || "Yorum başarıyla kaydedildi.");

    if (response.ok) {
      box.value = "";
      Hide("new_comment");
      await ListPosts("post_area");
    }
  } catch (error) {
    console.error("Yorum hatası:", error);
    alert("Sunucuya bağlanılamadı.");
  }
}
