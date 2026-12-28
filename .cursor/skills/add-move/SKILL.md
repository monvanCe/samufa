---
name: add-move
description: Hamle verisi ve oynatıcı ekle/değiştir (JSON şemalı)
---
1. Hamle verisi saf JSON: ad, süre, anahtar pozlar (kare, poz), darbe olayları.
2. Şema doğrulaması `src/shared/moves` içinde; geçersiz veri hata fırlatır.
3. Oynatıcı deterministik: aynı hamle + aynı dt dizisi = aynı poz dizisi (altın referans testi).
4. Şema değişirse docs/decisions/ altına kısa karar notu ekle.
