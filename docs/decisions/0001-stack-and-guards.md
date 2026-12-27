# 0001 Teknoloji ve korumalar
- TypeScript + Vite + Vitest + PixiJS. TypeScript 6.0'da sabit: typescript-eslint henüz 7.x'i desteklemiyor (yeniden değerlendir).
- Kapılar: tip, ESLint (import sınırı dahil), Prettier, knip, Vitest kapsama eşiği, build. CI hepsini çalıştırır.
- Dövüş mantığı deterministik: tohumlu RNG + sabit adım.
- Playwright duman testi yüzeysel (sayfa açılır, canvas görünür, konsol hatası yok, tek ekran görüntüsü). PR'larda değil: gece, elle veya `smoke` etiketiyle çalışır.
