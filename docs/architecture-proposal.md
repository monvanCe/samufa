# Mimari TASLAĞI (onay bekliyor, uygulanmadı)

Hedef: PixiJS (WebGL) ile karakter ve hamle editörü + dövüş oyunu. Mevcut canvas prototipi `prototype/` altında referanstır.

## Önerilen klasör yapısı (feature-based)
```
src/
  app/            # giriş, sahne yönetimi, oyun döngüsü
  features/
    fight/        # dövüş mantığı, hamle yürütme, hasar/çarpışma
    characters/   # karakter tanımları, giysi/dokular, iskelet
    moves/        # hamle veri şeması ve oynatıcı
    editor/       # karakter ve hamle editörü arayüzü
    camera/       # takip, zoom, sarsıntı, hit-stop
    effects/      # kıvılcım, iz, parçacık
  shared/         # ortak tipler, matematik, yardımcılar
public/assets/
```
Kural: bir feature başka bir feature'ın iç dosyalarına değil yalnızca `index.ts` dışa aktarımlarına bağlanır.

## Açık kararlar (Ömer'e sorulacak)
- Dil/araç: TypeScript + Vite önerilir. Onay?
- Hamle verisi: JSON şeması + editör çıktısı. Onay?
- Test: Vitest. Onay?
