## **FASTMATH**



##### 1\) PROJENİN AMACI



Bu projenin temel amacı; günlük hayatta herhangi bir konuda basit-orta düzeyde hesaplama yapma ihtiyacı olan kişilerin ihtiyaçlarına cevap verebilecek ve kolayca erişilebilecek bir web sitesi oluşturulmasıdır.


---


##### 2\) PROJE İÇERİĞİ



Bu proje matematiğe dayalı olup; dört işlem, basit cebir, trigonometri, matris işlemleri, birim dönüşümleri (hacim, sıcaklık vb.), sayı tabanı dönüşümleri gibi işlemleri yapmak amacıyla tasarlanacaktır. Aynı zamanda siteyi kullanan kullanıcıların şifre ve kullanıcı adı seçerek üye olabileceği ve birbirleri ile matematiksel konularda tartışabileceği bir topluluk (forum) bulunacaktır. HTML, CSS ve JavaScript başta olmak üzere başka yardımcı elemanlar ile tasarlanmış bir mimari üzerine kurulu olacaktır.


---


##### 3\) SİSTEM KURULUMLARI





Projenin düzgün çalışabilmesi için şu kurulumlar gerekebilir:

\-GitHub'tan yerel ortamınıza yüklenecek dosyalar

\-SQLite3

\-Node.js





**Windows**

Node.js kurulumu için https://nodejs.org adresinden LTS sürümünü indirip kurabilirsiniz. npm otomatik olarak yüklenir.

PowerShell üzerinden kurmak için:

winget install OpenJS.NodeJS.LTS

SQLite3 (isteğe bağlı, veritabanını terminalden görüntülemek için):

winget install SQLite.SQLite



**Linux (Ubuntu / Debian)**

Terminali açın ve aşağıdaki komutları çalıştırın:

sudo apt update

sudo apt install nodejs npm sqlite3 -y



**macOS**

Homebrew yüklüyse terminalden şu komutla kurabilirsiniz:

brew install node sqlite



**Kurulum Doğrulama**

Kurulumların başarılı olduğunu kontrol etmek için terminalde şu komutları çalıştırabilirsiniz:

node -v

npm -v

sqlite3 --version



**Projeyi Çalıştırma**



Depoyu bilgisayarınıza klonlayın ve klasöre girin:

git clone https://github.com/emreakkaya0/fastmath.git

cd fastmath



Proje bağımlılıklarını yükleyin:

npm install



Uygulamayı başlatın:

npm start

ÖNEMLİ: Komutları proje dosyalarının bulunuduğu klasörde çalıştırmaya dikkat edin.





