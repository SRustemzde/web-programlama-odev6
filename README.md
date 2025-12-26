# Mekanbul - Mekan Keşfetme Uygulaması

**Süleyman Rüstemzade** tarafından **Web Teknolojileri ve Programlama** dersinin **6. ödevi** için hazırlanmıştır.

## 📍 Uygulama Adresleri

- **Frontend (React):** http://localhost:3000
- **Backend (Node.js/Express):** http://localhost:5001

## 🎯 Proje Hakkında

Mekanbul, çevrenizdeki mekanları keşfetmenizi sağlayan modern bir web uygulamasıdır. Kullanıcılar mekanları arayabilir, inceleyebilir ve yorumlarını paylaşabilirler. Uygulama, kullanıcı ve yönetici rolleriyle rol tabanlı erişim kontrolü sağlar.

## ✨ Özellikler

### 🏠 Ana Özellikler
- Mekan arama ve filtreleme sistemi
- Mekan detayları görüntüleme
- Yıldız tabanlı değerlendirme sistemi
- Modern ve responsive tasarım
- Warm Minimalist tasarım sistemi

### 👤 Kullanıcı Yönetimi
- Kullanıcı kayıt ve giriş sistemi
- JWT tabanlı kimlik doğrulama
- Profil görüntüleme ve düzenleme
- Şifre değiştirme özelliği
- Rol tabanlı erişim (Kullanıcı/Yönetici)

### 💬 Yorumlar ve Değerlendirmeler
- Mekanlar için yorum yapabilme
- Yorum geçmişi görüntüleme
- Gerçek zamanlı yorum ekleme

### ⚙️ Yönetici Paneli
- Mekan ekleme, düzenleme ve silme
- Kullanıcı yönetimi
- Sistem istatistikleri
- Admin yetkili işlemler

## 🛠️ Teknolojiler

### Frontend
- **React.js** - Kullanıcı arayüzü
- **CSS3** - Warm Minimalist tasarım sistemi
- **JavaScript ES6+** - Modern JavaScript özellikleri

### Backend
- **Node.js** - Sunucu tarafı JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL veritabanı
- **Mongoose** - MongoDB ODM
- **JWT (jsonwebtoken)** - Kimlik doğrulama
- **bcryptjs** - Şifre hashleme
- **CORS** - Cross-Origin Resource Sharing

## 📁 Proje Yapısı

```
web odev/
├── frontend/                    # React Frontend
│   ├── public/
│   └── src/
│       ├── components/          # React bileşenleri
│       │   ├── HomePage.js      # Ana sayfa
│       │   ├── VenuePage.js     # Mekan detay sayfası
│       │   ├── LoginPage.js     # Giriş/Kayıt sayfası
│       │   ├── AdminPanel.js    # Admin paneli
│       │   ├── VenueForm.js     # Mekan ekleme/düzenleme
│       │   ├── ProfilePage.js   # Kullanıcı profili
│       │   └── AboutPage.js     # Hakkında sayfası
│       ├── styles/              # CSS dosyaları
│       └── services/            # API servisleri
│           └── VenueDataService.js
├── mekanbul-backend/
│   └── backend/                 # Node.js Backend
│       ├── server-new.js        # Ana sunucu dosyası
│       └── package.json
└── README.md                    # Proje dokümantasyonu
```

## 🚀 Kurulum ve Çalıştırma

### Ön Gereksinimler
- Node.js (v14 veya üzeri)
- MongoDB (yerel kurulum veya MongoDB Atlas)
- npm veya yarn paket yöneticisi

### 1. Projeyi Klonlayın
```bash
git clone [proje-repository-url]
cd "web odev"
```

### 2. Backend Kurulumu
```bash
cd mekanbul-backend/backend
npm install
```

### 3. Frontend Kurulumu
```bash
cd ../../frontend
npm install
```

### 4. MongoDB'yi Başlatın
```bash
# Yerel MongoDB servisini başlatın
mongod
```

### 5. Uygulamayı Çalıştırın

#### Backend'i başlatın:
```bash
cd mekanbul-backend/backend
node server-new.js
```
Backend http://localhost:5001 adresinde çalışacaktır.

#### Frontend'i başlatın:
```bash
cd frontend
npm start
```
Frontend http://localhost:3000 adresinde çalışacaktır.

## 📝 API Endpoints

### Kimlik Doğrulama
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `PUT /api/auth/profile` - Profil güncelleme

### Mekanlar (Genel)
- `GET /api/venues` - Tüm mekanları listele
- `GET /api/venues/:id` - Tek mekan detayı
- `GET /api/venues/search/:name` - Mekan arama

### Yorumlar
- `POST /api/venues/:id/review` - Yorum ekleme (Kimlik doğrulama gerekli)

### Admin İşlemleri
- `POST /api/admin/venues` - Mekan ekleme (Admin)
- `PUT /api/admin/venues/:id` - Mekan güncelleme (Admin)
- `DELETE /api/admin/venues/:id` - Mekan silme (Admin)

## 👤 Varsayılan Admin Hesabı

Uygulama ilk çalıştırıldığında otomatik olarak admin hesabı oluşturulur:

- **Email:** admin@mekanbul.com
- **Şifre:** admin123
- **Rol:** Admin

## 🎨 Tasarım Sistemi

Uygulama **Warm Minimalist** tasarım sistemini kullanır:

### Renk Paleti
- **Primary:** #8C857B (Warm Taupe)
- **Secondary:** #E5E0D8 (Light Warm Gray)
- **Accent:** #B3AA9E (Medium Taupe)
- **Background:** #FFFFFE (Pure White)
- **Surface:** #F9F9F7 (Warm White)

### Tipografi
- **Font Family:** 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Modern ve okunabilir font hiyerarşisi**

### Tasarım Özellikleri
- **Glassmorphism efektleri**
- **Soft shadows ve yumuşak köşeler**
- **Smooth animasyonlar**
- **Responsive design**
- **Mobile-first yaklaşım**

## 🔧 Özellikler ve İşlevsellik

### Güvenlik
- JWT tabanlı kimlik doğrulama
- Şifre hashleme (bcrypt)
- Rol tabanlı erişim kontrolü
- CORS yapılandırması

### Veritabanı
- MongoDB ile NoSQL veritabanı
- Mongoose ODM kullanımı
- Otomatik seed data oluşturma
- Schema validasyonları

### Frontend Özellikleri
- Component-based React yapısı
- Modern CSS özellikleri
- Responsive grid sistemi
- Interactive hover efektleri
- Form validasyonları

## 📱 Responsive Design

Uygulama tüm cihaz türlerinde optimize edilmiştir:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🐛 Bilinen Sorunlar ve Çözümler

1. **Port Çakışması:** Backend ve frontend farklı portlarda çalışır
2. **CORS Hatası:** Backend'de CORS middleware aktif
3. **MongoDB Bağlantısı:** Yerel MongoDB servisinin aktif olduğundan emin olun

## 📈 Gelecek Geliştirmeler

- [ ] Mekan fotoğraf yükleme
- [ ] Harita entegrasyonu
- [ ] Push notification sistemi
- [ ] Social media paylaşım
- [ ] Gelişmiş arama filtreleri
- [ ] Mekan favorileme

## 👨‍💻 Geliştirici Bilgileri

**Süleyman Rüstemzade**
📧 suleymanrustemzade00@gmail.com
🎓 Süleyman Demirel Üniversitesi
📚 Bilgisayar Mühendisliği

---

**Bu proje Web Teknolojileri ve Programlama dersinin 6. ödevi için hazırlanmıştır.**

© 2025 ByRustemzade - Tüm hakları saklıdır.