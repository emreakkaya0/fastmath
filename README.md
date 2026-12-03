## **FASTMATH**



#### 1\) PROJENİN AMACI



Bu projenin temel amacı; günlük hayatta herhangi bir konuda basit-orta düzeyde hesaplama yapma ihtiyacı olan kişilerin ihtiyaçlarına cevap verebilecek ve kolayca erişilebilecek bir web sitesi oluşturulmasıdır.


---


#### 2\) PROJE İÇERİĞİ

Bu proje matematik üzerine kurulu olup; dört işlem, basit cebir, trigonometri, matris işlemleri, birim dönüşümleri (hacim, sıcaklık vb.), sayı tabanı dönüşümleri gibi işlemleri yapmak amacıyla tasarlanacaktır. Aynı zamanda siteyi kullanan kullanıcıların şifre ve kullanıcı adı seçerek üye olabileceği ve birbirleri ile matematiksel konularda tartışabileceği bir topluluk (forum) bulunacaktır. HTML, CSS ve JavaScript başta olmak üzere başka yardımcı elemanlar ile tasarlanmış bir mimari üzerine kurulu olacaktır.


---


#### 3\) SİSTEM KURULUMLARI


Projenin düzgün çalışabilmesi için şu kurulumlar gerekebilir:

1. GitHub'tan yerel ortamınıza yüklenecek dosyalar <br>
2. SQLite3 <br>
3. Node.js



**Windows**

Node.js kurulumu için https://nodejs.org adresinden LTS sürümünü indirip kurabilirsiniz. npm otomatik olarak yüklenir.

PowerShell üzerinden kurmak için:  <br>
winget install OpenJS.NodeJS.LTS

SQLite3 (isteğe bağlı, veritabanını terminalden görüntülemek için):  <br>
winget install SQLite.SQLite



**Linux (Ubuntu / Debian)**

Terminali açın ve aşağıdaki komutları çalıştırın:

sudo apt update  <br>
sudo apt install nodejs npm sqlite3 -y



**macOS**

Homebrew yüklüyse terminalden şu komutla kurabilirsiniz:  <br>
brew install node sqlite



**Kurulum Doğrulama**

Kurulumların başarılı olduğunu kontrol etmek için terminalde şu komutları çalıştırabilirsiniz:

node -v <br>
npm -v <br>
sqlite3 --version



**Projeyi Çalıştırma**


Depoyu bilgisayarınıza klonlayın ve klasöre girin:

git clone https://github.com/emreakkaya0/fastmath.git <br>
cd fastmath


Proje bağımlılıklarını yükleyin: <br>
npm install


Uygulamayı başlatın: <br>
npm start

--- 

### NOTLAR: <br>
- Komutları proje dosyalarının bulunduğu klasörde çalıştırmaya dikkat edin. <br>
- Şu an proje geliştirme aşamasındadır. Bazı özellikler çalışmayabilir.





