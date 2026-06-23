# 🧀 Labirent Yarışı & Yazılım Test Dokümanları (Multiplayer Maze Race with Software Testing Cases)

This repository is prepared as a **Software Testing & QA project**. It contains the source code for a multiplayer maze racing game with AI pathfinding visualization, alongside comprehensive test cases and game documentation.

Bu depo, bir **Yazılım Testi & Kalite Güvence (QA) projesi** olarak hazırlanmıştır. Çok oyunculu ve yapay zeka destekli labirent yarışı oyununun kaynak kodları ile birlikte, yazılım testi senaryolarını içeren detaylı test case dokümanları yer almaktadır.

---

## 📁 Depo İçeriği (Repository Structure)

* 📄 **[Labirent_Oyunu.docx](file:///C:/Users/yusfv/Downloads/mikroprojeler/Mikro%20Projeler/MazeGame%20ve%20Dokümanlar/Labirent_Oyunu.docx):** Oyunun genel analiz, tasarım ve gereksinim dokümanı.
* 📝 **Test Senaryoları (Test Cases):**
  * 📄 **[Test Case 1 - Harita Seçimi ve Sahne Yükleme Eylemi Testi.docx](file:///C:/Users/yusfv/Downloads/mikroprojeler/Mikro%20Projeler/MazeGame%20ve%20Dokümanlar/Test%20Case%201%20-%20Harita%20Seçimi%20ve%20Sahne%20Yükleme%20Eylemi%20Testi.docx):** Harita yükleme hızı, farklı boyutlardaki haritaların render edilmesi ve oda kurma eylemlerinin test senaryoları.
  * 📄 **[Test Case 2 - Karakter Hareketi ve Peynir Toplama Testi.docx](file:///C:/Users/yusfv/Downloads/mikroprojeler/Mikro%20Projeler/MazeGame%20ve%20Dokümanlar/Test%20Case%202%20-%20Karakter%20Hareketi%20ve%20Peynir%20Toplama%20Testi.docx):** Klavye/WASD girdilerinin doğruluğu, duvar çarpışma testleri, peynirlerin toplanma mekaniği ve çıkış kapısının açılması test senaryoları.
  * 📄 **[Test Case 3 - Yapay Zeka (AI) Navigasyon Testi.docx](file:///C:/Users/yusfv/Downloads/mikroprojeler/Mikro%20Projeler/MazeGame%20ve%20Dokümanlar/Test%20Case%203%20-%20Yapay%20Zeka%20(AI)%20Navigasyon%20Testi.docx):** Yapay zekanın labirenti ziyaret sıklığı tabanlı çözme doğruluğu, ısı haritası (heatmap) oluşturma ve çıkışa ulaşma başarı test senaryoları.
* 💻 **[mazegame/](file:///C:/Users/yusfv/Downloads/mikroprojeler/Mikro%20Projeler/MazeGame%20ve%20Dokümanlar/mazegame):** Test edilen Node.js/WebSocket tabanlı labirent oyununun kaynak kodları.

---

## 🎮 Test Edilen Uygulama Özellikleri (Tested Application Features)

* **Single Player Mode:** Klavye ile peynir toplama ve çıkışa ulaşma.
* **AI Pathfinding:** Ziyaret tabanlı arama algoritması ve ısı haritası (heatmap) görselleştirmesi.
* **Multiplayer Mode:** 6 oyuncuya kadar gerçek zamanlı oda kurma ve yarışma (WebSocket).
* **UI & Graphics:** Glassmorphism arayüz tasarımları ve piksel çizim sprite'lar.

---

## 🚀 Uygulamayı Çalıştırma (Running the App)

1. Proje klasörüne gidin:
   ```bash
   cd mazegame
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Sunucuyu başlatın:
   ```bash
   npm start
   ```
4. Tarayıcıda açın: **`http://localhost:3000`**
