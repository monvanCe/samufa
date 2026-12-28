# Mimari (KABUL EDİLDİ — Ömer onayladı)

Hedef: PixiJS (WebGL) ile karakter ve hamle editörü + dövüş oyunu. Mevcut canvas prototipi `prototype/` altında referanstır.

## Katmanlı klasör yapısı
```
src/
  app/                 # iskelet: bootstrap, listener/bridge (main.ts)
  app/shared/          # ortak temel: utils, types, central-state, ui, assets
  shared/
    moves/             # hamle şeması ve doğrulama (izole modül)
    characters/
    camera/
    effects/
  features/
    fight/             # mount edilen özellikler
    editor/
public/assets/
```

Kural: katmanlar arası bağlantı yalnızca alias ile modül `index.ts` üzerinden; feature ↔ feature ve shared ↔ shared yasak (ESLint).

## Kabul edilen kararlar
- Dil/araç: TypeScript + Vite önerilir. Kabul edildi.
- Hamle verisi: JSON şeması + editör çıktısı. Kabul edildi.
- Test: Vitest. Kabul edildi.
- Merkezi durum: tek `central-state` (`window.centralState`); Redux yok.