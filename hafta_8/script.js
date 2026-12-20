function Yazdir(buton_value,box_id){
    const InputBox = document.getElementById(box_id);
    InputBox.value += buton_value;
}

function Temizle(box_id){
    document.getElementById(box_id).value="";
}

/*/////////////////////////////////////////////*/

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

function LogicSyntaxController(input) { 
  const forbiddenParens = ["()", "))", "((", ")("];
  for (const combo of forbiddenParens) {
    if (input.includes(combo)) {
      return false;
    }
  }

  let depth = 0;

  for (const ch of input) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (depth < 0) return false;
  }
  if (depth !== 0) return false;

  const isOperand = (ch) => /^[a-zA-Z01]$/.test(ch);
  const isBinary = (ch) => ["∧", "∨", "→", "⊕", "⇔"].includes(ch);
  const isNot = (ch) => ch === "'";

  const first = input[0];
  const last = input[input.length - 1];

  if (isBinary(first) || isNot(first) || first === ")") return false; 
  if (isBinary(last) || last === "(") return false;
  

  for (let i = 0; i < input.length - 1; i++) {
    const curr = input[i];
    const next = input[i + 1];

    if (isOperand(curr) && isOperand(next)) return false;
    if (isOperand(curr) && next === "(") return false;  
    if (isBinary(curr) && (isBinary(next) || next === ")" || isNot(next))) return false;  
    if (curr === "(" && (isBinary(next) || isNot(next))) return false;  
    if (curr === ")" && (isOperand(next) || next === "(")) return false;  
    if (isNot(curr) && (isOperand(next) || next === "(")) return false;   
  }

  return true;
}


function LogicSolver(input_id,result_id){
  const preposition = document.getElementById(input_id).value;
  const input = preposition.trim().replace(/\s+/g, "");
  const ResultBox = document.getElementById(result_id);

  const valid = /^[a-zA-Z∧∨→⊕⇔)('01]+$/;

  if (input.length > 0 && valid.test(input)) {
    const is_true = LogicSyntaxController(input);
    
    if (is_true) {
      ResultBox.textContent = input;
    } else {
      alert("Eksik veya hatalı giriş yaptınız!");
      ResultBox.textContent = "";
    }

  } else {
    alert("Eksik veya hatalı giriş yaptınız!");
    ResultBox.textContent = "";
  } 
}

/*///////////////////////////////////////////////////////////////////*/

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

    Temizle(nameId);
    Temizle(surnameId);
    Temizle(emailId);
    Temizle(usernameId);
    Temizle(passwordId);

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

/*///////////////////////////////////////////////*/

function Hide(id){
  document.getElementById(id).classList.add("sakla");
}

function Show(id){
  document.getElementById(id).classList.remove("sakla");
}

/*///////////////////////////////////////////////*/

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
      await ListPosts("post-area");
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
      card.style.padding = "10px";
      card.style.borderBottom = "1px solid #1592b2";
    
      const kullaniciSatiri = document.createElement("span");
      kullaniciSatiri.style.display = "block";
      kullaniciSatiri.style.fontWeight = "bold";
      kullaniciSatiri.textContent = `@${post.Username || "anonim"}`;

      const icerikSatiri = document.createElement("span");
      icerikSatiri.style.display = "block";
      icerikSatiri.style.whiteSpace = "pre-line";
      icerikSatiri.textContent = post.Context;

      const LikeImg = document.createElement("img");
      LikeImg.src = "images/like-img.jpg";
      LikeImg.title = "Like";

      const LikeButton = document.createElement("a");
      LikeButton.className = "begeni-yorum-butonu";
      LikeButton.href = "#";
  
      const CommentImg = document.createElement("img");
      LikeImg.src = "images/comment-img.png";
      LikeImg.title = "Comment";
    
      const CommentButton = document.createElement("a");
      CommentButton.className = "begeni-yorum-butonu";
      CommentButton.href = "#";

      card.appendChild(kullaniciSatiri);
      card.appendChild(icerikSatiri);
      card.appendChild(LikeButton);
      card.appendChild(CommentButton);
      LikeButton.appendChild(LikeImg);
      CommentButton.appendChild(CommentImg);
      postArea.appendChild(card);
    });
  } catch (error) {
    console.error("Gönderiler yüklenemedi:", error);
  }
}


ListPosts("post_area")


function Refresh(){
  Hide("new_post");
  ListPosts("post_area"); 
}

/*/////////////////////////////////////////////////*/

let row=1, column=1;


function CreateMatrix(id,box_id){
  const amount = document.getElementById(box_id);

  if (id ==='increase_row'){
    row+=1;
    amount.textContent = row;
  } else if (id ==='decrease_row'){
    if(row>1){
      row-=1;
      amount.textContent = row;
    }else{
      alert("Satır ve sütun sayısı en az 1 olmalıdır.")
    }
 
  } else if (id ==='increase_column'){
    column+=1;
    amount.textContent = column;
  }

  else if (id ==='decrease_column'){
    if(column>1){
      column-=1;
      amount.textContent = column;
    }else{
      alert("Satır ve sütun sayısı en az 1 olmalıdır.")
    }  
  }

  PrintMatrix("row", "column", "matrix")
}


function PrintMatrix(row_id,column_id,matrix_id){
  row = Number(document.getElementById(row_id).textContent);
  column = Number(document.getElementById(column_id).textContent);
  const matrix = document.getElementById(matrix_id);
  
  let i=0, j=0;

  matrix.innerHTML = "";
  matrix.style.display = "grid";
  matrix.style.gridTemplateColumns = `repeat(${column}, 50px)`;

  for (i=0 ; i<row ; i++){
    for(j=0 ; j<column ; j++){
      const box = document.createElement("input");
      box.type="text";
      matrix.appendChild(box);
    }
  }
}


function CalculateMatrix(matrix_id,choice_id,result_id){
  const matrix = document.getElementById(matrix_id);
  const inputs = matrix.querySelectorAll("input");
  const js_matrix = [];
  let index = 0;

  for (let i = 0; i < row; i++) {
    const js_row = [];
    for (let j = 0; j < column; j++) {
      const js_value = Number(inputs[index++].value.trim().replace(",", "."));

      if (Number.isNaN(js_value) || inputs[index - 1].value.trim() === "") {
        return { error: "NaN", row: i, col: j };
      }
      js_row.push(js_value);
    }
    js_matrix.push(js_row);
  }


  let choice = choice_id;
  let ResultBox = document.getElementById(result_id);

  if(choice==='ozvektor'){
     if (row!=column){
      alert("Karesel olmayan matrislerin özvektörleri hesaplanamaz!");
    }
    ResultBox.textContent = math.eigs(js_matrix);
  }else if (choice==='ters'){
     if (row!=column){
      alert("Karesel olmayan matrislerin tersi hesaplanamaz!");
    }
    ResultBox.textContent = math.inv(js_matrix);
  }else if (choice==='determinant'){
    if (row!=column){
      alert("Karesel olmayan matrislerin determinantı hesaplanamaz!");
    }
    ResultBox.textContent = math.det(js_matrix);
  }else if (choice==='transpoz'){
    ResultBox.textContent = math.transpose(js_matrix);
  }else{
    console.log("seçim yok");
  }

  return js_matrix;
}

/*////////////////////////////////////////////////*/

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