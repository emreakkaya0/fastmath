function Yazdir(buton_value,box_id){
    const girdiKutusu = document.getElementById(box_id);
    girdiKutusu.value += buton_value;
}

function Temizle(box_id){
    document.getElementById(box_id).value="";
}

/*/////////////////////////////////////////////*/

uzunluk = {"pm (Pikometre)" : 1e-12, "nm (Nanometre)" : 1e-9,  "μm (Mikrometre)" : 1e-6, "mm (Milimetre)" : 1e-3, "cm (Santimetre)" : 1e-2, "dm (Desimetre)" : 1e-1,
          "m (Metre)" : 1, "dam (Dekametre)" : 1e1, "hm (Hektometre)" : 1e2, "km (Kilometre)" : 1e3, "ft (Feet)" : 0.3048}

alan = {"pm² (Pikometrekare)" : 1e-24, "nm² (Nanometrekare)" : 1e-18,  "μm² (Mikrometrekare)" : 1e-12, "mm² (Milimetrekare)" : 1e-6, "cm² (Santimetrekare)" : 1e-4, 
        "dm² (Desimetrekare)" : 1e-2, "m² (Metrekare)" : 1, "dam² (Dekametrekare)" : 1e2, "hm² (Hektometrekare)" : 1e4, "km² (Kilometrekare)" : 1e6, 
        "ft² (Feetkare)" : 0.09290304}

            
hacim = {"pm³ (Pikometreküp)" : 1e-36, "nm³ (Nanometreküp)" : 1e-27,  "μm³ (Mikrometreküp)" : 1e-18, "mm³ (Milimetreküp)" : 1e-9, "cm³ (Santimetreküp)" : 1e-6, 
        "dm³ (Desimetreküp)" : 1e-3, "m³ (Metreküp)" : 1, "dam³ (Dekametreküp)" : 1e3, "hm³ (Hektometreküp)" : 1e6, "km³ (Kilometreküp)" : 1e9, "ft³ (Feetküp)" : 0.028316846592}


sicaklik = {"Santigrat (°C)" : 1, "Kelvin (°K)" : 273.15}


function Convert(birim,input_id,output_id,amount_id,result_id){
    
    let deger = document.getElementById(amount_id).value;
    let giris = document.getElementById(input_id).value;
    let cikis = document.getElementById(output_id).value;
    let ResultBox = document.getElementById(result_id);
    
    let result = deger*(birim[giris]/birim[cikis]);

    if(result===NaN){
      alert("aaa");
  
    }  
    else{
      ResultBox.textContent = result;
      console.log("AAAAAAAAAAAAAAA");
    }

}

/*///////////////////////////////////////////////*/


sayi_tabani = {"Decimal":10 , "Binary":2 , "Hexadecimal":16 , "Octal":8}


function NumberConvert(value_id, input_id, output_id,result_id) {
    let deger = document.getElementById(value_id).value;
    let giris = document.getElementById(input_id).value;
    let cikis = document.getElementById(output_id).value;
    let ResultBox = document.getElementById(result_id);

    let sayi = parseInt(deger, sayi_tabani[giris]);

    let result = sayi.toString(sayi_tabani[cikis]).toUpperCase();
    ResultBox.textContent = result;

}

/*/////////////////////////////////////////////*/

function LogicSolver(input_id){
    let preposition = document.getElementById(input_id).value;
    const input = preposition.trim().replace(/\s+/g, "");

    const valid = /^[a-zA-ZçğıöüşÇĞIÖÜŞ∧∨→⊕⇔)('01]+$/;

    if (input.length > 0 &&  valid.test(input)) {
        console.log("GECERLI");
        is_true = SyntaxController(input);
        if (is_true == true){
            console.log("basarili syntax");
        } else {
            console.log("syntax Hatasi");
        }

    } else {
        console.log("HATA");
    }

}

/*///////////////////////////////////////////////*/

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

function Refresh(){
  Hide();
  ListPosts();
  
}

/*///////////////////////////////////////////////*/

async function CreatePost(id){
  const context = document.getElementById(id).value;

  try{

    const response = await fetch("/add-post", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({context})
    });

    const data = await response.json();
    alert(data.mesaj);

    if (response.ok){
      context="";
    }  

  } catch(error){
    console.error("Hata:",error);
    alert("Sunucuya bağlanılamadı");
  }

 Hide(id);
}


/*/////////////////////////////////////////////////*/

let row=1, column=1;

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

function CreateMatrix(id,box_id){
  const amount = document.getElementById(box_id);

  if (id ==='increase_row'){
    row+=1;
    amount.textContent = row;
  }
  else if (id ==='decrease_row'){

    if(row>1){
      row-=1;
      amount.textContent = row;
    }
    else{
      alert("Satır ve sütun sayısı en az 1 olmalıdır.")
    }
 
  }
  else if (id ==='increase_column'){
    column+=1;
    amount.textContent = column;
  }

  else if (id ==='decrease_column'){
    if(column>1){
      column-=1;
      amount.textContent = column;
    }
    else{
      alert("Satır ve sütun sayısı en az 1 olmalıdır.")
    }  
  }

}
